import { CHEATSHEET_SECTIONS } from '../../data/reference.js';
import { getErrorLogs, saveErrorLogs } from '../storage.js';

const LEVELS = ['U', 'C', 'S', 'TS'];

function blpPermission(subLevel, objLevel) {
  const s = LEVELS.indexOf(subLevel);
  const o = LEVELS.indexOf(objLevel);
  if (s > o) return { perm: 'R', desc: 'Chỉ Đọc (Clear > Class)' };
  if (s === o) return { perm: 'R, W', desc: 'Đọc & Ghi (Clear = Class)' };
  return { perm: 'W', desc: 'Chỉ Ghi (Clear < Class)' };
}

export function renderReferenceView(container) {
  function renderErrorLogList(listEl) {
    const logs = getErrorLogs();
    if (logs.length === 0) {
      listEl.innerHTML = `<div class="empty-state" style="padding:18px;">Chưa có mục lỗi sai nào.</div>`;
      return;
    }

    listEl.innerHTML = `
      <div class="table-wrap" style="margin:0;">
        <table class="hairline-table">
          <thead>
            <tr>
              <th>Chuyên đề</th>
              <th>Lỗi hay mắc phải</th>
              <th>Quy tắc khắc phục</th>
              <th class="center">Trạng thái</th>
              <th class="center">Xóa</th>
            </tr>
          </thead>
          <tbody>
            ${logs.map((item) => `
              <tr>
                <td><strong>${item.topic}</strong></td>
                <td>${item.mistake}</td>
                <td>${item.fix}</td>
                <td class="center">
                  <button type="button" class="pill ${item.resolved ? 'success' : 'warning'}" data-toggle-err="${item.id}" style="border:none;cursor:pointer;">
                    ${item.resolved ? 'Đã khắc phục' : 'Cần chú ý'}
                  </button>
                </td>
                <td class="center">
                  <button type="button" class="btn-ghost-sm" data-del-err="${item.id}">×</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    listEl.querySelectorAll('[data-toggle-err]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = getErrorLogs().map((e) => e.id === btn.dataset.toggleErr ? { ...e, resolved: !e.resolved } : e);
        saveErrorLogs(next);
        renderErrorLogList(listEl);
      });
    });

    listEl.querySelectorAll('[data-del-err]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = getErrorLogs().filter((e) => e.id !== btn.dataset.delErr);
        saveErrorLogs(next);
        renderErrorLogList(listEl);
      });
    });
  }

  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Tra cứu nhanh &amp; Công cụ tương tác</h1>
      <p class="page-subtitle">Cheat-sheet 2 mặt · Bộ kiểm tra BLP / Integrity Lock · Kiểm tra điều kiện SDB Tracker · Sổ lỗi sai cá nhân</p>
    </div>

    <div class="tool-grid" style="margin-bottom:20px;">
      <!-- Tool 1: BLP & Integrity Lock Helper -->
      <section class="card">
        <h3 class="card-title">Bộ tra quyền BLP &amp; Sinh tem Integrity Lock</h3>
        <div class="form-row">
          <div class="field">
            <label for="blp-sub">Nhãn Chủ thể (User)</label>
            <select id="blp-sub">
              ${LEVELS.map((l) => `<option value="${l}" ${l === 'S' ? 'selected' : ''}>${l}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="blp-obj">Nhãn Đối tượng (Ô DL)</label>
            <select id="blp-obj">
              ${LEVELS.map((l) => `<option value="${l}" ${l === 'TS' ? 'selected' : ''}>${l}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="field">
            <label for="il-key">Khóa bí mật</label>
            <input id="il-key" type="text" value="k3" />
          </div>
          <div class="field">
            <label for="il-val">Giá trị ô dữ liệu</label>
            <input id="il-val" type="text" value="7500" />
          </div>
        </div>
        <div id="blp-output" class="callout info" style="margin-bottom:0;"></div>
      </section>

      <!-- Tool 2: SDB Tracker Validator -->
      <section class="card">
        <h3 class="card-title">Kiểm tra điều kiện SDB Tracker (k ≤ |X| ≤ N-k)</h3>
        <div class="form-row">
          <div class="field">
            <label for="sdb-n">Tổng bản ghi N</label>
            <input id="sdb-n" type="number" min="3" value="6" />
          </div>
          <div class="field">
            <label for="sdb-k">Ngưỡng k</label>
            <input id="sdb-k" type="number" min="1" value="2" />
          </div>
        </div>
        <div class="form-row">
          <div class="field">
            <label for="sdb-a">Lực lượng |A|</label>
            <input id="sdb-a" type="number" min="1" value="3" />
          </div>
          <div class="field">
            <label for="sdb-c">Lực lượng |C|</label>
            <input id="sdb-c" type="number" min="1" value="1" />
          </div>
        </div>
        <div id="sdb-output" class="callout" style="margin-bottom:0;"></div>
      </section>
    </div>

    <div class="section-heading">
      <span>Cheat-sheet tóm tắt 6 chương</span>
    </div>

    <div class="tool-grid" style="margin-bottom:24px;">
      ${CHEATSHEET_SECTIONS.map((sec) => `
        <section class="card">
          <h3 class="card-title">${sec.title}</h3>
          <div style="font-size:13.8px;">${sec.html}</div>
        </section>
      `).join('')}
    </div>

    <div class="section-heading">
      <span>Sổ lỗi sai cá nhân (lưu trình duyệt)</span>
    </div>

    <div class="card">
      <form id="err-form" class="form-row" style="margin-bottom:14px;">
        <div class="field" style="max-width:190px;">
          <label for="err-topic">Chuyên đề</label>
          <input id="err-topic" type="text" placeholder="VD: Ngày 3 · BLP" required />
        </div>
        <div class="field">
          <label for="err-mistake">Lỗi đã mắc</label>
          <input id="err-mistake" type="text" placeholder="VD: Quên quyền W ở ô TS" required />
        </div>
        <div class="field">
          <label for="err-fix">Quy tắc tránh lặp</label>
          <input id="err-fix" type="text" placeholder="VD: Clear < Class → chỉ W" required />
        </div>
        <button type="submit" class="btn-primary" style="height:34px;">Thêm lỗi</button>
      </form>
      <div id="error-log-list"></div>
    </div>
  `;

  // Bind BLP tool
  const subEl = container.querySelector('#blp-sub');
  const objEl = container.querySelector('#blp-obj');
  const keyEl = container.querySelector('#il-key');
  const valEl = container.querySelector('#il-val');
  const blpOut = container.querySelector('#blp-output');

  function updateBlp() {
    const res = blpPermission(subEl.value, objEl.value);
    const k = (keyEl.value || 'K').trim();
    const v = (valEl.value || 'DL').trim();
    blpOut.innerHTML = `
      <div><strong>Quyền BLP:</strong> <code>${res.perm}</code> — ${res.desc}</div>
      <div style="margin-top:6px;"><strong>Tem Integrity Lock:</strong> <code>E_${k}(${v} + ${objEl.value})</code></div>
    `;
  }
  [subEl, objEl, keyEl, valEl].forEach((el) => el.addEventListener('input', updateBlp));
  updateBlp();

  // Bind SDB tool
  const nEl = container.querySelector('#sdb-n');
  const kEl = container.querySelector('#sdb-k');
  const aEl = container.querySelector('#sdb-a');
  const cEl = container.querySelector('#sdb-c');
  const sdbOut = container.querySelector('#sdb-output');

  function updateSdb() {
    const N = Number(nEl.value) || 0;
    const k = Number(kEl.value) || 0;
    const A = Number(aEl.value) || 0;
    const C = Number(cEl.value) || 0;
    const maxAllowed = N - k;
    const T = A - C;
    const validRange = k >= 1 && k <= Math.floor(N / 2);
    const aOk = validRange && A >= k && A <= maxAllowed;
    const tOk = validRange && T >= k && T <= maxAllowed;

    if (!validRange) {
      sdbOut.className = 'callout warn';
      sdbOut.innerHTML = `Tham số không hợp lệ: cần <code>1 ≤ k ≤ N/2</code>.`;
      return;
    }

    if (aOk && tOk) {
      sdbOut.className = 'callout info';
      sdbOut.innerHTML = `
        <div><strong>Miền hợp lệ:</strong> <code>${k} ≤ |X| ≤ ${maxAllowed}</code></div>
        <div style="margin-top:4px;"><strong>Hợp lệ cho Tracker Kiểu 1:</strong> <code>|A| = ${A}</code> và <code>|T| = |A ∧ ¬B| = ${T}</code> đều nằm trong <code>[${k}, ${maxAllowed}]</code>.</div>
      `;
    } else {
      sdbOut.className = 'callout warn';
      sdbOut.innerHTML = `
        <div><strong>Miền hợp lệ:</strong> <code>${k} ≤ |X| ≤ ${maxAllowed}</code></div>
        <div style="margin-top:4px;"><strong>Sập bẫy bị chặn!</strong> ${!aOk ? `<code>|A|=${A}</code> ngoài miền. ` : ''}${!tOk ? `<code>|T|=${T}</code> ngoài miền (cần chọn <code>|A| ≥ ${k + C}</code>).` : ''}</div>
      `;
    }
  }
  [nEl, kEl, aEl, cEl].forEach((el) => el.addEventListener('input', updateSdb));
  updateSdb();

  // Bind Error Log
  const errListEl = container.querySelector('#error-log-list');
  renderErrorLogList(errListEl);

  container.querySelector('#err-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const topic = container.querySelector('#err-topic').value.trim();
    const mistake = container.querySelector('#err-mistake').value.trim();
    const fix = container.querySelector('#err-fix').value.trim();
    if (!topic || !mistake || !fix) return;
    const next = [
      { id: `err-${Date.now()}`, topic, mistake, fix, resolved: false },
      ...getErrorLogs()
    ];
    saveErrorLogs(next);
    e.currentTarget.reset();
    renderErrorLogList(errListEl);
  });
}
