import { getAllQuizzes, getAllOral } from '../../data/days/index.js';
import { getState, setQuizAnswer, resetDayQuizzes, setOralStatus } from '../storage.js';

const LETTERS = ['A', 'B', 'C', 'D'];

export function renderReviewView(container) {
  const allQuizzes = getAllQuizzes();
  const allOral = getAllOral();
  let mode = 'quiz'; // 'quiz' | 'oral'
  let quizFilter = 'wrong';
  let quizOrder = allQuizzes.map((q) => q.id);

  function render() {
    const state = getState();
    const reviewOral = allOral.filter((o) => state.oralStatus[o.id] === 'review');
    const wrongCount = allQuizzes.filter((q) => state.quizAnswers[q.id] !== undefined && state.quizAnswers[q.id] !== q.answer).length;
    const unCount = allQuizzes.filter((q) => state.quizAnswers[q.id] === undefined).length;
    const correctCount = allQuizzes.filter((q) => state.quizAnswers[q.id] === q.answer).length;

    container.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">Ôn tập tổng hợp</h1>
        <p class="page-subtitle">Trắc nghiệm toàn khóa (${correctCount}/${allQuizzes.length} đúng) &amp; Hàng đợi Luyện lý thuyết cần ôn (${reviewOral.length} câu)</p>
      </div>

      <div class="segmented-control" style="grid-template-columns: repeat(2, 1fr); max-width: 480px;">
        <button type="button" class="segment-btn ${mode === 'quiz' ? 'active' : ''}" data-mode="quiz">
          <span>Trắc nghiệm tổng hợp</span>
          <span class="segment-count">${allQuizzes.length}</span>
        </button>
        <button type="button" class="segment-btn ${mode === 'oral' ? 'active' : ''}" data-mode="oral">
          <span>Luyện lý thuyết cần ôn</span>
          <span class="segment-count">${reviewOral.length}</span>
        </button>
      </div>

      <div id="review-body"></div>
    `;

    container.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        render();
      });
    });

    const body = container.querySelector('#review-body');
    if (mode === 'quiz') {
      renderCombinedQuiz(body, { wrongCount, unCount });
    } else {
      renderOralQueue(body, reviewOral);
    }
  }

  function renderCombinedQuiz(body, counts) {
    body.innerHTML = `
      <div class="quiz-toolbar">
        <div class="filter-pills">
          <button type="button" class="filter-pill ${quizFilter === 'wrong' ? 'active' : ''}" data-filter="wrong">
            Làm sai (<span data-rc="wrong">${counts.wrongCount}</span>)
          </button>
          <button type="button" class="filter-pill ${quizFilter === 'unanswered' ? 'active' : ''}" data-filter="unanswered">
            Chưa làm (<span data-rc="unanswered">${counts.unCount}</span>)
          </button>
          <button type="button" class="filter-pill ${quizFilter === 'all' ? 'active' : ''}" data-filter="all">
            Tất cả (${allQuizzes.length})
          </button>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn-secondary-sm" id="btn-rev-shuffle">Xáo trộn</button>
          <button type="button" class="btn-secondary-sm" id="btn-rev-reset">Làm lại toàn bộ</button>
        </div>
      </div>
      <div class="quiz-list" id="rev-quiz-list"></div>
    `;

    body.querySelectorAll('.filter-pill').forEach((p) => {
      p.addEventListener('click', () => {
        quizFilter = p.dataset.filter;
        body.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('active', b === p));
        paintList();
      });
    });

    body.querySelector('#btn-rev-shuffle').addEventListener('click', () => {
      const arr = [...quizOrder];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      quizOrder = arr;
      paintList();
    });

    body.querySelector('#btn-rev-reset').addEventListener('click', () => {
      if (window.confirm('Xóa toàn bộ đáp án trắc nghiệm của cả 6 ngày để làm lại?')) {
        resetDayQuizzes(allQuizzes.map((q) => q.id));
        quizFilter = 'all';
        render();
      }
    });

    function paintCard(cardEl, q, idx) {
      const chosen = getState().quizAnswers[q.id];
      const isAnswered = chosen !== undefined;
      const isCorrect = chosen === q.answer;
      cardEl.innerHTML = `
        <div class="quiz-q-head">
          <div class="quiz-q-text"><span class="pill" style="margin-right:6px;">Ngày ${q.day}</span>Câu ${idx + 1}. ${q.question}</div>
          ${isAnswered ? `<span class="pill ${isCorrect ? 'success' : 'danger'}">${isCorrect ? 'Đúng' : 'Sai'}</span>` : ''}
        </div>
        <div class="quiz-options">
          ${q.options.map((opt, oi) => {
            let cls = '';
            if (isAnswered) {
              if (oi === q.answer) cls = 'is-correct';
              else if (oi === chosen) cls = 'is-wrong';
            }
            return `
              <button type="button" class="quiz-opt ${cls}" data-opt="${oi}">
                <span class="quiz-opt-letter">${LETTERS[oi]}</span>
                <span>${opt}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${isAnswered ? `
          <div class="quiz-explain ${isCorrect ? 'is-correct' : 'is-wrong'}">
            <strong>${isCorrect ? 'Chính xác' : `Đáp án đúng: ${LETTERS[q.answer]}`}.</strong> ${q.explain}
          </div>
        ` : ''}
      `;

      cardEl.querySelectorAll('.quiz-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          setQuizAnswer(q.id, Number(btn.dataset.opt));
          paintCard(cardEl, q, idx);
          const st = getState();
          const wEl = body.querySelector('[data-rc="wrong"]');
          const uEl = body.querySelector('[data-rc="unanswered"]');
          if (wEl) wEl.textContent = allQuizzes.filter((x) => st.quizAnswers[x.id] !== undefined && st.quizAnswers[x.id] !== x.answer).length;
          if (uEl) uEl.textContent = allQuizzes.filter((x) => st.quizAnswers[x.id] === undefined).length;
        });
      });
    }

    function paintList() {
      const listEl = body.querySelector('#rev-quiz-list');
      const st = getState();
      const ordered = quizOrder.map((id) => allQuizzes.find((q) => q.id === id)).filter(Boolean);
      const filtered = ordered.filter((q) => {
        const chosen = st.quizAnswers[q.id];
        if (quizFilter === 'wrong') return chosen !== undefined && chosen !== q.answer;
        if (quizFilter === 'unanswered') return chosen === undefined;
        return true;
      });

      if (filtered.length === 0) {
        listEl.innerHTML = `<div class="card"><div class="empty-state">Không có câu hỏi nào trong bộ lọc hiện tại.</div></div>`;
        return;
      }

      listEl.innerHTML = filtered.map((q, idx) => `<article class="quiz-card" data-qid="${q.id}" data-idx="${idx}"></article>`).join('');
      listEl.querySelectorAll('.quiz-card').forEach((cardEl) => {
        const q = allQuizzes.find((item) => item.id === cardEl.dataset.qid);
        paintCard(cardEl, q, Number(cardEl.dataset.idx));
      });
    }

    paintList();
  }

  function renderOralQueue(body, reviewOral) {
    if (reviewOral.length === 0) {
      body.innerHTML = `
        <div class="card">
          <div class="empty-state">Hàng đợi Luyện lý thuyết cần ôn đang trống. Khi học tab <strong>Luyện lý thuyết</strong> ở mỗi ngày, bấm <em>Cần ôn lại</em> để đưa câu yếu vào đây.</div>
        </div>
      `;
      return;
    }

    body.innerHTML = `
      <div class="oral-list">
        ${reviewOral.map((item) => `
          <article class="oral-card" data-oid="${item.id}">
            <button type="button" class="oral-trigger" aria-expanded="false">
              <span class="oral-q"><span class="pill warning" style="margin-right:8px;">Ngày ${item.day}</span>${item.question}</span>
              <span class="pill">Bấm xem đáp án</span>
            </button>
            <div class="oral-body" hidden>
              <div class="oral-answer">${item.answer}</div>
              <div class="oral-actions">
                <button type="button" class="oral-rate-btn is-solid" data-mark-solid="${item.id}">Chuyển sang Đã vững</button>
                <a class="btn-ghost-sm" href="#/day/${item.day}/oral">Mở Ngày ${item.day} →</a>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    `;

    body.querySelectorAll('.oral-card').forEach((card) => {
      const trigger = card.querySelector('.oral-trigger');
      const content = card.querySelector('.oral-body');
      trigger.addEventListener('click', () => {
        const isOpen = !content.hidden;
        content.hidden = isOpen;
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });

    body.querySelectorAll('[data-mark-solid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setOralStatus(btn.dataset.markSolid, 'solid');
        render();
      });
    });
  }

  render();
}
