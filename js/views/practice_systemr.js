import { SYSTEMR_EXERCISES, gradeSystemRGraph } from '../../data/practice_systemr.js';
import { generateRandomSystemR } from '../random_generators.js';
import { practiceTabsBarHtml } from './practice_nav.js';

const STORAGE_PREFIX = 'atcsdl_sysr_v1_';
const HEIGHT_KEY = 'atcsdl_sysr_canvas_h';
const PRIV_ORDER = ['S', 'I', 'U', 'D'];

function loadCanvasState(key) {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveCanvasState(key, data) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(data));
  } catch {}
}

function loadCanvasHeight() {
  try {
    const v = Number(localStorage.getItem(HEIGHT_KEY));
    if (v >= 200 && v <= 680) return v;
  } catch {}
  return 420;
}

function saveCanvasHeight(h) {
  try {
    localStorage.setItem(HEIGHT_KEY, String(Math.round(h)));
  } catch {}
}

export function parsePrivInput(raw) {
  const upper = String(raw || '').toUpperCase();
  const found = new Set();
  for (const ch of upper) {
    if (PRIV_ORDER.includes(ch)) found.add(ch);
  }
  return PRIV_ORDER.filter((p) => found.has(p));
}

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function buildSystemRSvgMarkup(nodes, edges, options = {}) {
  const {
    interactive = false,
    selectedEdgeId = null,
    connectFrom = null,
    markerPrefix = 'sr',
    width = 660,
    height = 420,
    displayHeight = null
  } = options;

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const R = 22;

  const edgesSvg = edges.map((e, idx) => {
    const src = nodeMap.get(e.from);
    const dst = nodeMap.get(e.to);
    if (!src || !dst) return '';

    const dx = dst.x - src.x;
    const dy = dst.y - src.y;
    const dist = Math.hypot(dx, dy) || 1;

    const hasReverse = edges.some((o, oi) => oi !== idx && ((o.from === e.to && o.to === e.from) || (o.from === e.from && o.to === e.to)));
    const curveOffset = hasReverse ? 28 : (dist > 280 ? 22 : 0);

    const nx = -dy / dist;
    const ny = dx / dist;
    const midX = (src.x + dst.x) / 2 + nx * curveOffset;
    const midY = (src.y + dst.y) / 2 + ny * curveOffset;

    const ux1 = (midX - src.x) / (Math.hypot(midX - src.x, midY - src.y) || 1);
    const uy1 = (midY - src.y) / (Math.hypot(midX - src.x, midY - src.y) || 1);
    const ux2 = (dst.x - midX) / (Math.hypot(dst.x - midX, dst.y - midY) || 1);
    const uy2 = (dst.y - midY) / (Math.hypot(dst.x - midX, dst.y - midY) || 1);

    const sx = src.x + ux1 * R;
    const sy = src.y + uy1 * R;
    const ex = dst.x - ux2 * (R + 4);
    const ey = dst.y - uy2 * (R + 4);

    const pathD = curveOffset !== 0
      ? `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`
      : `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)}`;

    let lx = (sx + 2 * midX + ex) / 4 + nx * (curveOffset ? 8 : -11);
    let ly = (sy + 2 * midY + ey) / 4 + ny * (curveOffset ? 8 : -11);
    // Keep inline controls comfortably inside viewBox bounds
    lx = Math.max(76, Math.min(width - 76, lx));
    ly = Math.max(46, Math.min(height - 24, ly));

    const isSelected = interactive && e.id === selectedEdgeId;
    let stroke = 'var(--text-primary)';
    let markerId = `${markerPrefix}-arrow`;
    if (isSelected) {
      stroke = 'var(--accent)';
      markerId = `${markerPrefix}-arrow-accent`;
    } else if (e.highlight === 'added') {
      stroke = 'var(--success)';
      markerId = `${markerPrefix}-arrow-success`;
    } else if (e.highlight === 'changed') {
      stroke = 'var(--accent)';
      markerId = `${markerPrefix}-arrow-accent`;
    }

    const dash = e.wgo === false ? 'stroke-dasharray="5 3"' : '';
    const tStr = e.t === '' || e.t === null || e.t === undefined ? '?' : String(e.t);
    const pStr = (e.privs && e.privs.length > 0) ? e.privs.join(', ') : '?';
    const fullText = `${tStr} (${pStr})`;
    const boxW = Math.max(58, fullText.length * 7.6 + 14);
    const tPartW = Math.max(20, tStr.length * 7.6 + 8);
    const boxX = lx - boxW / 2;

    const privEditVal = e.privText !== undefined ? e.privText : (e.privs || []).join(', ');

    return `
      <g class="sr-edge-group" ${interactive ? `data-edge-id="${e.id}" style="cursor:pointer;"` : ''}>
        ${interactive ? `<path d="${pathD}" fill="none" stroke="transparent" stroke-width="16" />` : ''}
        <path d="${pathD}" fill="none" stroke="${stroke}" stroke-width="${isSelected ? 2.6 : 1.8}" ${dash} marker-end="url(#${markerId})" />
        ${isSelected ? `
          <foreignObject x="${(lx - 42).toFixed(1)}" y="${(ly - 42).toFixed(1)}" width="84" height="24">
            <div xmlns="http://www.w3.org/1999/xhtml" style="display:flex;align-items:center;justify-content:center;gap:5px;width:100%;height:100%;">
              <button
                type="button"
                id="sr-inline-wgo"
                title="Chuyển nét liền (WGO) / nét đứt (without GO)"
                style="height:22px;padding:0 6px;border-radius:999px;border:1px solid ${e.wgo !== false ? 'var(--accent)' : 'var(--border-strong)'};background:${e.wgo !== false ? 'var(--accent-soft)' : 'var(--bg-surface)'};color:${e.wgo !== false ? 'var(--accent)' : 'var(--text-secondary)'};font-size:10px;font-weight:700;cursor:pointer;line-height:1;"
              >${e.wgo !== false ? 'WGO' : 'NoGO'}</button>
              <button
                type="button"
                id="sr-inline-del-edge"
                class="svg-trash-btn"
                title="Xóa mũi tên này"
                aria-label="Xóa mũi tên"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
              </button>
            </div>
          </foreignObject>
          <foreignObject x="${(lx - 66).toFixed(1)}" y="${(ly - 14).toFixed(1)}" width="132" height="28">
            <div xmlns="http://www.w3.org/1999/xhtml" style="display:flex;align-items:center;justify-content:center;gap:2px;width:100%;height:100%;box-sizing:border-box;padding:0 5px;border-radius:14px;border:1.8px solid var(--accent);background:var(--bg-surface);font-family:var(--font-mono);font-size:11.5px;font-weight:700;color:var(--text-primary);">
              <input
                id="sr-inline-t"
                type="text"
                inputmode="numeric"
                value="${e.t === '' || e.t === null || e.t === undefined ? '' : esc(e.t)}"
                aria-label="Nhãn thời gian t"
                style="width:28px;height:20px;border:none;border-bottom:1px dashed var(--border-strong);background:transparent;color:var(--accent);text-align:center;font-family:inherit;font-size:11.5px;font-weight:700;outline:none;padding:0;"
              />
              <span style="color:var(--text-secondary);user-select:none;">(</span>
              <input
                id="sr-inline-privs"
                class="uppercase-input"
                type="text"
                value="${esc(privEditVal)}"
                aria-label="Danh sách quyền S, I, U, D"
                style="width:72px;height:20px;border:none;border-bottom:1px dashed var(--border-strong);background:transparent;color:var(--text-primary);text-align:center;font-family:inherit;font-size:11.5px;font-weight:700;outline:none;padding:0;"
              />
              <span style="color:var(--text-secondary);user-select:none;">)</span>
            </div>
          </foreignObject>
        ` : `
          <rect x="${boxX.toFixed(1)}" y="${(ly - 11).toFixed(1)}" width="${boxW.toFixed(1)}" height="22" rx="11" fill="var(--bg-surface)" stroke="var(--border-hairline)" stroke-width="1" />
          <text x="${(boxX + tPartW / 2 + 2).toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-family="var(--font-mono)" font-size="11.5" font-weight="700" fill="${stroke}" ${interactive ? `data-hit-part="t"` : ''}>${esc(tStr)}</text>
          <text x="${(boxX + tPartW + (boxW - tPartW) / 2).toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-family="var(--font-mono)" font-size="11.5" font-weight="600" fill="${stroke}" ${interactive ? `data-hit-part="privs"` : ''}>(${esc(pStr)})</text>
        `}
      </g>
    `;
  }).join('');

  const nodesSvg = nodes.map((n) => {
    const isSource = interactive && connectFrom === n.id;
    return `
      <g class="sr-node-group" ${interactive ? `data-node-id="${n.id}" style="cursor:grab;"` : ''}>
        <circle cx="${n.x}" cy="${n.y}" r="${R}" fill="var(--bg-surface)" stroke="${isSource ? 'var(--accent)' : 'var(--text-primary)'}" stroke-width="${isSource ? 3 : 2}" />
        <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="var(--text-primary)">${n.id}</text>
      </g>
    `;
  }).join('');

  const styleAttr = displayHeight ? `style="height:${displayHeight}px;"` : '';

  return `
    <svg class="diagram-svg ${interactive ? '' : 'is-answer'}" ${styleAttr} viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="${markerPrefix}-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-primary)" />
        </marker>
        <marker id="${markerPrefix}-arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="${markerPrefix}-arrow-success" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--success)" />
        </marker>
      </defs>
      ${edgesSvg}
      ${nodesSvg}
    </svg>
  `;
}

export function renderPracticeSystemR(container) {
  const exercises = [...SYSTEMR_EXERCISES];
  let activeExId = exercises[0].id;
  let stepMode = 'revoked';
  let connectFrom = null;
  let selectedEdgeId = null;
  let focusPart = null; // 't' | 'privs' | null
  let showAnswerSvg = false;
  let gradeResult = null;
  let canvasHeight = loadCanvasHeight();

  function getEx() {
    return exercises.find((e) => e.id === activeExId) || exercises[0];
  }

  function stateKey(exId = activeExId, step = stepMode) {
    return `${exId}_${step}`;
  }

  function getCanvasData() {
    const saved = loadCanvasState(stateKey());
    if (saved) return saved;
    return { nodes: [], edges: [], note: '' };
  }

  function setCanvasData(data) {
    saveCanvasState(stateKey(), data);
  }

  function render() {
    const ex = getEx();
    const data = getCanvasData();
    const expectedEdges = stepMode === 'initial' ? ex.initialEdges : ex.revokedEdges;
    const usedIds = new Set(data.nodes.map((n) => n.id));

    container.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">Thực hành — Vẽ sơ đồ System R</h1>
        <p class="page-subtitle">Bấm 2 nút để nối mũi tên, nhấp ngoài ngoặc điền t · nhấp trong ngoặc điền quyền (tự chuyển IN HOA), giữ kéo nút để dời và kéo đáy bảng để thu gọn</p>
      </div>

      ${practiceTabsBarHtml('systemr')}

      <div class="lab-selector-bar">
        ${exercises.map((item) => `
          <button type="button" class="lab-pill ${item.id === ex.id ? 'active' : ''}" data-ex-id="${item.id}">
            <span>${item.title}</span>
          </button>
        `).join('')}
        <button type="button" class="btn-secondary-sm" id="btn-gen-random-sysr" style="border-radius:999px;height:32px;padding:0 13px;border-color:var(--accent);color:var(--accent);">🎲 Tạo đề ngẫu nhiên</button>
      </div>

      <div class="studio-grid">
        <!-- Left: Sticky Compact Exam Prompt & Table -->
        <aside class="studio-stack studio-sticky">
          <div class="card" style="padding:16px 18px;">
            <h3 class="card-title" style="margin-bottom:8px;">Đề bài Câu 2 — ${ex.title}</h3>
            <p style="font-size:13px;margin:0 0 6px;"><strong>Ý a:</strong> Vẽ sơ đồ thể hiện kết quả quyền truy cập sau dãy câu lệnh:</p>
            <div class="table-wrap" style="margin:6px 0;">
              <table class="hairline-table is-compact">
                <thead><tr><th>User</th><th>Câu lệnh</th><th class="center">t</th></tr></thead>
                <tbody>
                  ${ex.tableRows.map((r) => `
                    <tr><td><strong>${r.user}</strong></td><td>${r.cmd}</td><td class="center"><code>${r.t}</code></td></tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
            <div class="callout warn" style="margin:10px 0 0;padding:10px 12px;font-size:13px;">
              <strong>Ý b (Thu hồi &amp; Giải thích):</strong> ${ex.revokeTask} Vẽ lại sơ đồ và giải thích.
            </div>
          </div>
        </aside>

        <!-- Right: Interactive Resizable Canvas + Explanation underneath -->
        <section class="studio-stack">
          <div class="canvas-card">
            <div class="canvas-toolbar">
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                <button type="button" class="filter-pill ${stepMode === 'initial' ? 'active' : ''}" data-step="initial">Ý a: Sơ đồ ban đầu</button>
                <button type="button" class="filter-pill ${stepMode === 'revoked' ? 'active' : ''}" data-step="revoked">Ý b: Sau thu hồi</button>
                ${stepMode === 'revoked' ? `<button type="button" class="btn-ghost-sm" id="btn-copy-initial" title="Sao chép nút & mũi tên từ Ý a sang Ý b để sửa">Sao chép từ Ý a</button>` : ''}
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                <button type="button" class="btn-secondary-sm" id="btn-place-all">Đặt sẵn các nút</button>
                <button type="button" class="btn-ghost-sm" id="btn-clear-canvas">Xóa bảng</button>
              </div>
            </div>

            <div class="palette-strip">
              <span class="muted" style="font-size:12px;font-weight:600;">Kéo hoặc bấm nút vào bảng:</span>
              ${ex.nodesPalette.map((nid) => `
                <button type="button" class="palette-chip ${usedIds.has(nid) ? 'is-used' : ''}" draggable="true" data-palette-node="${nid}">
                  ○ ${nid}
                </button>
              `).join('')}
              <span class="muted" style="font-size:11.5px;margin-left:auto;">
                ${connectFrom
                  ? `Đang nối từ <strong>${connectFrom}</strong> → bấm nút đích (bấm nền trống để hủy)`
                  : 'Bấm 2 nút để nối · Nhấp nhãn mũi tên để gõ t / (quyền) · Giữ kéo nút để dời'}
              </span>
            </div>

            <div class="canvas-stage-wrap" id="sr-stage-wrap">
              ${buildSystemRSvgMarkup(data.nodes, data.edges, {
                interactive: true,
                selectedEdgeId,
                connectFrom,
                markerPrefix: 'sr-edit',
                displayHeight: canvasHeight
              })}
            </div>

            <div class="split-resizer-row" id="sr-canvas-resizer" title="Kéo dọc để thu gọn / mở rộng chiều cao bảng vẽ · Nhấp đúp để đặt lại"></div>

            <div class="editor-footer">
              <div class="muted" style="font-size:12.5px;">
                Đã vẽ: <strong>${data.nodes.length}</strong> nút · <strong>${data.edges.length}</strong> mũi tên
              </div>
              <div class="editor-action-btns">
                <button type="button" class="btn-secondary-sm" id="btn-load-sample-graph">Vẽ mẫu lên bảng</button>
                <button type="button" class="btn-secondary-sm" id="btn-toggle-answer-svg">${showAnswerSvg ? 'Ẩn sơ đồ đáp án' : 'Xem sơ đồ đáp án'}</button>
                <button type="button" class="btn-primary" id="btn-grade-graph" style="height:30px;padding:0 12px;font-size:12.5px;">Kiểm tra sơ đồ</button>
              </div>
            </div>

            ${gradeResult ? `
              <div class="grade-result-box">
                <div class="grade-result-head">
                  <strong>Kết quả kiểm tra sơ đồ (${stepMode === 'initial' ? 'Ý a: Ban đầu' : 'Ý b: Sau thu hồi'})</strong>
                  <span class="pill ${gradeResult.passed ? 'success' : 'danger'}">
                    ${gradeResult.passed ? 'CHÍNH XÁC 100%' : `CHƯA ĐÚNG · ${gradeResult.percentage}%`}
                  </span>
                </div>
                ${gradeResult.passed
                  ? `<div style="color:var(--success);font-weight:500;">Toàn bộ ${gradeResult.totalExpected}/${gradeResult.totalExpected} mũi tên, nhãn thời gian và quyền đều khớp chuẩn đáp án!</div>`
                  : `
                    ${gradeResult.missing.length ? `<div style="margin-bottom:6px;"><strong>Thiếu hoặc sai quyền/nhãn t (${gradeResult.missing.length}):</strong> ${gradeResult.missing.map((x) => `<code>${x}</code>`).join(' · ')}</div>` : ''}
                    ${gradeResult.extra.length ? `<div><strong>Cạnh dư hoặc chưa xóa/sửa đúng (${gradeResult.extra.length}):</strong> ${gradeResult.extra.map((x) => `<code>${x}</code>`).join(' · ')}</div>` : ''}
                  `
                }
              </div>
            ` : ''}
          </div>

          <div class="card" style="padding:16px 18px;">
            <h3 class="card-title" style="margin-bottom:8px;">Giải thích quá trình thu hồi (Ý b)</h3>
            <textarea id="sr-note" class="sql-editor-box" rows="3" placeholder="Ghi thứ tự sắp xếp nhãn t và giải thích quyền giữ lại / mất đi cho từng nút...">${(data.note || '').replace(/</g, '&lt;')}</textarea>
          </div>

          ${showAnswerSvg ? `
            <div class="card">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
                <h3 class="card-title" style="margin:0;">Sơ đồ đáp án chuẩn (${stepMode === 'initial' ? 'Ý a: Ban đầu' : 'Ý b: Sau thu hồi'})</h3>
                <div style="display:flex;gap:8px;font-size:12px;">
                  <span class="pill">Nét liền: WGO</span>
                  <span class="pill">Nét đứt: Without GO</span>
                  ${stepMode === 'revoked' ? `<span class="pill success">Xanh lá: Cạnh chuyển nguồn mới</span><span class="pill accent">Xanh dương: Cạnh thay đổi quyền</span>` : ''}
                </div>
              </div>
              <div style="overflow-x:auto;">
                ${buildSystemRSvgMarkup(ex.layoutNodes, expectedEdges, {
                  interactive: false,
                  markerPrefix: 'sr-ans',
                  width: 660,
                  height: 390
                })}
              </div>
              <pre style="white-space:pre-wrap;margin-top:12px;margin-bottom:0;"><code>${ex.explanation}</code></pre>
            </div>
          ` : ''}
        </section>
      </div>
    `;

    bindEvents(ex, expectedEdges);

    if (focusPart) {
      const targetSel = focusPart === 'privs' ? '#sr-inline-privs' : '#sr-inline-t';
      focusPart = null;
      const el = container.querySelector(targetSel);
      if (el) {
        el.focus();
        el.select();
      }
    }
  }

  function bindEvents(ex, expectedEdges) {
    container.querySelectorAll('[data-ex-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeExId = btn.dataset.exId;
        selectedEdgeId = null;
        connectFrom = null;
        gradeResult = null;
        render();
      });
    });

    container.querySelector('#btn-gen-random-sysr')?.addEventListener('click', () => {
      const rnd = generateRandomSystemR();
      exercises.push(rnd);
      activeExId = rnd.id;
      selectedEdgeId = null;
      connectFrom = null;
      gradeResult = null;
      showAnswerSvg = false;
      render();
    });

    container.querySelectorAll('[data-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stepMode = btn.dataset.step;
        selectedEdgeId = null;
        connectFrom = null;
        gradeResult = null;
        render();
      });
    });

    container.querySelector('#btn-copy-initial')?.addEventListener('click', () => {
      const initData = loadCanvasState(stateKey(ex.id, 'initial'));
      if (!initData || initData.nodes.length === 0) {
        setCanvasData({
          nodes: ex.layoutNodes.map((n) => ({ ...n })),
          edges: ex.initialEdges.map((e, i) => ({ ...e, id: `e-${Date.now()}-${i}` })),
          note: getCanvasData().note || ''
        });
      } else {
        setCanvasData({
          nodes: initData.nodes.map((n) => ({ ...n })),
          edges: initData.edges.map((e, i) => ({ ...e, id: `e-cp-${Date.now()}-${i}` })),
          note: getCanvasData().note || ''
        });
      }
      gradeResult = null;
      render();
    });

    container.querySelector('#btn-place-all').addEventListener('click', () => {
      const data = getCanvasData();
      const existing = new Map(data.nodes.map((n) => [n.id, n]));
      ex.layoutNodes.forEach((ln) => {
        if (!existing.has(ln.id)) existing.set(ln.id, { ...ln });
      });
      setCanvasData({ ...data, nodes: [...existing.values()] });
      render();
    });

    container.querySelector('#btn-clear-canvas').addEventListener('click', () => {
      setCanvasData({ nodes: [], edges: [], note: getCanvasData().note || '' });
      selectedEdgeId = null;
      connectFrom = null;
      gradeResult = null;
      render();
    });

    const noteTa = container.querySelector('#sr-note');
    const growNote = () => {
      noteTa.style.height = 'auto';
      noteTa.style.height = `${Math.max(76, noteTa.scrollHeight + 4)}px`;
    };
    growNote();
    noteTa.addEventListener('input', (e) => {
      growNote();
      const data = getCanvasData();
      setCanvasData({ ...data, note: e.target.value });
    });

    const stageWrap = container.querySelector('#sr-stage-wrap');
    const svgEl = stageWrap.querySelector('svg');

    // Vertical resize handle for System R canvas height (pull up to compact after drawing!)
    const resizer = container.querySelector('#sr-canvas-resizer');
    resizer.addEventListener('dblclick', () => {
      canvasHeight = 420;
      saveCanvasHeight(canvasHeight);
      svgEl.style.height = `${canvasHeight}px`;
    });
    resizer.addEventListener('mousedown', (e) => {
      e.preventDefault();
      const startY = e.clientY;
      const startH = svgEl.getBoundingClientRect().height;
      const onMove = (ev) => {
        const nextH = Math.round(Math.min(680, Math.max(200, startH + (ev.clientY - startY))));
        canvasHeight = nextH;
        svgEl.style.height = `${nextH}px`;
      };
      const onUp = () => {
        saveCanvasHeight(canvasHeight);
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    });

    function repaintSvgLive(data) {
      stageWrap.innerHTML = buildSystemRSvgMarkup(data.nodes, data.edges, {
        interactive: true,
        selectedEdgeId,
        connectFrom,
        markerPrefix: 'sr-edit',
        displayHeight: canvasHeight
      });
    }

    function addNodeAt(nid, x, y) {
      const data = getCanvasData();
      if (data.nodes.some((n) => n.id === nid)) return;
      const preset = ex.layoutNodes.find((l) => l.id === nid);
      const nx = x ?? (preset ? preset.x : 120 + data.nodes.length * 60);
      const ny = y ?? (preset ? preset.y : 140);
      data.nodes.push({ id: nid, x: Math.round(nx), y: Math.round(ny) });
      setCanvasData(data);
      render();
    }

    container.querySelectorAll('[data-palette-node]').forEach((chip) => {
      const nid = chip.dataset.paletteNode;
      chip.addEventListener('click', () => addNodeAt(nid));
      chip.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', nid);
      });
    });

    stageWrap.addEventListener('dragover', (e) => e.preventDefault());
    stageWrap.addEventListener('drop', (e) => {
      e.preventDefault();
      const nid = e.dataTransfer.getData('text/plain');
      if (!nid) return;
      const rect = svgEl.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 660;
      const y = ((e.clientY - rect.top) / rect.height) * 420;
      addNodeAt(nid, Math.max(35, Math.min(625, x)), Math.max(35, Math.min(385, y)));
    });

    svgEl.addEventListener('click', (e) => {
      if (e.target === svgEl && (connectFrom || selectedEdgeId)) {
        connectFrom = null;
        selectedEdgeId = null;
        render();
      }
    });

    // Unified node pointer handler: drag > 5px moves node; click connects!
    svgEl.querySelectorAll('.sr-node-group').forEach((g) => {
      const nid = g.dataset.nodeId;

      g.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        const rect = svgEl.getBoundingClientRect();
        const data = getCanvasData();
        const node = data.nodes.find((n) => n.id === nid);
        if (!node) return;
        const startX = e.clientX;
        const startY = e.clientY;
        const origX = node.x;
        const origY = node.y;
        let didDrag = false;

        const onMove = (ev) => {
          const distPx = Math.hypot(ev.clientX - startX, ev.clientY - startY);
          if (distPx > 5) didDrag = true;
          if (!didDrag) return;
          const dx = ((ev.clientX - startX) / rect.width) * 660;
          const dy = ((ev.clientY - startY) / rect.height) * 420;
          node.x = Math.round(Math.max(28, Math.min(632, origX + dx)));
          node.y = Math.round(Math.max(28, Math.min(392, origY + dy)));
          setCanvasData(data);
          repaintSvgLive(data);
        };

        const onUp = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);

          if (!didDrag) {
            if (!connectFrom) {
              connectFrom = nid;
            } else if (connectFrom === nid) {
              connectFrom = null;
            } else {
              const fresh = getCanvasData();
              const newId = `e-${Date.now()}`;
              fresh.edges.push({
                id: newId,
                from: connectFrom,
                to: nid,
                t: '',
                privs: [],
                privText: '',
                wgo: true
              });
              setCanvasData(fresh);
              connectFrom = null;
              selectedEdgeId = newId;
              focusPart = 't';
              gradeResult = null;
            }
          }
          render();
        };

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    });

    // Click edge: clicking outside parens focuses `t`, clicking inside parens focuses `(privs)`!
    svgEl.querySelectorAll('.sr-edge-group').forEach((g) => {
      g.addEventListener('click', (e) => {
        e.stopPropagation();
        if (e.target && (e.target.id === 'sr-inline-t' || e.target.id === 'sr-inline-privs' || e.target.closest?.('#sr-inline-del-edge') || e.target.id === 'sr-inline-wgo')) {
          return;
        }
        const hitPart = e.target?.getAttribute?.('data-hit-part');
        selectedEdgeId = g.dataset.edgeId;
        connectFrom = null;
        focusPart = hitPart === 'privs' ? 'privs' : 't';
        render();
      });
    });

    // Inline SVG Edge Controls (t input, uppercase privs input, WGO toggle, Trash delete)
    if (selectedEdgeId) {
      const inpT = container.querySelector('#sr-inline-t');
      const inpPrivs = container.querySelector('#sr-inline-privs');
      const btnDel = container.querySelector('#sr-inline-del-edge');
      const btnWgo = container.querySelector('#sr-inline-wgo');

      const stop = (e) => e.stopPropagation();
      [inpT, inpPrivs, btnDel, btnWgo].forEach((el) => {
        el?.addEventListener('pointerdown', stop);
        el?.addEventListener('click', stop);
      });

      inpT?.addEventListener('input', () => {
        const cleaned = inpT.value.replace(/[^\d]/g, '');
        if (inpT.value !== cleaned) inpT.value = cleaned;
        const data = getCanvasData();
        const edge = data.edges.find((e) => e.id === selectedEdgeId);
        if (edge) {
          edge.t = cleaned === '' ? '' : Number(cleaned);
          setCanvasData(data);
        }
      });

      inpPrivs?.addEventListener('input', () => {
        const upper = inpPrivs.value.toUpperCase();
        if (inpPrivs.value !== upper) {
          const pos = inpPrivs.selectionStart;
          inpPrivs.value = upper;
          inpPrivs.setSelectionRange(pos, pos);
        }
        const data = getCanvasData();
        const edge = data.edges.find((e) => e.id === selectedEdgeId);
        if (edge) {
          edge.privText = upper;
          edge.privs = parsePrivInput(upper);
          setCanvasData(data);
        }
      });

      const handleDoneKey = (e) => {
        if (e.key === 'Enter' || e.key === 'Escape') {
          e.preventDefault();
          const data = getCanvasData();
          const edge = data.edges.find((item) => item.id === selectedEdgeId);
          if (edge) {
            edge.privText = (edge.privs || []).join(', ');
            setCanvasData(data);
          }
          selectedEdgeId = null;
          render();
        }
      };

      inpT?.addEventListener('keydown', handleDoneKey);
      inpPrivs?.addEventListener('keydown', handleDoneKey);

      btnWgo?.addEventListener('click', () => {
        const data = getCanvasData();
        const edge = data.edges.find((e) => e.id === selectedEdgeId);
        if (edge) {
          edge.wgo = edge.wgo === false;
          setCanvasData(data);
          render();
        }
      });

      btnDel?.addEventListener('click', () => {
        const data = getCanvasData();
        data.edges = data.edges.filter((e) => e.id !== selectedEdgeId);
        selectedEdgeId = null;
        setCanvasData(data);
        render();
      });
    }

    container.querySelector('#btn-load-sample-graph').addEventListener('click', () => {
      const data = getCanvasData();
      const sampleEdges = expectedEdges.map((e, i) => ({
        ...e,
        id: `sample-${Date.now()}-${i}`,
        privText: e.privs.join(', ')
      }));
      setCanvasData({
        nodes: ex.layoutNodes.map((n) => ({ ...n })),
        edges: sampleEdges,
        note: data.note || ex.explanation
      });
      selectedEdgeId = null;
      gradeResult = gradeSystemRGraph(sampleEdges, expectedEdges);
      render();
    });

    container.querySelector('#btn-toggle-answer-svg').addEventListener('click', () => {
      showAnswerSvg = !showAnswerSvg;
      render();
    });

    container.querySelector('#btn-grade-graph').addEventListener('click', () => {
      const data = getCanvasData();
      gradeResult = gradeSystemRGraph(data.edges, expectedEdges);
      render();
    });
  }

  render();
}
