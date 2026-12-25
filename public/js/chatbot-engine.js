// Động cơ Chatbot THPT Quốc gia 2025–2026:
// - Chế độ Offline thông minh (NLP tra cứu chính xác 8 đề, 194 câu, ảnh trang A4, hình vẽ SVG, so sánh 2025-2026)
// - Chế độ Gemini API mở rộng (tùy chọn nhập API key, tự động bơm ngữ cảnh đề thi RAG chính xác)

import { ALL_EXAMS, SUBJECT_META, getAllQuestionsFlat, getExamStats } from '../data/exams-index.js';

let imageManifestCache = null;

export async function loadImageManifest() {
  if (imageManifestCache) return imageManifestCache;
  try {
    const res = await fetch('./exam-images/manifest.json');
    if (res.ok) {
      imageManifestCache = await res.json();
      return imageManifestCache;
    }
  } catch {
    // ignore
  }
  return {};
}

export function normalizeVi(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s.,/-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function detectSubject(norm) {
  if (/\b(toan|math|giai tich|hinh hoc|oxyz|tich phan|nguyen ham|xac suat|cap so|hat cuom|drone|chop cut|mat thu|bac thang|da giac)\b/.test(norm)) return 'toan';
  if (/\b(van|ngu van|tho|truyen|nghi luan|doc hieu|nguyen minh chau|nguyen dinh thi|nhung vung troi|nhung chiec la|code va cat|gutenberg|steve jobs|rubric)\b/.test(norm)) return 'van';
  if (/\b(kinh te|phap luat|gdkt|ktpl|kt pl|lam phat|that nghiep|bao hiem|thue|gdp|gni|cpi|cptpp|evfta|wto|cung cau|hoan von|tin dung|cong ty y|ba q|bau cu|hien phap|binh dang gioi|an sinh|tai san chung|doanh thu|ke hoach kinh doanh|trach nhiem xa hoi|unclos|lanh hai)\b/.test(norm)) return 'ktpl';
  if (/\b(su|lich su|history|asean|i an ta|lien hop quoc|dien bien phu|cach mang thang tam|doi moi|nghi quyet 15|phan chau trinh|phan boi chau|hai ba trung|quang trung|ba li|truong sa|lien viet|pa ri)\b/.test(norm)) return 'su';
  return null;
}

function detectYear(norm) {
  if (norm.includes('2025') && norm.includes('2026')) return 'both';
  if (norm.includes('2025')) return 2025;
  if (norm.includes('2026')) return 2026;
  return null;
}

function detectSection(norm) {
  if (/phan\s*(3|iii)|tra loi ngan|tln|dien so/.test(norm)) return 'part3';
  if (/phan\s*(2|ii)|dung\s*\/?\s*sai|d\/s|phan viet|lam van|nghi luan/.test(norm)) return 'part2';
  if (/phan\s*(1|i)\b|trac nghiem|doc hieu/.test(norm)) return 'part1';
  return null;
}

function detectQuestionNumber(norm) {
  const m = norm.match(/(?:cau|question|bai|so)\s*(\d{1,2})\b/);
  return m ? Number(m[1]) : null;
}

function formatAnswerSummary(exam) {
  const lines = [`### Bảng đáp án chính thức — ${exam.title}\n`];
  for (const sec of exam.sections) {
    lines.push(`**${sec.title}**`);
    if (sec.type === 'mcq') {
      const pairs = sec.questions.map((q) => `\`${q.number}-${q.answer}\``).join(' · ');
      lines.push(pairs);
    } else if (sec.type === 'true_false') {
      for (const q of sec.questions) {
        const seq = q.statements.map((s) => `${s.key}:${s.answer ? 'Đ' : 'S'}`).join(' – ');
        lines.push(`- **${q.label}:** \`${seq}\``);
      }
    } else if (sec.type === 'short_answer') {
      const pairs = sec.questions.map((q) => `Câu ${q.number}: \`${q.answer}\``).join(' · ');
      lines.push(pairs);
    } else {
      for (const q of sec.questions) {
        lines.push(`- **${q.label}:** ${q.answerText || 'Xem hướng dẫn chấm chi tiết'}`);
      }
    }
    lines.push('');
  }
  return lines.join('\n');
}

function scoreQuestionMatch(normQuery, tokens, exam, q) {
  const haystack = normalizeVi(
    `${exam.subjectName} ${exam.year} ${q.label} ${q.prompt} ${q.sourceBox || ''} ${(q.options || []).join(' ')} ${(q.statements || []).map((s) => s.text).join(' ')} ${q.solution || ''} ${q.figureCaption || ''}`
  );
  let score = 0;
  for (const tk of tokens) {
    if (tk.length < 2) continue;
    if (haystack.includes(tk)) score += tk.length >= 5 ? 3 : 1.5;
  }
  return score;
}

function formatSingleQuestionCard(exam, q) {
  const lines = [];
  lines.push(`**${exam.title} — ${q.label}**`);
  if (q.sourceBox) {
    lines.push(`> *Tư liệu:* ${q.sourceBox}`);
  }
  lines.push(`\n**Đề bài:** ${q.prompt}`);
  if (q.options && q.options.length) {
    lines.push('\n' + q.options.map((o) => `- ${o}`).join('\n'));
  }
  if (q.statements && q.statements.length) {
    lines.push('\n' + q.statements.map((s) => `- **${s.key})** ${s.text}`).join('\n'));
  }
  lines.push('\n---\n**Lời giải chi tiết:**\n' + q.solution);
  return lines.join('\n');
}

export async function generateOfflineReply(userMessage, context = {}) {
  const manifest = await loadImageManifest();
  const norm = normalizeVi(userMessage);
  const stats = getExamStats();

  const subject = detectSubject(norm) || context.preferredSubject || null;
  const year = detectYear(norm) || (context.preferredYear ? Number(context.preferredYear) : null);
  const sectionHint = detectSection(norm);
  const qNum = detectQuestionNumber(norm);

  // 1. Greeting / overview
  if (/^(xin chao|chao|hello|hi|hey|ban la ai|gioi thieu|help|huong dan|co nhung de nao|danh sach de)/.test(norm) && !subject && !qNum) {
    return {
      text: `Xin chào! Mình là **Trợ lý AI Ôn thi THPT Quốc gia (2025 – 2026)**.\n\nKho dữ liệu hiện có trọn bộ **${stats.totalExams} đề thi chính thức** (${stats.totalQuestions} câu hỏi + ${stats.totalFigures} hình vẽ đồ thị/hình học/sơ đồ & bộ **ảnh đề thi A4 siêu nét**):\n- 📐 **Toán học** (2025 & 2026 – Mã 0101): 22 câu/đề (12 TN + 4 Đ/S + 6 Trả lời ngắn)\n- 📖 **Ngữ văn** (2025 & 2026): Nguyên văn ngữ liệu + Đáp án Bộ GD&ĐT + Văn mẫu chuẩn Rubric\n- ⚖️ **Giáo dục Kinh tế & Pháp luật** (2025 – Mã 1001 & 2026 – Mã 1026): 28 câu/đề (24 TN + 4 Đ/S tình huống)\n- 🏛️ **Lịch sử** (2025 & 2026 – Mã 0801): 28 câu/đề (24 TN + 4 Đ/S tư liệu)\n\nBạn có thể hỏi trực tiếp như:\n- *"Xem hình ảnh đề Kinh tế 2026"*\n- *"Giải câu 20 Kinh tế 2026 (bài hoàn vốn 600 triệu)"*\n- *"Giải câu 1 phần 2 Kinh tế 2026 (Công ty Y trốn thuế)"*\n- *"Giải chi tiết câu 3 phần 3 Toán 2026 (bài hạt cườm)"*\n- *"Phân tích bài thơ Những chiếc lá Văn 2026"*\n- *"Bảng đáp án Lịch sử 2025"*`,
      actions: [
        { label: '🖼️ Mở Kho Ảnh Đề A4', type: 'switch_tab', tab: 'gallery' },
        { label: '⏱️ Vào Phòng Thi Thử', type: 'switch_tab', tab: 'mock' }
      ]
    };
  }

  // 2. Scoring / structure explanation
  if (/(cach tinh diem|thang diem|cau truc de|diem dung sai|rubric|tru diem)/.test(norm) && !qNum) {
    return {
      text: `### Thang điểm & Cấu trúc chuẩn Chương trình GDPT 2018 (2025 – 2026)\n\n1. **Môn Toán (90 phút – 22 câu):**\n- **Phần I (12 câu TN):** 0,25 điểm/câu (tối đa 3,0đ).\n- **Phần II (4 câu Đúng/Sai):** Tính lũy tiến từng câu: đúng 1 ý = \`0,1đ\` · 2 ý = \`0,25đ\` · 3 ý = \`0,5đ\` · 4 ý = \`1,0đ\` (tối đa 4,0đ).\n- **Phần III (6 câu Trả lời ngắn):** 0,5 điểm/câu (tối đa 3,0đ).\n\n2. **Môn Ngữ văn (120 phút – Tự luận):**\n- **Đọc hiểu (4,0đ):** 5 câu hỏi ngữ liệu hoàn toàn ngoài SGK.\n- **Viết (6,0đ):** 1 đoạn văn ~200 chữ (2,0đ) + 1 bài văn ~600 chữ (4,0đ).\n- **Điểm mới 2026:** Áp dụng chấm **Rubric** kết hợp đáp án mở; trừ \`0,5đ\` nếu 6–8 lỗi hình thức, trừ \`1,0đ\` nếu 9–12 lỗi, >12 lỗi không vượt quá 2,0đ.\n\n3. **Môn Giáo dục Kinh tế & Pháp luật (50 phút – 28 câu):** 24 câu TN (6,0đ) + 4 câu Đúng/Sai tình huống thực tế (4,0đ).\n\n4. **Môn Lịch sử (50 phút – 28 câu):** 24 câu TN (6,0đ) + 4 câu Đúng/Sai kèm tư liệu gốc (4,0đ).`
    };
  }

  // 3. Compare 2025 vs 2026
  if (/(so sanh|khac nhau|xu huong|diem moi)/.test(norm) || year === 'both') {
    const subKey = subject || 'all';
    if (subKey === 'van') {
      return {
        text: `### So sánh Đề Ngữ văn Chính thức 2025 vs. 2026\n\n- **Ngữ liệu Đọc hiểu (4,0đ):**\n  - **2025:** Truyện ngắn *Những vùng trời khác nhau* (Nguyễn Minh Châu).\n  - **2026:** Văn bản nghị luận KHCN *Code và cát* (Phan Tuấn — máy in Gutenberg & vận mệnh quốc gia).\n- **Phần Viết (6,0đ) — Đảo trọng tâm:**\n  - **2025:** Câu 1 (2đ) **NLVH** tình cảm Lê dành cho Sơn; Câu 2 (4đ) **NLXH** *"Vùng trời quê hương nào cũng là bầu trời Tổ quốc"*.\n  - **2026:** Câu 1 (2đ) **NLXH** *"Làm thế nào để có những Steve Jobs Việt Nam?"*; Câu 2 (4đ) **NLVH** bài thơ văn xuôi *"Những chiếc lá"* (Nguyễn Đình Thi).\n- **Cách chấm:** Năm 2026 lần đầu áp dụng khung **Rubric** toàn quốc kèm khung trừ lỗi hình thức chặt chẽ.`,
        images: [
          { url: 'exam-images/van-2025/overview.svg', title: 'Sơ đồ Đề Văn 2025', examId: 'van-2025' },
          { url: 'exam-images/van-2026/overview.svg', title: 'Sơ đồ Đề Văn 2026', examId: 'van-2026' }
        ]
      };
    }
    if (subKey === 'toan') {
      return {
        text: `### So sánh Đề Toán Chính thức 2025 vs. 2026 (Mã 0101)\n\n- **Giữ nguyên cấu trúc:** 12 câu TN (3đ) + 4 câu Đúng/Sai (4đ) + 6 câu Trả lời ngắn (3đ) trong 90 phút.\n- **Điểm nổi bật 2025:** Bài toán thực tế tập trung vào nồng độ thuốc thủy sản, chuyển động Oxyz, lọc tin nhắn quảng cáo (Bayes), mật thư cấp số cộng (1260), quy hoạch tuyến tính (2650), chân đế gỗ khoét chỏm cầu (96,5).\n- **Điểm nổi bật 2026:** Tăng mạnh yếu tố công nghệ – thực tiễn hiện đại: **AI tầm soát y tế (10.000 hồ sơ)**, **pin năng lượng mặt trời (tích phân kWh)**, **Drone & vành đai bảo vệ Oxyz (50m)**, bảng bậc thang 15 ô chia hết cho 5 (1152), chế tác hạt cườm elip khoan lỗ (5,91), 12 bóng đèn đa giác đều (1856).`,
        images: [
          { url: 'exam-images/toan-2025/overview.svg', title: 'Cấu trúc Toán 2025', examId: 'toan-2025' },
          { url: 'exam-images/toan-2026/overview.svg', title: 'Cấu trúc Toán 2026', examId: 'toan-2026' }
        ]
      };
    }
    if (subKey === 'ktpl') {
      return {
        text: `### So sánh Đề Giáo dục Kinh tế & Pháp luật 2025 vs. 2026\n\n- **Ổn định cấu trúc:** 24 câu trắc nghiệm nhiều lựa chọn (6,0đ) + 4 câu tình huống Đúng/Sai (4,0đ), thời gian 50 phút.\n- **Điểm nổi bật 2025 (Mã 1001):** Trọng tâm nền tảng kinh tế vĩ mô (lạm phát, GDP/GNI, bảo hiểm thất nghiệp, thị trường lao động), hội nhập CPTPP – sở hữu trí tuệ, nguyên tắc pháp chế XHCN và bảo vệ di sản văn hóa.\n- **Điểm nổi bật 2026 (Mã 1026):** Tăng mạnh tính **thực tiễn & tính toán** — bài toán hoàn vốn kinh doanh ($600$ triệu / $10$ tháng + chi phí $50$ triệu = $110$ triệu/tháng), số liệu công nghiệp hỗ trợ năm 2025, cập nhật **Luật BHXH 2024** (trợ cấp hưu trí xã hội từ đủ 75 tuổi), tình huống Công ty Y trốn thuế/túi 50% nhựa, ngoại lệ MFN trong WTO và tài sản chung vợ chồng.`,
        images: [
          { url: 'exam-images/ktpl-2025/overview.svg', title: 'Sơ đồ Kinh tế & PL 2025', examId: 'ktpl-2025' },
          { url: 'exam-images/ktpl-2026/overview.svg', title: 'Sơ đồ Kinh tế & PL 2026', examId: 'ktpl-2026' }
        ]
      };
    }
    return {
      text: `### So sánh nhanh Kỳ thi Tốt nghiệp THPT 2025 vs. 2026 (GDPT 2018)\n\n- **Toán (0101):** Ổn định 22 câu (12 TN + 4 Đ/S + 6 TLN). Năm 2026 đẩy mạnh bài toán ứng dụng công nghệ (AI y tế, Drone Oxyz, Pin mặt trời, Hạt cườm Elip).\n- **Ngữ văn:** 100% ngữ liệu ngoài SGK. 2025: Văn học + NLXH 4đ; 2026 đảo sang Đọc hiểu KHCN + NLXH 2đ + NLVH 4đ và áp dụng chấm **Rubric**.\n- **Giáo dục Kinh tế & Pháp luật (1001 / 1026):** Ổn định 24 TN + 4 Đ/S tình huống. Năm 2026 tăng mạnh bài toán tính doanh thu hoàn vốn, số liệu 2025 và Luật BHXH mới.\n- **Lịch sử (0801):** Ổn định 24 TN + 4 Đ/S tư liệu. Năm 2026 nổi bật dấu mốc **40 năm Đổi mới (1986–2026)** và đường lối đối ngoại *"chọn chính nghĩa, không chọn bên"*.`,
      actions: [
        { label: '📚 Xem Giải Chi Tiết 8 Đề', type: 'switch_tab', tab: 'solutions' },
        { label: '🖼️ Xem Toàn Bộ Ảnh Đề A4', type: 'switch_tab', tab: 'gallery' }
      ]
    };
  }

  // 4. Request for exam images / figures!
  const wantsImages = /(hinh anh|anh de|hinh ve|xem de|trang de|scan|do thi|so do|chup de|hinh minh hoa)/.test(norm);
  if (wantsImages && !qNum) {
    const matchedExams = ALL_EXAMS.filter((e) => {
      const okSub = !subject || e.subject === subject;
      const okYear = !year || year === 'both' || e.year === year;
      return okSub && okYear;
    });

    const targetExams = matchedExams.length ? matchedExams : ALL_EXAMS.slice(0, 4);
    const images = [];
    for (const ex of targetExams.slice(0, 2)) {
      const m = manifest[ex.id];
      if (m) {
        m.pages.forEach((pg) => {
          images.push({
            url: pg.url,
            title: `${ex.subjectName} ${ex.year} — ${pg.title}`,
            examId: ex.id,
            pageNum: pg.pageNum
          });
        });
        if (m.figures && m.figures.length) {
          m.figures.slice(0, 4).forEach((fg) => {
            images.push({
              url: fg.url,
              title: `Hình vẽ: ${fg.caption}`,
              examId: ex.id
            });
          });
        }
      }
    }

    const examNames = targetExams.slice(0, 2).map((e) => `**${e.title}**`).join(' và ');
    return {
      text: `Dưới đây là bộ **hình ảnh trang đề thi A4 siêu nét** (và hình vẽ minh họa chi tiết) cho ${examNames}.\n\nNhấn vào bất kỳ ảnh nào bên dưới để **phóng to toàn màn hình (Lightbox)** hoặc tải về dạng ảnh **PNG siêu nét 2x**!`,
      images,
      actions: targetExams.slice(0, 2).map((e) => ({
        label: `🖼️ Mở trình xem A4: ${e.subjectName} ${e.year}`,
        type: 'open_gallery',
        examId: e.id
      }))
    };
  }

  // 5. Request for full answer key of an exam
  const wantsAnswerKey = /(bang dap an|full dap an|tat ca dap an|dap an de|tong hop dap an|key de)/.test(norm) && !qNum;
  if (wantsAnswerKey && subject) {
    const target = ALL_EXAMS.find((e) => e.subject === subject && (!year || e.year === year)) || ALL_EXAMS.find((e) => e.subject === subject);
    if (target) {
      return {
        text: formatAnswerSummary(target),
        actions: [
          { label: `📚 Giải chi tiết ${target.subjectName} ${target.year}`, type: 'open_solutions', examId: target.id },
          { label: `🖼️ Ảnh đề A4 ${target.subjectName} ${target.year}`, type: 'open_gallery', examId: target.id },
          { label: `⏱️ Thi thử ngay`, type: 'open_mock', examId: target.id }
        ]
      };
    }
  }

  // 6. Specific question lookup (by subject + year + question number / section)
  if (qNum !== null) {
    const candidateExams = ALL_EXAMS.filter((e) => {
      const okSub = !subject || e.subject === subject;
      const okYear = !year || year === 'both' || e.year === year;
      return okSub && okYear;
    });

    const chosenExam = candidateExams[0] || ALL_EXAMS[0];
    let foundQ = null;

    if (sectionHint) {
      const sec = chosenExam.sections.find((s) => s.id === sectionHint || normalizeVi(s.title).includes(sectionHint));
      if (sec) {
        foundQ = sec.questions.find((q) => q.number === qNum) || null;
      }
    }
    if (!foundQ) {
      // Try matching by number across sections (prefer section 1 unless user said đúng sai / trả lời ngắn / viết)
      for (const sec of chosenExam.sections) {
        const hit = sec.questions.find((q) => q.number === qNum);
        if (hit) {
          foundQ = hit;
          break;
        }
      }
    }

    if (foundQ) {
      const imgs = [];
      const m = manifest[chosenExam.id];
      if (foundQ.figureSvg && m) {
        const fig = (m.figures || []).find((f) => f.questionId === foundQ.id);
        if (fig) imgs.push({ url: fig.url, title: `Hình vẽ minh họa: ${fig.caption}`, examId: chosenExam.id });
      }
      if (m && m.pages && m.pages.length) {
        const pageIdx = foundQ.type === 'short_answer' ? m.pages.length - 1 : foundQ.type === 'true_false' ? Math.min(2, m.pages.length - 1) : 0;
        const pg = m.pages[pageIdx];
        if (pg) imgs.push({ url: pg.url, title: `Trang đề gốc: ${chosenExam.subjectName} ${chosenExam.year} (${pg.title})`, examId: chosenExam.id, pageNum: pg.pageNum });
      }

      return {
        text: formatSingleQuestionCard(chosenExam, foundQ),
        images: imgs,
        inlineSvg: foundQ.figureSvg || null,
        actions: [
          { label: `🖼️ Xem nguyên đề ${chosenExam.subjectName} ${chosenExam.year}`, type: 'open_gallery', examId: chosenExam.id },
          { label: `📚 Xem toàn bộ lời giải`, type: 'open_solutions', examId: chosenExam.id }
        ]
      };
    }
  }

  // 7. Semantic / keyword search across all 194 questions!
  const stopWords = new Set(['giai', 'chi', 'tiet', 'cho', 'tui', 'toi', 'em', 'xem', 'de', 'thi', 'thpt', 'quoc', 'gia', 'mon', 'nam', 'cau', 'hoi', 'dap', 'an', 'la', 'gi', 'nhu', 'the', 'nao', 'hay', 've', 'cua', 'cac', 'va', 'trong', 'co', 'khong', '2025', '2026']);
  const tokens = norm.split(' ').filter((w) => w.length >= 2 && !stopWords.has(w));

  const poolExams = ALL_EXAMS.filter((e) => {
    const okSub = !subject || e.subject === subject;
    const okYear = !year || year === 'both' || e.year === year;
    return okSub && okYear;
  });

  if (tokens.length > 0) {
    const ranked = [];
    for (const exam of poolExams.length ? poolExams : ALL_EXAMS) {
      for (const q of getAllQuestionsFlat(exam)) {
        const sc = scoreQuestionMatch(norm, tokens, exam, q);
        if (sc >= 2.5) ranked.push({ exam, q, score: sc });
      }
    }
    ranked.sort((a, b) => b.score - a.score);

    if (ranked.length > 0) {
      const top = ranked[0];
      const imgs = [];
      const m = manifest[top.exam.id];
      if (top.q.figureSvg && m) {
        const fig = (m.figures || []).find((f) => f.questionId === top.q.id);
        if (fig) imgs.push({ url: fig.url, title: `Hình vẽ: ${fig.caption}`, examId: top.exam.id });
      }
      if (m) {
        if (m.overviewUrl && imgs.length === 0) {
          imgs.push({ url: m.overviewUrl, title: `Sơ đồ cấu trúc ${top.exam.subjectName} ${top.exam.year}`, examId: top.exam.id });
        }
        if (m.pages && m.pages.length) {
          const pIdx = top.q.sectionId === 'part2' && top.exam.subject === 'van'
            ? m.pages.length - 1
            : top.q.type === 'short_answer'
              ? m.pages.length - 1
              : 0;
          const pg = m.pages[pIdx];
          if (pg) imgs.push({ url: pg.url, title: `Ảnh đề gốc: ${top.exam.subjectName} ${top.exam.year} (${pg.title})`, examId: top.exam.id, pageNum: pg.pageNum });
        }
      }

      let replyText = formatSingleQuestionCard(top.exam, top.q);
      if (ranked.length > 1) {
        const others = ranked.slice(1, 4).map((r) => `- **${r.exam.subjectName} ${r.exam.year} — ${r.q.label}:** ${r.q.prompt.slice(0, 95)}...`).join('\n');
        replyText += `\n\n**Các câu hỏi liên quan khác tìm thấy:**\n${others}`;
      }

      return {
        text: replyText,
        images: imgs,
        inlineSvg: top.q.figureSvg || null,
        actions: [
          { label: `🖼️ Ảnh đề ${top.exam.subjectName} ${top.exam.year}`, type: 'open_gallery', examId: top.exam.id },
          { label: `📚 Giải trọn bộ ${top.exam.subjectName} ${top.exam.year}`, type: 'open_solutions', examId: top.exam.id }
        ]
      };
    }
  }

  // 8. Exam summary if subject/year matched
  if (subject || (year && year !== 'both')) {
    const matched = ALL_EXAMS.filter((e) => (!subject || e.subject === subject) && (!year || year === 'both' || e.year === year));
    if (matched.length > 0) {
      const lines = matched.map((e) => `- **${e.title}** (${e.durationMinutes} phút, Mã ${e.code}): ${e.subtitle}`);
      const imgs = matched.slice(0, 2).flatMap((e) => {
        const m = manifest[e.id];
        if (!m) return [];
        const items = [];
        if (m.overviewUrl) items.push({ url: m.overviewUrl, title: `Sơ đồ cấu trúc ${e.subjectName} ${e.year}`, examId: e.id });
        if (m.pages?.[0]) items.push({ url: m.pages[0].url, title: `${e.subjectName} ${e.year} — Trang 1`, examId: e.id, pageNum: 1 });
        return items;
      });
      return {
        text: `Mình tìm thấy **${matched.length} bộ đề chính thức** phù hợp:\n\n${lines.join('\n')}\n\nBạn muốn mình **giải chi tiết câu nào**, xem **bảng đáp án**, hay mở **ảnh đề thi A4**?`,
        images: imgs,
        actions: matched.slice(0, 2).flatMap((e) => [
          { label: `🖼️ Ảnh đề ${e.subjectName} ${e.year}`, type: 'open_gallery', examId: e.id },
          { label: `⏱️ Thi thử ${e.subjectName} ${e.year}`, type: 'open_mock', examId: e.id }
        ])
      };
    }
  }

  // Fallback helpful prompt
  return {
    text: `Mình chưa khớp chính xác câu hỏi bạn vừa nhập trong kho 8 đề thi 2025–2026.\n\nBạn hãy thử hỏi cụ thể hơn theo mẫu:\n- **Tra câu cụ thể:** *"Giải câu 4 phần 2 Toán 2026"*, *"Câu 20 Kinh tế 2026"*, *"Câu 1 phần 2 Kinh tế 2026"*, *"Câu 1 phần 2 Sử 2025"*\n- **Xem ảnh đề thi:** *"Xem hình ảnh đề Toán 2025"*, *"Ảnh đề Kinh tế 2026"*, *"Ảnh đề Ngữ văn 2026"*\n- **Tra theo chủ đề:** *"bài hạt cườm"*, *"hoàn vốn 600 triệu"*, *"Công ty Y"*, *"Những chiếc lá"*, *"Steve Jobs Việt Nam"*, *"Nghị quyết 15"*\n\n💡 *Mẹo:* Bạn cũng có thể nhấn nút **🔑 Cài đặt Gemini API** ở góc trên để hỏi đáp AI mở rộng mọi câu hỏi ngoài lề!`,
    actions: [
      { label: '🖼️ Xem Kho Ảnh Đề A4', type: 'switch_tab', tab: 'gallery' },
      { label: '📚 Duyệt Toàn Bộ Lời Giải', type: 'switch_tab', tab: 'solutions' }
    ]
  };
}

// Gọi Gemini API với ngữ cảnh RAG trích xuất từ kho 8 đề thi chính thức
export async function askGeminiWithRag(userMessage, apiKey, modelName = 'gemini-2.5-flash', context = {}) {
  const offlineDraft = await generateOfflineReply(userMessage, context);

  const ragContext = offlineDraft.text.slice(0, 4500);
  const systemInstruction = `Bạn là Gia sư AI chuyên luyện thi Tốt nghiệp THPT Quốc gia Việt Nam (chương trình GDPT 2018, các năm 2025 và 2026) cho 4 môn Toán, Ngữ văn, Giáo dục Kinh tế và Pháp luật, Lịch sử.
Hãy trả lời bằng tiếng Việt rõ ràng, chính xác, dùng LaTeX ($...$, $$...$$) cho công thức Toán.
Ưu tiên sử dụng dữ liệu đề thi chính thức đã xác minh dưới đây làm căn cứ tuyệt đối (không bịa sai đáp án chính thức của Bộ GD&ĐT):

--- DỮ LIỆU ĐỀ THI CHÍNH THỨC LIÊN QUAN ---
${ragContext}
--- HẾT DỮ LIỆU ---`;

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemInstruction }] },
      contents: [{ role: 'user', parts: [{ text: userMessage }] }],
      generationConfig: { temperature: 0.35, maxOutputTokens: 2048 }
    })
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Gemini API lỗi (${res.status}): ${errText.slice(0, 160)}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('\n') || offlineDraft.text;
  return {
    text,
    images: offlineDraft.images || [],
    inlineSvg: offlineDraft.inlineSvg || null,
    actions: offlineDraft.actions || [],
    poweredBy: `Gemini (${modelName}) + Kho đề chính thức`
  };
}
