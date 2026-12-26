import { getAllLabs } from '../data/days/index.js';
import { SYSTEMR_EXERCISES, gradeSystemRGraph } from '../data/practice_systemr.js';
import { ER_EXERCISES, gradeERDiagram } from '../data/practice_er.js';
import { gradeEssayAnswer } from '../js/essay_grader.js';

let hasError = false;

const labs = getAllLabs();
console.log(`=== ESSAY LAB SMOKE TEST (${labs.length} bài tự luận) ===`);
for (const lab of labs) {
  const emptyRes = gradeEssayAnswer(lab, '');
  const junkRes = gradeEssayAnswer(lab, 'Nội dung sai lệch hoàn toàn không có thuật ngữ chuyên môn.');
  const sampleRes = gradeEssayAnswer(lab, lab.sampleAnswer);

  if (emptyRes.passed || junkRes.passed || !sampleRes.passed || sampleRes.percentage !== 100) {
    hasError = true;
    console.error(`[FAIL] ${lab.id}: empty=${emptyRes.passed}, junk=${junkRes.passed}, sample=${sampleRes.passed} (${sampleRes.percentage}%)`);
  } else {
    console.log(`[PASS] ${lab.id} | clean=FAIL -> sample=PASS (${sampleRes.score}/${sampleRes.maxScore})`);
  }
}

console.log(`\n=== SYSTEM R GRAPH STUDIO SMOKE TEST (${SYSTEMR_EXERCISES.length} bài vẽ sơ đồ) ===`);
for (const ex of SYSTEMR_EXERCISES) {
  const emptyInit = gradeSystemRGraph([], ex.initialEdges);
  const okInit = gradeSystemRGraph(ex.initialEdges, ex.initialEdges);
  const emptyRev = gradeSystemRGraph([], ex.revokedEdges);
  const okRev = gradeSystemRGraph(ex.revokedEdges, ex.revokedEdges);

  if (emptyInit.passed || !okInit.passed || emptyRev.passed || !okRev.passed) {
    hasError = true;
    console.error(`[FAIL] ${ex.id}: init(${emptyInit.passed}->${okInit.passed}), rev(${emptyRev.passed}->${okRev.passed})`);
  } else {
    console.log(`[PASS] ${ex.id} | initial(FAIL->PASS ${okInit.totalExpected} edges) | revoked(FAIL->PASS ${okRev.totalExpected} edges)`);
  }
}

console.log(`\n=== E-R + SCHEMA + SQL + OPEN ESSAY SMOKE TEST (${ER_EXERCISES.length} bài thiết kế CSDL) ===`);
for (const ex of ER_EXERCISES) {
  const emptyEr = gradeERDiagram([], [], ex.answerEntities, ex.answerRelations);
  const okEr = gradeERDiagram(ex.answerEntities, ex.answerRelations, ex.answerEntities, ex.answerRelations);
  const okSchema = gradeEssayAnswer({ rubric: ex.schemaRubric }, ex.schemaSample);
  const okSql = gradeEssayAnswer({ rubric: ex.sqlRubric }, ex.sqlSample);
  const okOpen = gradeEssayAnswer({ rubric: ex.openRubric }, ex.openSample);

  if (emptyEr.passed || !okEr.passed || !okSchema.passed || !okSql.passed || !okOpen.passed) {
    hasError = true;
    console.error(`[FAIL] ${ex.id}: er=${okEr.passed}, schema=${okSchema.passed}, sql=${okSql.passed}, open=${okOpen.passed}`);
  } else {
    console.log(`[PASS] ${ex.id} | ER(FAIL->PASS) | Schema(PASS) | SQL(PASS) | Open(PASS)`);
  }
}

if (hasError) {
  process.exit(1);
}

console.log('\n[PASS] Toàn bộ bài tự luận, vẽ sơ đồ System R và vẽ E-R/SQL đều kiểm chứng thành công (FAIL -> PASS).');
