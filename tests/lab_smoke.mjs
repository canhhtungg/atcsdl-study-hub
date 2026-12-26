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

import {
  generateRandomSystemR,
  generateRandomER,
  generateRandomSDB,
  generateRandomIntegrityLock,
  generateRandomCellSuppression,
  generateRandomOpenEssay
} from '../js/random_generators.js';

console.log('\n=== RANDOM EXAM GENERATORS STRESS TEST ===');
for (let i = 0; i < 10; i++) {
  const sr = generateRandomSystemR();
  if (!gradeSystemRGraph(sr.initialEdges, sr.initialEdges).passed || !gradeSystemRGraph(sr.revokedEdges, sr.revokedEdges).passed) {
    console.error('[FAIL] Random System R failed grading');
    process.exit(1);
  }
  const sdb = generateRandomSDB();
  if (!gradeEssayAnswer({ rubric: sdb.sqlRubric }, sdb.sampleSql).passed) {
    console.error('[FAIL] Random SDB SQL failed grading');
    process.exit(1);
  }
  const il = generateRandomIntegrityLock();
  if (il.rows.length !== 4 || !il.keyForCell(0, 0)) {
    console.error('[FAIL] Random Integrity Lock invalid');
    process.exit(1);
  }
  const cell = generateRandomCellSuppression();
  const flat = cell.grid.flatMap((r) => r.cells);
  const pri = flat.filter((c) => c.expected === 'primary').length;
  const sec = flat.filter((c) => c.expected === 'secondary').length;
  if (pri !== 3 || sec !== 1) {
    console.error(`[FAIL] Random Cell Suppression invalid counts: pri=${pri}, sec=${sec}`);
    process.exit(1);
  }
}
for (let i = 0; i < 3; i++) {
  const er = generateRandomER();
  if (
    !gradeERDiagram(er.answerEntities, er.answerRelations, er.answerEntities, er.answerRelations).passed ||
    !gradeEssayAnswer({ rubric: er.schemaRubric }, er.schemaSample).passed ||
    !gradeEssayAnswer({ rubric: er.sqlRubric }, er.sqlSample).passed ||
    !gradeEssayAnswer({ rubric: er.openRubric }, er.openSample).passed
  ) {
    console.error(`[FAIL] Random E-R failed grading: ${er.title}`);
    process.exit(1);
  }
}
for (let i = 0; i < 4; i++) {
  const oe = generateRandomOpenEssay();
  if (!gradeEssayAnswer(oe, oe.sampleAnswer).passed) {
    console.error(`[FAIL] Random Open Essay failed grading: ${oe.title}`);
    process.exit(1);
  }
}
console.log('[PASS] Stress-test 10x System R, 3x E-R, 10x SDB, 10x Integrity Lock, 10x Giấu ô và 4x Tự luận mở đạt 100%.');
