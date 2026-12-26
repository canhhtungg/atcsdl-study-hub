/**
 * Essay auto-grader for An toàn CSDL written practice labs.
 * Pure ES6 module — runs identically in Browser and Node.js tests.
 */

export function normalizeText(raw) {
  if (typeof raw !== 'string') return '';
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[→⇒➡]/g, '->')
    .replace(/[≥]/g, '>=')
    .replace(/[≤]/g, '<=')
    .replace(/[≠<>]/g, '!=')
    .replace(/[∧]/g, ' and ')
    .replace(/[∨]/g, ' or ')
    .replace(/[¬]/g, ' not ')
    .replace(/[‘’`]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function matchesAlternative(normalizedText, pattern) {
  const normPat = normalizeText(pattern);
  if (!normPat) return false;
  if (normalizedText.includes(normPat)) return true;

  // Also allow flexible whitespace around arrows / comparisons / commas
  const compactText = normalizedText.replace(/\s*([->=,()!:+])\s*/g, '$1');
  const compactPat = normPat.replace(/\s*([->=,()!:+])\s*/g, '$1');
  return compactText.includes(compactPat);
}

function evaluateCriterion(normalizedText, criterion) {
  const groups = Array.isArray(criterion.matchAll) ? criterion.matchAll : [];
  if (groups.length === 0) return false;

  return groups.every((group) => {
    const alts = Array.isArray(group) ? group : [group];
    return alts.some((alt) => matchesAlternative(normalizedText, alt));
  });
}

export function gradeEssayAnswer(lab, answerText) {
  const text = typeof answerText === 'string' ? answerText.trim() : '';
  const rubric = Array.isArray(lab?.rubric) ? lab.rubric : [];
  const maxScore = rubric.reduce((sum, item) => sum + (item.weight || 1), 0);

  if (!text || text.length < 15) {
    return {
      passed: false,
      score: 0,
      maxScore,
      percentage: 0,
      criteriaResults: rubric.map((c) => ({
        id: c.id,
        label: c.label,
        weight: c.weight || 1,
        required: Boolean(c.required),
        hit: false
      })),
      feedback: 'Bài làm còn trống hoặc quá ngắn. Hãy trình bày các bước lập luận/câu lệnh theo yêu cầu đề bài rồi bấm Chấm bài.'
    };
  }

  const normalized = normalizeText(text);
  let score = 0;
  let allRequiredHit = true;

  const criteriaResults = rubric.map((c) => {
    const hit = evaluateCriterion(normalized, c);
    const weight = c.weight || 1;
    if (hit) score += weight;
    else if (c.required) allRequiredHit = false;
    return {
      id: c.id,
      label: c.label,
      weight,
      required: Boolean(c.required),
      hit
    };
  });

  const percentage = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
  const passed = allRequiredHit && percentage >= 75;

  let feedback;
  if (passed && percentage === 100) {
    feedback = 'Đạt tuyệt đối 100% tiêu chí chấm tự luận. Bài trình bày đủ ý trọng tâm ăn trọn điểm phòng thi.';
  } else if (passed) {
    feedback = `Đạt yêu cầu (${percentage}%). Bạn có thể mở Lời giải để rà soát thêm cách diễn đạt ngắn gọn hơn.`;
  } else {
    const missing = criteriaResults.filter((c) => !c.hit).length;
    feedback = `Chưa đạt (${percentage}% — còn thiếu ${missing} tiêu chí). Kiểm tra các mục đánh dấu chưa đạt bên trái hoặc xem Gợi ý.`;
  }

  return {
    passed,
    score,
    maxScore,
    percentage,
    criteriaResults,
    feedback
  };
}
