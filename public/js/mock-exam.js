// Phòng Thi Thử THPT Quốc Gia (Chấm điểm tự động chuẩn thang điểm GDPT 2018)
import { getExamById, getAllQuestionsFlat } from '../data/exams-index.js';
import { renderInlineMath, renderRichText, escapeHtml } from './math-render.js';

export class MockExamController {
  constructor(rootEl, { onAskChatbot }) {
    this.rootEl = rootEl;
    this.onAskChatbot = onAskChatbot;
    this.exam = null;
    this.answers = {};
    this.essaySelfScores = {};
    this.submitted = false;
    this.remainingSeconds = 0;
    this.timerId = null;
    this.paused = false;
  }

  startExam(examId) {
    const exam = getExamById(examId);
    if (!exam) return;
    this.stopTimer();
    this.exam = exam;
    this.answers = {};
    this.essaySelfScores = {};
    this.submitted = false;
    this.paused = false;
    this.remainingSeconds = exam.durationMinutes * 60;
    this.render();
    this.startTimer();
  }

  stopTimer() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  startTimer() {
    this.stopTimer();
    this.timerId = setInterval(() => {
      if (this.paused || this.submitted) return;
      this.remainingSeconds = Math.max(0, this.remainingSeconds - 1);
      const clock = this.rootEl.querySelector('#mock-clock');
      if (clock) {
        clock.textContent = this.formatTime(this.remainingSeconds);
        clock.classList.toggle('urgent', this.remainingSeconds <= 300);
      }
      if (this.remainingSeconds === 0) {
        this.submitExam();
      }
    }, 1000);
  }

  formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  // Tính điểm đúng chuẩn Bộ GD&ĐT (GDPT 2018)
  computeScore() {
    if (!this.exam) return { total: 0, maxTotal: 10, details: [], breakdown: [] };
    let total = 0;
    let maxTotal = 0;
    const breakdown = [];
    const details = {};

    for (const sec of this.exam.sections) {
      let secScore = 0;
      let secMax = 0;
      let secCorrectCount = 0;

      for (const q of sec.questions) {
        secMax += q.points;
        maxTotal += q.points;

        if (q.type === 'mcq') {
          const userVal = this.answers[q.id];
          const ok = userVal === q.answer;
          const earned = ok ? q.points : 0;
          secScore += earned;
          if (ok) secCorrectCount++;
          details[q.id] = { earned, max: q.points, isCorrect: ok };
        } else if (q.type === 'true_false') {
          const userMap = this.answers[q.id] || {};
          let rightSub = 0;
          q.statements.forEach((st) => {
            if (userMap[st.key] === st.answer) rightSub++;
          });
          // Thang điểm lũy tiến GDPT 2018: 1->0.1, 2->0.25, 3->0.5, 4->1.0
          const tfScale = [0, 0.1, 0.25, 0.5, 1.0];
          const earned = tfScale[rightSub] || 0;
          secScore += earned;
          if (rightSub === 4) secCorrectCount++;
          details[q.id] = { earned, max: q.points, rightSub, isCorrect: rightSub === 4 };
        } else if (q.type === 'short_answer') {
          const raw = String(this.answers[q.id] || '').trim().replace(/\s+/g, '');
          const accepted = (q.acceptedAnswers || [q.answer]).map((a) => String(a).trim());
          const ok = accepted.some((a) => a === raw || a.replace(',', '.') === raw.replace(',', '.'));
          const earned = ok ? q.points : 0;
          secScore += earned;
          if (ok) secCorrectCount++;
          details[q.id] = { earned, max: q.points, isCorrect: ok };
        } else if (q.type === 'essay') {
          const selfVal = Number(this.essaySelfScores[q.id] ?? 0);
          const earned = Math.min(q.points, Math.max(0, selfVal));
          secScore += earned;
          details[q.id] = { earned, max: q.points, isEssay: true };
        }
      }

      total += secScore;
      breakdown.push({
        title: sec.title,
        score: Number(secScore.toFixed(2)),
        max: Number(secMax.toFixed(2)),
        count: sec.questions.length,
        correctCount: secCorrectCount
      });
    }

    return {
      total: Number(total.toFixed(2)),
      maxTotal: Number(maxTotal.toFixed(2)),
      breakdown,
      details
    };
  }

  submitExam() {
    this.submitted = true;
    this.stopTimer();
    this.render();
    this.rootEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  isQuestionAnswered(q) {
    if (q.type === 'mcq') return Boolean(this.answers[q.id]);
    if (q.type === 'short_answer') return Boolean(String(this.answers[q.id] || '').trim());
    if (q.type === 'essay') return Boolean(String(this.answers[q.id] || '').trim());
    if (q.type === 'true_false') {
      const m = this.answers[q.id] || {};
      return q.statements.some((s) => typeof m[s.key] === 'boolean');
    }
    return false;
  }

  render() {
    if (!this.exam) return;
    const exam = this.exam;
    const flatQs = getAllQuestionsFlat(exam);
    const passagesById = Object.fromEntries((exam.passages || []).map((p) => [p.id, p]));
    const scoreInfo = this.submitted ? this.computeScore() : null;

    const resultBanner = this.submitted ? `
      <div class="mock-result-card">
        <div class="mock-score-circle">
          <div class="mock-score-val">${scoreInfo.total.toFixed(2)}</div>
          <div class="mock-score-max">/ ${scoreInfo.maxTotal.toFixed(1)} điểm</div>
        </div>
        <div class="mock-result-info">
          <h3>Kết quả thi thử — ${escapeHtml(exam.title)}</h3>
          ${exam.subject === 'van'
            ? `<p class="mock-result-sub">Môn Ngữ văn tự luận: Hãy đối chiếu bài làm với Hướng dẫn chấm & Văn mẫu bên dưới, rồi kéo thanh tự chấm điểm ở từng câu để cập nhật tổng điểm!</p>`
            : `<p class="mock-result-sub">Đã chấm tự động theo đúng thang điểm chuẩn Bộ GD&ĐT (Chương trình GDPT 2018).</p>`}
          <div class="mock-breakdown-grid">
            ${scoreInfo.breakdown.map((b) => `
              <div class="mock-break-item">
                <div class="mock-break-title">${escapeHtml(b.title)}</div>
                <div class="mock-break-score">${b.score.toFixed(2)} / ${b.max.toFixed(2)} đ</div>
              </div>
            `).join('')}
          </div>
          <div class="mock-result-actions">
            <button class="btn btn-primary" id="mock-retry-btn">🔄 Làm lại đề này</button>
          </div>
        </div>
      </div>
    ` : '';

    const renderedPassages = new Set();
    const sectionsHtml = exam.sections.map((sec) => {
      let body = '';
      if (sec.passageId && passagesById[sec.passageId] && !renderedPassages.has(sec.passageId)) {
        renderedPassages.add(sec.passageId);
        const p = passagesById[sec.passageId];
        body += `
          <div class="mock-passage-box">
            ${p.title ? `<h4>${escapeHtml(p.title)}</h4>` : ''}
            ${p.intro ? `<p class="passage-intro">${escapeHtml(p.intro)}</p>` : ''}
            ${(p.paragraphs || []).map((t) => `<p>${escapeHtml(t)}</p>`).join('')}
            ${p.citation ? `<div class="passage-cite">${escapeHtml(p.citation)}</div>` : ''}
          </div>
        `;
      }

      body += sec.questions.map((q, idx) => {
        let preHtml = '';
        if (q.passageRef && passagesById[q.passageRef] && !renderedPassages.has(q.passageRef)) {
          renderedPassages.add(q.passageRef);
          const p = passagesById[q.passageRef];
          preHtml += `<div class="mock-passage-box"><h4>${escapeHtml(p.title)}</h4>${p.paragraphs.map((t) => `<p>${escapeHtml(t)}</p>`).join('')}${p.citation ? `<div class="passage-cite">${escapeHtml(p.citation)}</div>` : ''}</div>`;
        }
        if (sec.secondaryPassageId && idx === 6 && passagesById[sec.secondaryPassageId] && !renderedPassages.has(sec.secondaryPassageId)) {
          renderedPassages.add(sec.secondaryPassageId);
          const p = passagesById[sec.secondaryPassageId];
          preHtml += `<div class="mock-passage-box"><h4>${escapeHtml(p.title)}</h4>${p.paragraphs.map((t) => `<p>${escapeHtml(t)}</p>`).join('')}</div>`;
        }

        const qDetail = scoreInfo?.details[q.id];
        let inputHtml = '';

        if (q.type === 'mcq') {
          inputHtml = `<div class="mock-options">${q.options.map((opt) => {
            const letter = opt.trim().charAt(0);
            const selected = this.answers[q.id] === letter;
            let cls = selected ? 'selected' : '';
            if (this.submitted) {
              if (letter === q.answer) cls += ' correct';
              else if (selected && letter !== q.answer) cls += ' wrong';
            }
            return `
              <button type="button" class="mock-opt-btn ${cls}" data-qid="${q.id}" data-letter="${letter}" ${this.submitted ? 'disabled' : ''}>
                ${renderInlineMath(opt)}
              </button>
            `;
          }).join('')}</div>`;
        } else if (q.type === 'true_false') {
          const userMap = this.answers[q.id] || {};
          inputHtml = `<div class="mock-tf-list">${q.statements.map((st) => {
            const val = userMap[st.key];
            const isT = val === true;
            const isF = val === false;
            let rowStatus = '';
            if (this.submitted) {
              rowStatus = val === st.answer ? 'tf-ok' : 'tf-bad';
            }
            return `
              <div class="mock-tf-item ${rowStatus}">
                <div class="mock-tf-text"><strong>${st.key})</strong> ${renderInlineMath(st.text)}</div>
                <div class="mock-tf-controls">
                  <button type="button" class="tf-pill ${isT ? 'active' : ''}" data-qid="${q.id}" data-key="${st.key}" data-val="true" ${this.submitted ? 'disabled' : ''}>Đúng</button>
                  <button type="button" class="tf-pill ${isF ? 'active' : ''}" data-qid="${q.id}" data-key="${st.key}" data-val="false" ${this.submitted ? 'disabled' : ''}>Sai</button>
                  ${this.submitted ? `<span class="tf-ans-tag">Đáp án: <strong>${st.answer ? 'ĐÚNG' : 'SAI'}</strong></span>` : ''}
                </div>
              </div>
            `;
          }).join('')}</div>`;
        } else if (q.type === 'short_answer') {
          const val = this.answers[q.id] || '';
          inputHtml = `
            <div class="mock-short-wrap">
              <label>Nhập kết quả số:</label>
              <input type="text" class="mock-short-input ${this.submitted ? (qDetail.isCorrect ? 'correct' : 'wrong') : ''}" data-short-qid="${q.id}" value="${escapeHtml(val)}" placeholder="Ví dụ: 1260 hoặc 1,04" ${this.submitted ? 'disabled' : ''}/>
              ${this.submitted ? `<span class="short-ans-badge">Đáp án chuẩn: <strong>${escapeHtml(q.answer)}</strong></span>` : ''}
            </div>
          `;
        } else if (q.type === 'essay') {
          const val = this.answers[q.id] || '';
          const wordCount = val.trim() ? val.trim().split(/\s+/).length : 0;
          const poemBox = q.passageId && passagesById[q.passageId]
            ? `<div class="mock-passage-box poem-box"><h4>${escapeHtml(passagesById[q.passageId].title)}</h4>${passagesById[q.passageId].paragraphs.map((t) => `<p>${escapeHtml(t)}</p>`).join('')}</div>`
            : '';
          inputHtml = `
            ${poemBox}
            <div class="mock-essay-wrap">
              <textarea class="mock-essay-input" data-essay-qid="${q.id}" rows="${q.points >= 4 ? 9 : 4}" placeholder="Nhập câu trả lời / dàn ý hoặc bài làm của bạn tại đây...">${escapeHtml(val)}</textarea>
              <div class="mock-essay-meta">Số từ hiện tại: <strong data-wc="${q.id}">${wordCount}</strong> chữ</div>
              ${this.submitted ? `
                <div class="mock-self-grade">
                  <label>Tự chấm theo Rubric (tối đa ${q.points}đ): <strong data-self-label="${q.id}">${Number(this.essaySelfScores[q.id] || 0).toFixed(2)}đ</strong></label>
                  <input type="range" min="0" max="${q.points}" step="0.25" value="${this.essaySelfScores[q.id] || 0}" data-self-qid="${q.id}"/>
                </div>
              ` : ''}
            </div>
          `;
        }

        const solutionHtml = this.submitted ? `
          <div class="mock-solution-box">
            <div class="mock-sol-header">
              <span>📖 Lời giải chi tiết ${qDetail && !qDetail.isEssay ? `(${qDetail.earned.toFixed(2)}/${qDetail.max}đ)` : ''}</span>
              <button type="button" class="btn btn-xs btn-ghost ask-bot-q-btn" data-ask-exam="${exam.id}" data-ask-label="${escapeHtml(q.label)}">💬 Hỏi Chatbot câu này</button>
            </div>
            <div class="mock-sol-body">${renderRichText(q.solution)}</div>
          </div>
        ` : '';

        return `
          ${preHtml}
          <div class="mock-q-card" id="mock-q-${q.id}">
            <div class="mock-q-head">
              <span class="mock-q-badge">${escapeHtml(q.label)}</span>
              <span class="mock-q-pts">${q.points} điểm</span>
            </div>
            ${q.sourceBox ? `<div class="mock-source-box">${escapeHtml(q.sourceBox).replace(/\n/g, '<br/>')}</div>` : ''}
            <div class="mock-q-prompt">${renderInlineMath(q.prompt)}</div>
            ${q.tableData ? `
              <table class="data-table">
                <thead><tr>${q.tableData.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
                <tbody>${q.tableData.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody>
              </table>
            ` : ''}
            ${q.figureSvg ? `<div class="inline-fig-wrap" data-zoom-svg="true">${q.figureSvg}<div class="fig-cap">${escapeHtml(q.figureCaption || '')}</div></div>` : ''}
            ${inputHtml}
            ${solutionHtml}
          </div>
        `;
      }).join('');

      return `
        <section class="mock-section">
          <h3 class="mock-section-title">${escapeHtml(sec.title)}</h3>
          <p class="mock-section-inst">${escapeHtml(sec.instruction)}</p>
          ${body}
        </section>
      `;
    }).join('');

    this.rootEl.innerHTML = `
      <div class="mock-workspace">
        <div class="mock-main">
          ${resultBanner}
          ${sectionsHtml}
        </div>
        <aside class="mock-sidebar">
          <div class="mock-timer-card">
            <div class="mock-timer-label">Thời gian còn lại</div>
            <div id="mock-clock" class="mock-clock ${this.remainingSeconds <= 300 ? 'urgent' : ''}">${this.formatTime(this.remainingSeconds)}</div>
            <div class="mock-timer-btns">
              ${!this.submitted ? `
                <button type="button" class="btn btn-sm btn-ghost" id="mock-pause-btn">${this.paused ? '▶️ Tiếp tục' : '⏸️ Tạm dừng'}</button>
                <button type="button" class="btn btn-sm btn-primary" id="mock-submit-btn">✅ Nộp bài &amp; Chấm</button>
              ` : `
                <button type="button" class="btn btn-sm btn-primary" id="mock-retry-side-btn">🔄 Thi lại đề này</button>
              `}
            </div>
          </div>
          <div class="mock-palette-card">
            <div class="mock-palette-title">Phiếu câu hỏi (${flatQs.length} câu)</div>
            <div class="mock-palette-grid">
              ${flatQs.map((q) => {
                const answered = this.isQuestionAnswered(q);
                let cls = answered ? 'done' : '';
                if (this.submitted && scoreInfo?.details[q.id]) {
                  const d = scoreInfo.details[q.id];
                  if (!d.isEssay) cls = d.earned >= d.max ? 'ok' : d.earned > 0 ? 'partial' : 'bad';
                }
                return `<button type="button" class="palette-dot ${cls}" data-jump="${q.id}" title="${escapeHtml(q.label)}">${q.globalIndex}</button>`;
              }).join('')}
            </div>
          </div>
        </aside>
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    this.rootEl.querySelectorAll('.mock-opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        this.answers[qid] = btn.dataset.letter;
        this.rootEl.querySelectorAll(`.mock-opt-btn[data-qid="${qid}"]`).forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        this.refreshPaletteDot(qid, true);
      });
    });

    this.rootEl.querySelectorAll('.tf-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        const key = btn.dataset.key;
        const val = btn.dataset.val === 'true';
        if (!this.answers[qid]) this.answers[qid] = {};
        this.answers[qid][key] = val;
        this.rootEl.querySelectorAll(`.tf-pill[data-qid="${qid}"][data-key="${key}"]`).forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.refreshPaletteDot(qid, true);
      });
    });

    this.rootEl.querySelectorAll('.mock-short-input').forEach((inp) => {
      inp.addEventListener('input', () => {
        const qid = inp.dataset.shortQid;
        this.answers[qid] = inp.value;
        this.refreshPaletteDot(qid, Boolean(inp.value.trim()));
      });
    });

    this.rootEl.querySelectorAll('.mock-essay-input').forEach((ta) => {
      ta.addEventListener('input', () => {
        const qid = ta.dataset.essayQid;
        this.answers[qid] = ta.value;
        const wc = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
        const wcEl = this.rootEl.querySelector(`[data-wc="${qid}"]`);
        if (wcEl) wcEl.textContent = String(wc);
        this.refreshPaletteDot(qid, wc > 0);
      });
    });

    this.rootEl.querySelectorAll('[data-self-qid]').forEach((rng) => {
      rng.addEventListener('input', () => {
        const qid = rng.dataset.selfQid;
        this.essaySelfScores[qid] = Number(rng.value);
        const lbl = this.rootEl.querySelector(`[data-self-label="${qid}"]`);
        if (lbl) lbl.textContent = `${Number(rng.value).toFixed(2)}đ`;
        const sc = this.computeScore();
        const totalEl = this.rootEl.querySelector('.mock-score-val');
        if (totalEl) totalEl.textContent = sc.total.toFixed(2);
      });
    });

    this.rootEl.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = this.rootEl.querySelector(`#mock-q-${btn.dataset.jump}`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    this.rootEl.querySelectorAll('.ask-bot-q-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (this.onAskChatbot) {
          this.onAskChatbot(btn.dataset.askExam, btn.dataset.askLabel);
        }
      });
    });

    const pauseBtn = this.rootEl.querySelector('#mock-pause-btn');
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        this.paused = !this.paused;
        pauseBtn.textContent = this.paused ? '▶️ Tiếp tục' : '⏸️ Tạm dừng';
      });
    }

    const submitBtn = this.rootEl.querySelector('#mock-submit-btn');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => this.submitExam());
    }

    ['#mock-retry-btn', '#mock-retry-side-btn'].forEach((sel) => {
      const btn = this.rootEl.querySelector(sel);
      if (btn) btn.addEventListener('click', () => this.startExam(this.exam.id));
    });
  }

  refreshPaletteDot(qid, isDone) {
    const dot = this.rootEl.querySelector(`[data-jump="${qid}"]`);
    if (dot && !this.submitted) {
      dot.classList.toggle('done', isDone);
    }
  }
}
