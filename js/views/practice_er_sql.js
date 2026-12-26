import { ER_EXERCISES, gradeERDiagram } from '../../data/practice_er.js';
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
  } catch {
    // ignore storage errors
  }
}

function esc(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Generates clean SVG markup for E-R model (Rectangles + underlined PK attributes + cardinality lines).
 */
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

    const [leftCard, rightCard] = (r.card || '1-n').split('-');
    // Endpoint markers positioned 35% from each center
    const c1x = ax + (bx - ax) * 0.3;
    const c1y = ay + (by - ay) * 0.3;
    const c2x = bx + (ax - bx) * 0.3;
    const c2y = by + (ay - by) * 0.3;

    const pillText = r.label ? `${r.label} (${r.card})` : r.card;
    const pillW = Math.max(46, pillText.length * 6.8 + 14);

    return `
      <g class="er-rel-group" ${interactive ? `data-rel-id="${r.id}" style="cursor:pointer;"` : ''}>
        ${interactive ? `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="transparent" stroke-width="18" />` : ''}
        <line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${stroke}" stroke-width="${isSel ? 2.6 : 1.8}" />
        <circle cx="${c1x.toFixed(1)}" cy="${c1y.toFixed(1)}" r="10" fill="var(--bg-surface)" stroke="${stroke}" stroke-width="1.2" />
        <text x="${c1x.toFixed(1)}" y="${(c1y + 4).toFixed(1)}" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="${stroke}">${leftCard}</text>
        <circle cx="${c2x.toFixed(1)}" cy="${c2y.toFixed(1)}" r="10" fill="var(--bg-surface)" stroke="${stroke}" stroke-width="1.2" />
        <text x="${c2x.toFixed(1)}" y="${(c2y + 4).toFixed(1)}" text-anchor="middle" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="${stroke}">${rightCard}</text>
        <rect x="${(mx - pillW / 2).toFixed(1)}" y="${(my - 11).toFixed(1)}" width="${pillW.toFixed(1)}" height="22" rx="11" fill="var(--bg-surface)" stroke="${isSel ? 'var(--accent)' : 'var(--border-strong)'}" stroke-width="1.2" />
        <text x="${mx.toFixed(1)}" y="${(my + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${stroke}">${esc(pillText)}</text>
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
      <g class="er-ent-group" ${interactive ? `data-ent-id="${e.id}" style="cursor:${connectFrom ? 'crosshair' : 'grab'};"` : ''}>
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
  let activeId = ER_EXERCISES[0].id;
  let toolMode = 'move'; // 'move' | 'connect'
  let connectFrom = null;
  let selectedEntityId = null;
  let selectedRelId = null;
  let showErAnswer = false;
  let erGrade = null;
  let schemaGrade = null;
  let sqlGrade = null;
  let showSqlAnswer = false;
  let openGrade = null;
  let showOpenAnswer = false;

  function getEx() {
    return ER_EXERCISES.find((e) => e.id === activeId) || ER_EXERCISES[0];
  }

  function getData() {
    const saved = loadERState(activeId);
    if (saved) return saved;
    return { entities: [], relations: [], schemaText: '', sqlText: '', openText: '' };
  }

  function setData(d) {
    saveERState(activeId, d);
  }

  function renderRubricBox(result) {
    if (!result) return '';
    return `
      <div class="grade-result-box" style="margin-top:10px;border-radius:var(--radius-md);border:1px solid var(--border-hairline);">
        <div class="grade-result-head">
          <strong>Kết quả kiểm tra</strong>
          <span class="pill ${result.passed ? 'success' : 'danger'}">
            ${result.passed ? 'PASS' : 'FAIL'} · ${result.score}/${result.maxScore} (${result.percentage}%)
          </span>
        </div>
        <div class="muted" style="margin-bottom:6px;">${esc(result.feedback)}</div>
        <ul class="rubric-list">
          ${result.criteriaResults.map((c) => `
            <li class="rubric-item ${c.hit ? 'hit' : 'miss'}">
              <span class="rubric-icon">${c.hit ? '✓' : '✗'}</span>
              <span>${esc(c.label)}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    `;
  }

  function render() {
    const ex = getEx();
    const data = getData();
    const usedIds = new Set(data.entities.map((e) => e.id));
    const selEnt = data.entities.find((e) => e.id === selectedEntityId) || null;
    const selRel = data.relations.find((r) => r.id === selectedRelId) || null;

    container.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">Thực hành — Vẽ E-R, Lược đồ, SQL &amp; Thiết kế an toàn</h1>
        <p class="page-subtitle">Ý a: Kéo thả thực thể, điền thuộc tính gạch chân PK, nối bản số quan hệ &amp; viết lược đồ · Ý b: Soạn &amp; kiểm tra SQL · Ý c: Tự luận thiết kế an toàn</p>
      </div>

      ${practiceTabsBarHtml('er-sql')}

      <div class="lab-selector-bar">
        ${ER_EXERCISES.map((item) => `
          <button type="button" class="lab-pill ${item.id === ex.id ? 'active' : ''}" data-ex-id="${item.id}">
            <span>${item.title}</span>
          </button>
        `).join('')}
      </div>

      <div class="card" style="margin-bottom:16px;">
        <h3 class="card-title">Đề bài quản lý</h3>
        <div>${ex.descriptionHtml}</div>
      </div>

      <!-- Ý A: E-R Canvas + Schema -->
      <section class="canvas-card" style="margin-bottom:18px;">
        <div class="canvas-toolbar">
          <strong>Ý a — Mô hình E-R kéo thả &amp; Thuộc tính</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="${toolMode === 'move' ? 'btn-primary' : 'btn-secondary-sm'}" id="er-mode-move" style="height:30px;padding:0 10px;font-size:12.5px;">Chọn &amp; Kéo</button>
            <button type="button" class="${toolMode === 'connect' ? 'btn-primary' : 'btn-secondary-sm'}" id="er-mode-connect" style="height:30px;padding:0 10px;font-size:12.5px;">Nối quan hệ</button>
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
            ${toolMode === 'connect'
              ? (connectFrom ? `Đang nối từ <strong>${connectFrom}</strong> → bấm thực thể thứ 2` : 'Bấm 2 thực thể để nối & chọn bản số (1-1, 1-n, n-n)')
              : 'Bấm thực thể để thêm thuộc tính & gạch chân PK · Bấm đường nối để đổi bản số'}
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

        ${selRel ? `
          <div class="edge-inspector">
            <strong>Quan hệ ${esc(selRel.from)} ↔ ${esc(selRel.to)}:</strong>
            <label style="display:inline-flex;align-items:center;gap:5px;">
              <span>Bản số:</span>
              <select id="er-rel-card" class="matrix-select" style="height:28px;">
                ${['1-1', '1-n', 'n-1', 'n-n'].map((c) => `<option value="${c}" ${selRel.card === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
            </label>
            <label style="display:inline-flex;align-items:center;gap:5px;">
              <span>Tên / Thuộc tính QH:</span>
              <input id="er-rel-label" type="text" value="${esc(selRel.label || '')}" placeholder="VD: Diem (LanThi, DiemThi)" style="height:28px;width:200px;padding:0 8px;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-surface);font-size:12.5px;" />
            </label>
            <button type="button" class="btn-danger-sm" id="er-del-rel" style="margin-left:auto;height:28px;">Xóa đường nối</button>
          </div>
        ` : ''}

        <div style="padding:14px 16px;border-top:1px solid var(--border-hairline);">
          <div class="check-side-grid">
            <div>
              <label for="er-schema-ta" style="display:block;font-size:13px;font-weight:600;margin-bottom:6px;">Viết các Lược đồ quan hệ chuyển đổi từ E-R (lưu ý tách bảng trung gian cho n-n):</label>
              <textarea id="er-schema-ta" class="sql-editor-box" style="min-height:130px;" placeholder="VD: Khoa(MaKhoa, TenKhoa)&#10;Diem(MaSV, MaMon, LanThi, DiemThi)...">${esc(data.schemaText)}</textarea>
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
              ${renderRubricBox(schemaGrade)}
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
          <pre style="white-space:pre-wrap;margin-top:12px;margin-bottom:0;"><code>${esc(ex.schemaSample)}</code></pre>
        </div>
      ` : ''}

      <!-- Ý B: SQL CREATE TABLE + Check right next to it -->
      <section class="card" style="margin-bottom:18px;">
        <h3 class="card-title">Ý b — Viết câu lệnh SQL tạo bảng</h3>
        <p class="muted" style="margin-top:0;font-size:13.5px;">${ex.sqlPrompt}</p>
        <div class="check-side-grid">
          <textarea id="er-sql-ta" class="sql-editor-box" style="min-height:230px;" spellcheck="false" placeholder="CREATE TABLE ...">${esc(data.sqlText)}</textarea>
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <button type="button" class="btn-primary" id="btn-check-sql" style="height:32px;font-size:12.5px;">Kiểm tra SQL</button>
              <button type="button" class="btn-secondary-sm" id="btn-sample-sql">Chạy mẫu SQL</button>
              <button type="button" class="btn-secondary-sm" id="btn-toggle-sql-ans">${showSqlAnswer ? 'Ẩn đáp án SQL' : 'Đáp án SQL'}</button>
            </div>
            ${renderRubricBox(sqlGrade)}
            ${showSqlAnswer ? `<pre style="white-space:pre-wrap;margin-top:10px;"><code>${esc(ex.sqlSample)}</code></pre>` : ''}
          </div>
        </div>
      </section>

      <!-- Ý C: Open Essay Question + Check & Reference Answer -->
      <section class="card">
        <h3 class="card-title">Ý c — Câu hỏi mở: Thiết kế an toàn CSDL</h3>
        <p class="muted" style="margin-top:0;font-size:13.5px;">${ex.openPrompt}</p>
        <div class="check-side-grid">
          <textarea id="er-open-ta" class="sql-editor-box" style="min-height:190px;" placeholder="Trình bày 6 ý thiết kế an toàn cho CSDL trên (CIA bảng nhạy cảm, DBMS mạnh, phân quyền, toàn vẹn, mã hóa, kiểm toán & sao lưu)...">${esc(data.openText)}</textarea>
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <button type="button" class="btn-primary" id="btn-check-open" style="height:32px;font-size:12.5px;">Kiểm tra &amp; Xem đáp án tham khảo</button>
              <button type="button" class="btn-secondary-sm" id="btn-sample-open">Điền bài mẫu</button>
            </div>
            ${renderRubricBox(openGrade)}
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
  }

  function bindEvents(ex) {
    // Switch exercise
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
        render();
      });
    });

    // Mode controls
    container.querySelector('#er-mode-move').addEventListener('click', () => {
      toolMode = 'move';
      connectFrom = null;
      render();
    });
    container.querySelector('#er-mode-connect').addEventListener('click', () => {
      toolMode = 'connect';
      connectFrom = null;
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

    // Palette add/drag
    const stageWrap = container.querySelector('#er-stage-wrap');
    const svgEl = stageWrap.querySelector('svg');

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

    // Entity pointer drag & connect
    svgEl.querySelectorAll('.er-ent-group').forEach((g) => {
      const eid = g.dataset.entId;
      g.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        if (toolMode === 'connect' || e.shiftKey) {
          if (!connectFrom) {
            connectFrom = eid;
            render();
          } else if (connectFrom === eid) {
            connectFrom = null;
            render();
          } else {
            const data = getData();
            const relId = `rel-${Date.now()}`;
            data.relations.push({ id: relId, from: connectFrom, to: eid, card: '1-n', label: '' });
            setData(data);
            connectFrom = null;
            selectedEntityId = null;
            selectedRelId = relId;
            render();
          }
          return;
        }

        const rect = svgEl.getBoundingClientRect();
        const data = getData();
        const ent = data.entities.find((item) => item.id === eid);
        if (!ent) return;
        const startX = e.clientX;
        const startY = e.clientY;
        const origX = ent.x;
        const origY = ent.y;
        let moved = false;

        const onMove = (ev) => {
          const dx = ((ev.clientX - startX) / rect.width) * 690;
          const dy = ((ev.clientY - startY) / rect.height) * 460;
          if (Math.hypot(dx, dy) > 4) moved = true;
          ent.x = Math.round(Math.max(72, Math.min(618, origX + dx)));
          ent.y = Math.round(Math.max(48, Math.min(412, origY + dy)));
          setData(data);
          stageWrap.innerHTML = buildERSvgMarkup(data.entities, data.relations, {
            interactive: true,
            selectedEntityId: eid,
            selectedRelId: null,
            connectFrom
          });
        };

        const onUp = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          selectedEntityId = eid;
          selectedRelId = null;
          if (moved || true) render();
        };

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    });

    // Click relationship line
    svgEl.querySelectorAll('.er-rel-group').forEach((g) => {
      g.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedRelId = g.dataset.relId;
        selectedEntityId = null;
        render();
      });
    });

    // Entity attribute inspector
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

    // Relationship inspector
    if (selectedRelId) {
      container.querySelector('#er-rel-card')?.addEventListener('change', (e) => {
        const data = getData();
        const rel = data.relations.find((r) => r.id === selectedRelId);
        if (rel) {
          rel.card = e.target.value;
          setData(data);
          render();
        }
      });

      container.querySelector('#er-rel-label')?.addEventListener('change', (e) => {
        const data = getData();
        const rel = data.relations.find((r) => r.id === selectedRelId);
        if (rel) {
          rel.label = e.target.value;
          setData(data);
          render();
        }
      });

      container.querySelector('#er-del-rel')?.addEventListener('click', () => {
        const data = getData();
        data.relations = data.relations.filter((r) => r.id !== selectedRelId);
        selectedRelId = null;
        setData(data);
        render();
      });
    }

    // Textareas auto-save
    container.querySelector('#er-schema-ta').addEventListener('input', (e) => {
      const data = getData();
      setData({ ...data, schemaText: e.target.value });
    });
    container.querySelector('#er-sql-ta').addEventListener('input', (e) => {
      const data = getData();
      setData({ ...data, sqlText: e.target.value });
    });
    container.querySelector('#er-open-ta').addEventListener('input', (e) => {
      const data = getData();
      setData({ ...data, openText: e.target.value });
    });

    // Check Ý a (E-R & Schema)
    container.querySelector('#btn-check-er-all').addEventListener('click', () => {
      const data = getData();
      erGrade = gradeERDiagram(data.entities, data.relations, ex.answerEntities, ex.answerRelations);
      schemaGrade = gradeEssayAnswer({ rubric: ex.schemaRubric }, data.schemaText);
      render();
    });

    container.querySelector('#btn-er-sample').addEventListener('click', () => {
      const data = getData();
      const sampleEntities = ex.answerEntities.map((e) => ({ ...e, attrs: e.attrs.map((a) => ({ ...a })) }));
      const sampleRels = ex.answerRelations.map((r, i) => ({ ...r, id: `rel-s-${i}` }));
      setData({ ...data, entities: sampleEntities, relations: sampleRels, schemaText: ex.schemaSample });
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
  }

  render();
}
