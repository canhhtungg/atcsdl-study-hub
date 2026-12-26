import { getDayByNumber } from '../../data/days/index.js';
import {
  getState,
  setQuizAnswer,
  resetDayQuizzes,
  setOralStatus,
  toggleChecklist
} from '../storage.js';

const LETTERS = ['A', 'B', 'C', 'D'];

const DAY_PRACTICE_LINKS = {
  1: { href: '#/practice/systemr', label: 'Mở bảng vẽ kéo thả sơ đồ System R →' },
  2: { href: '#/practice/sdb', label: 'Mở phòng thực hành SDB Tracker & Check SQL →' },
  3: { href: '#/practice/blp-il', label: 'Mở phòng thực hành Ma trận BLP & Gắn tem Integrity Lock →' },
  4: { href: '#/practice/er-sql', label: 'Mở bảng vẽ E-R kéo thả, Lược đồ & Check SQL →' },
  5: { href: '#/practice/essay', label: 'Mở phòng Tự luận mở (Mật mã Ch4 & Database IDS Ch6) →' },
  6: { href: '#/exams', label: 'Vào Kho 9 đề thi mẫu bấm giờ 90 phút →' }
};

export function renderDayView(container, dayNum, activeTab = 'theory') {
  const day = getDayByNumber(dayNum);
  const validTabs = ['theory', 'quiz', 'oral', 'checklist'];
  const tab = validTabs.includes(activeTab) ? activeTab : 'theory';

  let quizFilter = 'all';
  let quizOrder = day.quizzes.map((q) => q.id);
  let allFlipped = false;

  function computeBadges() {
    const state = getState();
    const quizCorrect = day.quizzes.filter((q) => state.quizAnswers[q.id] === q.answer).length;
    const quizAnswered = day.quizzes.filter((q) => state.quizAnswers[q.id] !== undefined).length;
    const quizWrong = day.quizzes.filter((q) => state.quizAnswers[q.id] !== undefined && state.quizAnswers[q.id] !== q.answer).length;
    const quizUnanswered = day.quizzes.length - quizAnswered;
    const oralSolid = day.oral.filter((o) => state.oralStatus[o.id] === 'solid').length;
    const checkDone = day.checklist.filter((_, i) => Boolean(state.checklists[`d${day.day}-${i}`])).length;
    return { quizCorrect, quizAnswered, quizWrong, quizUnanswered, oralSolid, checkDone };
  }

  function updateHeaderCounts() {
    const b = computeBadges();
    const qTab = container.querySelector('[data-badge="quiz"]');
    const oTab = container.querySelector('[data-badge="oral"]');
    const cTab = container.querySelector('[data-badge="checklist"]');
    if (qTab) qTab.textContent = `${b.quizCorrect}/${day.quizzes.length}`;
    if (oTab) oTab.textContent = `${b.oralSolid}/${day.oral.length}`;
    if (cTab) cTab.textContent = `${b.checkDone}/${day.checklist.length}`;

    const fAll = container.querySelector('[data-filter-count="all"]');
    const fUn = container.querySelector('[data-filter-count="unanswered"]');
    const fWr = container.querySelector('[data-filter-count="wrong"]');
    if (fAll) fAll.textContent = day.quizzes.length;
    if (fUn) fUn.textContent = b.quizUnanswered;
    if (fWr) fWr.textContent = b.quizWrong;
  }

  function renderQuizCardInner(q, idx) {
    const state = getState();
    const chosen = state.quizAnswers[q.id];
    const isAnswered = chosen !== undefined;
    const isCorrect = chosen === q.answer;

    return `
      <div class="quiz-q-head">
        <div class="quiz-q-text">Câu ${idx + 1}. ${q.question}</div>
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
            <button type="button" class="quiz-opt ${cls}" data-qid="${q.id}" data-opt="${oi}">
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
  }

  function renderQuizListOnly() {
    const listEl = container.querySelector('#quiz-list');
    if (!listEl) return;
    const state = getState();
    const ordered = quizOrder.map((id) => day.quizzes.find((q) => q.id === id)).filter(Boolean);
    const filtered = ordered.filter((q) => {
      const chosen = state.quizAnswers[q.id];
      if (quizFilter === 'unanswered') return chosen === undefined;
      if (quizFilter === 'wrong') return chosen !== undefined && chosen !== q.answer;
      return true;
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="card"><div class="empty-state">Không có câu hỏi nào trong bộ lọc này.</div></div>`;
      return;
    }

    listEl.innerHTML = filtered.map((q, idx) => `
      <article class="quiz-card" data-card-qid="${q.id}" data-card-idx="${idx}">
        ${renderQuizCardInner(q, idx)}
      </article>
    `).join('');

    listEl.querySelectorAll('.quiz-card').forEach((cardEl) => {
      bindQuizCardEvents(cardEl);
    });
  }

  function bindQuizCardEvents(cardEl) {
    const qid = cardEl.dataset.cardQid;
    const idx = Number(cardEl.dataset.cardIdx);
    const q = day.quizzes.find((item) => item.id === qid);
    if (!q) return;

    cardEl.querySelectorAll('.quiz-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        const optIdx = Number(btn.dataset.opt);
        setQuizAnswer(q.id, optIdx);
        cardEl.innerHTML = renderQuizCardInner(q, idx);
        bindQuizCardEvents(cardEl);
        updateHeaderCounts();
      });
    });
  }

  function renderTabBody(tabBody) {
    const state = getState();

    if (tab === 'theory') {
      const pl = DAY_PRACTICE_LINKS[day.day];
      tabBody.innerHTML = day.theory.map((sec) => `
        <section class="theory-section">
          <h3>${sec.title}</h3>
          ${sec.html}
        </section>
      `).join('') + (pl ? `
        <div class="callout info" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <span><strong>Sẵn sàng áp dụng kiến thức Ngày ${day.day}?</strong> Chuyển sang phòng thực hành chuyên biệt tương ứng.</span>
          <a href="${pl.href}" class="btn-primary" style="height:32px;font-size:13px;">${pl.label}</a>
        </div>
      ` : '');
      return;
    }

    if (tab === 'quiz') {
      const b = computeBadges();
      tabBody.innerHTML = `
        <div class="flashcard-header">
          <h3 style="margin:0;font-size:17px;">Flashcards 3D (${day.flashcards.length} thẻ)</h3>
          <button type="button" class="btn-secondary-sm" id="btn-flip-all">Lật tất cả</button>
        </div>

        <div class="flashcards-grid" id="flashcards-grid">
          ${day.flashcards.map((fc, idx) => `
            <div class="fc-scene" data-fc-idx="${idx}" tabindex="0" role="button" aria-label="Lật thẻ ${idx + 1}">
              <div class="fc-card">
                <div class="fc-face fc-front">
                  <div class="fc-tag">Thẻ ${idx + 1} · Câu hỏi</div>
                  <div class="fc-text">${fc.front}</div>
                  <div class="fc-hint">Bấm để lật xem đáp án</div>
                </div>
                <div class="fc-face fc-back">
                  <div class="fc-tag">Thẻ ${idx + 1} · Cốt lõi</div>
                  <div class="fc-text">${fc.back}</div>
                  <div class="fc-hint">Bấm để quay lại</div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="quiz-toolbar">
          <div class="filter-pills">
            <button type="button" class="filter-pill ${quizFilter === 'all' ? 'active' : ''}" data-filter="all">
              Tất cả (<span data-filter-count="all">${day.quizzes.length}</span>)
            </button>
            <button type="button" class="filter-pill ${quizFilter === 'unanswered' ? 'active' : ''}" data-filter="unanswered">
              Chưa làm (<span data-filter-count="unanswered">${b.quizUnanswered}</span>)
            </button>
            <button type="button" class="filter-pill ${quizFilter === 'wrong' ? 'active' : ''}" data-filter="wrong">
              Làm sai (<span data-filter-count="wrong">${b.quizWrong}</span>)
            </button>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn-secondary-sm" id="btn-shuffle-quiz">Xáo trộn</button>
            <button type="button" class="btn-secondary-sm" id="btn-reset-quiz">Làm lại</button>
          </div>
        </div>

        <div class="quiz-list" id="quiz-list"></div>
      `;

      tabBody.querySelectorAll('.fc-scene').forEach((scene) => {
        const toggle = () => scene.querySelector('.fc-card').classList.toggle('is-flipped');
        scene.addEventListener('click', toggle);
        scene.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
          }
        });
      });

      tabBody.querySelector('#btn-flip-all').addEventListener('click', (e) => {
        allFlipped = !allFlipped;
        tabBody.querySelectorAll('.fc-card').forEach((card) => {
          card.classList.toggle('is-flipped', allFlipped);
        });
        e.currentTarget.textContent = allFlipped ? 'Úp tất cả' : 'Lật tất cả';
      });

      tabBody.querySelectorAll('.filter-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
          quizFilter = pill.dataset.filter;
          tabBody.querySelectorAll('.filter-pill').forEach((p) => p.classList.toggle('active', p === pill));
          renderQuizListOnly();
        });
      });

      tabBody.querySelector('#btn-shuffle-quiz').addEventListener('click', () => {
        const arr = [...quizOrder];
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        quizOrder = arr;
        renderQuizListOnly();
      });

      tabBody.querySelector('#btn-reset-quiz').addEventListener('click', () => {
        resetDayQuizzes(day.quizzes.map((q) => q.id));
        quizFilter = 'all';
        tabBody.querySelectorAll('.filter-pill').forEach((p) => p.classList.toggle('active', p.dataset.filter === 'all'));
        updateHeaderCounts();
        renderQuizListOnly();
      });

      renderQuizListOnly();
      return;
    }

    if (tab === 'oral') {
      tabBody.innerHTML = `
        <div class="oral-list">
          ${day.oral.map((item, idx) => {
            const st = state.oralStatus[item.id] || '';
            return `
              <article class="oral-card" data-oid="${item.id}">
                <button type="button" class="oral-trigger" aria-expanded="false">
                  <span class="oral-q">${idx + 1}. ${item.question}</span>
                  <span class="pill ${st === 'solid' ? 'success' : st === 'review' ? 'warning' : ''}" data-oral-pill="${item.id}">
                    ${st === 'solid' ? 'Đã vững' : st === 'review' ? 'Cần ôn lại' : 'Bấm xem đáp án'}
                  </span>
                </button>
                <div class="oral-body" hidden>
                  <div class="oral-answer">${item.answer}</div>
                  <div class="oral-actions">
                    <button type="button" class="oral-rate-btn is-solid ${st === 'solid' ? 'active' : ''}" data-rate="solid">Đã vững</button>
                    <button type="button" class="oral-rate-btn is-review ${st === 'review' ? 'active' : ''}" data-rate="review">Cần ôn lại</button>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `;

      tabBody.querySelectorAll('.oral-card').forEach((card) => {
        const oid = card.dataset.oid;
        const trigger = card.querySelector('.oral-trigger');
        const body = card.querySelector('.oral-body');
        const pill = card.querySelector(`[data-oral-pill="${oid}"]`);

        trigger.addEventListener('click', () => {
          const isOpen = !body.hidden;
          body.hidden = isOpen;
          trigger.setAttribute('aria-expanded', String(!isOpen));
        });

        card.querySelectorAll('.oral-rate-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const rate = btn.dataset.rate;
            const cur = getState().oralStatus[oid];
            const next = cur === rate ? '' : rate;
            setOralStatus(oid, next);
            card.querySelectorAll('.oral-rate-btn').forEach((b) => b.classList.toggle('active', b.dataset.rate === next));
            pill.className = `pill ${next === 'solid' ? 'success' : next === 'review' ? 'warning' : ''}`;
            pill.textContent = next === 'solid' ? 'Đã vững' : next === 'review' ? 'Cần ôn lại' : 'Bấm xem đáp án';
            updateHeaderCounts();
          });
        });
      });
      return;
    }

    if (tab === 'checklist') {
      tabBody.innerHTML = `
        <div class="card">
          <h3 class="card-title">Danh sách tự kiểm cuối Ngày ${day.day}</h3>
          <div class="checklist-list">
            ${day.checklist.map((text, idx) => {
              const key = `d${day.day}-${idx}`;
              const checked = Boolean(state.checklists[key]);
              return `
                <label class="checklist-item ${checked ? 'is-checked' : ''}">
                  <input type="checkbox" data-ckey="${key}" ${checked ? 'checked' : ''} />
                  <span>${text}</span>
                </label>
              `;
            }).join('')}
          </div>
        </div>
      `;

      tabBody.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.addEventListener('change', () => {
          toggleChecklist(cb.dataset.ckey, cb.checked);
          cb.closest('.checklist-item').classList.toggle('is-checked', cb.checked);
          updateHeaderCounts();
        });
      });
    }
  }

  const b = computeBadges();
  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-row">
        <div>
          <div class="day-kicker">Ngày ${day.day}</div>
          <h1 class="page-title">${day.title}</h1>
          <p class="page-subtitle">${day.focus}</p>
        </div>
        <div style="display:flex;gap:8px;">
          ${day.day > 1 ? `<a class="btn-secondary-sm" href="#/day/${day.day - 1}/${tab}">← Ngày ${day.day - 1}</a>` : ''}
          ${day.day < 6 ? `<a class="btn-secondary-sm" href="#/day/${day.day + 1}/${tab}">Ngày ${day.day + 1} →</a>` : ''}
        </div>
      </div>
    </div>

    <div class="segmented-control" role="tablist" aria-label="Các phần học trong ngày">
      <a class="segment-btn ${tab === 'theory' ? 'active' : ''}" href="#/day/${day.day}/theory" role="tab" aria-selected="${tab === 'theory'}">
        <span>Lý thuyết</span>
      </a>
      <a class="segment-btn ${tab === 'quiz' ? 'active' : ''}" href="#/day/${day.day}/quiz" role="tab" aria-selected="${tab === 'quiz'}">
        <span>Flashcards &amp; Trắc nghiệm</span>
        <span class="segment-count" data-badge="quiz">${b.quizCorrect}/${day.quizzes.length}</span>
      </a>
      <a class="segment-btn ${tab === 'oral' ? 'active' : ''}" href="#/day/${day.day}/oral" role="tab" aria-selected="${tab === 'oral'}">
        <span>Luyện lý thuyết</span>
        <span class="segment-count" data-badge="oral">${b.oralSolid}/${day.oral.length}</span>
      </a>
      <a class="segment-btn ${tab === 'checklist' ? 'active' : ''}" href="#/day/${day.day}/checklist" role="tab" aria-selected="${tab === 'checklist'}">
        <span>Checklist</span>
        <span class="segment-count" data-badge="checklist">${b.checkDone}/${day.checklist.length}</span>
      </a>
    </div>

    <div id="day-tab-body"></div>
  `;

  renderTabBody(container.querySelector('#day-tab-body'));
}
