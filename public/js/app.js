// Bộ điều phối giao diện chính: Chatbot AI • Kho Ảnh Đề A4 Siêu Nét • Giải Chi Tiết • Phòng Thi Thử
import { ALL_EXAMS, SUBJECT_META, getExamById, getExamStats } from '../data/exams-index.js';
import { renderRichText, renderInlineMath, escapeHtml } from './math-render.js';
import { buildExamPages, renderOfficialA4Sheet, downloadSvgAsPng } from './paper-renderer.js';
import { generateOfflineReply, askGeminiWithRag, loadImageManifest } from './chatbot-engine.js';
import { MockExamController } from './mock-exam.js';

const state = {
  activeTab: 'chat', // chat | gallery | solutions | mock
  selectedExamId: 'toan-2026',
  galleryMode: 'a4-html', // a4-html | svg-pages | figures
  galleryShowAnswers: false,
  galleryZoom: 100,
  galleryPageIndex: 0,
  solutionFilterSubject: 'all',
  solutionFilterYear: 'all',
  solutionSearch: '',
  theme: localStorage.getItem('thpt_theme') || 'light',
  geminiKey: localStorage.getItem('thpt_gemini_key') || '',
  geminiModel: localStorage.getItem('thpt_gemini_model') || 'gemini-2.5-flash',
  manifest: {}
};

const QUICK_PROMPTS = [
  '🖼️ Xem hình ảnh đề Kinh tế 2026',
  '⚖️ Giải câu 20 Kinh tế 2026 (hoàn vốn 600tr)',
  '⚖️ Giải câu 1 phần 2 Kinh tế 2026 (Công ty Y)',
  '⚖️ So sánh đề Kinh tế 2025 và 2026',
  '📐 Giải câu 3 phần 3 Toán 2026 (hạt cườm)',
  '📐 Giải câu 4 phần 2 Toán 2026 (Drone Oxyz)',
  '📖 Phân tích bài thơ Những chiếc lá Văn 2026',
  '🏛️ Bảng đáp án Lịch sử 2026'
];

let mockController = null;

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) btn.textContent = state.theme === 'dark' ? '☀️ Sáng' : '🌙 Tối';
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2600);
}

// ==================== LIGHTBOX PHÓNG TO ẢNH ĐỀ & HÌNH VẼ ====================
let lightboxCurrentUrl = null;
let lightboxCurrentTitle = '';
let lightboxCurrentSvgMarkup = null;
let lightboxZoom = 100;

function openLightbox({ url = null, svgMarkup = null, title = 'Xem chi tiết' }) {
  lightboxCurrentUrl = url;
  lightboxCurrentSvgMarkup = svgMarkup;
  lightboxCurrentTitle = title;
  lightboxZoom = 100;

  const modal = document.getElementById('lightbox-modal');
  const stage = document.getElementById('lightbox-stage');
  const titleEl = document.getElementById('lightbox-title');
  const zoomLbl = document.getElementById('lightbox-zoom-val');

  titleEl.textContent = title;
  zoomLbl.textContent = '100%';

  if (url) {
    stage.innerHTML = `<img src="${url}" alt="${escapeHtml(title)}" class="lightbox-img" id="lightbox-media"/>`;
  } else if (svgMarkup) {
    stage.innerHTML = `<div class="lightbox-svg-wrap" id="lightbox-media">${svgMarkup}</div>`;
  }
  modal.classList.add('open');
}

function updateLightboxZoom(delta) {
  lightboxZoom = Math.min(260, Math.max(50, lightboxZoom + delta));
  const media = document.getElementById('lightbox-media');
  const lbl = document.getElementById('lightbox-zoom-val');
  if (media) media.style.transform = `scale(${lightboxZoom / 100})`;
  if (lbl) lbl.textContent = `${lightboxZoom}%`;
}

// ==================== CHUYỂN TAB ====================
function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll('.nav-tab').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-panel').forEach((p) => {
    p.classList.toggle('active', p.id === `panel-${tabName}`);
  });

  if (tabName === 'gallery') renderGalleryView();
  if (tabName === 'solutions') renderSolutionsView();
  if (tabName === 'mock') renderMockSelectorAndExam();
}

// ==================== TAB 1: CHATBOT AI ====================
function appendChatMessage(role, payload) {
  const list = document.getElementById('chat-messages');
  const wrap = document.createElement('div');
  wrap.className = `chat-msg ${role}`;

  const avatar = role === 'user' ? '🎓' : '🤖';
  const sender = role === 'user' ? 'Bạn' : (payload.poweredBy ? `Trợ lý THPT AI • ${payload.poweredBy}` : 'Trợ lý THPT AI (Offline siêu tốc)');

  let imagesHtml = '';
  if (payload.images && payload.images.length) {
    imagesHtml = `
      <div class="chat-img-grid">
        ${payload.images.map((im) => `
          <div class="chat-img-card" data-open-lightbox-url="${im.url}" data-open-lightbox-title="${escapeHtml(im.title)}">
            <img src="${im.url}" alt="${escapeHtml(im.title)}" loading="lazy"/>
            <div class="chat-img-cap">${escapeHtml(im.title)}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  let inlineSvgHtml = '';
  if (payload.inlineSvg && (!payload.images || !payload.images.length)) {
    inlineSvgHtml = `<div class="chat-inline-fig" data-zoom-svg="true">${payload.inlineSvg}</div>`;
  }

  let actionsHtml = '';
  if (payload.actions && payload.actions.length) {
    actionsHtml = `
      <div class="chat-actions">
        ${payload.actions.map((ac) => `
          <button type="button" class="btn btn-xs btn-outline chat-action-btn"
            data-act-type="${ac.type}"
            data-act-tab="${ac.tab || ''}"
            data-act-exam="${ac.examId || ''}">
            ${escapeHtml(ac.label)}
          </button>
        `).join('')}
      </div>
    `;
  }

  wrap.innerHTML = `
    <div class="chat-avatar">${avatar}</div>
    <div class="chat-bubble">
      <div class="chat-sender">${escapeHtml(sender)}</div>
      <div class="chat-text">${role === 'user' ? escapeHtml(payload.text) : renderRichText(payload.text)}</div>
      ${inlineSvgHtml}
      ${imagesHtml}
      ${actionsHtml}
    </div>
  `;

  list.appendChild(wrap);
  list.scrollTop = list.scrollHeight;

  // Bind clickable cards & action buttons
  wrap.querySelectorAll('[data-open-lightbox-url]').forEach((card) => {
    card.addEventListener('click', () => {
      openLightbox({ url: card.dataset.openLightboxUrl, title: card.dataset.openLightboxTitle });
    });
  });

  wrap.querySelectorAll('.chat-action-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = btn.dataset.actType;
      if (t === 'switch_tab') switchTab(btn.dataset.actTab);
      if (t === 'open_gallery') {
        state.selectedExamId = btn.dataset.actExam;
        state.galleryPageIndex = 0;
        switchTab('gallery');
      }
      if (t === 'open_solutions') {
        state.selectedExamId = btn.dataset.actExam;
        switchTab('solutions');
      }
      if (t === 'open_mock') {
        state.selectedExamId = btn.dataset.actExam;
        switchTab('mock');
        mockController.startExam(state.selectedExamId);
      }
    });
  });
}

async function handleChatSend(textOverride = null) {
  const input = document.getElementById('chat-input');
  const msg = (textOverride ?? input.value).trim();
  if (!msg) return;
  if (!textOverride) input.value = '';

  appendChatMessage('user', { text: msg });

  const list = document.getElementById('chat-messages');
  const typing = document.createElement('div');
  typing.className = 'chat-msg bot typing-row';
  typing.innerHTML = `<div class="chat-avatar">🤖</div><div class="chat-bubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
  list.appendChild(typing);
  list.scrollTop = list.scrollHeight;

  const ctxSelect = document.getElementById('chat-context-exam');
  const ctxExam = ctxSelect?.value ? getExamById(ctxSelect.value) : null;
  const ctx = ctxExam ? { preferredSubject: ctxExam.subject, preferredYear: ctxExam.year } : {};

  try {
    let reply;
    if (state.geminiKey) {
      try {
        reply = await askGeminiWithRag(msg, state.geminiKey, state.geminiModel, ctx);
      } catch (apiErr) {
        reply = await generateOfflineReply(msg, ctx);
        reply.text = `> ⚠️ *Gemini API tạm gián đoạn (${apiErr.message}), đã tự động trả lời từ kho dữ liệu chính thức offline:*\n\n` + reply.text;
      }
    } else {
      reply = await generateOfflineReply(msg, ctx);
    }
    typing.remove();
    appendChatMessage('bot', reply);
  } catch (err) {
    typing.remove();
    appendChatMessage('bot', { text: `Đã xảy ra lỗi khi xử lý: ${err.message}` });
  }
}

function initChat() {
  const chipsEl = document.getElementById('quick-prompts');
  chipsEl.innerHTML = QUICK_PROMPTS.map((q) => `<button type="button" class="prompt-chip">${escapeHtml(q)}</button>`).join('');
  chipsEl.querySelectorAll('.prompt-chip').forEach((btn) => {
    btn.addEventListener('click', () => handleChatSend(btn.textContent.replace(/^[^\s]+\s/, '')));
  });

  const ctxSel = document.getElementById('chat-context-exam');
  ctxSel.innerHTML = `<option value="">🔍 Tự động nhận diện tất cả 8 đề (2025–2026)</option>` +
    ALL_EXAMS.map((e) => `<option value="${e.id}">${SUBJECT_META[e.subject].icon} ${e.subjectName} ${e.year} (Mã ${e.code})</option>`).join('');

  const sendBtn = document.getElementById('chat-send-btn');
  const input = document.getElementById('chat-input');
  sendBtn.addEventListener('click', () => handleChatSend());
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleChatSend();
    }
  });

  // Welcome message
  const stats = getExamStats();
  appendChatMessage('bot', {
    text: `Chào mừng bạn đến với **Chatbot Đề Thi THPT Quốc Gia 2025 – 2026**! 🎓\n\nHệ thống đã tích hợp trọn bộ **${stats.totalExams} đề chính thức** (**Toán học, Ngữ văn, Giáo dục Kinh tế & Pháp luật, Lịch sử** năm **2025 & 2026**) với **${stats.totalQuestions} câu hỏi có lời giải chi tiết từng bước**, **${stats.totalFigures} hình vẽ đồ thị/không gian/sơ đồ SVG** và bộ **ảnh đề thi chuẩn Bộ GD&ĐT siêu nét**.\n\n👉 Hãy nhấn thử một gợi ý bên trên hoặc gõ câu hỏi bất kỳ (ví dụ: *"Xem ảnh đề Kinh tế 2026"*, *"Giải câu 20 Kinh tế 2026"*, *"Giải câu 3 phần 3 Toán 2026"*, *"Văn mẫu Những chiếc lá"*).`,
    images: [
      { url: 'exam-images/toan-2026/page-1.svg', title: 'Đề Toán 2026 (Trang 1)', examId: 'toan-2026' },
      { url: 'exam-images/van-2026/page-1.svg', title: 'Đề Ngữ văn 2026 (Trang 1)', examId: 'van-2026' },
      { url: 'exam-images/ktpl-2026/page-1.svg', title: 'Đề Kinh tế & PL 2026 (Trang 1)', examId: 'ktpl-2026' },
      { url: 'exam-images/su-2026/page-1.svg', title: 'Đề Lịch sử 2026 (Trang 1)', examId: 'su-2026' }
    ],
    actions: [
      { label: '🖼️ Kho Ảnh Đề Thi A4', type: 'switch_tab', tab: 'gallery' },
      { label: `📚 Giải Chi Tiết ${stats.totalQuestions} Câu`, type: 'switch_tab', tab: 'solutions' },
      { label: '⏱️ Thi Thử Chấm Điểm Ngay', type: 'switch_tab', tab: 'mock' }
    ]
  });
}

// ==================== TAB 2: KHO ẢNH ĐỀ THI A4 SIÊU NÉT ====================
function renderGalleryView() {
  const exam = getExamById(state.selectedExamId) || ALL_EXAMS[0];
  const m = state.manifest[exam.id] || { pages: [], figures: [] };

  // Render 8 exam selector pills
  const selectorEl = document.getElementById('gallery-exam-pills');
  selectorEl.innerHTML = ALL_EXAMS.map((e) => {
    const meta = SUBJECT_META[e.subject];
    return `
      <button type="button" class="exam-pill ${e.id === exam.id ? 'active' : ''}" data-gal-exam="${e.id}">
        <span>${meta.icon}</span>
        <span>${meta.shortName} ${e.year}</span>
      </button>
    `;
  }).join('');
  selectorEl.querySelectorAll('[data-gal-exam]').forEach((b) => {
    b.addEventListener('click', () => {
      state.selectedExamId = b.dataset.galExam;
      state.galleryPageIndex = 0;
      renderGalleryView();
    });
  });

  // Update toolbar states
  document.querySelectorAll('[data-gal-mode]').forEach((b) => {
    b.classList.toggle('active', b.dataset.galMode === state.galleryMode);
  });
  const ansToggle = document.getElementById('gallery-toggle-ans');
  if (ansToggle) ansToggle.checked = state.galleryShowAnswers;
  const zoomLabel = document.getElementById('gallery-zoom-label');
  if (zoomLabel) zoomLabel.textContent = `${state.galleryZoom}%`;

  const stage = document.getElementById('gallery-stage');
  const thumbs = document.getElementById('gallery-thumbs');

  if (state.galleryMode === 'a4-html') {
    const pages = buildExamPages(exam, { showAnswers: state.galleryShowAnswers });
    if (state.galleryPageIndex >= pages.length) state.galleryPageIndex = 0;

    thumbs.innerHTML = pages.map((pg, idx) => `
      <button type="button" class="thumb-btn ${idx === state.galleryPageIndex ? 'active' : ''}" data-pg-idx="${idx}">
        <span class="thumb-num">Trang ${pg.pageNum}</span>
        <span class="thumb-lbl">${escapeHtml(pg.label.replace(/^Trang \d+\s*–\s*/, ''))}</span>
      </button>
    `).join('');

    thumbs.querySelectorAll('[data-pg-idx]').forEach((b) => {
      b.addEventListener('click', () => {
        state.galleryPageIndex = Number(b.dataset.pgIdx);
        renderGalleryView();
      });
    });

    const curPage = pages[state.galleryPageIndex];
    const matchingSvgPage = m.pages?.[state.galleryPageIndex]?.url || m.pages?.[0]?.url;

    stage.innerHTML = `
      <div class="gallery-sheet-meta">
        <div>
          <strong>${escapeHtml(exam.title)}</strong>
          <span class="meta-badge">Ngày thi: ${exam.examDate}</span>
          <span class="meta-badge">${pages.length} trang chuẩn A4</span>
        </div>
        <div class="gallery-sheet-btns">
          ${matchingSvgPage ? `<button type="button" class="btn btn-xs btn-outline" id="btn-dl-png-page">⬇️ Tải Ảnh PNG Siêu Nét (2x)</button>` : ''}
          <button type="button" class="btn btn-xs btn-outline" id="btn-print-a4">🖨️ In / Xuất PDF</button>
          <button type="button" class="btn btn-xs btn-primary" id="btn-gal-to-sol">📚 Xem Lời Giải Đề Này</button>
        </div>
      </div>
      <div class="a4-zoom-container" style="--zoom: ${state.galleryZoom / 100}">
        ${renderOfficialA4Sheet(exam, curPage, pages.length)}
      </div>
      <div class="gallery-pager">
        <button type="button" class="btn btn-sm btn-ghost" id="gal-prev" ${state.galleryPageIndex === 0 ? 'disabled' : ''}>⬅️ Trang trước</button>
        <span>Trang ${curPage.pageNum} / ${pages.length}</span>
        <button type="button" class="btn btn-sm btn-ghost" id="gal-next" ${state.galleryPageIndex === pages.length - 1 ? 'disabled' : ''}>Trang sau ➡️</button>
      </div>
    `;

    stage.querySelector('#gal-prev')?.addEventListener('click', () => {
      state.galleryPageIndex = Math.max(0, state.galleryPageIndex - 1);
      renderGalleryView();
    });
    stage.querySelector('#gal-next')?.addEventListener('click', () => {
      state.galleryPageIndex = Math.min(pages.length - 1, state.galleryPageIndex + 1);
      renderGalleryView();
    });
    stage.querySelector('#btn-print-a4')?.addEventListener('click', () => window.print());
    stage.querySelector('#btn-gal-to-sol')?.addEventListener('click', () => switchTab('solutions'));
    stage.querySelector('#btn-dl-png-page')?.addEventListener('click', async () => {
      try {
        await downloadSvgAsPng(matchingSvgPage, `${exam.id}-trang-${curPage.pageNum}.png`, 2);
        showToast(`Đã tải ảnh PNG siêu nét: ${exam.id}-trang-${curPage.pageNum}.png`);
      } catch (e) {
        showToast('Lỗi xuất ảnh PNG: ' + e.message);
      }
    });
  } else if (state.galleryMode === 'svg-pages') {
    const svgPages = m.pages || [];
    thumbs.innerHTML = `<div class="thumb-info">Tổng cộng ${svgPages.length} tệp ảnh trang đề thi lưu tại <code>public/exam-images/${exam.id}/</code></div>`;
    stage.innerHTML = `
      <div class="svg-gallery-grid">
        ${svgPages.map((pg) => `
          <div class="svg-page-card">
            <div class="svg-page-preview" data-lb-url="${pg.url}" data-lb-title="${escapeHtml(exam.title + ' — ' + pg.title)}">
              <img src="${pg.url}" alt="${escapeHtml(pg.title)}" loading="lazy"/>
              <div class="svg-hover-badge">🔍 Nhấn để phóng to siêu nét</div>
            </div>
            <div class="svg-page-foot">
              <strong>${escapeHtml(pg.title)}</strong>
              <div class="svg-foot-btns">
                <button type="button" class="btn btn-xs btn-outline dl-svg-png-btn" data-url="${pg.url}" data-name="${exam.id}-trang-${pg.pageNum}.png">⬇️ PNG 2x</button>
                <a class="btn btn-xs btn-ghost" href="${pg.url}" download="${exam.id}-trang-${pg.pageNum}.svg">SVG</a>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    stage.querySelectorAll('[data-lb-url]').forEach((el) => {
      el.addEventListener('click', () => openLightbox({ url: el.dataset.lbUrl, title: el.dataset.lbTitle }));
    });
    stage.querySelectorAll('.dl-svg-png-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await downloadSvgAsPng(btn.dataset.url, btn.dataset.name, 2);
        showToast(`Đã tải ${btn.dataset.name}`);
      });
    });
  } else {
    // Figures & Diagrams Gallery
    thumbs.innerHTML = `<div class="thumb-info">Sơ đồ cấu trúc + Hình vẽ đồ thị / Hình học không gian siêu nét của ${escapeHtml(exam.title)}</div>`;
    const cards = [];
    if (m.overviewUrl) {
      cards.push({ url: m.overviewUrl, title: `Sơ đồ tổng quan: ${exam.subjectName} ${exam.year}`, sub: 'Biểu đồ cấu trúc & trọng tâm đề thi' });
    }
    (m.figures || []).forEach((f) => {
      cards.push({ url: f.url, title: f.label, sub: f.caption });
    });

    stage.innerHTML = `
      <div class="figures-grid">
        ${cards.map((c, idx) => `
          <div class="fig-card">
            <div class="fig-card-img" data-lb-url="${c.url}" data-lb-title="${escapeHtml(c.title + ' — ' + c.sub)}">
              <img src="${c.url}" alt="${escapeHtml(c.title)}"/>
            </div>
            <div class="fig-card-foot">
              <div>
                <div class="fig-card-title">${escapeHtml(c.title)}</div>
                <div class="fig-card-sub">${escapeHtml(c.sub)}</div>
              </div>
              <button type="button" class="btn btn-xs btn-outline dl-fig-btn" data-url="${c.url}" data-name="${exam.id}-hinh-${idx + 1}.png">⬇️ PNG</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    stage.querySelectorAll('[data-lb-url]').forEach((el) => {
      el.addEventListener('click', () => openLightbox({ url: el.dataset.lbUrl, title: el.dataset.lbTitle }));
    });
    stage.querySelectorAll('.dl-fig-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await downloadSvgAsPng(btn.dataset.url, btn.dataset.name, 2);
        showToast(`Đã tải hình ${btn.dataset.name}`);
      });
    });
  }
}

// ==================== TAB 3: GIẢI CHI TIẾT TỪNG CÂU ====================
function renderSolutionsView() {
  const exam = getExamById(state.selectedExamId) || ALL_EXAMS[0];
  const pillsEl = document.getElementById('sol-exam-pills');
  pillsEl.innerHTML = ALL_EXAMS.map((e) => {
    const meta = SUBJECT_META[e.subject];
    return `
      <button type="button" class="exam-pill ${e.id === exam.id ? 'active' : ''}" data-sol-exam="${e.id}">
        <span>${meta.icon}</span>
        <span>${meta.shortName} ${e.year}</span>
      </button>
    `;
  }).join('');
  pillsEl.querySelectorAll('[data-sol-exam]').forEach((b) => {
    b.addEventListener('click', () => {
      state.selectedExamId = b.dataset.solExam;
      renderSolutionsView();
    });
  });

  const searchVal = (document.getElementById('sol-search-input')?.value || '').trim().toLowerCase();
  const container = document.getElementById('sol-content');

  const passagesById = Object.fromEntries((exam.passages || []).map((p) => [p.id, p]));
  const renderedPassages = new Set();

  let html = `
    <div class="sol-hero-card">
      <div class="sol-hero-left">
        <div class="sol-hero-tags">
          <span class="tag">${SUBJECT_META[exam.subject].icon} ${exam.subjectName}</span>
          <span class="tag">Năm ${exam.year}</span>
          <span class="tag">Mã đề ${escapeHtml(exam.code)}</span>
          <span class="tag">⏱️ ${exam.durationMinutes} phút</span>
        </div>
        <h2>${escapeHtml(exam.title)}</h2>
        <p>${escapeHtml(exam.sourceNote)}</p>
        <div class="sol-hero-actions">
          <button type="button" class="btn btn-sm btn-primary" id="sol-open-mock">⏱️ Thi thử đề này</button>
          <button type="button" class="btn btn-sm btn-outline" id="sol-open-gallery">🖼️ Xem ảnh đề A4</button>
        </div>
      </div>
      ${exam.overviewDiagramSvg ? `<div class="sol-hero-diagram" data-zoom-svg="true" title="Nhấn để phóng to sơ đồ">${exam.overviewDiagramSvg}</div>` : ''}
    </div>
  `;

  for (const sec of exam.sections) {
    const filteredQs = sec.questions.filter((q) => {
      if (!searchVal) return true;
      const hay = `${q.label} ${q.prompt} ${q.solution} ${(q.options || []).join(' ')} ${(q.statements || []).map((s) => s.text).join(' ')}`.toLowerCase();
      return hay.includes(searchVal);
    });
    if (!filteredQs.length) continue;

    html += `<div class="sol-section"><h3 class="sol-section-title">${escapeHtml(sec.title)}</h3>`;

    if (sec.passageId && passagesById[sec.passageId] && !renderedPassages.has(sec.passageId)) {
      renderedPassages.add(sec.passageId);
      const p = passagesById[sec.passageId];
      html += `
        <details class="sol-passage-details" open>
          <summary>📄 Ngữ liệu: ${escapeHtml(p.title)}</summary>
          <div class="sol-passage-body">
            ${p.intro ? `<p class="passage-intro">${escapeHtml(p.intro)}</p>` : ''}
            ${p.paragraphs.map((t) => `<p>${escapeHtml(t)}</p>`).join('')}
            ${p.citation ? `<div class="passage-cite">${escapeHtml(p.citation)}</div>` : ''}
          </div>
        </details>
      `;
    }

    for (const q of filteredQs) {
      let ansPill = '';
      if (q.type === 'mcq') ansPill = `<span class="ans-pill">Đáp án: ${q.answer}</span>`;
      else if (q.type === 'short_answer') ansPill = `<span class="ans-pill">Đáp số: ${escapeHtml(q.answer)}</span>`;
      else if (q.type === 'true_false') {
        const seq = q.statements.map((s) => `${s.key}:${s.answer ? 'Đ' : 'S'}`).join(' · ');
        ansPill = `<span class="ans-pill">${seq}</span>`;
      } else {
        ansPill = `<span class="ans-pill">${q.points} điểm</span>`;
      }

      html += `
        <article class="sol-card">
          <div class="sol-card-head">
            <div class="sol-card-left">
              <span class="sol-q-badge">${escapeHtml(q.label)}</span>
              ${ansPill}
            </div>
            <button type="button" class="btn btn-xs btn-ghost sol-ask-bot" data-exam-id="${exam.id}" data-label="${escapeHtml(q.label)}">💬 Hỏi Chatbot</button>
          </div>
          ${q.sourceBox ? `<div class="mock-source-box">${escapeHtml(q.sourceBox).replace(/\n/g, '<br/>')}</div>` : ''}
          <div class="sol-q-prompt">${renderInlineMath(q.prompt)}</div>
          ${q.tableData ? `
            <table class="data-table">
              <thead><tr>${q.tableData.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
              <tbody>${q.tableData.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          ` : ''}
          ${q.figureSvg ? `<div class="inline-fig-wrap" data-zoom-svg="true">${q.figureSvg}<div class="fig-cap">${escapeHtml(q.figureCaption || '')}</div></div>` : ''}
          ${q.options ? `
            <div class="sol-opts">
              ${q.options.map((o) => {
                const isRight = o.trim().charAt(0) === q.answer;
                return `<div class="sol-opt ${isRight ? 'is-right' : ''}">${renderInlineMath(o)}</div>`;
              }).join('')}
            </div>
          ` : ''}
          ${q.statements ? `
            <div class="sol-tf-list">
              ${q.statements.map((s) => `
                <div class="sol-tf-row">
                  <span><strong>${s.key})</strong> ${renderInlineMath(s.text)}</span>
                  <span class="tf-mini-badge ${s.answer ? 't' : 'f'}">${s.answer ? 'ĐÚNG' : 'SAI'}</span>
                </div>
              `).join('')}
            </div>
          ` : ''}
          <div class="sol-answer-body">
            <div class="sol-answer-title">✨ Cách giải chi tiết</div>
            ${renderRichText(q.solution)}
          </div>
        </article>
      `;
    }
    html += `</div>`;
  }

  container.innerHTML = html;

  container.querySelector('#sol-open-mock')?.addEventListener('click', () => {
    switchTab('mock');
    mockController.startExam(exam.id);
  });
  container.querySelector('#sol-open-gallery')?.addEventListener('click', () => switchTab('gallery'));
  container.querySelectorAll('.sol-ask-bot').forEach((btn) => {
    btn.addEventListener('click', () => askChatbotAboutQuestion(btn.dataset.examId, btn.dataset.label));
  });
}

function askChatbotAboutQuestion(examId, label) {
  const exam = getExamById(examId);
  if (!exam) return;
  switchTab('chat');
  const ctxSel = document.getElementById('chat-context-exam');
  if (ctxSel) ctxSel.value = exam.id;
  handleChatSend(`Giải thích thật chi tiết ${label} đề ${exam.subjectName} ${exam.year}`);
}

// ==================== TAB 4: PHÒNG THI THỬ ====================
function renderMockSelectorAndExam() {
  const pillsEl = document.getElementById('mock-exam-pills');
  pillsEl.innerHTML = ALL_EXAMS.map((e) => {
    const meta = SUBJECT_META[e.subject];
    return `
      <button type="button" class="exam-pill ${e.id === state.selectedExamId ? 'active' : ''}" data-mock-exam="${e.id}">
        <span>${meta.icon}</span>
        <span>${meta.shortName} ${e.year}</span>
      </button>
    `;
  }).join('');

  pillsEl.querySelectorAll('[data-mock-exam]').forEach((b) => {
    b.addEventListener('click', () => {
      state.selectedExamId = b.dataset.mockExam;
      pillsEl.querySelectorAll('.exam-pill').forEach((p) => p.classList.toggle('active', p.dataset.mockExam === state.selectedExamId));
      mockController.startExam(state.selectedExamId);
    });
  });

  if (!mockController.exam || mockController.exam.id !== state.selectedExamId) {
    mockController.startExam(state.selectedExamId);
  }
}

// ==================== KHỞI TẠO TOÀN ỨNG DỤNG ====================
async function bootstrap() {
  applyTheme();
  state.manifest = await loadImageManifest();

  // Stats badge in header
  const stats = getExamStats();
  const totalImgFiles = Object.values(state.manifest).reduce(
    (acc, m) => acc + (m.pages?.length || 0) + (m.figures?.length || 0) + (m.overviewUrl ? 1 : 0),
    0
  );
  const statEl = document.getElementById('header-stats');
  if (statEl) {
    statEl.textContent = `${stats.totalExams} đề chính thức (2025–2026) • ${stats.totalQuestions} câu • ${totalImgFiles} ảnh đề & hình vẽ`;
  }

  // Nav tabs
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Theme toggle
  document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('thpt_theme', state.theme);
    applyTheme();
  });

  // Gallery toolbar controls
  document.querySelectorAll('[data-gal-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.galleryMode = btn.dataset.galMode;
      renderGalleryView();
    });
  });
  document.getElementById('gallery-toggle-ans')?.addEventListener('change', (e) => {
    state.galleryShowAnswers = e.target.checked;
    renderGalleryView();
  });
  document.getElementById('gal-zoom-in')?.addEventListener('click', () => {
    state.galleryZoom = Math.min(150, state.galleryZoom + 15);
    renderGalleryView();
  });
  document.getElementById('gal-zoom-out')?.addEventListener('click', () => {
    state.galleryZoom = Math.max(60, state.galleryZoom - 15);
    renderGalleryView();
  });

  // Solutions live search
  document.getElementById('sol-search-input')?.addEventListener('input', () => renderSolutionsView());

  // Lightbox controls + delegated zoom-svg click
  document.addEventListener('click', (e) => {
    const svgWrap = e.target.closest('[data-zoom-svg="true"]');
    if (svgWrap) {
      const svg = svgWrap.querySelector('svg');
      if (svg) {
        const cap = svgWrap.querySelector('.fig-cap, .paper-figure-caption')?.textContent || 'Hình vẽ minh họa chi tiết';
        openLightbox({ svgMarkup: svg.outerHTML, title: cap });
      }
    }
  });
  document.getElementById('lightbox-close')?.addEventListener('click', () => {
    document.getElementById('lightbox-modal').classList.remove('open');
  });
  document.getElementById('lightbox-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox-modal') e.target.classList.remove('open');
  });
  document.getElementById('lightbox-zoom-in')?.addEventListener('click', () => updateLightboxZoom(25));
  document.getElementById('lightbox-zoom-out')?.addEventListener('click', () => updateLightboxZoom(-25));
  document.getElementById('lightbox-dl-png')?.addEventListener('click', async () => {
    try {
      const src = lightboxCurrentUrl || lightboxCurrentSvgMarkup;
      if (!src) return;
      const safeName = (lightboxCurrentTitle || 'de-thi-thpt').replace(/[^a-zA-Z0-9-_]+/g, '-').slice(0, 48) + '.png';
      await downloadSvgAsPng(src, safeName, 2);
      showToast(`Đã tải ảnh PNG siêu nét: ${safeName}`);
    } catch (err) {
      showToast('Không thể tải ảnh: ' + err.message);
    }
  });

  // Gemini API Key Modal
  const apiModal = document.getElementById('api-modal');
  const apiKeyInput = document.getElementById('gemini-key-input');
  const apiModelSelect = document.getElementById('gemini-model-select');
  const apiBadge = document.getElementById('api-status-badge');

  function refreshApiBadge() {
    if (apiBadge) {
      apiBadge.textContent = state.geminiKey ? '🟢 Gemini API' : '🔑 Gemini API (Tùy chọn)';
      apiBadge.classList.toggle('connected', Boolean(state.geminiKey));
    }
  }
  refreshApiBadge();

  apiBadge?.addEventListener('click', () => {
    apiKeyInput.value = state.geminiKey;
    apiModelSelect.value = state.geminiModel;
    apiModal.classList.add('open');
  });
  document.getElementById('api-modal-close')?.addEventListener('click', () => apiModal.classList.remove('open'));
  document.getElementById('api-save-btn')?.addEventListener('click', () => {
    state.geminiKey = apiKeyInput.value.trim();
    state.geminiModel = apiModelSelect.value;
    localStorage.setItem('thpt_gemini_key', state.geminiKey);
    localStorage.setItem('thpt_gemini_model', state.geminiModel);
    refreshApiBadge();
    apiModal.classList.remove('open');
    showToast(state.geminiKey ? 'Đã kết nối Gemini API (RAG đề thi chính thức)!' : 'Đã chuyển về chế độ Offline thông minh.');
  });
  document.getElementById('api-clear-btn')?.addEventListener('click', () => {
    state.geminiKey = '';
    apiKeyInput.value = '';
    localStorage.removeItem('thpt_gemini_key');
    refreshApiBadge();
    apiModal.classList.remove('open');
    showToast('Đã xóa API key — đang chạy chế độ Offline.');
  });

  // Initialize Mock Exam Controller & Chatbot
  mockController = new MockExamController(document.getElementById('mock-root'), {
    onAskChatbot: askChatbotAboutQuestion
  });

  initChat();
}

window.addEventListener('DOMContentLoaded', bootstrap);
