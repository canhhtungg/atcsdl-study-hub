import { DAYS, getAllLabs, getAllOral } from '../data/days/index.js';
import { THEORY_QUESTIONS } from '../data/theory_bank.js';
import { getState, setPref, subscribe } from './storage.js';
import { searchGlobal } from './search.js';
import { renderOverview } from './views/overview.js';
import { renderTheoryBankView } from './views/theory_bank.js';
import { renderDayView } from './views/day.js';
import { renderPracticeWorkspace } from './views/practice_pane.js';
import { practiceTabsBarHtml } from './views/practice_nav.js';
import { renderPracticeSystemR } from './views/practice_systemr.js';
import { renderPracticeERSql } from './views/practice_er_sql.js';
import { renderPracticeSDB } from './views/practice_sdb.js';
import { renderPracticeBlpIl } from './views/practice_blp_il.js';
import { renderPracticeCellTx } from './views/practice_cell_tx.js';
import { generateRandomOpenEssay } from './random_generators.js';
import { renderExamsView, cleanupExamsTimer } from './views/exams.js';
import { renderReferenceView } from './views/reference.js';
import { renderReviewView } from './views/review.js';

const mainEl = document.getElementById('main-content');
const topbarTitleEl = document.getElementById('topbar-title');
const sidebarDaysEl = document.getElementById('sidebar-days-list');
const sidebarTheoryBadge = document.getElementById('sidebar-theory-badge');
const sidebarReviewBadge = document.getElementById('sidebar-review-badge');
const sidebarToggleBtn = document.getElementById('sidebar-toggle');
const sidebarCloseMobileBtn = document.getElementById('sidebar-close-mobile');
const sidebarBackdrop = document.getElementById('sidebar-backdrop');
const themeToggleBtn = document.getElementById('theme-toggle');

// Search modal refs
const searchTrigger = document.getElementById('search-trigger');
const searchModal = document.getElementById('search-modal');
const searchInput = document.getElementById('global-search-input');
const searchResultsEl = document.getElementById('global-search-results');
const searchModalClose = document.getElementById('search-modal-close');

// Exam modal refs
const examModal = document.getElementById('exam-modal');
const examModalTitle = document.getElementById('exam-modal-title');
const examModalSubtitle = document.getElementById('exam-modal-subtitle');
const examModalBody = document.getElementById('exam-modal-body');
const examModalPager = document.getElementById('exam-modal-pager');
const examPagePrev = document.getElementById('exam-page-prev');
const examPageNext = document.getElementById('exam-page-next');
const examPageIndicator = document.getElementById('exam-page-indicator');
const examModalOpenRaw = document.getElementById('exam-modal-open-raw');
const examModalClose = document.getElementById('exam-modal-close');

let modalExam = null;
let modalPageIdx = 0;

function isMobile() {
  return window.innerWidth <= 960;
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
}

function applySidebarState(collapsed) {
  document.body.classList.toggle('sidebar-collapsed', Boolean(collapsed));
}

function closeMobileSidebar() {
  document.body.classList.remove('sidebar-mobile-open');
}

function toggleSidebar() {
  if (isMobile()) {
    document.body.classList.toggle('sidebar-mobile-open');
  } else {
    const next = !getState().sidebarCollapsed;
    setPref('sidebarCollapsed', next);
    applySidebarState(next);
  }
}

function renderSidebarDays() {
  const state = getState();
  sidebarDaysEl.innerHTML = DAYS.map((d) => {
    const totalCheck = d.checklist.length;
    const doneCheck = d.checklist.filter((_, idx) => Boolean(state.checklists[`d${d.day}-${idx}`])).length;
    const checkClass = doneCheck === totalCheck && totalCheck > 0
      ? 'is-done'
      : doneCheck > 0
        ? 'is-progress'
        : '';
    return `
      <a href="#/day/${d.day}/theory" class="nav-item" data-route="day-${d.day}">
        <span class="nav-day-num">${d.day}</span>
        <span class="nav-day-label">${d.shortTitle}</span>
        <span class="nav-badge ${checkClass}" title="Checklist Ngày ${d.day}: ${doneCheck}/${totalCheck} hoàn thành">${doneCheck}/${totalCheck}</span>
      </a>
    `;
  }).join('');

  const reviewCount = getAllOral().filter((o) => state.oralStatus[o.id] === 'review').length;
  if (reviewCount > 0) {
    sidebarReviewBadge.hidden = false;
    sidebarReviewBadge.textContent = String(reviewCount);
    sidebarReviewBadge.className = 'nav-badge is-warn';
  } else {
    sidebarReviewBadge.hidden = true;
  }

  if (sidebarTheoryBadge) {
    const masteredCount = THEORY_QUESTIONS.filter((q) => Boolean(state.theoryMastered?.[q.id])).length;
    const totalTheory = THEORY_QUESTIONS.length;
    sidebarTheoryBadge.textContent = `${masteredCount}/${totalTheory}`;
    sidebarTheoryBadge.className = `nav-badge ${masteredCount === totalTheory ? 'is-done' : masteredCount > 0 ? 'is-progress' : ''}`;
    sidebarTheoryBadge.title = `Học lý thuyết: đã thuộc ${masteredCount}/${totalTheory} câu`;
  }
}

function highlightNav(routeKey) {
  document.querySelectorAll('.sidebar .nav-item').forEach((el) => {
    el.classList.toggle('active', el.dataset.route === routeKey);
  });
}

// ============================================================================
// Global Search Modal
// ============================================================================

function openSearchModal() {
  searchModal.hidden = false;
  searchInput.value = '';
  renderSearchResults('');
  requestAnimationFrame(() => searchInput.focus());
}

function closeSearchModal() {
  searchModal.hidden = true;
}

function renderSearchResults(query) {
  const hits = searchGlobal(query);
  if (hits.length === 0) {
    searchResultsEl.innerHTML = `<div class="empty-state" style="padding:24px;">Không tìm thấy kết quả phù hợp.</div>`;
    return;
  }
  searchResultsEl.innerHTML = hits.map((hit) => `
    <a class="search-hit" href="${hit.href}">
      <div>
        <div class="search-hit-title">${hit.title}</div>
        <div class="search-hit-sub">${hit.subtitle}</div>
      </div>
      <span class="pill">${hit.kind}</span>
    </a>
  `).join('');

  searchResultsEl.querySelectorAll('.search-hit').forEach((a) => {
    a.addEventListener('click', () => closeSearchModal());
  });
}

// ============================================================================
// Exam Viewer Modal (Multi-page JPG + PDF)
// ============================================================================

function renderExamModalAsset() {
  if (!modalExam) return;
  const asset = modalExam.assets[modalPageIdx] || modalExam.assets[0];
  examModalTitle.textContent = modalExam.title;
  examModalSubtitle.textContent = asset.label || modalExam.period;
  examModalOpenRaw.href = asset.src;

  if (modalExam.assets.length > 1) {
    examModalPager.hidden = false;
    examPageIndicator.textContent = `${modalPageIdx + 1} / ${modalExam.assets.length}`;
    examPagePrev.disabled = modalPageIdx === 0;
    examPageNext.disabled = modalPageIdx >= modalExam.assets.length - 1;
  } else {
    examModalPager.hidden = true;
  }

  if (asset.type === 'pdf') {
    examModalBody.innerHTML = `<iframe src="${asset.src}" title="${modalExam.title}"></iframe>`;
  } else {
    examModalBody.innerHTML = `<img src="${asset.src}" alt="${modalExam.title} — ${asset.label}" />`;
  }
}

function openExamModal(exam) {
  modalExam = exam;
  modalPageIdx = 0;
  examModal.hidden = false;
  renderExamModalAsset();
}

function closeExamModal() {
  examModal.hidden = true;
  examModalBody.innerHTML = '';
}

// ============================================================================
// Hash Router
// ============================================================================

function parseRoute() {
  const raw = (window.location.hash || '#/').slice(1);
  const [pathPart, queryPart] = raw.split('?');
  const path = pathPart || '/';
  const params = new URLSearchParams(queryPart || '');
  return { path, params };
}

function route() {
  cleanupExamsTimer();
  closeMobileSidebar();
  const { path, params } = parseRoute();

  // Redirect legacy #/day/:n/practice to specialized practice tabs
  const legacyPractice = path.match(/^\/day\/(\d+)\/practice$/i);
  if (legacyPractice) {
    const map = { 1: 'systemr', 2: 'sdb', 3: 'blp-il', 4: 'er-sql', 5: 'essay', 6: 'essay' };
    window.location.hash = `#/practice/${map[Number(legacyPractice[1])] || 'systemr'}`;
    return;
  }

  const dayMatch = path.match(/^\/day\/(\d+)(?:\/([a-z]+))?$/i);
  if (dayMatch) {
    const dayNum = Math.min(6, Math.max(1, Number(dayMatch[1])));
    const tab = (dayMatch[2] || 'theory').toLowerCase();
    mainEl.classList.toggle('wide-layout', false);
    topbarTitleEl.textContent = `Ngày ${dayNum} · ${DAYS[dayNum - 1].shortTitle}`;
    highlightNav(`day-${dayNum}`);
    renderDayView(mainEl, dayNum, tab);
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  // Dedicated Practice Studios (all use 1400px wide layout)
  if (path === '/practice' || path === '/practice/systemr') {
    mainEl.classList.toggle('wide-layout', true);
    topbarTitleEl.textContent = 'Thực hành · Vẽ sơ đồ System R';
    highlightNav('practice-systemr');
    renderPracticeSystemR(mainEl);
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  if (path === '/practice/er-sql') {
    mainEl.classList.toggle('wide-layout', true);
    topbarTitleEl.textContent = 'Thực hành · Vẽ E-R, Lược đồ & SQL';
    highlightNav('practice-er-sql');
    renderPracticeERSql(mainEl);
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  if (path === '/practice/sdb') {
    mainEl.classList.toggle('wide-layout', true);
    topbarTitleEl.textContent = 'Thực hành · SDB Tracker & SQL';
    highlightNav('practice-sdb');
    renderPracticeSDB(mainEl);
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  if (path === '/practice/blp-il') {
    mainEl.classList.toggle('wide-layout', true);
    topbarTitleEl.textContent = 'Thực hành · BLP & Integrity Lock';
    highlightNav('practice-blp-il');
    renderPracticeBlpIl(mainEl);
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  if (path === '/practice/cell-tx') {
    mainEl.classList.toggle('wide-layout', true);
    topbarTitleEl.textContent = 'Thực hành · Giấu ô & Giao dịch';
    highlightNav('practice-cell-tx');
    renderPracticeCellTx(mainEl);
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  if (path === '/practice/essay') {
    mainEl.classList.toggle('wide-layout', true);
    topbarTitleEl.textContent = 'Thực hành · Tự luận mở';
    highlightNav('practice-essay');
    // ONLY open-ended theoretical essays (no duplicates from System R / ER / SDB / BLP / Cell Suppression tabs!)
    const all = getAllLabs();
    const openIds = ['lab-d5-1', 'lab-d5-2', 'lab-d3-3', 'lab-d2-3', 'lab-d6-1'];
    const openOnly = openIds.map((id) => all.find((l) => l.id === id)).filter(Boolean);
    mainEl.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">Thực hành — Tự luận mở</h1>
        <p class="page-subtitle">Các chuyên đề tự luận lý thuyết trọng tâm kèm sơ đồ mẫu &amp; tạo đề ngẫu nhiên · Các bài vẽ sơ đồ, SQL, ma trận &amp; giấu ô đã tách sang tab chuyên biệt</p>
      </div>
      ${practiceTabsBarHtml('essay')}
      <div id="practice-full-host"></div>
    `;
    renderPracticeWorkspace(mainEl.querySelector('#practice-full-host'), openOnly, {
      initialLabId: params.get('lab'),
      onGenerateRandom: generateRandomOpenEssay
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  if (path === '/theory') {
    mainEl.classList.toggle('wide-layout', false);
    topbarTitleEl.textContent = 'Học lý thuyết';
    highlightNav('theory-bank');
    renderTheoryBankView(mainEl, params.get('q'));
    if (!params.get('q')) window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  if (path === '/exams') {
    mainEl.classList.toggle('wide-layout', true);
    topbarTitleEl.textContent = 'Kho đề thi mẫu';
    highlightNav('exams');
    renderExamsView(mainEl, openExamModal, params.get('id'));
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  if (path === '/reference') {
    mainEl.classList.toggle('wide-layout', false);
    topbarTitleEl.textContent = 'Tra cứu & Công cụ';
    highlightNav('reference');
    renderReferenceView(mainEl);
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  if (path === '/review') {
    mainEl.classList.toggle('wide-layout', false);
    topbarTitleEl.textContent = 'Ôn tập tổng hợp';
    highlightNav('review');
    renderReviewView(mainEl);
    window.scrollTo({ top: 0, behavior: 'instant' });
    return;
  }

  // Default: Overview (#/)
  mainEl.classList.toggle('wide-layout', false);
  topbarTitleEl.textContent = 'Tổng quan';
  highlightNav('overview');
  renderOverview(mainEl);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// ============================================================================
// Event Wiring & Boot
// ============================================================================

function init() {
  const initialState = getState();
  applyTheme(initialState.theme);
  applySidebarState(initialState.sidebarCollapsed);
  renderSidebarDays();

  subscribe(() => {
    renderSidebarDays();
    const activeRoute = parseRoute().path;
    const dayMatch = activeRoute.match(/^\/day\/(\d+)/);
    if (dayMatch) highlightNav(`day-${dayMatch[1]}`);
  });

  sidebarToggleBtn.addEventListener('click', toggleSidebar);
  sidebarCloseMobileBtn.addEventListener('click', closeMobileSidebar);
  sidebarBackdrop.addEventListener('click', closeMobileSidebar);

  themeToggleBtn.addEventListener('click', () => {
    const next = getState().theme === 'dark' ? 'light' : 'dark';
    setPref('theme', next);
    applyTheme(next);
  });

  searchTrigger.addEventListener('click', openSearchModal);
  searchModalClose.addEventListener('click', closeSearchModal);
  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) closeSearchModal();
  });
  searchInput.addEventListener('input', () => renderSearchResults(searchInput.value));

  examModalClose.addEventListener('click', closeExamModal);
  examModal.addEventListener('click', (e) => {
    if (e.target === examModal) closeExamModal();
  });
  examPagePrev.addEventListener('click', () => {
    if (modalPageIdx > 0) {
      modalPageIdx -= 1;
      renderExamModalAsset();
    }
  });
  examPageNext.addEventListener('click', () => {
    if (modalExam && modalPageIdx < modalExam.assets.length - 1) {
      modalPageIdx += 1;
      renderExamModalAsset();
    }
  });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === '\\') {
      e.preventDefault();
      toggleSidebar();
      return;
    }

    if (e.key === 'Escape') {
      if (!searchModal.hidden) closeSearchModal();
      if (!examModal.hidden) closeExamModal();
      closeMobileSidebar();
      return;
    }

    const tag = (document.activeElement?.tagName || '').toLowerCase();
    const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';
    if (e.key === '/' && !isTyping && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      openSearchModal();
    }
  });

  window.addEventListener('hashchange', route);
  if (!window.location.hash) {
    window.location.hash = '#/';
  } else {
    route();
  }
}

init();
