import { EXAMS } from '../../data/exams.js';
import { getState, setExamDraft, setPref } from '../storage.js';

let timerInterval = null;
let remainingSeconds = 90 * 60;
let timerRunning = false;

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export function cleanupExamsTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  timerRunning = false;
}

export function renderExamsView(container, openExamModal, queryExamId = null) {
  let activeId = (queryExamId && EXAMS.some((e) => e.id === queryExamId)) ? queryExamId : EXAMS[0].id;
  let showAnswer = false;

  function render() {
    const state = getState();
    const exam = EXAMS.find((e) => e.id === activeId) || EXAMS[0];
    const draft = state.examDrafts[exam.id] || '';
    const fontSize = state.editorFontSize || 14;

    container.innerHTML = `
      <div class="page-header">
        <div class="page-header-row">
          <div>
            <h1 class="page-title">Kho đề thi mẫu</h1>
            <p class="page-subtitle">9 đề thi thật kèm ảnh/PDF gốc, đồng hồ bấm giờ 90 phút và khung làm bài tự luận song song</p>
          </div>
        </div>
      </div>

      <div class="timer-bar">
        <div style="display:flex;align-items:center;gap:14px;">
          <span class="pill accent">Đồng hồ phòng thi</span>
          <span class="timer-clock" id="exam-timer-clock">${formatTime(remainingSeconds)}</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-primary" id="btn-timer-toggle" style="height:32px;font-size:13px;">${timerRunning ? 'Tạm dừng' : 'Bắt đầu 90p'}</button>
          <button type="button" class="btn-secondary-sm" id="btn-timer-reset">Đặt lại 90:00</button>
        </div>
      </div>

      <div class="exams-layout">
        <aside class="exam-list-panel" aria-label="Danh sách 9 đề thi">
          ${EXAMS.map((ex) => `
            <button type="button" class="exam-list-item ${ex.id === exam.id ? 'active' : ''}" data-exam-id="${ex.id}">
              <strong>${ex.title}</strong>
              <small>${ex.period}</small>
              <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:4px;">
                ${ex.tags.map((t) => `<span class="pill" style="font-size:11px;padding:2px 7px;">${t}</span>`).join('')}
              </div>
            </button>
          `).join('')}
        </aside>

        <section>
          <div class="card">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
              <div>
                <h2 style="margin:0;font-size:19px;">${exam.title}</h2>
                <div class="muted" style="font-size:13px;margin-top:2px;">${exam.period}</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn-primary" id="btn-view-original" style="height:32px;font-size:13px;">Xem đề gốc (${exam.assets.length} tệp)</button>
                <button type="button" class="btn-secondary-sm" id="btn-toggle-exam-ans">${showAnswer ? 'Ẩn đáp án' : 'Đáp án đối chiếu'}</button>
              </div>
            </div>

            <div>${exam.summaryHtml}</div>

            ${showAnswer ? `
              <div class="lab-drawer">
                <h4>Đáp án chuẩn đã kiểm toán</h4>
                <div>${exam.answerHtml}</div>
              </div>
            ` : ''}
          </div>

          <div class="split-right" style="margin-top:16px;" id="exam-editor-box">
            <div class="editor-header">
              <div class="editor-title-wrap">
                <span class="editor-title">Khung làm bài tự luận song song — ${exam.title}</span>
              </div>
              <div class="editor-header-actions">
                <button type="button" class="btn-ghost-sm" id="btn-clear-exam-draft">Xóa bài làm</button>
              </div>
            </div>
            <textarea
              id="exam-textarea"
              class="essay-textarea"
              style="--editor-height: 360px; --editor-font-size: ${fontSize}px;"
              spellcheck="false"
              placeholder="Ghi bài giải Câu 1, Câu 2, Câu 3 cho đề này (tự động lưu vào trình duyệt; giữ Ctrl + lăn chuột để chỉnh cỡ chữ)..."
            >${draft.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</textarea>
          </div>
        </section>
      </div>
    `;

    // Bind exam selector
    container.querySelectorAll('.exam-list-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.examId;
        showAnswer = false;
        render();
      });
    });

    // Open original exam modal
    container.querySelector('#btn-view-original').addEventListener('click', () => {
      openExamModal(exam);
    });

    // Toggle answer
    container.querySelector('#btn-toggle-exam-ans').addEventListener('click', () => {
      showAnswer = !showAnswer;
      render();
    });

    // Draft persistence & Ctrl+Wheel silent zoom
    const ta = container.querySelector('#exam-textarea');
    ta.addEventListener('input', () => setExamDraft(exam.id, ta.value));
    container.querySelector('#btn-clear-exam-draft').addEventListener('click', () => {
      setExamDraft(exam.id, '');
      ta.value = '';
    });

    const box = container.querySelector('#exam-editor-box');
    box.addEventListener('wheel', (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const cur = getState().editorFontSize || 14;
        const next = Math.min(24, Math.max(11, cur + (e.deltaY < 0 ? 1 : -1)));
        if (next !== cur) {
          ta.style.setProperty('--editor-font-size', `${next}px`);
          setPref('editorFontSize', next);
        }
      }
    }, { passive: false });

    // Timer controls
    const clockEl = container.querySelector('#exam-timer-clock');
    const toggleBtn = container.querySelector('#btn-timer-toggle');

    toggleBtn.addEventListener('click', () => {
      if (timerRunning) {
        cleanupExamsTimer();
        toggleBtn.textContent = 'Tiếp tục';
      } else {
        timerRunning = true;
        toggleBtn.textContent = 'Tạm dừng';
        timerInterval = setInterval(() => {
          if (remainingSeconds > 0) {
            remainingSeconds -= 1;
            const liveClock = document.querySelector('#exam-timer-clock');
            if (liveClock) liveClock.textContent = formatTime(remainingSeconds);
          } else {
            cleanupExamsTimer();
          }
        }, 1000);
      }
    });

    container.querySelector('#btn-timer-reset').addEventListener('click', () => {
      cleanupExamsTimer();
      remainingSeconds = 90 * 60;
      clockEl.textContent = formatTime(remainingSeconds);
      toggleBtn.textContent = 'Bắt đầu 90p';
    });
  }

  render();
}
