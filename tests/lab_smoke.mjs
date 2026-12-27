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
  validateCellSuppressionGrid,
  generateRandomOpenEssay
} from '../js/random_generators.js';

console.log('\n=== RANDOM EXAM GENERATORS STRESS TEST ===');
const seenN = new Set();
const seenK = new Set();
const seenSec = new Set();
const seenSdbN = new Set();
const seenSdbK = new Set();
const seenIlClear = new Set();
const seenSysRNodeCounts = new Set();

for (let i = 0; i < 20; i++) {
  const sr = generateRandomSystemR();
  seenSysRNodeCounts.add(sr.nodesPalette.length);
  if (!gradeSystemRGraph(sr.initialEdges, sr.initialEdges).passed || !gradeSystemRGraph(sr.revokedEdges, sr.revokedEdges).passed) {
    console.error('[FAIL] Random System R failed grading:', sr.title);
    process.exit(1);
  }

  const sdb = generateRandomSDB();
  seenSdbN.add(sdb.N);
  seenSdbK.add(sdb.k);
  const maxAllowed = sdb.N - sdb.k;
  if (!(sdb.expectedMinA >= sdb.k && sdb.expectedMinA <= maxAllowed && (sdb.expectedMinA - 1) >= sdb.k)) {
    console.error('[FAIL] Random SDB tracker bounds invalid:', sdb.title);
    process.exit(1);
  }
  if (!gradeEssayAnswer({ rubric: sdb.sqlRubric }, sdb.sampleSql).passed) {
    console.error('[FAIL] Random SDB SQL failed grading:', sdb.title);
    process.exit(1);
  }

  const il = generateRandomIntegrityLock();
  seenIlClear.add(il.userClearance);
  if (il.rows.length < 3 || !il.keyForCell(0, 0)) {
    console.error('[FAIL] Random Integrity Lock invalid:', il.title);
    process.exit(1);
  }

  const cell = generateRandomCellSuppression();
  seenN.add(cell.nParam);
  seenK.add(cell.kPct);
  seenSec.add(cell.minSecondary);
  const sampleStates = {};
  for (const row of cell.grid) {
    for (const c of row.cells) {
      sampleStates[c.id] = c.expected;
    }
  }
  const emptyCheck = validateCellSuppressionGrid(cell, {});
  const okCheck = validateCellSuppressionGrid(cell, sampleStates);
  if (emptyCheck.passed || !okCheck.passed) {
    console.error(`[FAIL] Random Cell Suppression validation failed: ${cell.title} | empty=${emptyCheck.passed}, ok=${okCheck.passed} (${okCheck.message})`);
    process.exit(1);
  }
}

if (seenN.size < 2 || seenK.size < 4 || seenSec.size < 4) {
  console.error('[FAIL] Cell Suppression generator lacks diversity:', { n: [...seenN], k: [...seenK], sec: [...seenSec] });
  process.exit(1);
}
if (seenSdbN.size < 4 || seenSdbK.size < 2) {
  console.error('[FAIL] SDB generator lacks diversity:', { N: [...seenSdbN], k: [...seenSdbK] });
  process.exit(1);
}
if (seenIlClear.size < 4) {
  console.error('[FAIL] Integrity Lock generator lacks user clearance diversity:', [...seenIlClear]);
  process.exit(1);
}
if (seenSysRNodeCounts.size < 3) {
  console.error('[FAIL] System R generator lacks topology diversity:', [...seenSysRNodeCounts]);
  process.exit(1);
}

for (let i = 0; i < 5; i++) {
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
for (let i = 0; i < 7; i++) {
  const oe = generateRandomOpenEssay();
  if (!gradeEssayAnswer(oe, oe.sampleAnswer).passed) {
    console.error(`[FAIL] Random Open Essay failed grading: ${oe.title}`);
    process.exit(1);
  }
}
console.log(`[PASS] Stress-test đa dạng đạt 100%: Giấu ô (n=${[...seenN].sort()}, k=${[...seenK].sort()}, bổ sung=${[...seenSec].sort()}) · SDB (N=${[...seenSdbN].sort()}, k=${[...seenSdbK].sort()}) · IL (nhãn=${[...seenIlClear].sort()}) · System R (số nút=${[...seenSysRNodeCounts].sort()}) · 5 E-R · 7 Tự luận mở.`);
