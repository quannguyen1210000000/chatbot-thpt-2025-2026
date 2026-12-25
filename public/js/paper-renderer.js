// Bộ dựng giao diện trang Đề thi chính thức chuẩn Bộ GD&ĐT (khổ A4 siêu nét) + Xuất ảnh PNG/SVG
import { renderInlineMath, escapeHtml } from './math-render.js';

function renderPassageBox(passage) {
  if (!passage) return '';
  const cls = passage.boxStyle === 'ad'
    ? 'paper-box paper-box-ad'
    : passage.boxStyle === 'leaflet'
      ? 'paper-box paper-box-leaflet'
      : passage.isPoem
        ? 'paper-box paper-box-poem'
        : 'paper-box';

  return `
    <div class="${cls}">
      ${passage.title ? `<div class="paper-box-title">${escapeHtml(passage.title)}</div>` : ''}
      ${passage.intro ? `<p class="paper-box-intro">${escapeHtml(passage.intro)}</p>` : ''}
      ${(passage.paragraphs || []).map((p) => `<p class="paper-box-para">${escapeHtml(p)}</p>`).join('')}
      ${(passage.footnotes || []).length ? `<div class="paper-footnotes">${passage.footnotes.map((f) => `<div>${escapeHtml(f)}</div>`).join('')}</div>` : ''}
      ${passage.citation ? `<div class="paper-citation">${escapeHtml(passage.citation)}</div>` : ''}
    </div>
  `;
}

function renderTable(tableData) {
  if (!tableData) return '';
  return `
    <table class="paper-table">
      <thead>
        <tr>${tableData.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
      </thead>
      <tbody>
        ${tableData.rows.map((row) => `<tr>${row.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}
      </tbody>
    </table>
  `;
}

function renderQuestionBlock(q, showAnswers) {
  let inner = '';

  if (q.sourceBox) {
    inner += `<div class="paper-source-box">${escapeHtml(q.sourceBox).replace(/\n/g, '<br/>')}</div>`;
  }

  inner += `
    <div class="paper-q-prompt">
      <strong>${escapeHtml(q.label)}.</strong> ${renderInlineMath(q.prompt)}
    </div>
  `;

  if (q.tableData) {
    inner += renderTable(q.tableData);
  }

  if (q.figureSvg) {
    inner += `
      <div class="paper-figure-wrap" data-zoom-svg="true" title="Nhấn để phóng to hình vẽ chi tiết">
        ${q.figureSvg}
        ${q.figureCaption ? `<div class="paper-figure-caption">${escapeHtml(q.figureCaption)}</div>` : ''}
      </div>
    `;
  }

  if (q.type === 'mcq' && q.options) {
    const shortOpts = q.options.every((o) => o.length < 34);
    inner += `
      <div class="paper-options ${shortOpts ? 'grid-4' : 'grid-2'}">
        ${q.options.map((opt) => {
          const letter = opt.trim().charAt(0);
          const isCorrect = showAnswers && letter === q.answer;
          return `<div class="paper-opt ${isCorrect ? 'is-correct-mark' : ''}">${renderInlineMath(opt)}</div>`;
        }).join('')}
      </div>
    `;
  } else if (q.type === 'true_false' && q.statements) {
    inner += `
      <div class="paper-tf-list">
        ${q.statements.map((st) => `
          <div class="paper-tf-row">
            <span class="paper-tf-key">${escapeHtml(st.key)})</span>
            <span class="paper-tf-text">${renderInlineMath(st.text)}</span>
            ${showAnswers ? `<span class="paper-tf-badge ${st.answer ? 'is-true' : 'is-false'}">${st.answer ? 'ĐÚNG' : 'SAI'}</span>` : ''}
          </div>
        `).join('')}
      </div>
    `;
  } else if (q.type === 'short_answer') {
    inner += `
      <div class="paper-short-answer-line">
        <span>Trả lời:</span>
        <span class="paper-answer-box">${showAnswers ? escapeHtml(q.answer) : '...................'}</span>
      </div>
    `;
  } else if (q.type === 'essay' && showAnswers && q.answerText) {
    inner += `<div class="paper-essay-key"><strong>Gợi ý đáp án:</strong> ${escapeHtml(q.answerText)}</div>`;
  }

  return `<div class="paper-question" data-qid="${q.id}">${inner}</div>`;
}

// Chia nội dung đề thành từng trang A4 hợp lý giống đề thi thật của Bộ GD&ĐT
export function buildExamPages(exam, { showAnswers = false } = {}) {
  const passagesById = Object.fromEntries((exam.passages || []).map((p) => [p.id, p]));
  const pages = [];

  if (exam.subject === 'van') {
    // Ngữ văn: 2 trang chuẩn Bộ GD&ĐT (Trang 1: Đọc hiểu; Trang 2: Phần Viết)
    const sec1 = exam.sections[0];
    const sec2 = exam.sections[1];
    const p1Html = `
      <div class="paper-section-title">${escapeHtml(sec1.title)}</div>
      <div class="paper-section-inst">${escapeHtml(sec1.instruction)}</div>
      ${renderPassageBox(passagesById[sec1.passageId])}
      ${sec1.questions.map((q) => renderQuestionBlock(q, showAnswers)).join('')}
    `;
    const poemPassage = sec2.questions.find((q) => q.passageId)?.passageId;
    const p2Html = `
      <div class="paper-section-title">${escapeHtml(sec2.title)}</div>
      <div class="paper-section-inst">${escapeHtml(sec2.instruction)}</div>
      ${sec2.questions.map((q) => {
        const extra = q.passageId && passagesById[q.passageId] ? renderPassageBox(passagesById[q.passageId]) : '';
        return renderQuestionBlock(q, showAnswers) + extra;
      }).join('')}
      <div class="paper-end-mark">---------------- HẾT ----------------</div>
      <div class="paper-note-end"><em>- Thí sinh không được sử dụng tài liệu. Giám thị không giải thích gì thêm.</em></div>
    `;
    pages.push({ pageNum: 1, label: 'Trang 1 – Đọc hiểu', bodyHtml: p1Html });
    pages.push({ pageNum: 2, label: 'Trang 2 – Phần Viết', bodyHtml: p2Html });
    return pages;
  }

  if (exam.subject === 'toan') {
    // Toán: 4 trang chuẩn (T1: P.I Câu 1–6; T2: P.I Câu 7–12; T3: P.II 4 câu Đ/S; T4: P.III 6 câu TLN)
    const [s1, s2, s3] = exam.sections;
    pages.push({
      pageNum: 1,
      label: 'Trang 1 – Phần I (Câu 1–6)',
      bodyHtml: `
        <div class="paper-section-title">${escapeHtml(s1.title)}</div>
        <div class="paper-section-inst">${escapeHtml(s1.instruction)}</div>
        ${s1.questions.slice(0, 6).map((q) => renderQuestionBlock(q, showAnswers)).join('')}
      `
    });
    pages.push({
      pageNum: 2,
      label: 'Trang 2 – Phần I (Câu 7–12)',
      bodyHtml: s1.questions.slice(6).map((q) => renderQuestionBlock(q, showAnswers)).join('')
    });
    pages.push({
      pageNum: 3,
      label: 'Trang 3 – Phần II (4 câu Đúng/Sai)',
      bodyHtml: `
        <div class="paper-section-title">${escapeHtml(s2.title)}</div>
        <div class="paper-section-inst">${escapeHtml(s2.instruction)}</div>
        ${s2.questions.map((q) => renderQuestionBlock(q, showAnswers)).join('')}
      `
    });
    pages.push({
      pageNum: 4,
      label: 'Trang 4 – Phần III (6 câu Trả lời ngắn)',
      bodyHtml: `
        <div class="paper-section-title">${escapeHtml(s3.title)}</div>
        <div class="paper-section-inst">${escapeHtml(s3.instruction)}</div>
        ${s3.questions.map((q) => renderQuestionBlock(q, showAnswers)).join('')}
        <div class="paper-end-mark">---------------- HẾT ----------------</div>
        <div class="paper-note-end"><em>- Thí sinh không được sử dụng tài liệu. Giám thị không giải thích gì thêm.</em></div>
      `
    });
    return pages;
  }

  if (exam.subject === 'su' || exam.subject === 'ktpl') {
    // Lịch sử & GDKT&PL: 4 trang chuẩn (T1: Câu 1–12; T2: Câu 13–24; T3: P.II Câu 1–2; T4: P.II Câu 3–4)
    const [s1, s2] = exam.sections;
    const renderedPassages = new Set();
    const renderQList = (qs) => qs.map((q) => {
      let pre = '';
      if (q.passageRef && passagesById[q.passageRef] && !renderedPassages.has(q.passageRef)) {
        renderedPassages.add(q.passageRef);
        pre = renderPassageBox(passagesById[q.passageRef]);
      }
      return pre + renderQuestionBlock(q, showAnswers);
    }).join('');

    pages.push({
      pageNum: 1,
      label: 'Trang 1 – Phần I (Câu 1–12)',
      bodyHtml: `
        <div class="paper-section-title">${escapeHtml(s1.title)}</div>
        <div class="paper-section-inst">${escapeHtml(s1.instruction)}</div>
        ${renderQList(s1.questions.slice(0, 12))}
      `
    });
    pages.push({
      pageNum: 2,
      label: 'Trang 2 – Phần I (Câu 13–24)',
      bodyHtml: renderQList(s1.questions.slice(12))
    });
    pages.push({
      pageNum: 3,
      label: 'Trang 3 – Phần II (Đúng/Sai Câu 1–2)',
      bodyHtml: `
        <div class="paper-section-title">${escapeHtml(s2.title)}</div>
        <div class="paper-section-inst">${escapeHtml(s2.instruction)}</div>
        ${s2.questions.slice(0, 2).map((q) => renderQuestionBlock(q, showAnswers)).join('')}
      `
    });
    pages.push({
      pageNum: 4,
      label: 'Trang 4 – Phần II (Đúng/Sai Câu 3–4)',
      bodyHtml: `
        ${s2.questions.slice(2).map((q) => renderQuestionBlock(q, showAnswers)).join('')}
        <div class="paper-end-mark">---------------- HẾT ----------------</div>
        <div class="paper-note-end"><em>- Thí sinh không được sử dụng tài liệu. Giám thị không giải thích gì thêm.</em></div>
      `
    });
    return pages;
  }

  // Tiếng Anh: 4 trang chuẩn (gộp 5 sections khéo léo theo trang)
  const secs = exam.sections;
  const renderSec = (sec) => {
    let html = `<div class="paper-section-title">${escapeHtml(sec.title)}</div>`;
    if (sec.passageId && passagesById[sec.passageId]) {
      html += renderPassageBox(passagesById[sec.passageId]);
    }
    if (sec.secondaryPassageId && passagesById[sec.secondaryPassageId]) {
      const splitIdx = exam.year === 2025 ? 6 : 6;
      html += sec.questions.slice(0, splitIdx).map((q) => renderQuestionBlock(q, showAnswers)).join('');
      html += renderPassageBox(passagesById[sec.secondaryPassageId]);
      html += sec.questions.slice(splitIdx).map((q) => renderQuestionBlock(q, showAnswers)).join('');
    } else {
      html += sec.questions.map((q) => renderQuestionBlock(q, showAnswers)).join('');
    }
    return html;
  };

  pages.push({ pageNum: 1, label: 'Trang 1 – Phần 1 & 2', bodyHtml: renderSec(secs[0]) + renderSec(secs[1]) });
  pages.push({ pageNum: 2, label: 'Trang 2 – Phần 3', bodyHtml: renderSec(secs[2]) });
  pages.push({ pageNum: 3, label: 'Trang 3 – Phần 4', bodyHtml: renderSec(secs[3]) });
  pages.push({
    pageNum: 4,
    label: 'Trang 4 – Phần 5 (Hết)',
    bodyHtml: renderSec(secs[4]) + `<div class="paper-end-mark">---------------- THE END ----------------</div>`
  });

  return pages;
}

export function renderOfficialA4Sheet(exam, pageObj, totalPages) {
  const isFirst = pageObj.pageNum === 1;
  const headerHtml = isFirst ? `
    <div class="moet-header">
      <div class="moet-left">
        <div class="moet-ministry">BỘ GIÁO DỤC VÀ ĐÀO TẠO</div>
        <div class="moet-official">ĐỀ THI CHÍNH THỨC</div>
        <div class="moet-sub">(Đề thi có ${totalPages} trang)</div>
      </div>
      <div class="moet-right">
        <div class="moet-exam-name">KỲ THI TỐT NGHIỆP TRUNG HỌC PHỔ THÔNG NĂM ${exam.year}</div>
        <div class="moet-subject">Bài thi: ${exam.subjectName.toUpperCase()}</div>
        <div class="moet-time">Thời gian làm bài: ${exam.durationMinutes} phút, không kể thời gian phát đề</div>
      </div>
    </div>
    <div class="moet-student-bar">
      <div class="moet-student-info">
        <div><strong>Họ, tên thí sinh:</strong> ...........................................................................</div>
        <div><strong>Số báo danh:</strong> .................................................................................</div>
      </div>
      <div class="moet-code-box">Mã đề thi ${escapeHtml(exam.code)}</div>
    </div>
    <hr class="moet-divider"/>
  ` : '';

  return `
    <article class="a4-paper-sheet" data-exam-id="${exam.id}" data-page="${pageObj.pageNum}">
      ${headerHtml}
      <div class="a4-paper-body">
        ${pageObj.bodyHtml}
      </div>
      <footer class="a4-paper-footer">
        <span>Kỳ thi Tốt nghiệp THPT ${exam.year} • ${exam.curriculum}</span>
        <span><strong>Trang ${pageObj.pageNum}/${totalPages}</strong> – Mã đề thi ${escapeHtml(exam.code)}</span>
      </footer>
    </article>
  `;
}

// Chuyển đổi ảnh SVG trang đề thi thành PNG độ phân giải cao (2x Retina) để tải về máy
export async function downloadSvgAsPng(svgUrlOrString, filename, scale = 2) {
  let svgText = svgUrlOrString;
  if (!svgText.trim().startsWith('<svg')) {
    const res = await fetch(svgUrlOrString);
    svgText = await res.text();
  }
  const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = (img.width || 900) * scale;
      canvas.height = (img.height || 1273) * scale;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);

      canvas.toBlob((pngBlob) => {
        if (!pngBlob) return reject(new Error('Không xuất được PNG'));
        const a = document.createElement('a');
        a.href = URL.createObjectURL(pngBlob);
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
        resolve();
      }, 'image/png');
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}
