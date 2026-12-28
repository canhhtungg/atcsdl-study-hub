import { DEFAULT_ERROR_LOGS } from '../data/reference.js';

const STORAGE_KEY = 'atcsdl_study_hub_v1';

const DEFAULT_STATE = {
  theme: 'light',
  sidebarCollapsed: false,
  splitRatio: 46,
  editorHeight: 420,
  editorFontSize: 14,
  theorySort: 'default', // 'default' | 'chapter-asc' | 'chapter-desc'
  quizAnswers: {},      // { [questionId]: selectedOptionIndex }
  oralStatus: {},       // { [oralId]: 'solid' | 'review' }
  labDrafts: {},        // { [labId]: string }
  labResults: {},       // { [labId]: { passed, percentage, score, maxScore } }
  checklists: {},       // { [`d${day}-${idx}`]: boolean }
  theoryMastered: {},   // { [theoryQuestionId]: boolean }
  examDrafts: {},       // { [examId]: string }
  errorLogs: null       // array | null (falls back to DEFAULT_ERROR_LOGS)
};

function loadRaw() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

let state = loadRaw();
const listeners = new Set();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted contexts
  }
  listeners.forEach((fn) => fn(state));
}

export function getState() {
  return state;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setPref(key, value) {
  state = { ...state, [key]: value };
  persist();
}

export function setQuizAnswer(questionId, optionIndex) {
  state = {
    ...state,
    quizAnswers: { ...state.quizAnswers, [questionId]: optionIndex }
  };
  persist();
}

export function resetDayQuizzes(questionIds) {
  const next = { ...state.quizAnswers };
  for (const id of questionIds) delete next[id];
  state = { ...state, quizAnswers: next };
  persist();
}

export function setOralStatus(oralId, status) {
  const next = { ...state.oralStatus };
  if (!status) delete next[oralId];
  else next[oralId] = status;
  state = { ...state, oralStatus: next };
  persist();
}

export function setLabDraft(labId, text) {
  state = {
    ...state,
    labDrafts: { ...state.labDrafts, [labId]: text }
  };
  persist();
}

export function setLabResult(labId, result) {
  state = {
    ...state,
    labResults: {
      ...state.labResults,
      [labId]: {
        passed: Boolean(result.passed),
        percentage: result.percentage,
        score: result.score,
        maxScore: result.maxScore
      }
    }
  };
  persist();
}

export function clearLabResult(labId) {
  const next = { ...state.labResults };
  delete next[labId];
  state = { ...state, labResults: next };
  persist();
}

export function toggleChecklist(key, checked) {
  state = {
    ...state,
    checklists: { ...state.checklists, [key]: Boolean(checked) }
  };
  persist();
}

export function toggleTheoryMastered(questionId, mastered) {
  const next = { ...state.theoryMastered };
  if (mastered) next[questionId] = true;
  else delete next[questionId];
  state = { ...state, theoryMastered: next };
  persist();
}

export function setExamDraft(examId, text) {
  state = {
    ...state,
    examDrafts: { ...state.examDrafts, [examId]: text }
  };
  persist();
}

export function getErrorLogs() {
  if (Array.isArray(state.errorLogs)) return state.errorLogs;
  return DEFAULT_ERROR_LOGS.map((item) => ({ ...item }));
}

export function saveErrorLogs(logs) {
  state = { ...state, errorLogs: logs };
  persist();
}

export function resetAllProgress() {
  state = {
    ...DEFAULT_STATE,
    theme: state.theme,
    sidebarCollapsed: state.sidebarCollapsed,
    splitRatio: state.splitRatio,
    editorHeight: state.editorHeight,
    editorFontSize: state.editorFontSize,
    theorySort: state.theorySort
  };
  persist();
}
