import { DAYS } from '../data/days/index.js';
import { THEORY_QUESTIONS } from '../data/theory_bank.js';
import { EXAMS } from '../data/exams.js';
import { CHEATSHEET_SECTIONS } from '../data/reference.js';
import { normalizeText } from './essay_grader.js';

function stripHtml(html) {
  return String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function buildIndex() {
  const items = [];

  for (const d of DAYS) {
    items.push({
      kind: 'Ngày học',
      title: `Ngày ${d.day}: ${d.title}`,
      subtitle: d.focus,
      href: `#/day/${d.day}/theory`,
      haystack: normalizeText(`ngay ${d.day} ${d.title} ${d.focus}`)
    });

    for (const sec of d.theory) {
      const plain = stripHtml(sec.html);
      items.push({
        kind: 'Lý thuyết',
        title: sec.title,
        subtitle: `Ngày ${d.day} · ${plain.slice(0, 110)}...`,
        href: `#/day/${d.day}/theory`,
        haystack: normalizeText(`${sec.title} ${plain}`)
      });
    }

    for (const o of d.oral) {
      const plain = stripHtml(o.answer);
      items.push({
        kind: 'Luyện lý thuyết',
        title: o.question,
        subtitle: `Ngày ${d.day} · ${plain.slice(0, 100)}...`,
        href: `#/day/${d.day}/oral`,
        haystack: normalizeText(`${o.question} ${plain}`)
      });
    }

    const dayPracticeMap = {
      1: '#/practice/systemr',
      2: '#/practice/sdb',
      3: '#/practice/blp-il',
      4: '#/practice/er-sql',
      5: '#/practice/essay',
      6: '#/practice/essay'
    };
    for (const l of d.labs) {
      const plain = stripHtml(l.promptHtml);
      items.push({
        kind: 'Thực hành',
        title: l.title,
        subtitle: `Phòng thực hành chuyên đề · Ngày ${d.day}`,
        href: dayPracticeMap[d.day] || '#/practice/essay',
        haystack: normalizeText(`${l.title} ${plain} ${l.sampleAnswer}`)
      });
    }
  }

  for (const q of THEORY_QUESTIONS) {
    const plain = stripHtml(q.answerHtml);
    items.push({
      kind: 'Học lý thuyết',
      title: `${q.code} · ${q.question}`,
      subtitle: `${q.chapter}${q.exams.length ? ` · ${q.exams[0]}` : ''} · ${q.memoryHook}`,
      href: `#/theory?q=${q.id}`,
      haystack: normalizeText(`${q.code} ${q.chapter} ${q.exams.join(' ')} ${q.question} ${q.memoryHook} ${plain}`)
    });
  }

  for (const ex of EXAMS) {
    const plain = stripHtml(ex.summaryHtml);
    items.push({
      kind: 'Đề thi',
      title: ex.title,
      subtitle: `${ex.period} · ${ex.tags.join(' · ')}`,
      href: `#/exams?id=${ex.id}`,
      haystack: normalizeText(`${ex.title} ${ex.tags.join(' ')} ${plain}`)
    });
  }

  for (const cs of CHEATSHEET_SECTIONS) {
    const plain = stripHtml(cs.html);
    items.push({
      kind: 'Tra cứu',
      title: cs.title,
      subtitle: plain.slice(0, 110) + '...',
      href: '#/reference',
      haystack: normalizeText(`${cs.title} ${plain}`)
    });
  }

  return items;
}

const SEARCH_INDEX = buildIndex();

export function searchGlobal(query, limit = 16) {
  const q = normalizeText(query);
  if (!q) {
    return SEARCH_INDEX.slice(0, 8);
  }
  const tokens = q.split(' ').filter(Boolean);
  const results = [];
  for (const item of SEARCH_INDEX) {
    if (tokens.every((t) => item.haystack.includes(t))) {
      results.push(item);
      if (results.length >= limit) break;
    }
  }
  return results;
}
