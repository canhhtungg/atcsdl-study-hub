import { SYSTEMR_EXERCISES, gradeSystemRGraph } from '../../data/practice_systemr.js';
import { practiceTabsBarHtml } from './practice_nav.js';

const STORAGE_PREFIX = 'atcsdl_sysr_v1_';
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

/**
 * Parses typed uppercase privilege input like "s, i, u" or "SIU" -> ['S', 'I', 'U'].
 */
export function parsePrivInput(raw) {
  const upper = String(raw || '').toUpperCase();
  const found = new Set();
  for (const ch of upper) {
    if (PRIV_ORDER.includes(ch)) found.add(ch);
  }
  return PRIV_ORDER.filter((p) => found.has(p));
}

function formatEdgeLabel(edge) {
  const privs = (edge.privs || []).join(', ');
  const tStr = edge.t === '' || edge.t === null || edge.t === undefined ? '?' : edge.t;
  return `${tStr} (${privs || '?'})`;
}

export function buildSystemRSvgMarkup(nodes, edges, options = {}) {
  const {
    interactive = false,
    selectedEdgeId = null,
    connectFrom = null,
    markerPrefix = 'sr',
    width = 660,
    height = 420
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

    const lx = (sx + 2 * midX + ex) / 4 + nx * (curveOffset ? 8 : -11);
    const ly = (sy + 2 * midY + ey) / 4 + ny * (curveOffset ? 8 : -11);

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
    const labelText = formatEdgeLabel(e);

    return `
      <g class="sr-edge-group" ${interactive ? `data-edge-id="${e.id}" style="cursor:pointer;"` : ''}>
        ${interactive ? `<path d="${pathD}" fill="none" stroke="transparent" stroke-width="16" />` : ''}
        <path d="${pathD}" fill="none" stroke="${stroke}" stroke-width="${isSelected ? 2.6 : 1.8}" ${dash} marker-end="url(#${markerId})" />
        <rect x="${(lx - labelText.length * 3.8 - 6).toFixed(1)}" y="${(ly - 10).toFixed(1)}" width="${(labelText.length * 7.6 + 12).toFixed(1)}" height="20" rx="6" fill="var(--bg-surface)" stroke="${isSelected ? 'var(--accent)' : 'var(--border-hairline)'}" stroke-width="1" />
        <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-family="var(--font-mono)" font-size="11.5" font-weight="600" fill="${stroke}">${labelText}</text>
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

  return `
    <svg class="diagram-svg ${interactive ? '' : 'is-answer'}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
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
  let activeExId = SYSTEMR_EXERCISES[0].id;
  let stepMode = 'revoked';
  let toolMode = 'connect'; // default to connect; press-and-drag ALWAYS moves nodes!
  let connectFrom = null;
  let selectedEdgeId = null;
  let focusEdgeInput = false;
  let showAnswerSvg = false;
  let gradeResult = null;

  function getEx() {
    return SYSTEMR_EXERCISES.find((e) => e.id === activeExId) || SYSTEMR_EXERCISES[0];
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
    const selectedEdge = data.edges.find((e) => e.id === selectedEdgeId) || null;

    container.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">Thực hành — Vẽ sơ đồ System R</h1>
        <p class="page-subtitle">Bấm 2 nút để nối mũi tên, giữ kéo nút bất kỳ lúc nào để di chuyển tránh che chữ, tự gõ nhãn thời gian &amp; quyền (tự động IN HOA)</p>
      </div>

      ${practiceTabsBarHtml('systemr')}

      <div class="lab-selector-bar">
        ${SYSTEMR_EXERCISES.map((item) => `
          <button type="button" class="lab-pill ${item.id === ex.id ? 'active' : ''}" data-ex-id="${item.id}">
            <span>${item.title}</span>
          </button>
        `).join('')}
      </div>

      <div class="studio-grid">
        <!-- Left: Full Exam Prompt + Table -->
        <aside class="studio-stack">
          <div class="card">
            <h3 class="card-title">Đề bài Câu 2 — ${ex.title}</h3>
            <p style="font-size:13.5px;margin:0 0 8px;"><strong>Ý a:</strong> Vẽ sơ đồ thể hiện kết quả quyền truy cập CSDL sau khi thực hiện dãy các câu lệnh sau:</p>
            <div class="table-wrap" style="margin:8px 0;">
              <table class="hairline-table">
                <thead><tr><th>User</th><th>Câu lệnh</th><th class="center">t</th></tr></thead>
                <tbody>
                  ${ex.tableRows.map((r) => `
                    <tr><td><strong>${r.user}</strong></td><td>${r.cmd}</td><td class="center"><code>${r.t}</code></td></tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
            <div class="callout warn" style="margin-bottom:0;">
              <strong>Ý b (Thu hồi quyền &amp; Giải thích):</strong> ${ex.revokeTask} Vẽ lại sơ đồ thể hiện quyền truy cập và giải thích.
            </div>
          </div>

          <div class="card">
            <h3 class="card-title">Giải thích quá trình thu hồi (Ý b)</h3>
            <textarea id="sr-note" class="sql-editor-box" style="min-height:130px;" placeholder="Ghi thứ tự sắp xếp nhãn t và giải thích quyền giữ lại / mất đi cho từng nút...">${(data.note || '').replace(/</g, '&lt;')}</textarea>
          </div>
        </aside>

        <!-- Right: Interactive Drag-and-Drop Diagram Canvas -->
        <section class="studio-stack">
          <div class="canvas-card">
            <div class="canvas-toolbar">
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                <button type="button" class="filter-pill ${stepMode === 'initial' ? 'active' : ''}" data-step="initial">Ý a: Sơ đồ ban đầu</button>
                <button type="button" class="filter-pill ${stepMode === 'revoked' ? 'active' : ''}" data-step="revoked">Ý b: Sau thu hồi</button>
                ${stepMode === 'revoked' ? `<button type="button" class="btn-ghost-sm" id="btn-copy-initial" title="Sao chép nút & mũi tên từ Ý a sang Ý b để sửa">Sao chép từ Ý a</button>` : ''}
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                <button type="button" class="${toolMode === 'connect' ? 'btn-primary' : 'btn-secondary-sm'}" id="btn-mode-connect" style="height:30px;padding:0 10px;font-size:12.5px;">Nối mũi tên (kéo nút tự do)</button>
                <button type="button" class="${toolMode === 'move' ? 'btn-primary' : 'btn-secondary-sm'}" id="btn-mode-move" style="height:30px;padding:0 10px;font-size:12.5px;">Chỉ di chuyển</button>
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
                ${toolMode === 'connect'
                  ? (connectFrom ? `Đang nối từ <strong>${connectFrom}</strong> → bấm nút đích (hoặc giữ kéo nút để dời)` : 'Bấm 2 nút để nối · Giữ kéo nút bất kỳ lúc nào để dời vị trí')
                  : 'Giữ kéo các hình tròn để sắp xếp · Bấm mũi tên để sửa quyền'}
              </span>
            </div>

            <div class="canvas-stage-wrap" id="sr-stage-wrap">
              ${buildSystemRSvgMarkup(data.nodes, data.edges, {
                interactive: true,
                selectedEdgeId,
                connectFrom,
                markerPrefix: 'sr-edit'
              })}
            </div>

            ${selectedEdge ? `
              <div class="edge-inspector" id="edge-inspector">
                <strong>Cạnh ${selectedEdge.from} → ${selectedEdge.to}:</strong>
                <label style="display:inline-flex;align-items:center;gap:5px;">
                  <span>Nhãn t:</span>
                  <input id="inp-edge-t" type="number" value="${selectedEdge.t === '' ? '' : selectedEdge.t}" placeholder="VD: 20" style="width:72px;height:28px;padding:0 8px;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-surface);font-family:var(--font-mono);" />
                </label>
                <label style="display:inline-flex;align-items:center;gap:5px;">
                  <span>Quyền (gõ S,I,U,D):</span>
                  <input id="inp-edge-privs" class="uppercase-input" type="text" value="${selectedEdge.privText !== undefined ? selectedEdge.privText : (selectedEdge.privs || []).join(', ')}" placeholder="VD: S, I, U" style="width:128px;height:28px;padding:0 8px;border-radius:6px;border:1px solid var(--border-strong);background:var(--bg-surface);" />
                </label>
                <label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
                  <input id="inp-edge-wgo" type="checkbox" ${selectedEdge.wgo !== false ? 'checked' : ''} />
                  <span>WGO</span>
                </label>
                <button type="button" class="btn-danger-sm" id="btn-del-edge" style="margin-left:auto;">Xóa mũi tên</button>
              </div>
            ` : ''}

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

    if (focusEdgeInput) {
      focusEdgeInput = false;
      container.querySelector('#inp-edge-t')?.focus();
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

    container.querySelector('#btn-mode-move').addEventListener('click', () => {
      toolMode = 'move';
      connectFrom = null;
      render();
    });
    container.querySelector('#btn-mode-connect').addEventListener('click', () => {
      toolMode = 'connect';
      connectFrom = null;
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

    container.querySelector('#sr-note').addEventListener('input', (e) => {
      const data = getCanvasData();
      setCanvasData({ ...data, note: e.target.value });
    });

    const stageWrap = container.querySelector('#sr-stage-wrap');
    const svgEl = stageWrap.querySelector('svg');

    function repaintSvgLive(data) {
      stageWrap.innerHTML = buildSystemRSvgMarkup(data.nodes, data.edges, {
        interactive: true,
        selectedEdgeId,
        connectFrom,
        markerPrefix: 'sr-edit'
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

    // Unified pointer handler: DRAG (> 5px) ALWAYS moves node even in Connect mode; CLICK connects!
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

          if (!didDrag && (toolMode === 'connect' || e.shiftKey)) {
            if (!connectFrom) {
              connectFrom = nid;
            } else if (connectFrom === nid) {
              connectFrom = null;
            } else {
              // Create new arrow with BLANK timestamp & privileges so user types them manually!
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
              focusEdgeInput = true;
              gradeResult = null;
            }
          }
          render();
        };

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    });

    svgEl.querySelectorAll('.sr-edge-group').forEach((g) => {
      g.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedEdgeId = g.dataset.edgeId;
        render();
      });
    });

    // Edge Inspector: direct keyboard input for t & uppercase privileges (live SVG update without losing focus!)
    const inpT = container.querySelector('#inp-edge-t');
    const inpPrivs = container.querySelector('#inp-edge-privs');

    if (inpT && selectedEdgeId) {
      inpT.addEventListener('input', () => {
        const data = getCanvasData();
        const edge = data.edges.find((e) => e.id === selectedEdgeId);
        if (edge) {
          edge.t = inpT.value === '' ? '' : Number(inpT.value);
          setCanvasData(data);
          repaintSvgLive(data);
        }
      });

      inpPrivs.addEventListener('input', () => {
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
          repaintSvgLive(data);
        }
      });

      inpPrivs.addEventListener('blur', () => {
        const data = getCanvasData();
        const edge = data.edges.find((e) => e.id === selectedEdgeId);
        if (edge) {
          edge.privText = edge.privs.join(', ');
          setCanvasData(data);
          render();
        }
      });

      container.querySelector('#inp-edge-wgo').addEventListener('change', (e) => {
        const data = getCanvasData();
        const edge = data.edges.find((item) => item.id === selectedEdgeId);
        if (edge) {
          edge.wgo = e.target.checked;
          setCanvasData(data);
          render();
        }
      });

      container.querySelector('#btn-del-edge').addEventListener('click', () => {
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
