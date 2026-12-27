import { normalizeText, gradeEssayAnswer } from '../essay_grader.js';
import { generateRandomIntegrityLock } from '../random_generators.js';
import { practiceTabsBarHtml } from './practice_nav.js';

const BLP_MATRIX_EXPECTED = [
  { user: 'Lớp trưởng (TS)', perms: ['R', 'R', 'R', 'R, W', 'R'] },
  { user: 'Lớp phó (S)', perms: ['R', 'R', 'R, W', 'W', 'R'] },
  { user: 'Sinh viên (C)', perms: ['R, W', 'R, W', 'W', 'W', 'R, W'] }
];
const BLP_COLS = ['MaSV (C)', 'Hoten (C)', 'Diem (S)', 'SoLanKyLuat (TS)', 'ChucVu (C)'];

export const IL_EXERCISES = [
  {
    id: 'il-at20-row',
    title: 'AT20 Mã 831 — Integrity Lock theo HÀNG (k0..k3)',
    promptHtml: `<p><strong>Đề bài (AT20 Mã đề 831 — Câu 3, 4 điểm):</strong> Cho bảng CSDL đa mức bên dưới.</p>
      <ol style="margin:6px 0 0;padding-left:20px;">
        <li><strong>Ý a:</strong> Giải thích hoạt động của TFE (Trusted Front End) trong kiến trúc Khóa toàn vẹn. Áp dụng kiến trúc Khóa toàn vẹn gắn <em>Tem</em> cho bảng với 4 khóa bí mật <code>k0, k1, k2, k3</code>, <strong>mỗi khóa dùng cho một hàng</strong>.</li>
        <li><strong>Ý b:</strong> Sau khi gắn tem, người dùng <code>Minhph</code> có nhãn <code>S</code> sẽ được các quyền truy nhập gì (<code>R</code>, <code>W</code>, <code>R, W</code>) vào từng ô?</li>
        <li><strong>Ý c:</strong> Mô tả tính toàn vẹn khi người dùng truy xuất dữ liệu sau khi được gắn Tem.</li>
      </ol>`,
    modeLabel: 'Mỗi khóa dùng cho MỘT HÀNG (k0 → H1, k1 → H2, k2 → H3, k3 → H4)',
    userLabel: 'Minhph (nhãn S)',
    cols: ['HoTen', 'NamSinh', 'ChucVu', 'Luong'],
    rows: [
      { key: 'k0', cells: [['Nguyễn Mạnh Hưng', 'C'], ['1989', 'C'], ['Trợ lý', 'C'], ['5000', 'S']] },
      { key: 'k1', cells: [['Hoàng Thu Huyền', 'S'], ['1995', 'C'], ['Trợ lý', 'C'], ['5500', 'S']] },
      { key: 'k2', cells: [['Nguyễn Lan Phương', 'TS'], ['1975', 'S'], ['Trưởng ban', 'TS'], ['9000', 'TS']] },
      { key: 'k3', cells: [['Vũ Minh Toàn', 'S'], ['1983', 'C'], ['Phó ban', 'TS'], ['7500', 'TS']] }
    ],
    keyForCell: (rIdx) => `k${rIdx}`,
    integritySample: `TFE (Bộ lọc tin cậy) đứng giữa giao diện người dùng và Untrusted DBMS, nắm giữ độc quyền bộ khóa bí mật k0..k3.
Khi lưu: TFE tạo Tem = E_ki(Dữ liệu + Nhãn của dữ liệu).
Khi truy xuất: Untrusted DBMS gửi (Dữ liệu, Nhãn, Tem) về TFE; TFE dùng khóa bí mật tương ứng để giải mã/tính lại tem đối chiếu. Nếu dữ liệu hoặc nhãn bị sửa đổi trái phép hoặc tráo đổi giữa các hàng, tem sẽ không khớp -> TFE phát hiện vi phạm toàn vẹn và từ chối truy xuất.`
  },
  {
    id: 'il-at9-col',
    title: 'AT9 Đề 3 — Integrity Lock theo CỘT (K1..K4)',
    promptHtml: `<p><strong>Đề bài (AT9 Đề số 03 — Câu 3, 3 điểm):</strong> Mô tả kiến trúc Integrity Lock (dùng cho DBMS nào? tại sao gọi là khóa toàn vẹn?) và áp dụng cho bảng bên dưới:</p>
      <ol style="margin:6px 0 0;padding-left:20px;">
        <li><strong>Ý a:</strong> Gắn tem cho CSDL trên với 4 khóa bí mật <code>K1, K2, K3, K4</code>, <strong>mỗi khóa cho một cột</strong>.</li>
        <li><strong>Ý b:</strong> Giả sử <code>userA</code> có nhãn <code>S</code> thì được những quyền truy nhập gì vào từng ô?</li>
        <li><strong>Ý c:</strong> Mô tả tính toàn vẹn khi các user truy xuất dữ liệu vào bảng trên.</li>
      </ol>`,
    modeLabel: 'Mỗi khóa dùng cho MỘT CỘT (K1 → HoTen, K2 → Tuoi, K3 → ChucVu, K4 → Luong)',
    userLabel: 'userA (nhãn S)',
    cols: ['HoTen', 'Tuoi', 'ChucVu', 'Luong'],
    rows: [
      { cells: [['Hải', 'TS'], ['29', 'C'], ['Trưởng phòng', 'TS'], ['7000', 'TS']] },
      { cells: [['Nguyễn Mai', 'S'], ['40', 'C'], ['Nhân viên', 'C'], ['3000', 'C']] },
      { cells: [['Minh', 'C'], ['37', 'C'], ['Nhân viên', 'S'], ['4500', 'S']] }
    ],
    keyForCell: (_rIdx, cIdx) => `K${cIdx + 1}`,
    integritySample: `TFE độc quyền nắm giữ 4 khóa bí mật K1, K2, K3, K4 (mỗi khóa cho 1 cột).
Khi lưu: TFE tính Tem = E_Ki(Dữ liệu + Nhãn).
Khi người dùng truy xuất: TFE giải mã/tính lại tem từ (Dữ liệu, Nhãn) nhận từ Untrusted DBMS và so sánh với tem lưu trữ; nếu sai lệch thì phát hiện dữ liệu bị sửa hoặc tráo đổi và từ chối.`
  }
];

const BLP_LEVELS = ['U', 'C', 'S', 'TS'];

function blpPerm(userClearance, objLabel) {
  const s = BLP_LEVELS.indexOf(userClearance || 'S');
  const o = BLP_LEVELS.indexOf(objLabel);
  if (s > o) return 'R';
  if (s === o) return 'R, W';
  return 'W';
}

function normStamp(str) {
  return normalizeText(str).replace(/\s+/g, '');
}

const TFE_SVG_DIAGRAM = `
<svg viewBox="0 0 640 205" style="width:100%;max-width:640px;height:auto;display:block;margin:8px 0 10px;background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:10px;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="tfe-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0 1 L10 5 L0 9 z" fill="var(--text-primary)" />
    </marker>
  </defs>
  <rect x="14" y="24" width="126" height="44" rx="8" fill="var(--bg-surface-2)" stroke="var(--text-primary)" stroke-width="1.4"/>
  <text x="77" y="44" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-primary)">User mức cao</text>
  <text x="77" y="59" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Giao diện không tin cậy</text>

  <rect x="14" y="132" width="126" height="44" rx="8" fill="var(--bg-surface-2)" stroke="var(--text-primary)" stroke-width="1.4"/>
  <text x="77" y="152" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-primary)">User mức thấp</text>
  <text x="77" y="167" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Giao diện không tin cậy</text>

  <line x1="140" y1="46" x2="205" y2="82" stroke="var(--text-primary)" stroke-width="1.5" marker-end="url(#tfe-arr)" marker-start="url(#tfe-arr)"/>
  <line x1="140" y1="154" x2="205" y2="118" stroke="var(--text-primary)" stroke-width="1.5" marker-end="url(#tfe-arr)" marker-start="url(#tfe-arr)"/>

  <rect x="208" y="42" width="186" height="116" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
  <text x="301" y="64" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent)">Bộ lọc tin cậy (TFE)</text>
  <rect x="222" y="76" width="158" height="68" rx="8" fill="var(--bg-surface)" stroke="var(--accent)" stroke-width="1.2"/>
  <text x="301" y="96" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text-primary)">Bộ phận mật mã (giữ khóa K)</text>
  <text x="301" y="114" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Lưu: Gắn tem E_K(DL + Nhãn)</text>
  <text x="301" y="131" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Đọc: Kiểm tra tem &amp; lọc BLP</text>

  <line x1="394" y1="84" x2="452" y2="84" stroke="var(--text-primary)" stroke-width="1.5" marker-end="url(#tfe-arr)"/>
  <text x="423" y="77" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Lưu trữ</text>
  <line x1="452" y1="116" x2="394" y2="116" stroke="var(--text-primary)" stroke-width="1.5" marker-end="url(#tfe-arr)"/>
  <text x="423" y="131" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Phản hồi</text>

  <rect x="456" y="42" width="168" height="116" rx="10" fill="var(--bg-surface-2)" stroke="var(--text-primary)" stroke-width="1.5"/>
  <text x="540" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">Untrusted DBMS</text>
  <rect x="472" y="84" width="136" height="58" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="1.2"/>
  <text x="540" y="106" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text-primary)">CSDL lưu trữ</text>
  <text x="540" y="124" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">(Dữ liệu + Nhãn + Tem)</text>
</svg>
`;

const INTEGRITY_RUBRIC = [
  { id: 'i1', label: 'Nêu vai trò TFE nắm giữ độc quyền khóa bí mật để gắn tem và kiểm tra tem', required: true, weight: 3, matchAll: [['tfe'], ['khoa bi mat', 'giu khoa', 'doc quyen']] },
  { id: 'i2', label: 'Mô tả quy trình đối chiếu (giải mã/tính lại tem từ dữ liệu + nhãn nhận được)', required: true, weight: 4, matchAll: [['doi chieu', 'so sanh', 'giai ma', 'kiem tra tem'], ['nhan']] },
  { id: 'i3', label: 'Kết luận: nếu không khớp -> phát hiện sửa đổi/tráo và từ chối truy xuất', required: true, weight: 3, matchAll: [['khong khop', 'sai lech'], ['tu choi', 'phat hien']] }
];

export function renderPracticeBlpIl(container) {
  const ilExercises = [...IL_EXERCISES];
  let mode = 'il'; // 'blp' | 'il'
  let activeIlId = ilExercises[0].id;
  let blpVals = BLP_MATRIX_EXPECTED.map((r) => r.perms.map(() => ''));
  let blpChecked = false;

  const ilState = {};
  let ilCheckedStamps = false;
  let ilCheckedPerms = false;
  let ilEssayGrade = null;
  let showIlCriteria = false;
  let showIlAns = false;

  function getIlEx() {
    return ilExercises.find((e) => e.id === activeIlId) || ilExercises[0];
  }

  function getIlData(ex) {
    if (!ilState[ex.id]) {
      ilState[ex.id] = {
        stamps: ex.rows.map((r) => r.cells.map(() => '')),
        perms: ex.rows.map((r) => r.cells.map(() => '')),
        essay: ''
      };
    }
    return ilState[ex.id];
  }

  function render() {
    const ex = getIlEx();
    const d = getIlData(ex);

    container.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">Thực hành — Ma trận BLP &amp; Gắn tem Integrity Lock</h1>
        <p class="page-subtitle">Điền trực tiếp ma trận quyền R / W / R,W và công thức gắn tem E_k(Dữ liệu + Nhãn) theo từng ô, kiểm tra xanh/đỏ ngay tại chỗ</p>
      </div>

      ${practiceTabsBarHtml('blp-il')}

      <div class="lab-selector-bar">
        ${ilExercises.map((item) => `
          <button type="button" class="lab-pill ${mode === 'il' && activeIlId === item.id ? 'active' : ''}" data-pick="${item.id}">${item.title}</button>
        `).join('')}
        <button type="button" class="lab-pill ${mode === 'blp' ? 'active' : ''}" data-pick="blp">Ma trận BLP bảng SinhVien (3×5)</button>
        <button type="button" class="btn-secondary-sm" id="btn-gen-random-il" style="border-radius:999px;height:32px;padding:0 13px;border-color:var(--accent);color:var(--accent);">🎲 Tạo đề ngẫu nhiên</button>
      </div>

      ${mode === 'blp' ? renderBlpHtml() : renderIlHtml(ex, d)}
    `;

    bindEvents(ex, d);
  }

  function renderBlpHtml() {
    let okCount = 0;
    const total = BLP_MATRIX_EXPECTED.length * BLP_COLS.length;
    if (blpChecked) {
      BLP_MATRIX_EXPECTED.forEach((row, r) => row.perms.forEach((p, c) => {
        if (blpVals[r][c] === p) okCount += 1;
      }));
    }

    return `
      <div class="card" style="margin-bottom:16px;">
        <h3 class="card-title">Đề bài (Chương 2.2 — Multi-level Security &amp; Bell-Lapadula)</h3>
        <p style="margin:0;font-size:13.8px;">Cho bảng <code>SinhVien</code> gồm 5 cột gắn nhãn: <code>MaSV (C)</code>, <code>Hoten (C)</code>, <code>Diem (S)</code>, <code>SoLanKyLuat (TS)</code>, <code>ChucVu (C)</code> và 3 lớp người dùng: <code>Lớp trưởng (TS)</code>, <code>Lớp phó (S)</code>, <code>Sinh viên (C)</code>. Hãy lập ma trận phân quyền đầy đủ (<code>R</code>, <code>W</code>, <code>R, W</code>) theo mô hình Bell-Lapadula.</p>
      </div>

      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div>
            <h3 class="card-title" style="margin:0;">Phân quyền Bell-Lapadula trên bảng <code>SinhVien</code></h3>
            <div class="muted" style="font-size:13px;">Quy tắc: <code>Clear &gt; Class → R</code> · <code>Clear = Class → R, W</code> · <code>Clear &lt; Class → W</code></div>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn-secondary-sm" id="btn-blp-fill">Điền đáp án mẫu</button>
            <button type="button" class="btn-primary" id="btn-blp-check" style="height:30px;font-size:12.5px;">Kiểm tra ma trận</button>
          </div>
        </div>

        <div class="table-wrap">
          <table class="hairline-table">
            <thead>
              <tr><th>Lớp người dùng \ Cột</th>${BLP_COLS.map((c) => `<th class="center">${c}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${BLP_MATRIX_EXPECTED.map((row, r) => `
                <tr>
                  <td><strong>${row.user}</strong></td>
                  ${row.perms.map((exp, c) => {
                    const val = blpVals[r][c];
                    const cls = blpChecked ? (val === exp ? 'cell-ok' : 'cell-bad') : '';
                    return `
                      <td class="center">
                        <select class="matrix-select ${cls}" data-blp-r="${r}" data-blp-c="${c}">
                          <option value="">-- Chọn --</option>
                          ${['R', 'W', 'R, W'].map((opt) => `<option value="${opt}" ${val === opt ? 'selected' : ''}>${opt}</option>`).join('')}
                        </select>
                      </td>
                    `;
                  }).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        ${blpChecked ? `
          <div class="callout ${okCount === total ? 'info' : 'warn'}" style="margin-bottom:0;">
            <strong>Kết quả: ${okCount}/${total} ô chính xác.</strong> ${okCount === total ? 'Hoàn hảo!' : 'Các ô viền đỏ đang bị sai quyền R/W — kiểm tra lại chiều Not Read Up & Not Write Down.'}
          </div>
        ` : ''}
      </section>
    `;
  }

  function renderIlHtml(ex, d) {
    let stampOk = 0;
    let permOk = 0;
    const totalCells = ex.rows.length * ex.cols.length;

    return `
      <div class="card" style="margin-bottom:16px;">
        <h3 class="card-title">Đề bài — ${ex.title}</h3>
        <div style="font-size:13.8px;">${ex.promptHtml}</div>
      </div>

      <!-- Ý a: Interactive Stamp Table -->
      <section class="card" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
          <div>
            <h3 class="card-title" style="margin:0;">Ý a — Bảng gắn Tem Integrity Lock</h3>
            <div class="muted" style="font-size:13px;"><strong>Chú ý khóa:</strong> ${ex.modeLabel}. Cú pháp: <code>E_k(Dữ liệu + Nhãn)</code></div>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn-secondary-sm" id="btn-il-fill-stamps">Điền tem mẫu</button>
            <button type="button" class="btn-primary" id="btn-il-check-stamps" style="height:30px;font-size:12.5px;">Kiểm tra bảng tem</button>
          </div>
        </div>

        <div class="table-wrap">
          <table class="hairline-table">
            <thead>
              <tr><th>Hàng</th>${ex.cols.map((c) => `<th>${c} (Dữ liệu &amp; Nhãn) → Nhập Tem</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${ex.rows.map((row, rIdx) => `
                <tr>
                  <td><strong>H${rIdx + 1}</strong></td>
                  ${row.cells.map(([val, lbl], cIdx) => {
                    const key = ex.keyForCell(rIdx, cIdx);
                    const expected = `E_${key}(${val} + ${lbl})`;
                    const curVal = d.stamps[rIdx][cIdx];
                    const isHit = normStamp(curVal) === normStamp(expected);
                    if (ilCheckedStamps && isHit) stampOk += 1;
                    const cls = ilCheckedStamps ? (isHit ? 'cell-ok' : 'cell-bad') : '';
                    return `
                      <td>
                        <div style="font-size:12px;margin-bottom:4px;"><strong>${val}</strong> <span class="pill" style="padding:1px 6px;font-size:11px;">${lbl}</span></div>
                        <input class="matrix-input ${cls}" data-st-r="${rIdx}" data-st-c="${cIdx}" value="${curVal.replace(/"/g, '&quot;')}" placeholder="Nhập tem..." />
                      </td>
                    `;
                  }).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        ${ilCheckedStamps ? `
          <div class="callout ${stampOk === totalCells ? 'info' : 'warn'}" style="margin-bottom:0;">
            <strong>Kết quả gắn tem: ${stampOk}/${totalCells} ô chính xác.</strong> ${stampOk === totalCells ? 'Toàn bộ tem đều đúng chuẩn khóa & nhãn dữ liệu!' : 'Kiểm tra lại chỉ số khóa (hàng hay cột) và nhãn của chính ô dữ liệu.'}
          </div>
        ` : ''}
      </section>

      <!-- Ý b: Interactive BLP Permissions for User S -->
      <section class="card" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
          <div>
            <h3 class="card-title" style="margin:0;">Ý b — Quyền truy nhập của <code>${ex.userLabel}</code> vào từng ô</h3>
            <div class="muted" style="font-size:13px;">Chọn đầy đủ cả Đọc (<code>R</code>) lẫn Ghi (<code>W</code>) theo Bell-Lapadula.</div>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn-secondary-sm" id="btn-il-fill-perms">Điền quyền mẫu</button>
            <button type="button" class="btn-primary" id="btn-il-check-perms" style="height:30px;font-size:12.5px;">Kiểm tra phân quyền</button>
          </div>
        </div>

        <div class="table-wrap">
          <table class="hairline-table">
            <thead><tr><th>Hàng</th>${ex.cols.map((c) => `<th class="center">${c}</th>`).join('')}</tr></thead>
            <tbody>
              ${ex.rows.map((row, rIdx) => `
                <tr>
                  <td><strong>H${rIdx + 1} (${row.cells[0][0]})</strong></td>
                  ${row.cells.map(([_val, lbl], cIdx) => {
                    const exp = blpPerm(ex.userClearance || 'S', lbl);
                    const cur = d.perms[rIdx][cIdx];
                    const hit = cur === exp;
                    if (ilCheckedPerms && hit) permOk += 1;
                    const cls = ilCheckedPerms ? (hit ? 'cell-ok' : 'cell-bad') : '';
                    return `
                      <td class="center">
                        <div class="muted" style="font-size:11px;margin-bottom:3px;">Nhãn ${lbl}</div>
                        <select class="matrix-select ${cls}" data-pm-r="${rIdx}" data-pm-c="${cIdx}">
                          <option value="">-- Chọn --</option>
                          ${['R', 'W', 'R, W'].map((opt) => `<option value="${opt}" ${cur === opt ? 'selected' : ''}>${opt}</option>`).join('')}
                        </select>
                      </td>
                    `;
                  }).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        ${ilCheckedPerms ? `
          <div class="callout ${permOk === totalCells ? 'info' : 'warn'}" style="margin-bottom:0;">
            <strong>Kết quả phân quyền ${ex.userLabel}: ${permOk}/${totalCells} ô chính xác.</strong>
          </div>
        ` : ''}
      </section>

      <!-- Ý c: Essay Explanation of TFE & Integrity Verification -->
      <section class="card">
        <h3 class="card-title">Ý c — Giải thích hoạt động TFE &amp; Kiểm tra tính toàn vẹn</h3>
        <div class="check-side-grid">
          <textarea id="il-essay-ta" class="sql-editor-box" rows="3" placeholder="Trình bày vai trò TFE giữ độc quyền khóa bí mật, cách kiểm tra tem khi truy xuất và phát hiện sửa/tráo...">${d.essay.replace(/</g, '&lt;')}</textarea>
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
              <button type="button" class="btn-primary" id="btn-il-check-essay" style="height:32px;font-size:12.5px;">Kiểm tra &amp; Xem đáp án</button>
              <button type="button" class="btn-secondary-sm" id="btn-il-sample-essay">Điền bài mẫu</button>
            </div>
            ${ilEssayGrade ? `
              <div class="grade-result-box" style="border-radius:var(--radius-md);border:1px solid var(--border-hairline);">
                <div class="grade-result-head">
                  <strong>Kết quả tự luận Ý c</strong>
                  <div style="display:flex;align-items:center;gap:6px;">
                    <span class="pill ${ilEssayGrade.passed ? 'success' : 'danger'}">${ilEssayGrade.passed ? 'PASS' : 'FAIL'} · ${ilEssayGrade.percentage}%</span>
                    <button type="button" class="btn-ghost-sm" id="btn-il-toggle-crit">${showIlCriteria ? 'Ẩn tiêu chí' : 'Xem tiêu chí'}</button>
                  </div>
                </div>
                <div class="muted">${ilEssayGrade.feedback}</div>
                ${showIlCriteria ? `
                  <ul class="rubric-list">
                    ${ilEssayGrade.criteriaResults.map((c) => `<li class="rubric-item ${c.hit ? 'hit' : 'miss'}"><span class="rubric-icon">${c.hit ? '✓' : '✗'}</span><span>${c.label}</span></li>`).join('')}
                  </ul>
                ` : ''}
              </div>
            ` : ''}
            ${showIlAns ? `
              <div class="lab-drawer">
                <h4>Sơ đồ kiến trúc Integrity Lock (TFE) &amp; Đáp án tham khảo</h4>
                ${TFE_SVG_DIAGRAM}
                <pre style="white-space:pre-wrap;margin:0;"><code>${ex.integritySample}</code></pre>
              </div>
            ` : ''}
          </div>
        </div>
      </section>
    `;
  }

  function bindEvents(ex, d) {
    container.querySelectorAll('[data-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pick = btn.dataset.pick;
        if (pick === 'blp') {
          mode = 'blp';
        } else {
          mode = 'il';
          activeIlId = pick;
          ilCheckedStamps = false;
          ilCheckedPerms = false;
          ilEssayGrade = null;
          showIlCriteria = false;
          showIlAns = false;
        }
        render();
      });
    });

    container.querySelector('#btn-gen-random-il')?.addEventListener('click', () => {
      const rnd = generateRandomIntegrityLock();
      ilExercises.push(rnd);
      mode = 'il';
      activeIlId = rnd.id;
      ilCheckedStamps = false;
      ilCheckedPerms = false;
      ilEssayGrade = null;
      showIlCriteria = false;
      showIlAns = false;
      render();
    });

    if (mode === 'blp') {
      container.querySelectorAll('[data-blp-r]').forEach((sel) => {
        sel.addEventListener('change', () => {
          blpVals[Number(sel.dataset.blpR)][Number(sel.dataset.blpC)] = sel.value;
          blpChecked = false;
        });
      });
      container.querySelector('#btn-blp-check').addEventListener('click', () => {
        blpChecked = true;
        render();
      });
      container.querySelector('#btn-blp-fill').addEventListener('click', () => {
        blpVals = BLP_MATRIX_EXPECTED.map((r) => [...r.perms]);
        blpChecked = true;
        render();
      });
      return;
    }

    container.querySelectorAll('[data-st-r]').forEach((inp) => {
      inp.addEventListener('input', () => {
        d.stamps[Number(inp.dataset.stR)][Number(inp.dataset.stC)] = inp.value;
      });
    });

    container.querySelector('#btn-il-check-stamps').addEventListener('click', () => {
      ilCheckedStamps = true;
      render();
    });
    container.querySelector('#btn-il-fill-stamps').addEventListener('click', () => {
      d.stamps = ex.rows.map((row, rIdx) => row.cells.map(([val, lbl], cIdx) => `E_${ex.keyForCell(rIdx, cIdx)}(${val} + ${lbl})`));
      ilCheckedStamps = true;
      render();
    });

    container.querySelectorAll('[data-pm-r]').forEach((sel) => {
      sel.addEventListener('change', () => {
        d.perms[Number(sel.dataset.pmR)][Number(sel.dataset.pmC)] = sel.value;
      });
    });
    container.querySelector('#btn-il-check-perms').addEventListener('click', () => {
      ilCheckedPerms = true;
      render();
    });
    container.querySelector('#btn-il-fill-perms').addEventListener('click', () => {
      d.perms = ex.rows.map((row) => row.cells.map(([_v, lbl]) => blpPerm(ex.userClearance || 'S', lbl)));
      ilCheckedPerms = true;
      render();
    });

    const ilTa = container.querySelector('#il-essay-ta');
    const growIl = () => {
      ilTa.style.height = 'auto';
      ilTa.style.height = `${Math.max(76, ilTa.scrollHeight + 4)}px`;
    };
    growIl();
    ilTa.addEventListener('input', (e) => {
      growIl();
      d.essay = e.target.value;
    });
    container.querySelector('#btn-il-check-essay').addEventListener('click', () => {
      ilEssayGrade = gradeEssayAnswer({ rubric: INTEGRITY_RUBRIC }, d.essay);
      showIlAns = true;
      render();
    });
    container.querySelector('#btn-il-sample-essay').addEventListener('click', () => {
      d.essay = ex.integritySample;
      ilEssayGrade = gradeEssayAnswer({ rubric: INTEGRITY_RUBRIC }, d.essay);
      showIlAns = true;
      render();
    });

    container.querySelector('#btn-il-toggle-crit')?.addEventListener('click', () => {
      showIlCriteria = !showIlCriteria;
      render();
    });
  }

  render();
}
