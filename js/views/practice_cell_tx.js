import { gradeEssayAnswer } from '../essay_grader.js';
import { generateRandomCellSuppression, validateCellSuppressionGrid } from '../random_generators.js';
import { practiceTabsBarHtml } from './practice_nav.js';

const PRESET_CELL_EXERCISES = [
  {
    id: 'cell-at9-01',
    title: 'AT9 Đề 1 — Bảng TONGLUONG (n = 1, k = 90%)',
    tableName: 'TONGLUONG',
    rowAxisLabel: 'Tuổi \\ Phòng',
    colLabels: ['Kế hoạch (C1)', 'Marketing (C2)', 'Tài vụ (C3)'],
    nParam: 1,
    kPct: 90,
    minSecondary: 1,
    txAmount: 500,
    priCoords: ['(1,2)', '(2,2)', '(2,3)'],
    secCoords: ['(1,3)'],
    successNote: 'Chuẩn xác! 3 ô giấu chính (1,2), (2,2), (2,3) và 1 ô giấu bổ sung (1,3) đảm bảo mọi hàng & cột đã giấu đều có ≥ 2 ô.',
    hintNote: 'Kiểm tra lại: 3 ô giấu chính theo Count ≤ 1 / trội ≥ 90% là (1,2), (2,2), (2,3) và cần giấu bổ sung ô (1,3).',
    colTotals: [20500, 18300, 12700],
    grandTotal: 51500,
    grid: [
      {
        rowLabel: '< 27',
        total: 11800,
        cells: [
          { id: '1,1', text: '4500 (2)', detail: '1500 + 3000 (66.7%)', expected: 'visible' },
          { id: '1,2', text: '3600 (1)', detail: 'Count = 1', expected: 'primary' },
          { id: '1,3', text: '3700 (2)', detail: '2000 + 1700 (54.1%)', expected: 'secondary' }
        ]
      },
      {
        rowLabel: '27 - 30',
        total: 12500,
        cells: [
          { id: '2,1', text: '9000 (2)', detail: '4000 + 5000 (55.6%)', expected: 'visible' },
          { id: '2,2', text: '3500 (1)', detail: 'Count = 1', expected: 'primary' },
          { id: '2,3', text: '0 (0)', detail: 'Count = 0', expected: 'primary' }
        ]
      },
      {
        rowLabel: '> 30',
        total: 27200,
        cells: [
          { id: '3,1', text: '7000 (2)', detail: '2500 + 4500 (64.3%)', expected: 'visible' },
          { id: '3,2', text: '11200 (2)', detail: '6200 + 5000 (55.4%)', expected: 'visible' },
          { id: '3,3', text: '7500 (2)', detail: '1000 + 6500 (86.7%)', expected: 'visible' }
        ]
      }
    ]
  }
];

function buildTxSample(amount) {
  return `START TRANSACTION;
UPDATE account_A SET balance = balance - ${amount} WHERE account = 3209;
UPDATE account_B SET balance = balance + ${amount} WHERE account = 3208;
INSERT INTO journal VALUES (journal_seq.NEXTVAL, '1B', 3209, 3208, ${amount});
-- Nếu không lỗi -> COMMIT WORK; nếu bất kỳ lệnh nào lỗi -> ROLLBACK;
COMMIT WORK;`;
}

function buildTxRubric(amount) {
  return [
    { id: 't1', label: 'Bắt đầu giao dịch bằng START TRANSACTION / BEGIN', required: true, weight: 2, matchAll: [['start transaction', 'begin']] },
    { id: 't2', label: `Trừ ${amount} ở account_A và cộng ${amount} ở account_B bằng lệnh UPDATE`, required: true, weight: 3, matchAll: [['update'], [String(amount)], ['account_a', 'accounta'], ['account_b', 'accountb']] },
    { id: 't3', label: 'Ghi nhật ký giao dịch vào bảng journal (INSERT INTO journal)', required: true, weight: 2, matchAll: [['journal'], ['insert into']] },
    { id: 't4', label: 'Kết thúc bằng COMMIT (thành công) và xử lý ROLLBACK khi lỗi', required: true, weight: 3, matchAll: [['commit'], ['rollback']] }
  ];
}

const STATES_CYCLE = ['visible', 'primary', 'secondary'];
const STATE_LABELS = {
  visible: 'Hiển thị',
  primary: 'Giấu chính',
  secondary: 'Giấu bổ sung'
};

export function renderPracticeCellTx(container) {
  const exercises = [...PRESET_CELL_EXERCISES];
  let activeId = exercises[0].id;
  let cellStates = {};
  let cellChecked = false;
  let txDraft = '';
  let txGrade = null;
  let showTxCriteria = false;
  let showTxAns = false;

  try {
    txDraft = localStorage.getItem('atcsdl_tx_draft_v1') || '';
  } catch {}

  function getEx() {
    return exercises.find((e) => e.id === activeId) || exercises[0];
  }

  function render() {
    const ex = getEx();
    const nParam = ex.nParam || 1;
    const tableName = ex.tableName || 'TONGLUONG';
    const rowAxisLabel = ex.rowAxisLabel || 'Tuổi \\ Phòng';
    const colLabels = ex.colLabels || ['Kế hoạch (C1)', 'Marketing (C2)', 'Tài vụ (C3)'];
    const txSample = buildTxSample(ex.txAmount);
    const txRubric = buildTxRubric(ex.txAmount);
    const checkRes = cellChecked ? validateCellSuppressionGrid(ex, cellStates) : null;

    container.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">Thực hành — Kỹ thuật Giấu ô &amp; Giao dịch SQL</h1>
        <p class="page-subtitle">Bấm trực tiếp vào từng ô trên bảng thống kê vĩ mô để đánh dấu Giấu chính / Giấu bổ sung (hỗ trợ cả n = 1 &amp; n = 2, nhiều mức k% và mọi cấu hình hình chữ nhật), kèm luyện viết SQL giao dịch</p>
      </div>

      ${practiceTabsBarHtml('cell-tx')}

      <div class="lab-selector-bar">
        ${exercises.map((item) => `
          <button type="button" class="lab-pill ${item.id === ex.id ? 'active' : ''}" data-cell-ex="${item.id}">${item.title}</button>
        `).join('')}
        <button type="button" class="btn-secondary-sm" id="btn-gen-random-cell" style="border-radius:999px;height:32px;padding:0 13px;border-color:var(--accent);color:var(--accent);">🎲 Tạo đề ngẫu nhiên</button>
      </div>

      <!-- Part 1: Interactive Cell Suppression -->
      <section class="card" style="margin-bottom:18px;">
        <div class="callout" style="margin-top:0;margin-bottom:12px;">
          <strong>Đề bài (${ex.title}):</strong> Cho bảng thống kê vĩ mô <code>${tableName}</code>. Hãy áp dụng quy tắc giấu ô cho <code>Count ≤ 1</code>, quy tắc <code>Sum</code> "đáp ứng <strong><code>n = ${nParam}</code></strong>, trội <strong><code>k = ${ex.kPct}%</code></strong>" (${nParam === 1 ? '1 bản ghi lớn nhất chiếm ≥ ' + ex.kPct + '%' : 'tổng 2 bản ghi lớn nhất chiếm ≥ ' + ex.kPct + '%'}) và <strong>giấu bổ sung</strong> (mọi hàng &amp; cột có ô bị giấu phải có ≥ 2 ô bị giấu, số ô bổ sung tối thiểu).
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div>
            <h3 class="card-title" style="margin:0;">Bài 1 — Kỹ thuật Giấu ô trên bảng <code>${tableName}</code> (<code>n = ${nParam}, k = ${ex.kPct}%</code>)</h3>
            <div class="muted" style="font-size:13px;">Bấm liên tiếp vào từng ô để chuyển đổi: <strong>Hiển thị → Giấu chính → Giấu bổ sung</strong>.</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-secondary-sm" id="btn-cell-reset">Đặt lại</button>
            <button type="button" class="btn-secondary-sm" id="btn-cell-sample">Điền đáp án mẫu</button>
            <button type="button" class="btn-primary" id="btn-cell-check" style="height:30px;font-size:12.5px;">Kiểm tra bảng giấu ô</button>
          </div>
        </div>

        <div class="table-wrap">
          <table class="hairline-table">
            <thead>
              <tr><th>${rowAxisLabel}</th>${colLabels.map((lbl) => `<th class="center">${lbl}</th>`).join('')}<th class="center">Tổng hàng</th></tr>
            </thead>
            <tbody>
              ${ex.grid.map((row) => `
                <tr>
                  <td><strong>${row.rowLabel}</strong></td>
                  ${row.cells.map((cell) => {
                    const st = cellStates[cell.id] || 'visible';
                    const isHit = checkRes ? Boolean(checkRes.verdicts[cell.id]) : false;
                    const borderCls = cellChecked ? (isHit ? 'cell-ok' : 'cell-bad') : '';
                    return `
                      <td class="center">
                        <button type="button" class="suppress-cell-btn state-${st} ${borderCls}" data-cell-id="${cell.id}">
                          <strong>${cell.text}</strong>
                          <small class="muted">${cell.detail}</small>
                          <span class="pill ${st === 'primary' ? 'danger' : st === 'secondary' ? 'warning' : ''}" style="font-size:11px;padding:1px 7px;">${STATE_LABELS[st]}</span>
                        </button>
                      </td>
                    `;
                  }).join('')}
                  <td class="center"><strong>${row.total}</strong></td>
                </tr>
              `).join('')}
              <tr>
                <td><strong>Tổng cột</strong></td>
                <td class="center"><strong>${ex.colTotals[0]}</strong></td>
                <td class="center"><strong>${ex.colTotals[1]}</strong></td>
                <td class="center"><strong>${ex.colTotals[2]}</strong></td>
                <td class="center"><strong>${ex.grandTotal}</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        ${checkRes ? `
          <div class="callout ${checkRes.passed ? 'info' : 'warn'}" style="margin-bottom:0;">
            <strong>Kết quả: ${checkRes.okCells}/${checkRes.totalCells} ô chính xác.</strong>
            ${checkRes.message}
          </div>
        ` : ''}
      </section>

      <!-- Part 2: SQL Transaction -->
      <section class="card">
        <div class="callout" style="margin-top:0;margin-bottom:12px;">
          <strong>Đề bài (Giao dịch — Câu 1b, 2,5 điểm):</strong> Giả sử có một giao dịch chuyển tiền <code>{ accountA := accountA - ${ex.txAmount}; accountB := accountB + ${ex.txAmount} }</code>. Mô tả quá trình thực hiện và viết đoạn SQL mô phỏng giao dịch trên (tuân thủ nguyên tắc <em>all or nothing</em>, ghi nhật ký <code>journal</code>, <code>COMMIT</code> khi thành công và <code>ROLLBACK</code> khi lỗi).
        </div>
        <h3 class="card-title">Bài 2 — Viết SQL Giao dịch chuyển ${ex.txAmount} từ <code>account_A</code> sang <code>account_B</code></h3>
        <div class="check-side-grid">
          <textarea id="tx-sql-ta" class="sql-editor-box" rows="3" spellcheck="false" placeholder="Nhập câu lệnh SQL mô tả giao dịch...">${txDraft.replace(/</g, '&lt;')}</textarea>
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
              <button type="button" class="btn-primary" id="btn-tx-check" style="height:32px;font-size:12.5px;">Kiểm tra SQL Giao dịch</button>
              <button type="button" class="btn-secondary-sm" id="btn-tx-sample">Chạy mẫu SQL</button>
              <button type="button" class="btn-secondary-sm" id="btn-tx-ans">${showTxAns ? 'Ẩn đáp án' : 'Xem đáp án'}</button>
            </div>
            ${txGrade ? `
              <div class="grade-result-box" style="border-radius:var(--radius-md);border:1px solid var(--border-hairline);">
                <div class="grade-result-head">
                  <strong>Kết quả kiểm tra SQL</strong>
                  <div style="display:flex;align-items:center;gap:6px;">
                    <span class="pill ${txGrade.passed ? 'success' : 'danger'}">${txGrade.passed ? 'PASS' : 'FAIL'} · ${txGrade.percentage}%</span>
                    <button type="button" class="btn-ghost-sm" id="btn-tx-toggle-crit">${showTxCriteria ? 'Ẩn tiêu chí' : 'Xem tiêu chí'}</button>
                  </div>
                </div>
                <div class="muted">${txGrade.feedback}</div>
                ${showTxCriteria ? `
                  <ul class="rubric-list">
                    ${txGrade.criteriaResults.map((c) => `<li class="rubric-item ${c.hit ? 'hit' : 'miss'}"><span class="rubric-icon">${c.hit ? '✓' : '✗'}</span><span>${c.label}</span></li>`).join('')}
                  </ul>
                ` : ''}
              </div>
            ` : ''}
            ${showTxAns ? `
              <div class="lab-drawer">
                <h4>Đáp án SQL chuẩn &amp; Tóm tắt 8 cơ chế toàn vẹn / 5 bước giao dịch</h4>
                <pre style="white-space:pre-wrap;margin:0 0 8px;"><code>${txSample}</code></pre>
                <div class="muted" style="font-size:12.5px;"><strong>8 cơ chế toàn vẹn tích hợp DBMS:</strong> Data Type · <code>NOT NULL</code> (<code>NULL ≠ 0, ≠ ""</code>) · <code>DEFAULT</code> · <code>IDENTITY</code> · <code>Constraints</code> (PK/FK/UNIQUE/CHECK) · <code>Rules</code> · <code>Triggers</code> · <code>Indexes</code>.<br/><strong>5 bước giao dịch:</strong> <code>START/BEGIN</code> → DML → Kiểm tra lỗi → <code>COMMIT</code> (thành công) / <code>ROLLBACK</code> (lỗi).</div>
              </div>
            ` : ''}
          </div>
        </div>
      </section>
    `;

    container.querySelectorAll('[data-cell-ex]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.cellEx;
        cellStates = {};
        cellChecked = false;
        txGrade = null;
        showTxCriteria = false;
        showTxAns = false;
        render();
      });
    });

    container.querySelector('#btn-gen-random-cell')?.addEventListener('click', () => {
      const rnd = generateRandomCellSuppression();
      exercises.push(rnd);
      activeId = rnd.id;
      cellStates = {};
      cellChecked = false;
      txDraft = '';
      txGrade = null;
      showTxCriteria = false;
      showTxAns = false;
      render();
    });

    container.querySelectorAll('[data-cell-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.cellId;
        const cur = cellStates[cid] || 'visible';
        const next = STATES_CYCLE[(STATES_CYCLE.indexOf(cur) + 1) % STATES_CYCLE.length];
        cellStates[cid] = next;
        cellChecked = false;
        render();
      });
    });

    container.querySelector('#btn-cell-reset').addEventListener('click', () => {
      cellStates = {};
      cellChecked = false;
      render();
    });

    container.querySelector('#btn-cell-sample').addEventListener('click', () => {
      cellStates = {};
      ex.grid.forEach((r) => r.cells.forEach((c) => { cellStates[c.id] = c.expected; }));
      cellChecked = true;
      render();
    });

    container.querySelector('#btn-cell-check').addEventListener('click', () => {
      cellChecked = true;
      render();
    });

    const txTa = container.querySelector('#tx-sql-ta');
    const growTx = () => {
      txTa.style.height = 'auto';
      txTa.style.height = `${Math.max(76, txTa.scrollHeight + 4)}px`;
    };
    growTx();
    txTa.addEventListener('input', (e) => {
      growTx();
      txDraft = e.target.value;
      try { localStorage.setItem('atcsdl_tx_draft_v1', txDraft); } catch {}
    });

    container.querySelector('#btn-tx-check').addEventListener('click', () => {
      txGrade = gradeEssayAnswer({ rubric: txRubric }, txDraft);
      render();
    });
    container.querySelector('#btn-tx-sample').addEventListener('click', () => {
      txDraft = txSample;
      try { localStorage.setItem('atcsdl_tx_draft_v1', txDraft); } catch {}
      txGrade = gradeEssayAnswer({ rubric: txRubric }, txSample);
      render();
    });
    container.querySelector('#btn-tx-ans').addEventListener('click', () => {
      showTxAns = !showTxAns;
      render();
    });

    container.querySelector('#btn-tx-toggle-crit')?.addEventListener('click', () => {
      showTxCriteria = !showTxCriteria;
      render();
    });
  }

  render();
}
