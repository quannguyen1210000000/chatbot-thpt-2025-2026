// Script xuất tệp hình ảnh trang đề thi chuẩn A4 siêu nét (.svg) cho toàn bộ 8 đề thi 2025–2026
// Chạy bằng: node scripts/generate-svg-papers.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { ALL_EXAMS } from '../public/data/exams-index.js';
import { latexToUnicodeFallback } from '../public/js/math-render.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, '..', 'public', 'exam-images');

function xmlEsc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function cleanText(str) {
  if (!str) return '';
  return String(str)
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => latexToUnicodeFallback(t))
    .replace(/\$([^$\n]+?)\$/g, (_, t) => latexToUnicodeFallback(t))
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1');
}

function wrapLines(text, maxChars) {
  const paragraphs = cleanText(text).split('\n');
  const out = [];
  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (!words.length) continue;
    let cur = '';
    for (const w of words) {
      if ((cur + ' ' + w).trim().length > maxChars) {
        if (cur) out.push(cur);
        cur = w;
      } else {
        cur = (cur + ' ' + w).trim();
      }
    }
    if (cur) out.push(cur);
  }
  return out;
}

// Convert inner SVG element so it can be nested at (x, y, w, h)
function embedFigureSvg(rawSvg, x, y, targetW, targetH) {
  const vbMatch = rawSvg.match(/viewBox="([^"]+)"/);
  const vb = vbMatch ? vbMatch[1] : '0 0 340 240';
  const inner = rawSvg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return `<svg x="${x}" y="${y}" width="${targetW}" height="${targetH}" viewBox="${vb}">${inner}</svg>`;
}

function createPageSvg(exam, pageNum, totalPages, elements, height = 1273) {
  const W = 900;
  const H = Math.max(1273, height);
  const headerSvg = pageNum === 1 ? `
    <g font-family="'Times New Roman', Georgia, serif" fill="#111827">
      <text x="200" y="54" text-anchor="middle" font-size="15.5" font-weight="bold">BỘ GIÁO DỤC VÀ ĐÀO TẠO</text>
      <text x="200" y="76" text-anchor="middle" font-size="15.5" font-weight="bold">ĐỀ THI CHÍNH THỨC</text>
      <text x="200" y="96" text-anchor="middle" font-size="13" font-style="italic">(Đề thi có ${totalPages} trang)</text>
      <line x1="125" y1="104" x2="275" y2="104" stroke="#111827" stroke-width="1.2"/>

      <text x="615" y="54" text-anchor="middle" font-size="15.5" font-weight="bold">KỲ THI TỐT NGHIỆP TRUNG HỌC PHỔ THÔNG NĂM ${exam.year}</text>
      <text x="615" y="76" text-anchor="middle" font-size="15" font-weight="bold">Bài thi: ${xmlEsc(exam.subjectName.toUpperCase())}</text>
      <text x="615" y="96" text-anchor="middle" font-size="13" font-style="italic">Thời gian làm bài: ${exam.durationMinutes} phút, không kể thời gian phát đề</text>
      <line x1="470" y1="104" x2="760" y2="104" stroke="#111827" stroke-width="1.2"/>

      <text x="52" y="134" font-size="13.5"><tspan font-weight="bold">Họ, tên thí sinh:</tspan> .............................................................................</text>
      <text x="52" y="156" font-size="13.5"><tspan font-weight="bold">Số báo danh:</tspan> ..................................................................................</text>

      <rect x="698" y="118" width="150" height="44" rx="2" fill="#ffffff" stroke="#111827" stroke-width="1.8"/>
      <text x="773" y="145" text-anchor="middle" font-size="14.5" font-weight="bold">Mã đề thi ${xmlEsc(exam.code)}</text>

      <line x1="52" y1="176" x2="848" y2="176" stroke="#111827" stroke-width="1.2"/>
    </g>
  ` : `
    <g font-family="'Times New Roman', Georgia, serif" fill="#475569">
      <text x="52" y="40" font-size="12" font-style="italic">Kỳ thi Tốt nghiệp THPT ${exam.year} – Môn ${xmlEsc(exam.subjectName)}</text>
      <text x="848" y="40" text-anchor="end" font-size="12" font-weight="bold">Mã đề thi ${xmlEsc(exam.code)}</text>
      <line x1="52" y1="48" x2="848" y2="48" stroke="#cbd5e1" stroke-width="1"/>
    </g>
  `;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#ffffff"/>
  <rect x="18" y="18" width="${W - 36}" height="${H - 36}" fill="none" stroke="#e2e8f0" stroke-width="1"/>
  <!-- Subtle watermark -->
  <text x="${W / 2}" y="${H / 2}" text-anchor="middle" font-family="sans-serif" font-size="46" font-weight="bold" fill="#0f172a" fill-opacity="0.025" transform="rotate(-32 ${W / 2} ${H / 2})">THPT QUỐC GIA ${exam.year} • ${xmlEsc(exam.subjectName.toUpperCase())}</text>
  ${headerSvg}
  <g font-family="'Times New Roman', Georgia, serif" fill="#111827">
    ${elements.join('\n    ')}
  </g>
  <line x1="52" y1="${H - 54}" x2="848" y2="${H - 54}" stroke="#cbd5e1" stroke-width="1"/>
  <text x="52" y="${H - 34}" font-family="'Times New Roman', Georgia, serif" font-size="12" fill="#475569">${xmlEsc(exam.curriculum)} • Ngày thi: ${xmlEsc(exam.examDate)}</text>
  <text x="848" y="${H - 34}" text-anchor="end" font-family="'Times New Roman', Georgia, serif" font-size="12.5" font-weight="bold" fill="#111827">Trang ${pageNum}/${totalPages} – Mã đề thi ${xmlEsc(exam.code)}</text>
</svg>`;
}

function generateExamSvgPages(exam) {
  const passagesById = Object.fromEntries((exam.passages || []).map((p) => [p.id, p]));
  const renderedPassages = new Set();
  const blocks = [];

  for (const sec of exam.sections) {
    blocks.push({ kind: 'section', title: sec.title, instruction: sec.instruction });

    if (sec.passageId && passagesById[sec.passageId] && !renderedPassages.has(sec.passageId)) {
      renderedPassages.add(sec.passageId);
      blocks.push({ kind: 'passage', passage: passagesById[sec.passageId] });
    }

    sec.questions.forEach((q, idx) => {
      if (q.passageRef && passagesById[q.passageRef] && !renderedPassages.has(q.passageRef)) {
        renderedPassages.add(q.passageRef);
        blocks.push({ kind: 'passage', passage: passagesById[q.passageRef] });
      }
      if (sec.secondaryPassageId && idx === 6 && passagesById[sec.secondaryPassageId] && !renderedPassages.has(sec.secondaryPassageId)) {
        renderedPassages.add(sec.secondaryPassageId);
        blocks.push({ kind: 'passage', passage: passagesById[sec.secondaryPassageId] });
      }
      blocks.push({ kind: 'question', q });
      if (q.passageId && passagesById[q.passageId] && !renderedPassages.has(q.passageId)) {
        renderedPassages.add(q.passageId);
        blocks.push({ kind: 'passage', passage: passagesById[q.passageId] });
      }
    });
  }

  blocks.push({ kind: 'end' });

  // Lay out blocks onto A4 pages (900 x 1273)
  const MAX_Y = 1196;
  const pages = [];
  let curEls = [];
  let y = 204; // Page 1 starts below official header

  const pushPage = () => {
    pages.push(curEls);
    curEls = [];
    y = 74;
  };

  const ensureSpace = (needed) => {
    if (y + needed > MAX_Y && curEls.length > 0) {
      pushPage();
    }
  };

  for (const b of blocks) {
    if (b.kind === 'section') {
      ensureSpace(60);
      curEls.push(`<text x="52" y="${y}" font-size="14.5" font-weight="bold" fill="#0f172a">${xmlEsc(b.title)}</text>`);
      y += 20;
      if (b.instruction) {
        for (const ln of wrapLines(b.instruction, 96)) {
          curEls.push(`<text x="52" y="${y}" font-size="12.5" font-style="italic" fill="#334155">${xmlEsc(ln)}</text>`);
          y += 17;
        }
      }
      y += 6;
    } else if (b.kind === 'passage') {
      const p = b.passage;
      const lines = [];
      if (p.title) lines.push({ t: p.title, bold: true });
      if (p.intro) wrapLines(p.intro, 92).forEach((l) => lines.push({ t: l, italic: true }));
      (p.paragraphs || []).forEach((para) => {
        wrapLines(para, 92).forEach((l) => lines.push({ t: l }));
        lines.push({ spacer: true });
      });
      if (p.citation) lines.push({ t: p.citation, italic: true, right: true });

      // Chunk passage if very tall
      let startIdx = 0;
      while (startIdx < lines.length) {
        const avail = MAX_Y - y - 24;
        const maxLines = Math.max(8, Math.floor(avail / 18));
        const chunk = lines.slice(startIdx, startIdx + maxLines);
        const boxH = chunk.reduce((acc, item) => acc + (item.spacer ? 7 : 18), 20);
        if (y + boxH > MAX_Y && curEls.length > 0) {
          pushPage();
          continue;
        }
        curEls.push(`<rect x="52" y="${y - 4}" width="796" height="${boxH}" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>`);
        let py = y + 14;
        for (const item of chunk) {
          if (item.spacer) {
            py += 7;
          } else if (item.right) {
            curEls.push(`<text x="836" y="${py}" text-anchor="end" font-size="12" font-style="italic" fill="#334155">${xmlEsc(item.t)}</text>`);
            py += 18;
          } else {
            curEls.push(`<text x="66" y="${py}" font-size="${item.bold ? '13.5' : '12.5'}" ${item.bold ? 'font-weight="bold"' : ''} ${item.italic ? 'font-style="italic"' : ''}>${xmlEsc(item.t)}</text>`);
            py += 18;
          }
        }
        y += boxH + 10;
        startIdx += chunk.length;
        if (startIdx < lines.length) pushPage();
      }
    } else if (b.kind === 'question') {
      const q = b.q;
      const promptLines = wrapLines(`${q.label}. ${q.prompt}`, 94);
      const sourceLines = q.sourceBox ? wrapLines(q.sourceBox, 90) : [];
      const optLines = [];
      let shortGrid = false;
      if (q.type === 'mcq' && q.options) {
        shortGrid = q.options.every((o) => cleanText(o).length <= 24);
        if (!shortGrid) {
          q.options.forEach((o) => wrapLines(o, 90).forEach((l) => optLines.push(l)));
        }
      }
      const tfLines = [];
      if (q.type === 'true_false' && q.statements) {
        q.statements.forEach((st) => wrapLines(`${st.key}) ${st.text}`, 90).forEach((l) => tfLines.push(l)));
      }

      const figH = q.figureSvg ? 185 : 0;
      const tableH = q.tableData ? (q.tableData.rows.length + 1) * 24 + 10 : 0;
      const estH =
        (sourceLines.length ? sourceLines.length * 16 + 22 : 0) +
        promptLines.length * 18 +
        tableH +
        figH +
        (shortGrid ? 24 : optLines.length * 17) +
        tfLines.length * 17 +
        (q.type === 'short_answer' ? 24 : 0) +
        16;

      ensureSpace(Math.min(estH, 420));

      if (sourceLines.length) {
        const sH = sourceLines.length * 16 + 16;
        curEls.push(`<rect x="56" y="${y - 4}" width="788" height="${sH}" rx="3" fill="#fffbeb" stroke="#d97706" stroke-width="0.9"/>`);
        let sy = y + 12;
        for (const sl of sourceLines) {
          curEls.push(`<text x="68" y="${sy}" font-size="12" font-style="italic">${xmlEsc(sl)}</text>`);
          sy += 16;
        }
        y += sH + 8;
      }

      promptLines.forEach((ln, idx) => {
        if (idx === 0) {
          const prefix = `${q.label}.`;
          const rest = ln.startsWith(prefix) ? ln.slice(prefix.length) : ln;
          curEls.push(`<text x="52" y="${y}" font-size="13.5"><tspan font-weight="bold">${xmlEsc(prefix)}</tspan>${xmlEsc(rest)}</text>`);
        } else {
          curEls.push(`<text x="52" y="${y}" font-size="13.5">${xmlEsc(ln)}</text>`);
        }
        y += 18;
      });

      if (q.tableData) {
        const cols = q.tableData.headers.length;
        const colW = Math.floor(780 / cols);
        const rowsAll = [q.tableData.headers, ...q.tableData.rows];
        rowsAll.forEach((row, rIdx) => {
          row.forEach((cell, cIdx) => {
            const cx = 56 + cIdx * colW;
            curEls.push(`<rect x="${cx}" y="${y - 2}" width="${colW}" height="22" fill="${rIdx === 0 ? '#f1f5f9' : '#ffffff'}" stroke="#64748b" stroke-width="0.8"/>`);
            curEls.push(`<text x="${cx + colW / 2}" y="${y + 13}" text-anchor="middle" font-size="11.5" ${rIdx === 0 ? 'font-weight="bold"' : ''}>${xmlEsc(cell)}</text>`);
          });
          y += 22;
        });
        y += 8;
      }

      if (q.figureSvg) {
        if (y + 185 > MAX_Y) pushPage();
        curEls.push(embedFigureSvg(q.figureSvg, 255, y - 4, 390, 178));
        y += 184;
      }

      if (q.type === 'mcq' && q.options) {
        if (shortGrid) {
          const colW = 195;
          q.options.forEach((opt, i) => {
            curEls.push(`<text x="${62 + i * colW}" y="${y + 2}" font-size="13">${xmlEsc(cleanText(opt))}</text>`);
          });
          y += 22;
        } else {
          for (const ol of optLines) {
            if (y > MAX_Y) pushPage();
            curEls.push(`<text x="64" y="${y}" font-size="13">${xmlEsc(ol)}</text>`);
            y += 17;
          }
        }
      } else if (q.type === 'true_false') {
        for (const tl of tfLines) {
          if (y > MAX_Y) pushPage();
          curEls.push(`<text x="64" y="${y}" font-size="13">${xmlEsc(tl)}</text>`);
          y += 17;
        }
      } else if (q.type === 'short_answer') {
        curEls.push(`<text x="64" y="${y + 4}" font-size="13" font-style="italic" fill="#475569">Đáp số: ............................</text>`);
        y += 22;
      }

      y += 10;
    } else if (b.kind === 'end') {
      ensureSpace(48);
      curEls.push(`<text x="450" y="${y + 10}" text-anchor="middle" font-size="13.5" font-weight="bold">---------------- HẾT ----------------</text>`);
      curEls.push(`<text x="450" y="${y + 30}" text-anchor="middle" font-size="12" font-style="italic" fill="#475569">- Thí sinh không được sử dụng tài liệu. Giám thị không giải thích gì thêm.</text>`);
    }
  }

  if (curEls.length > 0) pages.push(curEls);

  return pages.map((els, idx) => createPageSvg(exam, idx + 1, pages.length, els));
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const manifest = {};
  let totalFiles = 0;

  for (const exam of ALL_EXAMS) {
    const examDir = path.join(OUT_DIR, exam.id);
    fs.mkdirSync(examDir, { recursive: true });

    const pageSvgs = generateExamSvgPages(exam);
    const pageEntries = [];

    pageSvgs.forEach((svgStr, idx) => {
      const pageNum = idx + 1;
      const filename = `page-${pageNum}.svg`;
      fs.writeFileSync(path.join(examDir, filename), svgStr, 'utf8');
      pageEntries.push({
        pageNum,
        title: `Trang ${pageNum}/${pageSvgs.length}`,
        url: `exam-images/${exam.id}/${filename}`
      });
      totalFiles++;
    });

    // Export overview diagram as standalone SVG too
    let overviewUrl = null;
    if (exam.overviewDiagramSvg) {
      fs.writeFileSync(path.join(examDir, 'overview.svg'), exam.overviewDiagramSvg, 'utf8');
      overviewUrl = `exam-images/${exam.id}/overview.svg`;
      totalFiles++;
    }

    // Export individual math/question figures
    const figures = [];
    for (const sec of exam.sections) {
      for (const q of sec.questions) {
        if (q.figureSvg) {
          const figName = `fig-${q.id}.svg`;
          fs.writeFileSync(path.join(examDir, figName), q.figureSvg, 'utf8');
          figures.push({
            questionId: q.id,
            label: q.label,
            caption: q.figureCaption || q.label,
            url: `exam-images/${exam.id}/${figName}`
          });
          totalFiles++;
        }
      }
    }

    manifest[exam.id] = {
      examId: exam.id,
      title: exam.title,
      totalPages: pageEntries.length,
      pages: pageEntries,
      overviewUrl,
      figures
    };
  }

  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  console.log(`Đã xuất thành công ${totalFiles} tệp hình ảnh đề thi & hình vẽ minh họa vào public/exam-images/`);
}

main();
