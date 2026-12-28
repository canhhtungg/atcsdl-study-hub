import { PRIORITY_GROUPS, THEORY_QUESTIONS } from '../../data/theory_bank.js';
import { getState, setPref, toggleTheoryMastered } from '../storage.js';
import { normalizeText } from '../essay_grader.js';

const CHAPTERS = ['all', 'Chương 1', 'Chương 2', 'Chương 3', 'Chương 4', 'Chương 5', 'Chương 6', 'Dự phòng'];

const SORT_OPTIONS = [
  { value: 'default', label: 'Sắp xếp: Mặc định (Ưu tiên)' },
  { value: 'chapter-asc', label: 'Sắp xếp: Chương tăng dần (1 → 6)' },
  { value: 'chapter-desc', label: 'Sắp xếp: Chương giảm dần (6 → 1)' }
];

const VALID_SORTS = new Set(SORT_OPTIONS.map((o) => o.value));

function getChapterRank(chapter) {
  const match = String(chapter || '').match(/(\d+)/);
  return match ? Number(match[1]) : null;
}

export function sortTheoryQuestions(questions, sortMode = 'default', indexMap = null) {
  if (sortMode !== 'chapter-asc' && sortMode !== 'chapter-desc') {
    return questions;
  }
  const dir = sortMode === 'chapter-desc' ? -1 : 1;
  return [...questions].sort((a, b) => {
    const rankA = getChapterRank(a.chapter);
    const rankB = getChapterRank(b.chapter);
    if (rankA !== rankB) {
      if (rankA === null) return 1;
      if (rankB === null) return -1;
      return (rankA - rankB) * dir;
    }
    if (indexMap) {
      return (indexMap.get(a.id) ?? 0) - (indexMap.get(b.id) ?? 0);
    }
    return 0;
  });
}

export function renderTheoryBankView(container, initialQuestionId = null) {
  let activeFilter = 'all'; // 'all' | 'top' | 'star' | 'at21' | 'unmastered' | 'backup'
  let activeChapter = 'all';
  const savedSort = getState().theorySort;
  let activeSort = VALID_SORTS.has(savedSort) ? savedSort : 'default';
  let searchQuery = '';
  const openIds = new Set(initialQuestionId ? [initialQuestionId] : []);

  const totalCount = THEORY_QUESTIONS.length;
  const topCount = THEORY_QUESTIONS.filter((q) => q.priority === 'top').length;
  const starCount = THEORY_QUESTIONS.filter((q) => q.starred).length;
  const at21Count = THEORY_QUESTIONS.filter((q) => q.at21).length;
  const backupCount = THEORY_QUESTIONS.filter((q) => q.priority === 'backup').length;

  function getFilteredQuestions() {
    const state = getState();
    const normQuery = normalizeText(searchQuery);
    const tokens = normQuery ? normQuery.split(' ').filter(Boolean) : [];

    return THEORY_QUESTIONS.filter((q, idx) => {
      if (activeFilter === 'top' && q.priority !== 'top') return false;
      if (activeFilter === 'star' && !q.starred) return false;
      if (activeFilter === 'at21' && !q.at21) return false;
      if (activeFilter === 'backup' && q.priority !== 'backup') return false;
      if (activeFilter === 'unmastered' && state.theoryMastered?.[q.id]) return false;

      if (activeChapter !== 'all' && q.chapter !== activeChapter) return false;

      if (tokens.length > 0) {
        const plainAnswer = q.answerHtml.replace(/<[^>]+>/g, ' ');
        const hay = normalizeText(`#${idx + 1} ${q.code} ${q.chapter} ${q.exams.join(' ')} ${q.question} ${q.memoryHook} ${plainAnswer}`);
        if (!tokens.every((t) => hay.includes(t))) return false;
      }
      return true;
    });
  }

  function updateSummaryBar() {
    const state = getState();
    const masteredMap = state.theoryMastered || {};
    const masteredCount = THEORY_QUESTIONS.filter((q) => Boolean(masteredMap[q.id])).length;
    const unmasteredCount = totalCount - masteredCount;
    const pct = Math.round((masteredCount / Math.max(1, totalCount)) * 100);

    const subEl = container.querySelector('#tb-progress-text');
    const barEl = container.querySelector('#tb-progress-fill');
    const unEl = container.querySelector('[data-tb-count="unmastered"]');
    if (subEl) subEl.textContent = `Đã thuộc ${masteredCount}/${totalCount} câu (${pct}%)`;
    if (barEl) {
      barEl.style.width = `${pct}%`;
      barEl.classList.toggle('is-complete', masteredCount === totalCount);
    }
    if (unEl) unEl.textContent = String(unmasteredCount);
  }

  function renderCardHtml(q, globalIdx, isMastered, isOpen) {
    const codeClass = q.priority === 'top'
      ? 'accent'
      : q.starred
        ? 'warning'
        : q.priority === 'backup'
          ? ''
          : '';

    return `
      <article class="tb-card ${isOpen ? 'is-open' : ''} ${isMastered ? 'is-mastered' : ''}" data-qid="${q.id}">
        <button type="button" class="tb-trigger" aria-expanded="${isOpen ? 'true' : 'false'}">
          <div class="tb-trigger-main">
            <div class="tb-meta-row">
              <span class="tb-index">#${globalIdx + 1}</span>
              <span class="pill ${codeClass}">${q.code}</span>
              <span class="pill">${q.chapter}</span>
              ${q.exams.map((ex) => `<span class="pill ${q.priority === 'top' ? 'success' : ''}">${ex}</span>`).join('')}
              ${q.at21 && !q.exams.some((e) => e.includes('AT21')) && !q.code.includes('AT21') ? `<span class="pill">AT21</span>` : ''}
            </div>
            <div class="tb-question">${q.question}</div>
          </div>
          <div class="tb-trigger-right">
            ${isMastered ? `<span class="pill success tb-done-pill">Đã thuộc</span>` : ''}
            <span class="tb-chevron" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </span>
          </div>
        </button>

        <div class="tb-body" ${isOpen ? '' : 'hidden'}>
          <div class="tb-hook">
            <strong>Từ khóa ghi nhớ nhanh:</strong> ${q.memoryHook}
          </div>
          <div class="tb-answer">
            ${q.answerHtml}
          </div>
          <div class="tb-actions">
            <button type="button" class="oral-rate-btn is-solid ${isMastered ? 'active' : ''}" data-toggle-master="${q.id}">
              ${isMastered ? '✓ Đã thuộc câu này' : 'Đánh dấu Đã thuộc'}
            </button>
            <button type="button" class="btn-ghost-sm" data-collapse-card="${q.id}">Thu gọn</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderList() {
    const listEl = container.querySelector('#tb-list');
    if (!listEl) return;

    const state = getState();
    const masteredMap = state.theoryMastered || {};
    const filtered = getFilteredQuestions();

    const countEl = container.querySelector('#tb-visible-count');
    if (countEl) {
      countEl.textContent = filtered.length === totalCount
        ? `${totalCount} câu hỏi lý thuyết`
        : `Hiển thị ${filtered.length} / ${totalCount} câu hỏi`;
    }

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="card"><div class="empty-state">Không tìm thấy câu hỏi lý thuyết phù hợp với bộ lọc hiện tại.</div></div>`;
      return;
    }

    const indexMap = new Map(THEORY_QUESTIONS.map((q, i) => [q.id, i]));
    const showGroupHeaders = activeFilter === 'all' && activeChapter === 'all' && !searchQuery.trim();

    if (showGroupHeaders) {
      listEl.innerHTML = PRIORITY_GROUPS.map((grp) => {
        const items = sortTheoryQuestions(
          filtered.filter((q) => q.priority === grp.id),
          activeSort,
          indexMap
        );
        if (items.length === 0) return '';
        return `
          <section class="tb-group">
            <div class="tb-group-head">
              <div>
                <h2 class="tb-group-title">${grp.title}</h2>
                <p class="tb-group-desc">${grp.desc}</p>
              </div>
              <span class="pill">${items.length} câu</span>
            </div>
            <div class="tb-cards">
              ${items.map((q) => renderCardHtml(q, indexMap.get(q.id), Boolean(masteredMap[q.id]), openIds.has(q.id))).join('')}
            </div>
          </section>
        `;
      }).join('');
    } else {
      const sortedFiltered = sortTheoryQuestions(filtered, activeSort, indexMap);
      listEl.innerHTML = `
        <div class="tb-cards">
          ${sortedFiltered.map((q) => renderCardHtml(q, indexMap.get(q.id), Boolean(masteredMap[q.id]), openIds.has(q.id))).join('')}
        </div>
      `;
    }

    listEl.querySelectorAll('.tb-card').forEach((card) => {
      const qid = card.dataset.qid;
      const trigger = card.querySelector('.tb-trigger');
      const body = card.querySelector('.tb-body');

      const setOpen = (nextOpen) => {
        if (nextOpen) openIds.add(qid);
        else openIds.delete(qid);
        body.hidden = !nextOpen;
        card.classList.toggle('is-open', nextOpen);
        trigger.setAttribute('aria-expanded', String(nextOpen));
      };

      trigger.addEventListener('click', () => setOpen(body.hidden));

      card.querySelector('[data-collapse-card]')?.addEventListener('click', () => {
        setOpen(false);
        trigger.focus();
      });

      card.querySelector('[data-toggle-master]')?.addEventListener('click', (e) => {
        const cur = Boolean(getState().theoryMastered?.[qid]);
        const next = !cur;
        toggleTheoryMastered(qid, next);
        card.classList.toggle('is-mastered', next);

        const btn = e.currentTarget;
        btn.classList.toggle('active', next);
        btn.textContent = next ? '✓ Đã thuộc câu này' : 'Đánh dấu Đã thuộc';

        const rightEl = card.querySelector('.tb-trigger-right');
        const existingPill = rightEl.querySelector('.tb-done-pill');
        if (next && !existingPill) {
          const pill = document.createElement('span');
          pill.className = 'pill success tb-done-pill';
          pill.textContent = 'Đã thuộc';
          rightEl.insertBefore(pill, rightEl.firstChild);
        } else if (!next && existingPill) {
          existingPill.remove();
        }

        updateSummaryBar();
        if (activeFilter === 'unmastered' && next) {
          renderList();
        }
      });
    });
  }

  const initialState = getState();
  const initMastered = THEORY_QUESTIONS.filter((q) => Boolean(initialState.theoryMastered?.[q.id])).length;
  const initPct = Math.round((initMastered / Math.max(1, totalCount)) * 100);

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-row">
        <div>
          <h1 class="page-title">Học lý thuyết</h1>
          <p class="page-subtitle">Trọn bộ 34 câu hỏi đề cương + Đề cương AT21 (${totalCount} câu) · Sắp xếp ưu tiên câu có dấu <code>★</code> &amp; câu đã ra ở đề gần đây · Bấm vào từng câu để mở dàn ý bài làm chuẩn</p>
        </div>
      </div>
      <div class="tb-progress-wrap">
        <div class="tb-progress-meta">
          <span id="tb-progress-text">Đã thuộc ${initMastered}/${totalCount} câu (${initPct}%)</span>
          <span id="tb-visible-count" class="muted">${totalCount} câu hỏi lý thuyết</span>
        </div>
        <div class="progress-track">
          <div id="tb-progress-fill" class="progress-fill ${initMastered === totalCount ? 'is-complete' : ''}" style="width:${initPct}%"></div>
        </div>
      </div>
    </div>

    <div class="tb-toolbar">
      <div class="filter-pills">
        <button type="button" class="filter-pill active" data-tb-filter="all">Tất cả (${totalCount})</button>
        <button type="button" class="filter-pill" data-tb-filter="top">Đề gần đây &amp; ★ (${topCount})</button>
        <button type="button" class="filter-pill" data-tb-filter="star">Đánh dấu ★ (${starCount})</button>
        <button type="button" class="filter-pill" data-tb-filter="at21">Đề cương AT21 (${at21Count})</button>
        <button type="button" class="filter-pill" data-tb-filter="unmastered">Chưa thuộc (<span data-tb-count="unmastered">${totalCount - initMastered}</span>)</button>
        <button type="button" class="filter-pill" data-tb-filter="backup">Dự phòng (${backupCount})</button>
      </div>

      <div class="tb-controls-row">
        <div class="tb-search-box">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input id="tb-search-input" type="search" placeholder="Tìm nhanh theo số câu, chủ đề (VD: Câu 16, TDE, BLP, Tracker, SQL Injection)..." autocomplete="off" />
        </div>
        <select id="tb-chapter-select" class="tb-chapter-select" aria-label="Lọc theo chương">
          ${CHAPTERS.map((ch) => `<option value="${ch}">${ch === 'all' ? 'Tất cả chương' : ch}</option>`).join('')}
        </select>
        <select id="tb-sort-select" class="tb-chapter-select tb-sort-select" aria-label="Sắp xếp câu hỏi trong từng nhóm">
          ${SORT_OPTIONS.map((opt) => `<option value="${opt.value}" ${opt.value === activeSort ? 'selected' : ''}>${opt.label}</option>`).join('')}
        </select>
        <div class="tb-expand-btns">
          <button type="button" class="btn-secondary-sm" id="tb-expand-all">Mở tất cả</button>
          <button type="button" class="btn-secondary-sm" id="tb-collapse-all">Thu gọn</button>
        </div>
      </div>
    </div>

    <div id="tb-list" class="tb-list"></div>
  `;

  container.querySelectorAll('[data-tb-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.tbFilter;
      container.querySelectorAll('[data-tb-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      renderList();
    });
  });

  container.querySelector('#tb-chapter-select').addEventListener('change', (e) => {
    activeChapter = e.target.value;
    renderList();
  });

  container.querySelector('#tb-sort-select').addEventListener('change', (e) => {
    const nextSort = e.target.value;
    activeSort = VALID_SORTS.has(nextSort) ? nextSort : 'default';
    setPref('theorySort', activeSort);
    renderList();
  });

  container.querySelector('#tb-search-input').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderList();
  });

  container.querySelector('#tb-expand-all').addEventListener('click', () => {
    getFilteredQuestions().forEach((q) => openIds.add(q.id));
    renderList();
  });

  container.querySelector('#tb-collapse-all').addEventListener('click', () => {
    openIds.clear();
    renderList();
  });

  renderList();

  if (initialQuestionId) {
    requestAnimationFrame(() => {
      const target = container.querySelector(`.tb-card[data-qid="${initialQuestionId}"]`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
}
