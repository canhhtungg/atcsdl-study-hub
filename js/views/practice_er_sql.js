import { ER_EXERCISES, gradeERDiagram } from '../../data/practice_er.js';
import { generateRandomER } from '../random_generators.js';
import { gradeEssayAnswer } from '../essay_grader.js';
import { practiceTabsBarHtml } from './practice_nav.js';

const STORAGE_PREFIX = 'atcsdl_er_v1_';

function loadERState(id) {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + id);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveERState(id, data) {
  try {
    localStorage.setItem(STORAGE_PREFIX + id, JSON.stringify(data));
  } catch {}
}

function esc(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function formatSampleSchemaHtml(text) {
  // Underline primary key attributes in sample schemas for clear visual model
  return esc(text)
    .replace(/\((MaKhoa|MaNganh|MaLop|MaSV|SoLyLich|MaMon|MaPB|MaNV|MaDA|MaPX|MaVT|MaBS|MaBN|SoHS|MaThuoc|MaDG|SoThe|MaSach|MaTG|MaCN|MaKH|MaDH|MaSP)\b/g, '(<u>$1</u>')
    .replace(/Diem\(<u>MaSV<\/u>, MaMon, LanThi/g, 'Diem(<u>MaSV</u>, <u>MaMon</u>, <u>LanThi</u>')
    .replace(/ThamGia\(<u>MaPX<\/u>, MaDA\)/g, 'ThamGia(<u>MaPX</u>, <u>MaDA</u>)')
    .replace(/SuDung\(<u>MaDA<\/u>, MaVT/g, 'SuDung(<u>MaDA</u>, <u>MaVT</u>')
    .replace(/KhamBenh\(<u>MaBS<\/u>, MaBN, NgayKham/g, 'KhamBenh(<u>MaBS</u>, <u>MaBN</u>, <u>NgayKham</u>')
    .replace(/KeDon\(<u>MaBN<\/u>, MaThuoc, LanKham/g, 'KeDon(<u>MaBN</u>, <u>MaThuoc</u>, <u>LanKham</u>')
    .replace(/MuonTra\(<u>MaDG<\/u>, MaSach, LanMuon/g, 'MuonTra(<u>MaDG</u>, <u>MaSach</u>, <u>LanMuon</u>')
    .replace(/VietSach\(<u>MaSach<\/u>, MaTG\)/g, 'VietSach(<u>MaSach</u>, <u>MaTG</u>)')
    .replace(/ChiTietDon\(<u>MaDH<\/u>, MaSP/g, 'ChiTietDon(<u>MaDH</u>, <u>MaSP</u>')
    .replace(/\n/g, '<br>');
}

export function normalizeTypedCard(raw) {
  const cleaned = String(raw || '').trim().toLowerCase().replace(/[:\s]+/g, '-');
  if (cleaned === '11') return '1-1';
  if (cleaned === '1n' || cleaned === '1m' || cleaned === '1-m') return '1-n';
  if (cleaned === 'n1' || cleaned === 'm1' || cleaned === 'm-1') return 'n-1';
  if (cleaned === 'nn' || cleaned === 'nm' || cleaned === 'mn' || cleaned === 'n-m' || cleaned === 'm-n') return 'n-n';
  return cleaned;
}

function splitCardEnds(raw) {
  const norm = normalizeTypedCard(raw);
  if (norm === '1-1') return ['1', '1'];
  if (norm === '1-n') return ['1', 'n'];
  if (norm === 'n-1') return ['n', '1'];
  if (norm === 'n-n') return ['n', 'n'];
  if (norm.includes('-')) {
    const [l, r] = norm.split('-');
    return [l || '?', r || '?'];
  }
  return ['?', '?'];
}

export function buildERSvgMarkup(entities, relations, options = {}) {
  const {
    interactive = false,
    selectedEntityId = null,
    selectedRelId = null,
    connectFrom = null,
    width = 690,
    height = 460
  } = options;

  const entMap = new Map(entities.map((e) => [e.id, e]));
  const BOX_W = 132;

  function boxHeight(ent) {
    const attrs = ent.attrs || [];
    return 32 + Math.max(1, attrs.length) * 16 + 8;
  }

  const relSvg = relations.map((r) => {
    const a = entMap.get(r.from);
    const b = entMap.get(r.to);
    if (!a || !b) return '';

    const ax = a.x;
    const ay = a.y;
    const bx = b.x;
    const by = b.y;
    const mx = (ax + bx) / 2;
    const my = (ay + by) / 2;
    const isSel = interactive && r.id === selectedRelId;
    const stroke = isSel ? 'var(--accent)' : 'var(--text-primary)';

    const [leftCard, rightCard] = splitCardEnds(r.card);
    const normCard = normalizeTypedCard(r.card);

    const c1x = ax + (bx - ax) * 0.3;
    const c1y = ay + (by - ay) * 0.3;
    const c2x = bx + (ax - bx) * 0.3;
    const c2y = by + (ay - by) * 0.3;

    const cardDisplay = normCard || '?';
    const pillText = r.label ? `${r.label} (${cardDisplay})` : cardDisplay;
    const pillW = Math.max(54, pillText.length * 6.8 + 16);

    return `
      <g class="er-rel-group" ${interactive ? `data-rel-id="${r.id}" style="cursor:pointer;"` : ''}>
        ${interactive ? `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="transparent" stroke-width="18" />` : ''}
        <line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${stroke}" stroke-width="${isSel ? 2.6 : 1.8}" />
        <circle cx="${c1x.toFixed(1)}" cy="${c1y.toFixed(1)}" r="10" fill="var(--bg-surface)" stroke="${stroke}" stroke-width="1.2" />
        <text data-card-left="${r.id}" x="${c1x.toFixed(1)}" y="${(c1y + 4).toFixed(1)}" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="${stroke}">${esc(leftCard)}</text>
        <circle cx="${c2x.toFixed(1)}" cy="${c2y.toFixed(1)}" r="10" fill="var(--bg-surface)" stroke="${stroke}" stroke-width="1.2" />
        <text data-card-right="${r.id}" x="${c2x.toFixed(1)}" y="${(c2y + 4).toFixed(1)}" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="${stroke}">${esc(rightCard)}</text>
        ${isSel ? `
          <foreignObject x="${(mx - 12).toFixed(1)}" y="${(my - 40).toFixed(1)}" width="24" height="24">
            <button
              xmlns="http://www.w3.org/1999/xhtml"
              type="button"
              id="er-inline-del-rel"
              class="svg-trash-btn"
              title="Xóa đường nối này"
              aria-label="Xóa đường nối"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
            </button>
          </foreignObject>
          <foreignObject x="${(mx - 32).toFixed(1)}" y="${(my - 13).toFixed(1)}" width="64" height="26">
            <input
              xmlns="http://www.w3.org/1999/xhtml"
              id="er-inline-card-input"
              type="text"
              value="${esc(r.card || '')}"
              style="width:100%;height:100%;box-sizing:border-box;border-radius:13px;border:1.8px solid var(--accent);background:var(--bg-surface);color:var(--text-primary);text-align:center;font-family:var(--font-mono);font-size:11.5px;font-weight:700;outline:none;padding:0 4px;"
            />
          </foreignObject>
        ` : `
          <rect x="${(mx - pillW / 2).toFixed(1)}" y="${(my - 11).toFixed(1)}" width="${pillW.toFixed(1)}" height="22" rx="11" fill="var(--bg-surface)" stroke="${isSel ? 'var(--accent)' : 'var(--border-strong)'}" stroke-width="1.2" />
          <text x="${mx.toFixed(1)}" y="${(my + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${stroke}">${esc(pillText)}</text>
        `}
      </g>
    `;
  }).join('');

  const entSvg = entities.map((e) => {
    const h = boxHeight(e);
    const x0 = e.x - BOX_W / 2;
    const y0 = e.y - h / 2;
    const isSel = interactive && (e.id === selectedEntityId || e.id === connectFrom);
    const attrs = e.attrs || [];

    return `
      <g class="er-ent-group" ${interactive ? `data-ent-id="${e.id}" style="cursor:grab;"` : ''}>
        <rect x="${x0}" y="${y0}" width="${BOX_W}" height="${h}" rx="8" fill="var(--bg-surface)" stroke="${isSel ? 'var(--accent)' : 'var(--text-primary)'}" stroke-width="${isSel ? 2.6 : 1.8}" />
        <rect x="${x0}" y="${y0}" width="${BOX_W}" height="28" rx="8" fill="${isSel ? 'var(--accent-soft)' : 'var(--bg-surface-2)'}" />
        <line x1="${x0}" y1="${y0 + 28}" x2="${x0 + BOX_W}" y2="${y0 + 28}" stroke="var(--border-strong)" stroke-width="1" />
        <text x="${e.x}" y="${y0 + 19}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-primary)">${esc(e.id)}</text>
        ${attrs.map((a, idx) => `
          <text
            x="${x0 + 10}"
            y="${y0 + 44 + idx * 16}"
            font-family="var(--font-mono)"
            font-size="11"
            font-weight="${a.pk ? '700' : '400'}"
            text-decoration="${a.pk ? 'underline' : 'none'}"
            fill="${a.pk ? 'var(--accent)' : 'var(--text-secondary)'}"
          >${a.pk ? '🔑 ' : '• '}${esc(a.name)}</text>
        `).join('')}
      </g>
    `;
  }).join('');

  return `
    <svg class="diagram-svg is-er ${interactive ? '' : 'is-answer'}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
      ${relSvg}
      ${entSvg}
    </svg>
  `;
}

export function renderPracticeERSql(container) {
  const exercises = [...ER_EXERCISES];
  let activeId = exercises[0].id;
  let connectFrom = null;
  let selectedEntityId = null;
  let selectedRelId = null;
  let focusRelInput = false;
  let showErAnswer = false;
  let erGrade = null;
  let schemaGrade = null;
  let showSchemaCriteria = false;
  let sqlGrade = null;
  let showSqlCriteria = false;
  let showSqlAnswer = false;
  let openGrade = null;
  let showOpenCriteria = false;
  let showOpenAnswer = false;

  function getEx() {
    return exercises.find((e) => e.id === activeId) || exercises[0];
  }

  function getData() {
    const saved = loadERState(activeId);
    if (saved) return saved;
    return { entities: [], relations: [], schemaHtml: '', schemaText: '', sqlText: '', openText: '' };
  }

  function setData(d) {
    saveERState(activeId, d);
  }

  function renderGradeBox(result, showCriteria, toggleId) {
    if (!result) return '';
    return `
      <div class="grade-result-box" style="margin-top:10px;border-radius:var(--radius-md);border:1px solid var(--border-hairline);">
        <div class="grade-result-head">
          <strong>Kết quả kiểm tra</strong>
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="pill ${result.passed ? 'success' : 'danger'}">
              ${result.passed ? 'PASS' : 'FAIL'} · ${result.score}/${result.maxScore} (${result.percentage}%)
            </span>
            <button type="button" class="btn-ghost-sm" id="${toggleId}">${showCriteria ? 'Ẩn tiêu chí' : 'Xem tiêu chí'}</button>
          </div>
        </div>
        <div class="muted">${esc(result.feedback)}</div>
        ${showCriteria ? `
          <ul class="rubric-list">
            ${result.criteriaResults.map((c) => `
              <li class="rubric-item ${c.hit ? 'hit' : 'miss'}">
                <span class="rubric-icon">${c.hit ? '✓' : '✗'}</span>
                <span>${esc(c.label)}</span>
              </li>
            `).join('')}
          </ul>
        ` : ''}
      </div>
    `;
  }

  function render() {
    const ex = getEx();
    const data = getData();
    const usedIds = new Set(data.entities.map((e) => e.id));
    const selEnt = data.entities.find((e) => e.id === selectedEntityId) || null;
    const initialSchemaHtml = data.schemaHtml || (data.schemaText ? esc(data.schemaText).replace(/\n/g, '<br>') : '');

    container.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">Thực hành — Vẽ E-R, Lược đồ, SQL &amp; Thiết kế an toàn</h1>
        <p class="page-subtitle">Bấm 2 thực thể để nối &amp; tự gõ bản số quan hệ, giữ kéo thực thể bất kỳ lúc nào để dời vị trí, bôi đen gạch chân khóa chính trong lược đồ</p>
      </div>

      ${practiceTabsBarHtml('er-sql')}

      <div class="lab-selector-bar">
        ${exercises.map((item) => `
          <button type="button" class="lab-pill ${item.id === ex.id ? 'active' : ''}" data-ex-id="${item.id}">
            <span>${item.title}</span>
          </button>
        `).join('')}
        <button type="button" class="btn-secondary-sm" id="btn-gen-random-er" style="border-radius:999px;height:32px;padding:0 13px;border-color:var(--accent);color:var(--accent);">🎲 Tạo đề ngẫu nhiên</button>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <h3 class="card-title">Đề bài Câu 3 — ${ex.title}</h3>
        <div>${ex.descriptionHtml}</div>
        <ol style="margin:8px 0 0;padding-left:20px;font-size:13.8px;">
          <li><strong>Ý a:</strong> Vẽ mô hình E-R và viết các lược đồ quan hệ CSDL (gạch chân khóa chính).</li>
          <li><strong>Ý b:</strong> ${ex.sqlPrompt}</li>
          <li><strong>Ý c:</strong> ${ex.openPrompt}</li>
        </ol>
      </div>

      <!-- Ý A: E-R Canvas + Rich Schema Editor -->
      <section class="canvas-card" style="margin-bottom:18px;">
        <div class="canvas-toolbar">
          <strong>Ý a — Mô hình E-R kéo thả &amp; Lược đồ quan hệ</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn-secondary-sm" id="er-place-all">Đặt sẵn thực thể</button>
            <button type="button" class="btn-ghost-sm" id="er-clear">Xóa bảng</button>
          </div>
        </div>

        <div class="palette-strip">
          <span class="muted" style="font-size:12px;font-weight:600;">Kéo/bấm tập thực thể:</span>
          ${ex.entityPalette.map((ent) => `
            <button type="button" class="palette-chip is-rect ${usedIds.has(ent.id) ? 'is-used' : ''}" draggable="true" data-ent-palette="${ent.id}">
              ▭ ${ent.id}
            </button>
          `).join('')}
          <span class="muted" style="font-size:11.5px;margin-left:auto;">
            ${connectFrom
              ? `Đang chọn <strong>${connectFrom}</strong> → bấm thực thể khác để nối (bấm nền trống để hủy)`
              : 'Bấm 2 thực thể để nối &amp; gõ nhanh 11, 1n, n1, nm · Giữ kéo thực thể để di chuyển'}
          </span>
        </div>

        <div class="canvas-stage-wrap" id="er-stage-wrap">
          ${buildERSvgMarkup(data.entities, data.relations, {
            interactive: true,
            selectedEntityId,
            selectedRelId,
            connectFrom
          })}
        </div>

        ${selEnt ? `
          <div class="edge-inspector">
            <strong>Thực thể ${esc(selEnt.id)}:</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              ${(selEnt.attrs || []).map((a, idx) => `
                <span class="er-attr-badge ${a.pk ? 'is-pk' : ''}">
                  <button type="button" data-toggle-pk="${idx}" style="border:none;background:none;cursor:pointer;padding:0;font-weight:inherit;text-decoration:inherit;" title="Bấm để bật/tắt Khóa chính (PK)">${esc(a.name)}</button>
                  <button type="button" data-del-attr="${idx}" style="border:none;background:none;cursor:pointer;padding:0;color:var(--text-tertiary);" title="Xóa thuộc tính">×</button>
                </span>
              `).join('')}
            </div>
            <form id="er-add-attr-form" style="display:inline-flex;gap:6px;align-items:center;margin-left:auto;">
              <input id="er-new-attr" type="text" placeholder="Thêm thuộc tính..." style="height:28px;width:140px;padding:0 8px;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-surface);font-size:12.5px;" />
              <label style="font-size:12px;display:inline-flex;align-items:center;gap:4px;"><input id="er-new-pk" type="checkbox" /> PK</label>
              <button type="submit" class="btn-secondary-sm" style="height:28px;">+ Thêm</button>
              <button type="button" class="btn-danger-sm" id="er-del-ent" style="height:28px;">Xóa thực thể</button>
            </form>
          </div>
        ` : ''}

        <div style="padding:14px 16px;border-top:1px solid var(--border-hairline);">
          <div class="check-side-grid">
            <div>
              <div style="font-size:13px;font-weight:600;margin-bottom:6px;">Viết các Lược đồ quan hệ chuyển đổi từ E-R (bôi đen khóa chính để gạch chân):</div>
              <div class="schema-editor-wrap">
                <div class="schema-toolbar">
                  <button type="button" class="btn-secondary-sm" id="btn-underline-pk" style="height:26px;font-size:12px;" title="Bôi đen tên khóa chính rồi bấm (hoặc Ctrl+U)">
                    <u style="font-weight:700;">U</u> Gạch chân Khóa chính (Ctrl+U)
                  </button>
                  <span class="muted" style="font-size:11.5px;">Bôi đen thuộc tính khóa chính rồi bấm gạch chân</span>
                </div>
                <div
                  id="er-schema-editor"
                  class="schema-editable"
                  contenteditable="true"
                  spellcheck="false"
                  data-placeholder="VD: Khoa(MaKhoa, TenKhoa)&#10;Diem(MaSV, MaMon, LanThi, DiemThi) — bôi đen MaSV, MaMon, LanThi rồi bấm Ctrl+U để gạch chân..."
                >${initialSchemaHtml}</div>
              </div>
            </div>
            <div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                <button type="button" class="btn-primary" id="btn-check-er-all" style="height:32px;font-size:12.5px;">Kiểm tra E-R &amp; Lược đồ</button>
                <button type="button" class="btn-secondary-sm" id="btn-er-sample">Vẽ mẫu lên bảng</button>
                <button type="button" class="btn-secondary-sm" id="btn-er-toggle-ans">${showErAnswer ? 'Ẩn sơ đồ đáp án' : 'Xem sơ đồ E-R đáp án'}</button>
              </div>
              ${erGrade ? `
                <div class="callout ${erGrade.passed ? 'info' : 'warn'}" style="margin-top:0;">
                  <strong>Sơ đồ E-R: ${erGrade.passed ? 'CHÍNH XÁC 100%' : `${erGrade.percentage}%`}</strong>
                  ${erGrade.missingEntities.length ? `<div>• Thiếu thực thể: <code>${erGrade.missingEntities.join(', ')}</code></div>` : ''}
                  ${erGrade.missingPks.length ? `<div>• Chưa gạch chân PK ở: <code>${erGrade.missingPks.join(', ')}</code></div>` : ''}
                  ${erGrade.missingRels.length ? `<div>• Thiếu / sai bản số quan hệ: ${erGrade.missingRels.map((x) => `<code>${x}</code>`).join(', ')}</div>` : ''}
                </div>
              ` : ''}
              ${renderGradeBox(schemaGrade, showSchemaCriteria, 'btn-toggle-schema-crit')}
            </div>
          </div>
        </div>
      </section>

      ${showErAnswer ? `
        <div class="card" style="margin-bottom:18px;">
          <h3 class="card-title">Sơ đồ E-R &amp; Lược đồ đáp án chuẩn</h3>
          <div style="overflow-x:auto;">
            ${buildERSvgMarkup(ex.answerEntities, ex.answerRelations, { interactive: false })}
          </div>
          <div class="schema-editable" style="margin-top:12px;border:1px solid var(--border-hairline);border-radius:var(--radius-md);background:var(--bg-surface-2);min-height:auto;">${formatSampleSchemaHtml(ex.schemaSample)}</div>
        </div>
      ` : ''}

      <!-- Ý B: SQL CREATE TABLE + Check right next to it -->
      <section class="card" style="margin-bottom:18px;">
        <h3 class="card-title">Ý b — Viết câu lệnh SQL tạo bảng</h3>
        <p class="muted" style="margin-top:0;font-size:13.5px;">${ex.sqlPrompt}</p>
        <div class="check-side-grid">
          <textarea id="er-sql-ta" class="sql-editor-box" rows="3" spellcheck="false" placeholder="CREATE TABLE ...">${esc(data.sqlText)}</textarea>
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <button type="button" class="btn-primary" id="btn-check-sql" style="height:32px;font-size:12.5px;">Kiểm tra SQL</button>
              <button type="button" class="btn-secondary-sm" id="btn-sample-sql">Chạy mẫu SQL</button>
              <button type="button" class="btn-secondary-sm" id="btn-toggle-sql-ans">${showSqlAnswer ? 'Ẩn đáp án SQL' : 'Đáp án SQL'}</button>
            </div>
            ${renderGradeBox(sqlGrade, showSqlCriteria, 'btn-toggle-sql-crit')}
            ${showSqlAnswer ? `<pre style="white-space:pre-wrap;margin-top:10px;"><code>${esc(ex.sqlSample)}</code></pre>` : ''}
          </div>
        </div>
      </section>

      <!-- Ý C: Open Essay Question + Check & Reference Answer -->
      <section class="card">
        <h3 class="card-title">Ý c — Câu hỏi mở: Thiết kế an toàn CSDL</h3>
        <p class="muted" style="margin-top:0;font-size:13.5px;">${ex.openPrompt}</p>
        <div class="check-side-grid">
          <textarea id="er-open-ta" class="sql-editor-box" rows="3" placeholder="Trình bày giải pháp thiết kế an toàn cho CSDL trên...">${esc(data.openText)}</textarea>
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <button type="button" class="btn-primary" id="btn-check-open" style="height:32px;font-size:12.5px;">Kiểm tra &amp; Xem đáp án tham khảo</button>
              <button type="button" class="btn-secondary-sm" id="btn-sample-open">Điền bài mẫu</button>
            </div>
            ${renderGradeBox(openGrade, showOpenCriteria, 'btn-toggle-open-crit')}
            ${showOpenAnswer ? `
              <div class="lab-drawer">
                <h4>Đáp án tham khảo (6 trụ cột an toàn)</h4>
                <pre style="white-space:pre-wrap;margin:0;"><code>${esc(ex.openSample)}</code></pre>
              </div>
            ` : ''}
          </div>
        </div>
      </section>
    `;

    bindEvents(ex);

    if (focusRelInput) {
      focusRelInput = false;
      const inlineInp = container.querySelector('#er-inline-card-input');
      if (inlineInp) {
        inlineInp.focus();
        inlineInp.select();
      } else {
        container.querySelector('#er-rel-card')?.focus();
      }
    }
  }

  function bindEvents(ex) {
    container.querySelectorAll('[data-ex-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.exId;
        selectedEntityId = null;
        selectedRelId = null;
        connectFrom = null;
        erGrade = null;
        schemaGrade = null;
        sqlGrade = null;
        openGrade = null;
        showErAnswer = false;
        showSqlAnswer = false;
        showOpenAnswer = false;
        showSchemaCriteria = false;
        showSqlCriteria = false;
        showOpenCriteria = false;
        render();
      });
    });

    container.querySelector('#btn-gen-random-er')?.addEventListener('click', () => {
      const rnd = generateRandomER();
      exercises.push(rnd);
      activeId = rnd.id;
      selectedEntityId = null;
      selectedRelId = null;
      connectFrom = null;
      erGrade = null;
      schemaGrade = null;
      sqlGrade = null;
      openGrade = null;
      showErAnswer = false;
      showSqlAnswer = false;
      showOpenAnswer = false;
      showSchemaCriteria = false;
      showSqlCriteria = false;
      showOpenCriteria = false;
      render();
    });

    container.querySelector('#er-place-all').addEventListener('click', () => {
      const data = getData();
      const map = new Map(data.entities.map((e) => [e.id, e]));
      ex.answerEntities.forEach((ae) => {
        if (!map.has(ae.id)) map.set(ae.id, { ...ae, attrs: ae.attrs.map((a) => ({ ...a })) });
      });
      setData({ ...data, entities: [...map.values()] });
      render();
    });

    container.querySelector('#er-clear').addEventListener('click', () => {
      const data = getData();
      setData({ ...data, entities: [], relations: [] });
      selectedEntityId = null;
      selectedRelId = null;
      connectFrom = null;
      erGrade = null;
      render();
    });

    const stageWrap = container.querySelector('#er-stage-wrap');
    const svgEl = stageWrap.querySelector('svg');

    function repaintErSvg(data) {
      stageWrap.innerHTML = buildERSvgMarkup(data.entities, data.relations, {
        interactive: true,
        selectedEntityId,
        selectedRelId,
        connectFrom
      });
    }

    function spawnEntity(entId, x, y) {
      const data = getData();
      if (data.entities.some((e) => e.id === entId)) return;
      const preset = ex.answerEntities.find((a) => a.id === entId);
      const pal = ex.entityPalette.find((a) => a.id === entId);
      data.entities.push({
        id: entId,
        x: Math.round(x ?? (preset ? preset.x : 140 + data.entities.length * 80)),
        y: Math.round(y ?? (preset ? preset.y : 120)),
        attrs: (pal?.attrs || []).map((a) => ({ ...a }))
      });
      setData(data);
      selectedEntityId = entId;
      selectedRelId = null;
      render();
    }

    container.querySelectorAll('[data-ent-palette]').forEach((chip) => {
      const eid = chip.dataset.entPalette;
      chip.addEventListener('click', () => spawnEntity(eid));
      chip.addEventListener('dragstart', (e) => e.dataTransfer.setData('text/plain', eid));
    });

    stageWrap.addEventListener('dragover', (e) => e.preventDefault());
    stageWrap.addEventListener('drop', (e) => {
      e.preventDefault();
      const eid = e.dataTransfer.getData('text/plain');
      if (!eid) return;
      const rect = svgEl.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 690;
      const y = ((e.clientY - rect.top) / rect.height) * 460;
      spawnEntity(eid, Math.max(75, Math.min(615, x)), Math.max(55, Math.min(405, y)));
    });

    // Clicking blank SVG canvas clears current selection / pending connect
    svgEl.addEventListener('click', (e) => {
      if (e.target === svgEl && (connectFrom || selectedEntityId || selectedRelId)) {
        connectFrom = null;
        selectedEntityId = null;
        selectedRelId = null;
        render();
      }
    });

    // Unified pointer handler: DRAG (> 5px) ALWAYS moves entity; CLICK selects & connects!
    svgEl.querySelectorAll('.er-ent-group').forEach((g) => {
      const eid = g.dataset.entId;
      g.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        const rect = svgEl.getBoundingClientRect();
        const data = getData();
        const ent = data.entities.find((item) => item.id === eid);
        if (!ent) return;
        const startX = e.clientX;
        const startY = e.clientY;
        const origX = ent.x;
        const origY = ent.y;
        let didDrag = false;

        const onMove = (ev) => {
          const distPx = Math.hypot(ev.clientX - startX, ev.clientY - startY);
          if (distPx > 5) didDrag = true;
          if (!didDrag) return;
          const dx = ((ev.clientX - startX) / rect.width) * 690;
          const dy = ((ev.clientY - startY) / rect.height) * 460;
          ent.x = Math.round(Math.max(72, Math.min(618, origX + dx)));
          ent.y = Math.round(Math.max(48, Math.min(412, origY + dy)));
          setData(data);
          repaintErSvg(data);
        };

        const onUp = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);

          if (!didDrag) {
            if (!connectFrom) {
              connectFrom = eid;
              selectedEntityId = eid;
              selectedRelId = null;
            } else if (connectFrom === eid) {
              connectFrom = null;
            } else {
              const fresh = getData();
              const relId = `rel-${Date.now()}`;
              fresh.relations.push({ id: relId, from: connectFrom, to: eid, card: '', label: '' });
              setData(fresh);
              connectFrom = null;
              selectedEntityId = null;
              selectedRelId = relId;
              focusRelInput = true;
            }
          }
          render();
        };

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    });

    svgEl.querySelectorAll('.er-rel-group').forEach((g) => {
      g.addEventListener('click', (e) => {
        e.stopPropagation();
        if (e.target && (e.target.id === 'er-inline-card-input' || e.target.closest?.('#er-inline-del-rel'))) return;
        selectedRelId = g.dataset.relId;
        selectedEntityId = null;
        connectFrom = null;
        focusRelInput = true;
        render();
      });
    });

    if (selectedEntityId) {
      container.querySelectorAll('[data-toggle-pk]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const data = getData();
          const ent = data.entities.find((e) => e.id === selectedEntityId);
          if (!ent) return;
          const idx = Number(btn.dataset.togglePk);
          ent.attrs[idx].pk = !ent.attrs[idx].pk;
          setData(data);
          render();
        });
      });

      container.querySelectorAll('[data-del-attr]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const data = getData();
          const ent = data.entities.find((e) => e.id === selectedEntityId);
          if (!ent) return;
          ent.attrs.splice(Number(btn.dataset.delAttr), 1);
          setData(data);
          render();
        });
      });

      container.querySelector('#er-add-attr-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = container.querySelector('#er-new-attr').value.trim();
        const pk = container.querySelector('#er-new-pk').checked;
        if (!name) return;
        const data = getData();
        const ent = data.entities.find((item) => item.id === selectedEntityId);
        if (!ent) return;
        ent.attrs.push({ name, pk });
        setData(data);
        render();
      });

      container.querySelector('#er-del-ent')?.addEventListener('click', () => {
        const data = getData();
        data.entities = data.entities.filter((e) => e.id !== selectedEntityId);
        data.relations = data.relations.filter((r) => r.from !== selectedEntityId && r.to !== selectedEntityId);
        selectedEntityId = null;
        setData(data);
        render();
      });
    }

    if (selectedRelId) {
      const inlineCardInp = container.querySelector('#er-inline-card-input');
      const inlineDelBtn = container.querySelector('#er-inline-del-rel');

      inlineCardInp?.addEventListener('input', () => {
        const data = getData();
        const rel = data.relations.find((r) => r.id === selectedRelId);
        if (!rel) return;
        const norm = normalizeTypedCard(inlineCardInp.value);
        rel.card = norm;
        setData(data);

        const [l, r] = splitCardEnds(norm);
        const lNode = svgEl.querySelector(`[data-card-left="${selectedRelId}"]`);
        const rNode = svgEl.querySelector(`[data-card-right="${selectedRelId}"]`);
        if (lNode) lNode.textContent = l;
        if (rNode) rNode.textContent = r;
      });

      inlineCardInp?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === 'Escape') {
          e.preventDefault();
          selectedRelId = null;
          render();
        }
      });
      inlineCardInp?.addEventListener('pointerdown', (e) => e.stopPropagation());
      inlineCardInp?.addEventListener('click', (e) => e.stopPropagation());

      inlineDelBtn?.addEventListener('pointerdown', (e) => e.stopPropagation());
      inlineDelBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        const data = getData();
        data.relations = data.relations.filter((r) => r.id !== selectedRelId);
        selectedRelId = null;
        setData(data);
        render();
      });
    }

    // Rich Schema Editor (Highlight + Underline PK via button or Ctrl+U)
    const schemaEditor = container.querySelector('#er-schema-editor');
    const syncSchema = () => {
      const data = getData();
      setData({
        ...data,
        schemaHtml: schemaEditor.innerHTML,
        schemaText: schemaEditor.innerText
      });
    };

    schemaEditor.addEventListener('input', syncSchema);

    function applyUnderlinePK() {
      schemaEditor.focus();
      document.execCommand('underline', false, null);
      syncSchema();
    }

    container.querySelector('#btn-underline-pk').addEventListener('mousedown', (e) => {
      // Prevent mousedown from collapsing the user's text selection inside schemaEditor!
      e.preventDefault();
      applyUnderlinePK();
    });

    schemaEditor.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'u') {
        e.preventDefault();
        applyUnderlinePK();
      }
    });

    const autoGrow = (el) => {
      if (!el) return;
      el.style.height = 'auto';
      el.style.height = `${Math.max(76, el.scrollHeight + 4)}px`;
    };

    const sqlTa = container.querySelector('#er-sql-ta');
    const openTa = container.querySelector('#er-open-ta');
    autoGrow(sqlTa);
    autoGrow(openTa);

    sqlTa.addEventListener('input', (e) => {
      autoGrow(sqlTa);
      const data = getData();
      setData({ ...data, sqlText: e.target.value });
    });
    openTa.addEventListener('input', (e) => {
      autoGrow(openTa);
      const data = getData();
      setData({ ...data, openText: e.target.value });
    });

    // Check Ý a (E-R & Schema)
    container.querySelector('#btn-check-er-all').addEventListener('click', () => {
      syncSchema();
      const data = getData();
      const normalizedRels = data.relations.map((r) => ({ ...r, card: normalizeTypedCard(r.card) }));
      erGrade = gradeERDiagram(data.entities, normalizedRels, ex.answerEntities, ex.answerRelations);
      schemaGrade = gradeEssayAnswer({ rubric: ex.schemaRubric }, data.schemaText);
      render();
    });

    container.querySelector('#btn-er-sample').addEventListener('click', () => {
      const data = getData();
      const sampleEntities = ex.answerEntities.map((e) => ({ ...e, attrs: e.attrs.map((a) => ({ ...a })) }));
      const sampleRels = ex.answerRelations.map((r, i) => ({ ...r, id: `rel-s-${i}` }));
      const sampleHtml = formatSampleSchemaHtml(ex.schemaSample);
      setData({
        ...data,
        entities: sampleEntities,
        relations: sampleRels,
        schemaHtml: sampleHtml,
        schemaText: ex.schemaSample
      });
      erGrade = gradeERDiagram(sampleEntities, sampleRels, ex.answerEntities, ex.answerRelations);
      schemaGrade = gradeEssayAnswer({ rubric: ex.schemaRubric }, ex.schemaSample);
      render();
    });

    container.querySelector('#btn-er-toggle-ans').addEventListener('click', () => {
      showErAnswer = !showErAnswer;
      render();
    });

    // Check Ý b (SQL)
    container.querySelector('#btn-check-sql').addEventListener('click', () => {
      const data = getData();
      sqlGrade = gradeEssayAnswer({ rubric: ex.sqlRubric }, data.sqlText);
      render();
    });
    container.querySelector('#btn-sample-sql').addEventListener('click', () => {
      const data = getData();
      setData({ ...data, sqlText: ex.sqlSample });
      sqlGrade = gradeEssayAnswer({ rubric: ex.sqlRubric }, ex.sqlSample);
      render();
    });
    container.querySelector('#btn-toggle-sql-ans').addEventListener('click', () => {
      showSqlAnswer = !showSqlAnswer;
      render();
    });

    // Check Ý c (Open Essay)
    container.querySelector('#btn-check-open').addEventListener('click', () => {
      const data = getData();
      openGrade = gradeEssayAnswer({ rubric: ex.openRubric }, data.openText);
      showOpenAnswer = true;
      render();
    });
    container.querySelector('#btn-sample-open').addEventListener('click', () => {
      const data = getData();
      setData({ ...data, openText: ex.openSample });
      openGrade = gradeEssayAnswer({ rubric: ex.openRubric }, ex.openSample);
      showOpenAnswer = true;
      render();
    });

    // Optional Rubric criteria toggles (hidden by default!)
    container.querySelector('#btn-toggle-schema-crit')?.addEventListener('click', () => {
      showSchemaCriteria = !showSchemaCriteria;
      render();
    });
    container.querySelector('#btn-toggle-sql-crit')?.addEventListener('click', () => {
      showSqlCriteria = !showSqlCriteria;
      render();
    });
    container.querySelector('#btn-toggle-open-crit')?.addEventListener('click', () => {
      showOpenCriteria = !showOpenCriteria;
      render();
    });
  }

  render();
}
