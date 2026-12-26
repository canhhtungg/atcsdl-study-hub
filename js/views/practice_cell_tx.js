import { gradeEssayAnswer } from '../essay_grader.js';
import { practiceTabsBarHtml } from './practice_nav.js';

const TONGLUONG_GRID = [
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
];

const TX_SAMPLE = `START TRANSACTION;
UPDATE account_A SET balance = balance - 500 WHERE account = 3209;
UPDATE account_B SET balance = balance + 500 WHERE account = 3208;
INSERT INTO journal VALUES (journal_seq.NEXTVAL, '1B', 3209, 3208, 500);
-- Nếu không lỗi -> COMMIT WORK; nếu bất kỳ lệnh nào lỗi -> ROLLBACK;
COMMIT WORK;`;

const TX_RUBRIC = [
  { id: 't1', label: 'Bắt đầu giao dịch bằng START TRANSACTION / BEGIN', required: true, weight: 2, matchAll: [['start transaction', 'begin']] },
  { id: 't2', label: 'Trừ 500 ở account_A và cộng 500 ở account_B bằng lệnh UPDATE', required: true, weight: 3, matchAll: [['update'], ['500'], ['account_a', 'accounta'], ['account_b', 'accountb']] },
  { id: 't3', label: 'Ghi nhật ký giao dịch vào bảng journal (INSERT INTO journal)', required: true, weight: 2, matchAll: [['journal'], ['insert into']] },
  { id: 't4', label: 'Kết thúc bằng COMMIT (thành công) và xử lý ROLLBACK khi lỗi', required: true, weight: 3, matchAll: [['commit'], ['rollback']] }
];

const STATES_CYCLE = ['visible', 'primary', 'secondary'];
const STATE_LABELS = {
  visible: 'Hiển thị',
  primary: 'Giấu chính',
  secondary: 'Giấu bổ sung'
};

export function renderPracticeCellTx(container) {
  let cellStates = {};
  let cellChecked = false;
  let txDraft = '';
  let txGrade = null;
  let showTxCriteria = false;
  let showTxAns = false;

  try {
    txDraft = localStorage.getItem('atcsdl_tx_draft_v1') || '';
  } catch {}

  function render() {
    let okCount = 0;
    const total = 9;

    container.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">Thực hành — Kỹ thuật Giấu ô &amp; Giao dịch SQL</h1>
        <p class="page-subtitle">Bấm trực tiếp vào từng ô trên bảng TONGLUONG để đánh dấu Giấu chính / Giấu bổ sung, và luyện viết SQL giao dịch chuyển tiền 500</p>
      </div>

      ${practiceTabsBarHtml('cell-tx')}

      <!-- Part 1: Interactive Cell Suppression -->
      <section class="card" style="margin-bottom:18px;">
        <div class="callout" style="margin-top:0;margin-bottom:12px;">
          <strong>Đề bài (AT9 Đề số 01 — Câu 3, 3 điểm):</strong> Cho bảng thống kê vĩ mô <code>TONGLUONG</code> tổng hợp từ 14 nhân viên theo Tuổi và Phòng ban. Hãy áp dụng quy tắc giấu ô cho <code>Count ≤ 1</code>, quy tắc <code>Sum</code> "đáp ứng <code>n = 1</code>, trội <code>k = 90%</code>" và <strong>giấu bổ sung</strong> để xác định tất cả các ô cần giấu.
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div>
            <h3 class="card-title" style="margin:0;">Bài 1 — Kỹ thuật Giấu ô trên bảng <code>TONGLUONG</code> (<code>n = 1, k = 90%</code>)</h3>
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
              <tr><th>Tuổi \ Phòng</th><th class="center">Kế hoạch (C1)</th><th class="center">Marketing (C2)</th><th class="center">Tài vụ (C3)</th><th class="center">Tổng lương</th></tr>
            </thead>
            <tbody>
              ${TONGLUONG_GRID.map((row) => `
                <tr>
                  <td><strong>${row.rowLabel}</strong></td>
                  ${row.cells.map((cell) => {
                    const st = cellStates[cell.id] || 'visible';
                    const isHit = st === cell.expected;
                    if (cellChecked && isHit) okCount += 1;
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
                <td><strong>Tổng lương</strong></td>
                <td class="center"><strong>20500</strong></td>
                <td class="center"><strong>18300</strong></td>
                <td class="center"><strong>12700</strong></td>
                <td class="center"><strong>51500</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        ${cellChecked ? `
          <div class="callout ${okCount === total ? 'info' : 'warn'}" style="margin-bottom:0;">
            <strong>Kết quả: ${okCount}/${total} ô chính xác.</strong>
            ${okCount === total
              ? 'Chuẩn xác! 3 ô giấu chính (1,2), (2,2), (2,3) theo Count ≤ 1; ô (3,3) đạt 86.7% < 90% không giấu; giấu bổ sung (1,3) để mọi hàng & cột có ô giấu đều đạt ≥ 2 ô.'
              : 'Kiểm tra lại: 3 ô Count ≤ 1 phải là Giấu chính; các ô Count=2 đều < 90% (cao nhất 86.7% ở ô >30 × Tài vụ); và cần Giấu bổ sung giao điểm Hàng 1 × Cột 3 là ô (1,3).'}
          </div>
        ` : ''}
      </section>

      <!-- Part 2: SQL Transaction -->
      <section class="card">
        <div class="callout" style="margin-top:0;margin-bottom:12px;">
          <strong>Đề bài (AT15 Đề số 02 — Câu 1b, 2,5 điểm):</strong> Giả sử có một giao dịch chuyển tiền <code>{ accountA := accountA - 500; accountB := accountB + 500 }</code>. Mô tả quá trình thực hiện và viết đoạn SQL mô phỏng giao dịch trên (tuân thủ nguyên tắc <em>all or nothing</em>, ghi nhật ký <code>journal</code>, <code>COMMIT</code> khi thành công và <code>ROLLBACK</code> khi lỗi).
        </div>
        <h3 class="card-title">Bài 2 — Viết SQL Giao dịch chuyển 500 từ <code>account_A</code> sang <code>account_B</code></h3>
        <p class="muted" style="margin-top:0;font-size:13.5px;">Yêu cầu tuân thủ nguyên tắc <em>all or nothing</em> (gồm 3 thao tác: trừ A, cộng B, ghi bảng <code>journal</code>; thành công thì <code>COMMIT</code>, lỗi thì <code>ROLLBACK</code>).</p>
        <div class="check-side-grid">
          <textarea id="tx-sql-ta" class="sql-editor-box" rows="3" spellcheck="false" placeholder="START TRANSACTION;&#10;UPDATE account_A ...;&#10;COMMIT WORK; -- hoặc ROLLBACK nếu lỗi">${txDraft.replace(/</g, '&lt;')}</textarea>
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
                <pre style="white-space:pre-wrap;margin:0 0 8px;"><code>${TX_SAMPLE}</code></pre>
                <div class="muted" style="font-size:12.5px;"><strong>8 cơ chế toàn vẹn tích hợp DBMS:</strong> Data Type · <code>NOT NULL</code> (<code>NULL ≠ 0, ≠ ""</code>) · <code>DEFAULT</code> · <code>IDENTITY</code> · <code>Constraints</code> (PK/FK/UNIQUE/CHECK) · <code>Rules</code> · <code>Triggers</code> · <code>Indexes</code>.<br/><strong>5 bước giao dịch:</strong> <code>START/BEGIN</code> → DML → Kiểm tra lỗi → <code>COMMIT</code> (thành công) / <code>ROLLBACK</code> (lỗi).</div>
              </div>
            ` : ''}
          </div>
        </div>
      </section>
    `;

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
      TONGLUONG_GRID.forEach((r) => r.cells.forEach((c) => { cellStates[c.id] = c.expected; }));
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
      txGrade = gradeEssayAnswer({ rubric: TX_RUBRIC }, txDraft);
      render();
    });
    container.querySelector('#btn-tx-sample').addEventListener('click', () => {
      txDraft = TX_SAMPLE;
      try { localStorage.setItem('atcsdl_tx_draft_v1', txDraft); } catch {}
      txGrade = gradeEssayAnswer({ rubric: TX_RUBRIC }, txDraft);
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
