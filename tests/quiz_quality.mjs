import { DAYS } from '../data/days/index.js';

let hasError = false;
const seenIds = new Set();
const globalDist = [0, 0, 0, 0];
let totalQuestions = 0;
let totalLongestCorrect = 0;

console.log('=== QUIZ QUALITY AUDIT ===');

for (const day of DAYS) {
  const qs = day.quizzes || [];
  const dist = [0, 0, 0, 0];
  let dayLongestCorrect = 0;

  if (qs.length < 20 || qs.length > 25) {
    console.error(`[FAIL] Ngày ${day.day}: số lượng câu là ${qs.length} (yêu cầu 20-25)`);
    hasError = true;
  }

  for (const q of qs) {
    totalQuestions += 1;

    if (!q.id || seenIds.has(q.id)) {
      console.error(`[FAIL] Trùng hoặc thiếu ID câu hỏi: ${q.id}`);
      hasError = true;
    }
    seenIds.add(q.id);

    if (!Array.isArray(q.options) || q.options.length !== 4) {
      console.error(`[FAIL] ${q.id}: không đủ 4 phương án A/B/C/D`);
      hasError = true;
      continue;
    }

    if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 3) {
      console.error(`[FAIL] ${q.id}: chỉ số đáp án không hợp lệ (${q.answer})`);
      hasError = true;
      continue;
    }

    if (!q.explain || q.explain.trim().length < 15) {
      console.error(`[FAIL] ${q.id}: thiếu giải thích chi tiết`);
      hasError = true;
    }

    dist[q.answer] += 1;
    globalDist[q.answer] += 1;

    // Check if the correct option is strictly the longest option (or tied max length)
    const lengths = q.options.map((o) => o.trim().length);
    const maxLen = Math.max(...lengths);
    if (lengths[q.answer] === maxLen) {
      dayLongestCorrect += 1;
      totalLongestCorrect += 1;
    }
  }

  const dayLongestPct = ((dayLongestCorrect / Math.max(1, qs.length)) * 100).toFixed(1);
  console.log(
    `Ngày ${day.day}: ${qs.length} câu | A=${dist[0]} B=${dist[1]} C=${dist[2]} D=${dist[3]} | Đáp án đúng dài nhất: ${dayLongestCorrect}/${qs.length} (${dayLongestPct}%)`
  );

  // Per-day balance check (at least 4 of each letter for 20-25 questions)
  if (Math.min(...dist) < 4) {
    console.error(`[FAIL] Ngày ${day.day}: phân bố A/B/C/D chưa cân bằng (${dist.join('/')})`);
    hasError = true;
  }
}

const overallLongestPct = (totalLongestCorrect / Math.max(1, totalQuestions)) * 100;
console.log('--------------------------');
console.log(
  `TỔNG: ${totalQuestions} câu | A=${globalDist[0]} B=${globalDist[1]} C=${globalDist[2]} D=${globalDist[3]}`
);
console.log(
  `Tỷ lệ đáp án đúng có độ dài lớn nhất (kể cả đồng hạng): ${totalLongestCorrect}/${totalQuestions} (${overallLongestPct.toFixed(1)}%) — Ngưỡng <= 35%`
);

if (overallLongestPct > 35) {
  console.error(`[FAIL] Tỷ lệ đáp án đúng dài nhất vượt ngưỡng 35% (${overallLongestPct.toFixed(1)}%)`);
  hasError = true;
}

if (hasError) {
  process.exit(1);
}

console.log('[PASS] Tất cả tiêu chí chất lượng trắc nghiệm đều đạt chuẩn.');
