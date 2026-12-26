import { getState, setLabDraft, setLabResult, clearLabResult, setPref } from '../storage.js';
import { gradeEssayAnswer } from '../essay_grader.js';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function countStats(text) {
  const trimmed = (text || '').trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const lines = text ? text.split('\n').length : 0;
  return `${words} từ · ${lines} dòng`;
}

/**
 * Mounts an interactive Split-Pane essay practice workspace into `container`.
 * Supports multiple labs (pill selector), drag-to-resize columns & height,
 * full-width expand toggle, silent Ctrl+Wheel font zoom, Hint, Solution, Sample Run & Auto-Grade.
 */
export function renderPracticeWorkspace(container, initialLabs, options = {}) {
  const { initialLabId = null, onGradeChange = null, onGenerateRandom = null } = options;
  const labs = [...(initialLabs || [])];
  if (labs.length === 0) {
    container.innerHTML = `<div class="empty-state">Chưa có bài thực hành tự luận cho mục này.</div>`;
    return;
  }

  let activeLabId = (initialLabId && labs.some((l) => l.id === initialLabId)) ? initialLabId : labs[0].id;
  let expanded = false;
  let showRubric = false;
  let showHints = false;
  let showSolution = false;
  let lastGrade = null;

  function render() {
    const state = getState();
    const lab = labs.find((l) => l.id === activeLabId) || labs[0];
    const draft = state.labDrafts[lab.id] || '';
    const savedRes = state.labResults[lab.id] || null;
    const splitLeft = state.splitRatio || 46;
    const editorHeight = state.editorHeight || 420;
    const fontSize = state.editorFontSize || 14;

    const criteria = lastGrade && lastGrade.labId === lab.id
      ? lastGrade.result.criteriaResults
      : lab.rubric.map((r) => ({ ...r, hit: null }));

    container.innerHTML = `
      <div class="lab-selector-bar">
        ${labs.map((l, idx) => {
          const res = state.labResults[l.id];
          const isPass = res?.passed;
          const prefix = l.day ? `N${l.day} · ` : `Bài ${idx + 1}: `;
          return `
            <button type="button" class="lab-pill ${l.id === lab.id ? 'active' : ''}" data-lab-id="${l.id}">
              <span class="lab-status-dot ${isPass ? 'pass' : ''}"></span>
              <span>${prefix}${escapeHtml(l.title)}</span>
            </button>
          `;
        }).join('')}
        ${onGenerateRandom ? `<button type="button" class="btn-secondary-sm" id="btn-gen-random-lab" style="border-radius:999px;height:32px;padding:0 13px;border-color:var(--accent);color:var(--accent);">🎲 Tạo đề ngẫu nhiên</button>` : ''}
      </div>

      <div class="split-workspace ${expanded ? 'is-expanded' : ''}" id="split-workspace" style="--split-left: ${splitLeft}%;">
        <section class="split-left" aria-label="Đề bài tự luận">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
            <h3 style="margin:0;font-size:16.5px;">${escapeHtml(lab.title)}</h3>
            ${savedRes ? `<span class="pill ${savedRes.passed ? 'success' : 'danger'}">${savedRes.passed ? 'Đạt' : 'Chưa đạt'} · ${savedRes.percentage}%</span>` : `<span class="pill">Tự luận</span>`}
          </div>

          <div class="lab-prompt">${lab.promptHtml}</div>

          <div style="margin-top:12px;">
            <button type="button" class="btn-secondary-sm" id="btn-toggle-rubric">
              ${showRubric ? 'Ẩn tiêu chí chấm tự luận' : `Xem tiêu chí chấm (${lab.rubric.length} ý)`}
            </button>
          </div>

          ${showRubric ? `
            <div class="lab-drawer">
              <h4>Tiêu chí chấm tự luận (${lab.rubric.length} ý trọng tâm)</h4>
              <ul class="rubric-list">
                ${criteria.map((c) => {
                  const cls = c.hit === true ? 'hit' : c.hit === false ? 'miss' : '';
                  const icon = c.hit === true ? '✓' : c.hit === false ? '✗' : '•';
                  return `<li class="rubric-item ${cls}"><span class="rubric-icon">${icon}</span><span>${escapeHtml(c.label)}</span></li>`;
                }).join('')}
              </ul>
            </div>
          ` : ''}

          ${showHints ? `
            <div class="lab-drawer">
              <h4>Gợi ý từng bước</h4>
              <ol style="margin:0;padding-left:18px;">
                ${lab.hints.map((h) => `<li style="margin-bottom:4px;">${escapeHtml(h)}</li>`).join('')}
              </ol>
            </div>
          ` : ''}

          ${showSolution ? `
            <div class="lab-drawer">
              <h4>Lời giải chuẩn đối chiếu</h4>
              <div>${lab.solutionHtml}</div>
              <pre style="margin-top:10px;white-space:pre-wrap;"><code>${escapeHtml(lab.sampleAnswer)}</code></pre>
            </div>
          ` : ''}
        </section>

        <div class="split-resizer-col" id="split-resizer-col" title="Kéo để chỉnh tỷ lệ hai cột · Nhấp đúp để đặt lại"></div>

        <section class="split-right" id="split-right" aria-label="Khung trả lời tự luận">
          <div class="editor-header">
            <div class="editor-title-wrap">
              <span class="editor-title">Bài làm tự luận</span>
              <span class="editor-meta" id="editor-word-count">${countStats(draft)}</span>
            </div>
            <div class="editor-header-actions">
              <button type="button" class="btn-secondary-sm" id="btn-toggle-expand">${expanded ? 'Thu gọn' : 'Mở rộng'}</button>
              <button type="button" class="btn-ghost-sm" id="btn-clear-draft">Xóa nháp</button>
            </div>
          </div>

          <textarea
            id="essay-textarea"
            class="essay-textarea"
            style="--editor-height: ${editorHeight}px; --editor-font-size: ${fontSize}px;"
            spellcheck="false"
            placeholder="Nhập bài làm tự luận của bạn tại đây (phân tích từng bước, câu lệnh SQL, bảng quyền BLP hoặc công thức tem)..."
          >${escapeHtml(draft)}</textarea>

          <div class="split-resizer-row" id="split-resizer-row" title="Kéo để thay đổi chiều cao khung nhập"></div>

          <div class="editor-footer">
            <div class="symbol-bar" aria-label="Chèn nhanh ký hiệu">
              ${['→', '∧', '∨', '¬', '≥', '≤', '≠', 'E_k()'].map((sym) =>
                `<button type="button" class="symbol-btn" data-sym="${sym}" title="Chèn ${sym}">${sym}</button>`
              ).join('')}
            </div>
            <div class="editor-action-btns">
              <button type="button" class="btn-secondary-sm" id="btn-lab-hint">${showHints ? 'Ẩn gợi ý' : 'Gợi ý'}</button>
              <button type="button" class="btn-secondary-sm" id="btn-lab-solution">${showSolution ? 'Ẩn lời giải' : 'Lời giải'}</button>
              <button type="button" class="btn-secondary-sm" id="btn-lab-sample">Chạy mẫu</button>
              <button type="button" class="btn-primary" id="btn-lab-grade" style="height:30px;padding:0 12px;font-size:12.5px;">Chấm bài</button>
            </div>
          </div>

          ${lastGrade && lastGrade.labId === lab.id ? `
            <div class="grade-result-box">
              <div class="grade-result-head">
                <strong>Kết quả chấm tự động</strong>
                <span class="pill ${lastGrade.result.passed ? 'success' : 'danger'}">
                  ${lastGrade.result.passed ? 'PASS' : 'FAIL'} · ${lastGrade.result.score}/${lastGrade.result.maxScore} (${lastGrade.result.percentage}%)
                </span>
              </div>
              <div class="muted">${escapeHtml(lastGrade.result.feedback)}</div>
            </div>
          ` : ''}
        </section>
      </div>
    `;

    bindEvents(lab);
  }

  function bindEvents(lab) {
    const textarea = container.querySelector('#essay-textarea');
    const wordCountEl = container.querySelector('#editor-word-count');
    const workspace = container.querySelector('#split-workspace');

    // Lab switching
    container.querySelectorAll('.lab-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeLabId = btn.dataset.labId;
        showRubric = false;
        showHints = false;
        showSolution = false;
        render();
      });
    });

    container.querySelector('#btn-toggle-rubric')?.addEventListener('click', () => {
      showRubric = !showRubric;
      render();
    });

    container.querySelector('#btn-gen-random-lab')?.addEventListener('click', () => {
      if (!onGenerateRandom) return;
      const newLab = onGenerateRandom();
      labs.push(newLab);
      activeLabId = newLab.id;
      showRubric = false;
      showHints = false;
      showSolution = false;
      lastGrade = null;
      render();
    });

    // Auto-save draft & live word count
    textarea.addEventListener('input', () => {
      setLabDraft(lab.id, textarea.value);
      if (wordCountEl) wordCountEl.textContent = countStats(textarea.value);
    });

    // Tab indentation + Ctrl+0 silent font reset
    textarea.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.value = textarea.value.slice(0, start) + '  ' + textarea.value.slice(end);
        textarea.selectionStart = textarea.selectionEnd = start + 2;
        setLabDraft(lab.id, textarea.value);
      } else if ((e.ctrlKey || e.metaKey) && e.key === '0') {
        e.preventDefault();
        textarea.style.setProperty('--editor-font-size', '14px');
        setPref('editorFontSize', 14);
      }
    });

    // Silent Ctrl + Wheel font size zoom inside practice pane
    const rightPane = container.querySelector('#split-right');
    rightPane.addEventListener('wheel', (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const current = getState().editorFontSize || 14;
        const next = Math.min(24, Math.max(11, current + (e.deltaY < 0 ? 1 : -1)));
        if (next !== current) {
          textarea.style.setProperty('--editor-font-size', `${next}px`);
          setPref('editorFontSize', next);
        }
      }
    }, { passive: false });

    // Quick symbol insertion
    container.querySelectorAll('.symbol-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sym = btn.dataset.sym;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.value = textarea.value.slice(0, start) + sym + textarea.value.slice(end);
        const caret = sym.endsWith('()') ? start + sym.length - 1 : start + sym.length;
        textarea.focus();
        textarea.selectionStart = textarea.selectionEnd = caret;
        setLabDraft(lab.id, textarea.value);
        if (wordCountEl) wordCountEl.textContent = countStats(textarea.value);
      });
    });

    // Expand / Collapse full width
    container.querySelector('#btn-toggle-expand').addEventListener('click', () => {
      expanded = !expanded;
      render();
    });

    // Clear draft
    container.querySelector('#btn-clear-draft').addEventListener('click', () => {
      setLabDraft(lab.id, '');
      clearLabResult(lab.id);
      lastGrade = null;
      if (onGradeChange) onGradeChange();
      render();
    });

    // Hints & Solution drawers
    container.querySelector('#btn-lab-hint').addEventListener('click', () => {
      showHints = !showHints;
      render();
    });

    container.querySelector('#btn-lab-solution').addEventListener('click', () => {
      showSolution = !showSolution;
      render();
    });

    // Run Sample Answer & Grade
    container.querySelector('#btn-lab-sample').addEventListener('click', () => {
      setLabDraft(lab.id, lab.sampleAnswer);
      const res = gradeEssayAnswer(lab, lab.sampleAnswer);
      setLabResult(lab.id, res);
      lastGrade = { labId: lab.id, result: res };
      if (onGradeChange) onGradeChange();
      render();
    });

    // Grade current essay
    container.querySelector('#btn-lab-grade').addEventListener('click', () => {
      const currentText = textarea.value;
      setLabDraft(lab.id, currentText);
      const res = gradeEssayAnswer(lab, currentText);
      setLabResult(lab.id, res);
      lastGrade = { labId: lab.id, result: res };
      if (onGradeChange) onGradeChange();
      render();
    });

    // Column Resizer (drag + double click reset)
    const colResizer = container.querySelector('#split-resizer-col');
    if (colResizer && workspace) {
      colResizer.addEventListener('dblclick', () => {
        workspace.style.setProperty('--split-left', '46%');
        setPref('splitRatio', 46);
      });

      colResizer.addEventListener('mousedown', (e) => {
        e.preventDefault();
        colResizer.classList.add('is-dragging');
        const rect = workspace.getBoundingClientRect();
        const onMove = (ev) => {
          const pct = Math.min(68, Math.max(26, ((ev.clientX - rect.left) / rect.width) * 100));
          workspace.style.setProperty('--split-left', `${pct.toFixed(1)}%`);
        };
        const onUp = (ev) => {
          colResizer.classList.remove('is-dragging');
          const pct = Math.min(68, Math.max(26, ((ev.clientX - rect.left) / rect.width) * 100));
          setPref('splitRatio', Math.round(pct));
          window.removeEventListener('mousemove', onMove);
          window.removeEventListener('mouseup', onUp);
        };
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onUp);
      });
    }

    // Row Resizer (editor height)
    const rowResizer = container.querySelector('#split-resizer-row');
    if (rowResizer) {
      rowResizer.addEventListener('dblclick', () => {
        textarea.style.setProperty('--editor-height', '420px');
        setPref('editorHeight', 420);
      });

      rowResizer.addEventListener('mousedown', (e) => {
        e.preventDefault();
        const startY = e.clientY;
        const startH = textarea.getBoundingClientRect().height;
        const onMove = (ev) => {
          const h = Math.min(820, Math.max(220, startH + (ev.clientY - startY)));
          textarea.style.setProperty('--editor-height', `${Math.round(h)}px`);
        };
        const onUp = (ev) => {
          const h = Math.min(820, Math.max(220, startH + (ev.clientY - startY)));
          setPref('editorHeight', Math.round(h));
          window.removeEventListener('mousemove', onMove);
          window.removeEventListener('mouseup', onUp);
        };
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onUp);
      });
    }
  }

  render();
}
