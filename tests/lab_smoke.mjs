import { getAllLabs } from '../data/days/index.js';
import { gradeEssayAnswer } from '../js/essay_grader.js';

const labs = getAllLabs();
let hasError = false;

console.log(`=== ESSAY LAB SMOKE TEST (${labs.length} bài thực hành tự luận) ===`);

for (const lab of labs) {
  // 1. Clean empty state must FAIL
  const emptyRes = gradeEssayAnswer(lab, '');
  // 2. Irrelevant short text must FAIL
  const junkRes = gradeEssayAnswer(lab, 'Đây là câu trả lời chưa đúng nội dung môn học và không có từ khóa chuyên môn.');
  // 3. Model sample answer must PASS
  const sampleRes = gradeEssayAnswer(lab, lab.sampleAnswer);

  const okEmpty = emptyRes.passed === false;
  const okJunk = junkRes.passed === false;
  const okSample = sampleRes.passed === true && sampleRes.percentage === 100;

  if (!okEmpty || !okJunk || !okSample) {
    hasError = true;
    console.error(`[FAIL] ${lab.id} (${lab.title}): empty=${emptyRes.passed}, junk=${junkRes.passed}, sample=${sampleRes.passed} (${sampleRes.percentage}%)`);
    for (const c of sampleRes.criteriaResults) {
      if (!c.hit) {
        console.error(`   -> Miss in sampleAnswer: ${c.id} - ${c.label}`);
      }
    }
  } else {
    console.log(`[PASS] ${lab.id} (Ngày ${lab.day}) | clean=FAIL -> sample=PASS (${sampleRes.score}/${sampleRes.maxScore})`);
  }
}

if (hasError) {
  process.exit(1);
}

console.log('[PASS] Toàn bộ bài thực hành tự luận kiểm chứng thành công (FAIL -> PASS).');
