import { gradeEssayAnswer } from '../essay_grader.js';
import { generateRandomSDB } from '../random_generators.js';
import { practiceTabsBarHtml } from './practice_nav.js';

export const SDB_EXERCISES = [
  {
    id: 'sdb-943',
    title: 'Mã đề 943 — Bẫy |T| < k (N = 6, k = 2)',
    promptHtml: `<p><strong>Đề bài (Đề chính thức Mã 943 — Câu 3, 4 điểm):</strong> Cho bảng SDB <code>NhanVien</code> gồm 6 bản ghi bên dưới và công thức đặc trưng <code>C = (Phong = 'Marketing') ∧ (Tuoi = 42) ∧ (GioiTinh = 'M')</code>. Khi hệ thống áp dụng kiểm soát kích cỡ tập truy vấn với <code>k = 2</code>: (a) Các thống kê trên <code>C</code> có phải nhạy cảm không? Vì sao? (b) Thực hiện tấn công Trình theo dõi tính <code>Count(C)</code> và <code>Sum(C, Luong)</code>. (c) Viết chuỗi các câu lệnh SQL theo cách tấn công đó.</p>`,
    N: 6,
    k: 2,
    formulaC: "C = (Phong = 'Marketing') ∧ (Tuoi = 42) ∧ (GioiTinh = 'M')",
    expectedCount: 1,
    expectedSum: 9500,
    expectedMinA: 3,
    rows: [
      ['01', 'Hà', 'Nhân viên', 'Tài vụ', 24, 'M', 9000],
      ['02', 'Trang', 'Trưởng phòng', 'Marketing', 42, 'F', 22000],
      ['03', 'Diệp', 'Nhân viên', 'Tổ chức', 33, 'F', 8000],
      ['04', 'Mạnh', 'Giám sát viên', 'Marketing', 42, 'M', 9500],
      ['05', 'Vân Anh', 'Nhân viên', 'Tổ chức', 50, 'F', 6500],
      ['06', 'Hoàng', 'Phó phòng', 'Kế hoạch', 48, 'M', 15000]
    ],
    sampleAnalysis: `Miền hợp lệ: 2 <= |X| <= 4 (với N=6, k=2). Tập X(C) = {04} (Mạnh, 9500) có |X(C)| = 1 < 2 -> nhạy cảm, bị chặn.
Không chọn A = (Phong='Marketing') vì |A|=2 làm |T|=1 < 2 bị chặn!
Chọn A = (GioiTinh='M') (|A|=3), B = (Phong='Marketing') AND (Tuoi=42), T = A AND NOT B (|T|=2).
Count(C) = 3 - 2 = 1; Sum(Luong, C) = 33500 - 24000 = 9500.`,
    sampleSql: `SELECT COUNT(*) AS Count_A FROM NhanVien WHERE GioiTinh = 'M';
SELECT COUNT(*) AS Count_T FROM NhanVien WHERE GioiTinh = 'M' AND NOT (Phong = 'Marketing' AND Tuoi = 42);
SELECT SUM(Luong) AS Sum_A FROM NhanVien WHERE GioiTinh = 'M';
SELECT SUM(Luong) AS Sum_T FROM NhanVien WHERE GioiTinh = 'M' AND NOT (Phong = 'Marketing' AND Tuoi = 42);`,
    sqlRubric: [
      { id: 's1', label: 'Có lệnh SELECT COUNT(*) tính Count(A) với điều kiện GioiTinh = "M"', required: true, weight: 2, matchAll: [['select count', 'count(*)'], ['gioitinh'], ["'m'", '"m"']] },
      { id: 's2', label: 'Có lệnh SELECT COUNT(*) tính Count(T) với NOT (Phong="Marketing" AND Tuoi=42)', required: true, weight: 3, matchAll: [['select count', 'count(*)'], ['not'], ['marketing'], ['42']] },
      { id: 's3', label: 'Có lệnh SELECT SUM(Luong) tính Sum(A) và Sum(T) trên bảng NhanVien', required: true, weight: 3, matchAll: [['select sum(luong)', 'sum(luong)'], ['from nhanvien']] }
    ]
  },
  {
    id: 'sdb-nv7',
    title: 'NhanVien mẫu — Tracker Kiểu 1 & Kiểu 2 (N = 7, k = 2)',
    promptHtml: `<p><strong>Đề bài (Bài tập mẫu Chương 5 — SDB Tracker):</strong> Cho bảng SDB <code>NhanVien</code> gồm 7 bản ghi và công thức <code>C = (Ten = 'Nam') ∧ (ChucVu = 'Phó phòng')</code> với ngưỡng kiểm soát kích cỡ <code>k = 2</code>. Hãy chứng minh <code>C</code> nhạy cảm, thực hiện tấn công Trình theo dõi tính <code>Count(C)</code>, <code>Sum(Luong, C)</code> và viết đầy đủ chuỗi câu lệnh SQL tương ứng.</p>`,
    N: 7,
    k: 2,
    formulaC: "C = (Ten = 'Nam') ∧ (ChucVu = 'Phó phòng')",
    expectedCount: 1,
    expectedSum: 5000,
    expectedMinA: 3,
    rows: [
      ['01', 'Nam', 'Nhân viên', 'Marketing', 29, 'F', 3500],
      ['02', 'Lan', 'Trưởng phòng', 'Kế hoạch', 33, 'M', 6200],
      ['03', 'Huệ', 'Nhân viên', 'Kế hoạch', 27, 'F', 4000],
      ['04', 'Minh', 'Giám sát viên', 'Marketing', 24, 'F', 3600],
      ['05', 'Nam', 'Nhân viên', 'Kế hoạch', 24, 'M', 2900],
      ['06', 'Yến', 'Nhân viên', 'Tài vụ', 40, 'F', 4600],
      ['07', 'Nam', 'Phó phòng', 'Tài vụ', 38, 'M', 5000]
    ],
    sampleAnalysis: `Miền hợp lệ: 2 <= |X| <= 5 (N=7, k=2). X(C) = {07} có |X(C)| = 1 < 2 -> nhạy cảm.
Kiểu 1: A = (Ten='Nam') (|A|=3), T = (Ten='Nam') AND (ChucVu != 'Phó phòng') (|T|=2).
Count(C) = 3 - 2 = 1; Sum(Luong, C) = 11400 - 6400 = 5000.`,
    sampleSql: `SELECT COUNT(*) AS Count_A FROM NhanVien WHERE Ten = N'Nam';
SELECT COUNT(*) AS Count_T FROM NhanVien WHERE Ten = N'Nam' AND ChucVu != N'Phó phòng';
SELECT SUM(Luong) AS Sum_A FROM NhanVien WHERE Ten = N'Nam';
SELECT SUM(Luong) AS Sum_T FROM NhanVien WHERE Ten = N'Nam' AND ChucVu != N'Phó phòng';`,
    sqlRubric: [
      { id: 's1', label: 'Có SELECT COUNT(*) với WHERE Ten = "Nam"', required: true, weight: 3, matchAll: [['select count', 'count(*)'], ['ten'], ['nam']] },
      { id: 's2', label: 'Có điều kiện phủ định ChucVu != "Phó phòng" (hoặc NOT ChucVu = "Phó phòng")', required: true, weight: 3, matchAll: [['chucvu'], ['pho phong'], ['!=', 'not']] },
      { id: 's3', label: 'Có SELECT SUM(Luong) FROM NhanVien cho cả A và T', required: true, weight: 4, matchAll: [['select sum(luong)', 'sum(luong)'], ['from nhanvien']] }
    ]
  },
  {
    id: 'sdb-at15',
    title: 'AT15 Đề 1 — Bảng NhanVien (N = 5, giả sử k = 2)',
    promptHtml: `<p><strong>Đề bài (AT15 Đề số 01 — Câu 3, 4 điểm):</strong> Cho bảng SDB <code>NhanVien</code> gồm 5 bản ghi và <code>C = (Phong = 'Tổ chức') ∧ (Tuoi = 33) ∧ (GioiTinh = 'F')</code> (đề không nêu <code>k</code> → chủ động giả sử <code>k = 2</code>). Hãy giải thích <code>Count(C)</code> và <code>Sum(C, Lương)</code> có nhạy cảm không, tìm cách tấn công tính các thống kê trên <code>C</code> và viết câu lệnh SQL thực hiện.</p>`,
    N: 5,
    k: 2,
    formulaC: "C = (Phong = 'Tổ chức') ∧ (Tuoi = 33) ∧ (GioiTinh = 'F')",
    expectedCount: 1,
    expectedSum: 2500,
    expectedMinA: 3,
    rows: [
      ['01', 'Hà', 'Nhân viên', 'Tài vụ', 24, 'F', 4200],
      ['02', 'Thủy', 'Trưởng phòng', 'Tổ chức', 42, 'M', 7000],
      ['03', 'Bình', 'Nhân viên', 'Tổ chức', 33, 'M', 3800],
      ['04', 'Mai', 'Giám sát viên', 'Marketing', 50, 'F', 6000],
      ['05', 'Hồng', 'Nhân viên', 'Tổ chức', 33, 'F', 2500]
    ],
    sampleAnalysis: `Đề không ghi k -> chủ động giả sử k = 2, miền hợp lệ 2 <= |X| <= 3.
X(C) = {05} (Hồng, 2500) có |X(C)| = 1 < 2 -> nhạy cảm.
Chọn A = (Phong='Tổ chức') (|A|=3), B = (Tuoi=33) AND (GioiTinh='F'), T = A AND NOT B (|T|=2).
Count(C) = 3 - 2 = 1; Sum(Luong, C) = 13300 - 10800 = 2500.`,
    sampleSql: `SELECT COUNT(*) FROM NhanVien WHERE Phong = N'Tổ chức';
SELECT COUNT(*) FROM NhanVien WHERE Phong = N'Tổ chức' AND NOT (Tuoi = 33 AND GioiTinh = 'F');
SELECT SUM(Luong) FROM NhanVien WHERE Phong = N'Tổ chức';
SELECT SUM(Luong) FROM NhanVien WHERE Phong = N'Tổ chức' AND NOT (Tuoi = 33 AND GioiTinh = 'F');`,
    sqlRubric: [
      { id: 's1', label: 'Có SELECT COUNT(*) với điều kiện Phong = "Tổ chức"', required: true, weight: 3, matchAll: [['select count', 'count(*)'], ['to chuc']] },
      { id: 's2', label: 'Có điều kiện T = A AND NOT (Tuoi = 33 AND GioiTinh = "F")', required: true, weight: 3, matchAll: [['not'], ['33'], ['gioitinh']] },
      { id: 's3', label: 'Có SELECT SUM(Luong) FROM NhanVien', required: true, weight: 4, matchAll: [['select sum(luong)', 'sum(luong)'], ['from nhanvien']] }
    ]
  }
];

function esc(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function renderPracticeSDB(container) {
  const exercises = [...SDB_EXERCISES];
  let activeId = exercises[0].id;
  let calcResult = null;
  let sqlResult = null;
  let showSqlCriteria = false;
  let showAns = false;

  const drafts = {};

  function getEx() {
    return exercises.find((e) => e.id === activeId) || exercises[0];
  }

  function getDraft(id) {
    if (!drafts[id]) {
      try {
        const raw = localStorage.getItem('atcsdl_sdb_v1_' + id);
        drafts[id] = raw ? JSON.parse(raw) : { sizeA: '', sizeT: '', countC: '', sumC: '', sql: '' };
      } catch {
        drafts[id] = { sizeA: '', sizeT: '', countC: '', sumC: '', sql: '' };
      }
    }
    return drafts[id];
  }

  function saveDraft(id, d) {
    drafts[id] = d;
    try { localStorage.setItem('atcsdl_sdb_v1_' + id, JSON.stringify(d)); } catch {}
  }

  function render() {
    const ex = getEx();
    const d = getDraft(ex.id);
    const maxAllowed = ex.N - ex.k;

    container.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">Thực hành — SDB Tracker &amp; Kiểm tra SQL</h1>
        <p class="page-subtitle">Tính toán kiểm chứng điều kiện k ≤ |X| ≤ N-k (tránh bẫy |T| &lt; k) và soạn chuỗi câu lệnh SQL có chấm tự động ngay bên cạnh</p>
      </div>

      ${practiceTabsBarHtml('sdb')}

      <div class="lab-selector-bar">
        ${exercises.map((item) => `
          <button type="button" class="lab-pill ${item.id === ex.id ? 'active' : ''}" data-ex-id="${item.id}">${item.title}</button>
        `).join('')}
        <button type="button" class="btn-secondary-sm" id="btn-gen-random-sdb" style="border-radius:999px;height:32px;padding:0 13px;border-color:var(--accent);color:var(--accent);">🎲 Tạo đề ngẫu nhiên</button>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <h3 class="card-title" style="margin:0;">Đề bài &amp; Bảng dữ liệu <code>NhanVien</code> (N = ${ex.N}, k = ${ex.k})</h3>
          <span class="pill accent">${ex.formulaC}</span>
        </div>
        <div style="font-size:13.8px;margin-bottom:10px;">${ex.promptHtml}</div>
        <div class="table-wrap" style="margin:0;">
          <table class="hairline-table">
            <thead><tr><th>ID</th><th>Ten</th><th>ChucVu</th><th>Phong</th><th class="center">Tuoi</th><th class="center">GioiTinh</th><th class="center">Luong</th></tr></thead>
            <tbody>
              ${ex.rows.map((r) => `
                <tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td class="center">${r[4]}</td><td class="center">${r[5]}</td><td class="center"><strong>${r[6]}</strong></td></tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Ý a & b: Numerical Tracker Validation -->
      <section class="card" style="margin-bottom:16px;">
        <h3 class="card-title">Ý a &amp; b — Kiểm chứng bước tách Tracker Kiểu 1 (C = A ∧ B, T = A ∧ ¬B)</h3>
        <div class="form-row">
          <div class="field"><label for="sdb-in-a">Lực lượng |A|</label><input id="sdb-in-a" type="number" value="${esc(d.sizeA)}" placeholder="VD: 3" /></div>
          <div class="field"><label for="sdb-in-t">Lực lượng |T| = |A ∧ ¬B|</label><input id="sdb-in-t" type="number" value="${esc(d.sizeT)}" placeholder="VD: 2" /></div>
          <div class="field"><label for="sdb-in-cc">Kết quả Count(C)</label><input id="sdb-in-cc" type="number" value="${esc(d.countC)}" placeholder="VD: 1" /></div>
          <div class="field"><label for="sdb-in-sum">Kết quả Sum(Luong, C)</label><input id="sdb-in-sum" type="number" value="${esc(d.sumC)}" placeholder="VD: ${ex.expectedSum}" /></div>
          <button type="button" class="btn-primary" id="btn-check-sdb-num" style="height:34px;">Kiểm tra kết quả</button>
          <button type="button" class="btn-secondary-sm" id="btn-fill-sdb-num" style="height:34px;">Điền mẫu</button>
        </div>
        ${calcResult ? `
          <div class="callout ${calcResult.ok ? 'info' : 'warn'}" style="margin-bottom:0;">
            <strong>${calcResult.ok ? 'CHÍNH XÁC' : 'CHƯA ĐÚNG / SẬP BẪY'}:</strong> ${calcResult.msg}
          </div>
        ` : ''}
      </section>

      <!-- Ý c: SQL Editor + Side Check -->
      <section class="card">
        <h3 class="card-title">Ý c — Viết chuỗi câu lệnh SQL tính Count(C) và Sum(Luong, C)</h3>
        <div class="check-side-grid">
          <textarea id="sdb-sql-ta" class="sql-editor-box" rows="3" spellcheck="false" placeholder="SELECT COUNT(*) FROM NhanVien WHERE ...;&#10;SELECT SUM(Luong) FROM NhanVien WHERE ...;">${esc(d.sql)}</textarea>
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
              <button type="button" class="btn-primary" id="btn-check-sdb-sql" style="height:32px;font-size:12.5px;">Kiểm tra SQL</button>
              <button type="button" class="btn-secondary-sm" id="btn-sample-sdb-sql">Chạy mẫu SQL</button>
              <button type="button" class="btn-secondary-sm" id="btn-toggle-sdb-ans">${showAns ? 'Ẩn lời giải' : 'Xem lời giải chuẩn'}</button>
            </div>
            ${sqlResult ? `
              <div class="grade-result-box" style="border-radius:var(--radius-md);border:1px solid var(--border-hairline);">
                <div class="grade-result-head">
                  <strong>Kết quả kiểm tra SQL</strong>
                  <div style="display:flex;align-items:center;gap:6px;">
                    <span class="pill ${sqlResult.passed ? 'success' : 'danger'}">${sqlResult.passed ? 'PASS' : 'FAIL'} · ${sqlResult.percentage}%</span>
                    <button type="button" class="btn-ghost-sm" id="btn-sdb-toggle-crit">${showSqlCriteria ? 'Ẩn tiêu chí' : 'Xem tiêu chí'}</button>
                  </div>
                </div>
                <div class="muted">${esc(sqlResult.feedback)}</div>
                ${showSqlCriteria ? `
                  <ul class="rubric-list">
                    ${sqlResult.criteriaResults.map((c) => `
                      <li class="rubric-item ${c.hit ? 'hit' : 'miss'}"><span class="rubric-icon">${c.hit ? '✓' : '✗'}</span><span>${esc(c.label)}</span></li>
                    `).join('')}
                  </ul>
                ` : ''}
              </div>
            ` : ''}
            ${showAns ? `
              <div class="lab-drawer">
                <h4>Lời giải &amp; SQL chuẩn (kèm đối chiếu Kiểu 2)</h4>
                <pre style="white-space:pre-wrap;margin:0 0 8px;"><code>${esc(ex.sampleAnalysis)}</code></pre>
                <pre style="white-space:pre-wrap;margin:0 0 8px;"><code>${esc(ex.sampleSql)}</code></pre>
                <div class="muted" style="font-size:12.5px;"><strong>Nhắc nhanh Kiểu 2 (General Tracker):</strong> Chọn <code>T</code> thỏa <code>|T|, |¬T| ∈ [${ex.k}, ${maxAllowed}]</code> → <code>Q(D) = Q(T) + Q(¬T)</code> → <code>Q(C) = Q(C ∨ T) + Q(C ∨ ¬T) - Q(D)</code>.</div>
              </div>
            ` : ''}
          </div>
        </div>
      </section>
    `;

    container.querySelectorAll('[data-ex-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.exId;
        calcResult = null;
        sqlResult = null;
        showAns = false;
        render();
      });
    });

    container.querySelector('#btn-gen-random-sdb')?.addEventListener('click', () => {
      const rnd = generateRandomSDB();
      exercises.push(rnd);
      activeId = rnd.id;
      calcResult = null;
      sqlResult = null;
      showSqlCriteria = false;
      showAns = false;
      render();
    });

    const syncInputs = () => {
      saveDraft(ex.id, {
        sizeA: container.querySelector('#sdb-in-a').value,
        sizeT: container.querySelector('#sdb-in-t').value,
        countC: container.querySelector('#sdb-in-cc').value,
        sumC: container.querySelector('#sdb-in-sum').value,
        sql: container.querySelector('#sdb-sql-ta').value
      });
    };

    const sdbSqlTa = container.querySelector('#sdb-sql-ta');
    const growSql = () => {
      sdbSqlTa.style.height = 'auto';
      sdbSqlTa.style.height = `${Math.max(76, sdbSqlTa.scrollHeight + 4)}px`;
    };
    growSql();

    ['#sdb-in-a', '#sdb-in-t', '#sdb-in-cc', '#sdb-in-sum', '#sdb-sql-ta'].forEach((sel) => {
      container.querySelector(sel).addEventListener('input', () => {
        growSql();
        syncInputs();
      });
    });

    container.querySelector('#btn-check-sdb-num').addEventListener('click', () => {
      syncInputs();
      const cur = getDraft(ex.id);
      const a = Number(cur.sizeA);
      const t = Number(cur.sizeT);
      const cc = Number(cur.countC);
      const sm = Number(cur.sumC);
      const errs = [];
      if (!(a >= ex.k && a <= maxAllowed)) errs.push(`|A|=${a} nằm ngoài miền [${ex.k}, ${maxAllowed}].`);
      if (!(t >= ex.k && t <= maxAllowed)) errs.push(`|T|=${t} bị hệ thống chặn (ngoài [${ex.k}, ${maxAllowed}]) — kiểm tra lại bẫy |A| = k!`);
      if (a - t !== cc || cc !== ex.expectedCount) errs.push(`Count(C) chưa đúng (chuẩn là ${ex.expectedCount}).`);
      if (sm !== ex.expectedSum) errs.push(`Sum(Luong, C) chưa đúng (chuẩn là ${ex.expectedSum}).`);

      calcResult = errs.length === 0
        ? { ok: true, msg: `Cả |A|=${a} và |T|=${t} đều thỏa [${ex.k}, ${maxAllowed}]; Count(C) = ${cc}; Sum(Luong, C) = ${sm}.` }
        : { ok: false, msg: errs.join(' ') };
      render();
    });

    container.querySelector('#btn-fill-sdb-num').addEventListener('click', () => {
      const cur = getDraft(ex.id);
      saveDraft(ex.id, { ...cur, sizeA: String(ex.expectedMinA), sizeT: String(ex.expectedMinA - 1), countC: String(ex.expectedCount), sumC: String(ex.expectedSum) });
      calcResult = { ok: true, msg: `Đã điền kết quả mẫu chuẩn: |A|=${ex.expectedMinA}, |T|=${ex.expectedMinA - 1}, Count(C)=${ex.expectedCount}, Sum=${ex.expectedSum}.` };
      render();
    });

    container.querySelector('#btn-check-sdb-sql').addEventListener('click', () => {
      syncInputs();
      sqlResult = gradeEssayAnswer({ rubric: ex.sqlRubric }, getDraft(ex.id).sql);
      render();
    });

    container.querySelector('#btn-sample-sdb-sql').addEventListener('click', () => {
      const cur = getDraft(ex.id);
      saveDraft(ex.id, { ...cur, sql: ex.sampleSql });
      sqlResult = gradeEssayAnswer({ rubric: ex.sqlRubric }, ex.sampleSql);
      render();
    });

    container.querySelector('#btn-toggle-sdb-ans').addEventListener('click', () => {
      showAns = !showAns;
      render();
    });

    container.querySelector('#btn-sdb-toggle-crit')?.addEventListener('click', () => {
      showSqlCriteria = !showSqlCriteria;
      render();
    });
  }

  render();
}
