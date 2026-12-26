export const SYSTEMR_EXERCISES = [
  {
    id: 'sysr-at15-01',
    title: 'AT15 Đề 1 / Mã 943 — Thu hồi ĐỆ QUY',
    revokeTask: 'E thu hồi quyền ĐỆ QUY (CASCADE) của C cả hai quyền Select (S) và Delete (D).',
    nodesPalette: ['B', 'A', 'E', 'C', 'D', 'H', 'G'],
    tableRows: [
      { user: 'B', cmd: 'Grant Select, Insert, Delete to A with grant option', t: 12 },
      { user: 'B', cmd: 'Grant Select, Insert, Update to C with grant option', t: 13 },
      { user: 'A', cmd: 'Grant Select, Insert, Delete to E with grant option', t: 14 },
      { user: 'E', cmd: 'Grant Select, Delete to C with grant option', t: 20 },
      { user: 'C', cmd: 'Grant Select, Delete to D with grant option', t: 25 },
      { user: 'C', cmd: 'Grant Insert to G with grant option', t: 17 },
      { user: 'D', cmd: 'Grant Select, Delete to H with grant option', t: 30 },
      { user: 'H', cmd: 'Grant Select, Delete to G without grant option', t: 33 }
    ],
    layoutNodes: [
      { id: 'B', x: 90, y: 90 },
      { id: 'A', x: 255, y: 90 },
      { id: 'E', x: 425, y: 90 },
      { id: 'C', x: 205, y: 220 },
      { id: 'D', x: 375, y: 220 },
      { id: 'H', x: 545, y: 220 },
      { id: 'G', x: 375, y: 345 }
    ],
    initialEdges: [
      { from: 'B', to: 'A', t: 12, privs: ['S', 'I', 'D'], wgo: true },
      { from: 'B', to: 'C', t: 13, privs: ['S', 'I', 'U'], wgo: true },
      { from: 'A', to: 'E', t: 14, privs: ['S', 'I', 'D'], wgo: true },
      { from: 'E', to: 'C', t: 20, privs: ['S', 'D'], wgo: true },
      { from: 'C', to: 'D', t: 25, privs: ['S', 'D'], wgo: true },
      { from: 'C', to: 'G', t: 17, privs: ['I'], wgo: true },
      { from: 'D', to: 'H', t: 30, privs: ['S', 'D'], wgo: true },
      { from: 'H', to: 'G', t: 33, privs: ['S', 'D'], wgo: false }
    ],
    revokedEdges: [
      { from: 'B', to: 'A', t: 12, privs: ['S', 'I', 'D'], wgo: true },
      { from: 'B', to: 'C', t: 13, privs: ['S', 'I', 'U'], wgo: true },
      { from: 'A', to: 'E', t: 14, privs: ['S', 'I', 'D'], wgo: true },
      { from: 'C', to: 'D', t: 25, privs: ['S'], wgo: true, highlight: 'changed' },
      { from: 'C', to: 'G', t: 17, privs: ['I'], wgo: true },
      { from: 'D', to: 'H', t: 30, privs: ['S'], wgo: true, highlight: 'changed' },
      { from: 'H', to: 'G', t: 33, privs: ['S'], wgo: false, highlight: 'changed' }
    ],
    explanation: `• Xóa cạnh E → C: 20 (S, D).\n• Quyền D không có nguồn nào khác ngoài E(20) nên bị thu hồi dây chuyền khỏi C, D, H, G.\n• Quyền S vẫn được GIỮ trên C → D (25), D → H (30), H → G (33) vì C đã nhận S từ B ở thời điểm t = 13 < 25.\n• Kết quả: C còn (S,I,U); D còn (S); H còn (S); G còn (I) từ C(17) và (S) từ H(33).`
  },
  {
    id: 'sysr-at12-mb',
    title: 'AT12_MB Đề 2 — Thu hồi KHÔNG ĐỆ QUY (Đủ 3 TH)',
    revokeTask: 'E thu hồi quyền KHÔNG ĐỆ QUY của C cả 3 quyền Select (S), Insert (I), Update (U).',
    nodesPalette: ['B', 'A', 'E', 'C', 'D', 'H', 'G'],
    tableRows: [
      { user: 'B', cmd: 'Grant Select, Insert, Update to A with grant option', t: 10 },
      { user: 'B', cmd: 'Grant Select, Update, Delete to C with grant option', t: 15 },
      { user: 'A', cmd: 'Grant Select, Insert, Update to E with grant option', t: 12 },
      { user: 'E', cmd: 'Grant Select, Insert, Update to C with grant option', t: 18 },
      { user: 'C', cmd: 'Grant Select, Delete to D with grant option', t: 16 },
      { user: 'C', cmd: 'Grant Select, Insert to G with grant option', t: 20 },
      { user: 'D', cmd: 'Grant Select to H without grant option', t: 21 }
    ],
    layoutNodes: [
      { id: 'B', x: 90, y: 85 },
      { id: 'A', x: 255, y: 85 },
      { id: 'E', x: 425, y: 85 },
      { id: 'C', x: 215, y: 215 },
      { id: 'D', x: 395, y: 215 },
      { id: 'H', x: 560, y: 215 },
      { id: 'G', x: 215, y: 345 }
    ],
    initialEdges: [
      { from: 'B', to: 'A', t: 10, privs: ['S', 'I', 'U'], wgo: true },
      { from: 'B', to: 'C', t: 15, privs: ['S', 'U', 'D'], wgo: true },
      { from: 'A', to: 'E', t: 12, privs: ['S', 'I', 'U'], wgo: true },
      { from: 'E', to: 'C', t: 18, privs: ['S', 'I', 'U'], wgo: true },
      { from: 'C', to: 'D', t: 16, privs: ['S', 'D'], wgo: true },
      { from: 'C', to: 'G', t: 20, privs: ['S', 'I'], wgo: true },
      { from: 'D', to: 'H', t: 21, privs: ['S'], wgo: false }
    ],
    revokedEdges: [
      { from: 'B', to: 'A', t: 10, privs: ['S', 'I', 'U'], wgo: true },
      { from: 'B', to: 'C', t: 15, privs: ['S', 'U', 'D'], wgo: true },
      { from: 'A', to: 'E', t: 12, privs: ['S', 'I', 'U'], wgo: true },
      { from: 'C', to: 'D', t: 16, privs: ['S', 'D'], wgo: true },
      { from: 'C', to: 'G', t: 20, privs: ['S'], wgo: true, highlight: 'changed' },
      { from: 'E', to: 'G', t: 20, privs: ['S', 'I'], wgo: true, highlight: 'added' },
      { from: 'D', to: 'H', t: 21, privs: ['S'], wgo: false }
    ],
    explanation: `• Xóa cạnh E → C: 18 (S, I, U). C còn (S, U, D) từ B(15).\n• Xét C → D: 16 (S, D): vì 16 < 18 (TH1) nên GIỮ NGUYÊN C → D và D → H.\n• Xét C → G: 20 (S, I):\n  - Quyền I chỉ đến từ E(18) (TH2) → chuyển sang E → G: 20 (I).\n  - Quyền S có cả nguồn B(15 < 20) lẫn E(18) (TH3) → VỪA GIỮ C → G: 20 (S) VỪA THÊM E → G: 20 (S).\n• Tổng hợp tại G: giữ C → G: 20 (S) và thêm E → G: 20 (S, I).`
  },
  {
    id: 'sysr-at15-02',
    title: 'AT15 Đề 2 — B thu hồi KHÔNG ĐỆ QUY của C',
    revokeTask: 'B thu hồi quyền KHÔNG ĐỆ QUY của C cả 3 quyền Select (S), Update (U), Delete (D).',
    nodesPalette: ['B', 'A', 'E', 'C', 'D', 'H', 'G'],
    tableRows: [
      { user: 'B', cmd: 'Grant Select, Insert, Update to A with grant option', t: 10 },
      { user: 'B', cmd: 'Grant Select, Update, Delete to C with grant option', t: 15 },
      { user: 'A', cmd: 'Grant Select, Insert, Update to E with grant option', t: 12 },
      { user: 'E', cmd: 'Grant Select, Insert, Update to C with grant option', t: 18 },
      { user: 'C', cmd: 'Grant Select, Delete to D with grant option', t: 16 },
      { user: 'C', cmd: 'Grant Select, Insert to G with grant option', t: 20 },
      { user: 'D', cmd: 'Grant Select to H without grant option', t: 21 }
    ],
    layoutNodes: [
      { id: 'B', x: 90, y: 85 },
      { id: 'A', x: 255, y: 85 },
      { id: 'E', x: 425, y: 85 },
      { id: 'C', x: 215, y: 215 },
      { id: 'D', x: 395, y: 215 },
      { id: 'H', x: 560, y: 215 },
      { id: 'G', x: 215, y: 345 }
    ],
    initialEdges: [
      { from: 'B', to: 'A', t: 10, privs: ['S', 'I', 'U'], wgo: true },
      { from: 'B', to: 'C', t: 15, privs: ['S', 'U', 'D'], wgo: true },
      { from: 'A', to: 'E', t: 12, privs: ['S', 'I', 'U'], wgo: true },
      { from: 'E', to: 'C', t: 18, privs: ['S', 'I', 'U'], wgo: true },
      { from: 'C', to: 'D', t: 16, privs: ['S', 'D'], wgo: true },
      { from: 'C', to: 'G', t: 20, privs: ['S', 'I'], wgo: true },
      { from: 'D', to: 'H', t: 21, privs: ['S'], wgo: false }
    ],
    revokedEdges: [
      { from: 'B', to: 'A', t: 10, privs: ['S', 'I', 'U'], wgo: true },
      { from: 'A', to: 'E', t: 12, privs: ['S', 'I', 'U'], wgo: true },
      { from: 'E', to: 'C', t: 18, privs: ['S', 'I', 'U'], wgo: true },
      { from: 'B', to: 'D', t: 16, privs: ['S', 'D'], wgo: true, highlight: 'added' },
      { from: 'C', to: 'G', t: 20, privs: ['S', 'I'], wgo: true },
      { from: 'B', to: 'G', t: 20, privs: ['S'], wgo: true, highlight: 'added' },
      { from: 'D', to: 'H', t: 21, privs: ['S'], wgo: false }
    ],
    explanation: `• Xóa cạnh B → C: 15 (S, U, D). C còn (S, I, U) từ E(18).\n• Xét C → D: 16 (S, D): vì 16 > 15 và 16 < 18 (TH2: chưa có nguồn E) → thay bằng B → D: 16 (S, D). Giữ nguyên D → H: 21 (S).\n• Xét C → G: 20 (S, I): quyền S có thêm nguồn E(18 < 20) (TH3) → vừa giữ C → G: 20 (S, I) vừa thêm B → G: 20 (S).`
  },
  {
    id: 'sysr-at20-831',
    title: 'AT20 Mã 831 — Không đệ quy (Đảo nhãn thời gian)',
    revokeTask: 'N thu hồi quyền KHÔNG ĐỆ QUY của F hai quyền Select (S) và Insert (I).',
    nodesPalette: ['M', 'N', 'L', 'G', 'E', 'F', 'H', 'P', 'K'],
    tableRows: [
      { user: 'M', cmd: 'Grant Select, Insert, Delete to N with grant option', t: 11 },
      { user: 'M', cmd: 'Grant Select, Insert, Update to L with grant option', t: 13 },
      { user: 'N', cmd: 'Grant Insert, Update to G with grant option', t: 16 },
      { user: 'N', cmd: 'Grant Select, Insert to F with grant option', t: 25 },
      { user: 'G', cmd: 'Grant Insert to E without grant option', t: 20 },
      { user: 'L', cmd: 'Grant Select, Update to F with grant option', t: 33 },
      { user: 'F', cmd: 'Grant Insert, Update to P with grant option', t: 36 },
      { user: 'F', cmd: 'Grant Select, Insert to H without grant option', t: 30 },
      { user: 'F', cmd: 'Grant Update to G without grant option', t: 41 },
      { user: 'P', cmd: 'Grant Insert to K without grant option', t: 39 }
    ],
    layoutNodes: [
      { id: 'M', x: 75, y: 170 },
      { id: 'N', x: 205, y: 85 },
      { id: 'L', x: 205, y: 265 },
      { id: 'G', x: 385, y: 70 },
      { id: 'E', x: 550, y: 70 },
      { id: 'F', x: 350, y: 215 },
      { id: 'H', x: 525, y: 165 },
      { id: 'P', x: 475, y: 315 },
      { id: 'K', x: 605, y: 315 }
    ],
    initialEdges: [
      { from: 'M', to: 'N', t: 11, privs: ['S', 'I', 'D'], wgo: true },
      { from: 'M', to: 'L', t: 13, privs: ['S', 'I', 'U'], wgo: true },
      { from: 'N', to: 'G', t: 16, privs: ['I', 'U'], wgo: true },
      { from: 'G', to: 'E', t: 20, privs: ['I'], wgo: false },
      { from: 'N', to: 'F', t: 25, privs: ['S', 'I'], wgo: true },
      { from: 'L', to: 'F', t: 33, privs: ['S', 'U'], wgo: true },
      { from: 'F', to: 'H', t: 30, privs: ['S', 'I'], wgo: false },
      { from: 'F', to: 'P', t: 36, privs: ['I', 'U'], wgo: true },
      { from: 'P', to: 'K', t: 39, privs: ['I'], wgo: false },
      { from: 'F', to: 'G', t: 41, privs: ['U'], wgo: false }
    ],
    revokedEdges: [
      { from: 'M', to: 'N', t: 11, privs: ['S', 'I', 'D'], wgo: true },
      { from: 'M', to: 'L', t: 13, privs: ['S', 'I', 'U'], wgo: true },
      { from: 'N', to: 'G', t: 16, privs: ['I', 'U'], wgo: true },
      { from: 'G', to: 'E', t: 20, privs: ['I'], wgo: false },
      { from: 'L', to: 'F', t: 33, privs: ['S', 'U'], wgo: true },
      { from: 'N', to: 'H', t: 30, privs: ['S', 'I'], wgo: false, highlight: 'added' },
      { from: 'N', to: 'P', t: 36, privs: ['I'], wgo: true, highlight: 'added' },
      { from: 'F', to: 'P', t: 36, privs: ['U'], wgo: true, highlight: 'changed' },
      { from: 'P', to: 'K', t: 39, privs: ['I'], wgo: false },
      { from: 'F', to: 'G', t: 41, privs: ['U'], wgo: false }
    ],
    explanation: `• Sắp xếp thời gian tăng dần: 11, 13, 16, 20, 25, 30, 33, 36, 39, 41.\n• Xóa cạnh N → F: 25 (S, I). F chỉ còn (S, U) từ L(33).\n• Cạnh F → H: 30 (S, I) xảy ra tại 30 < 33 (trước khi F nhận S từ L) → thay bằng N → H: 30 (S, I).\n• Cạnh F → P: 36 (I, U) tách thành: N → P: 36 (I) và giữ F → P: 36 (U).\n• Cạnh P → K: 39 (I) và F → G: 41 (U) giữ nguyên.`
  }
];

/**
 * Pure grader for System R directed privilege graphs.
 * Compares edge sets independent of (x, y) node coordinates.
 */
export function gradeSystemRGraph(userEdges, expectedEdges) {
  const canonical = (e) => {
    const privs = [...new Set((e.privs || []).map((p) => String(p).toUpperCase().trim()))].sort().join(',');
    return `${String(e.from).toUpperCase()}->${String(e.to).toUpperCase()}@${Number(e.t)}:${privs}`;
  };

  const labelEdge = (e) => `${e.from} → ${e.to} : ${e.t} (${(e.privs || []).join(', ')})`;

  const expMap = new Map(expectedEdges.map((e) => [canonical(e), e]));
  const usrMap = new Map((userEdges || []).map((e) => [canonical(e), e]));

  const matched = [];
  const missing = [];
  const extra = [];

  for (const [k, e] of expMap.entries()) {
    if (usrMap.has(k)) matched.push(labelEdge(e));
    else missing.push(labelEdge(e));
  }
  for (const [k, e] of usrMap.entries()) {
    if (!expMap.has(k)) extra.push(labelEdge(e));
  }

  const passed = missing.length === 0 && extra.length === 0 && expMap.size > 0;
  const score = Math.max(0, matched.length - extra.length);
  const percentage = expMap.size > 0 ? Math.max(0, Math.round((score / expMap.size) * 100)) : 0;

  return { passed, matched, missing, extra, totalExpected: expMap.size, percentage };
}
