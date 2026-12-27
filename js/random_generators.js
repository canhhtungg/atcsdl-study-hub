/**
 * Exam-faithful Random Exercise Generators for all 6 An toàn CSDL Practice Studios.
 * Pure ES6 module — runs identically in Browser and Node.js automated tests.
 */

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const PRIV_NAMES = { S: 'Select', I: 'Insert', U: 'Update', D: 'Delete' };
const PRIV_ORDER = ['S', 'I', 'U', 'D'];

function formatGrantCmd(privs, toUser, wgo) {
  const list = privs.map((p) => PRIV_NAMES[p]).join(', ');
  return `Grant ${list} to ${toUser} ${wgo ? 'with grant option' : 'without grant option'}`;
}

function sortPrivs(arr) {
  const set = new Set(arr);
  return PRIV_ORDER.filter((p) => set.has(p));
}

// ============================================================================
// 1. System R Random Exercise Generator (4 Exam-Faithful Topologies)
// ============================================================================

const NODE_SETS_7 = [
  ['B', 'A', 'E', 'C', 'D', 'H', 'G'],
  ['M', 'N', 'P', 'L', 'K', 'Q', 'R'],
  ['U', 'V', 'W', 'X', 'Y', 'Z', 'T']
];

const NODE_SETS_9 = [
  ['M', 'N', 'L', 'G', 'E', 'F', 'P', 'H', 'K'],
  ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
  ['S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'Q']
];

const COORDS_7 = [
  { x: 90, y: 85 },
  { x: 255, y: 85 },
  { x: 425, y: 85 },
  { x: 215, y: 215 },
  { x: 395, y: 215 },
  { x: 560, y: 215 },
  { x: 215, y: 345 }
];

const COORDS_9 = [
  { x: 80, y: 80 },   // 0 owner
  { x: 225, y: 80 },  // 1 branch1
  { x: 225, y: 210 }, // 2 branch2
  { x: 390, y: 80 },  // 3 child of branch1
  { x: 560, y: 80 },  // 4 leaf of 3
  { x: 390, y: 210 }, // 5 merge node
  { x: 560, y: 210 }, // 6 child of merge
  { x: 390, y: 345 }, // 7 early child of merge
  { x: 560, y: 345 }  // 8 leaf of 6
];

const COORDS_CHAIN_8 = [
  { x: 75, y: 120 },  // 0 owner
  { x: 205, y: 80 },  // 1 A
  { x: 345, y: 80 },  // 2 B
  { x: 485, y: 145 }, // 3 C (rescued mid-chain!)
  { x: 590, y: 250 }, // 4 D
  { x: 470, y: 345 }, // 5 E
  { x: 215, y: 245 }, // 6 X (alternate path)
  { x: 345, y: 315 }  // 7 Y (branch from B/X)
];

function computeSystemRRevoke(initialEdges, revoker, target, revokePrivs, recursive) {
  const revokeSet = new Set(revokePrivs);
  const direct = initialEdges.find((e) => e.from === revoker && e.to === target);
  if (!direct) return initialEdges;
  const tDirect = direct.t;

  let privEdges = [];
  for (const e of initialEdges) {
    for (const p of e.privs) {
      privEdges.push({ from: e.from, to: e.to, t: e.t, p, wgo: e.wgo, highlight: null });
    }
  }

  if (recursive) {
    privEdges = privEdges.filter((pe) => !(pe.from === revoker && pe.to === target && revokeSet.has(pe.p)));

    let changed = true;
    const owner = initialEdges[0].from;
    while (changed) {
      changed = false;
      const next = [];
      for (const pe of privEdges) {
        if (pe.from === owner) {
          next.push(pe);
          continue;
        }
        const hasEarlierSupport = privEdges.some(
          (src) => src.to === pe.from && src.p === pe.p && src.wgo && src.t < pe.t
        );
        if (hasEarlierSupport) next.push(pe);
        else changed = true;
      }
      privEdges = next;
    }
  } else {
    const otherSourcesToTarget = (p, beforeT) =>
      privEdges.some((pe) => pe.to === target && pe.from !== revoker && pe.p === p && pe.wgo && pe.t < beforeT);

    const next = [];
    for (const pe of privEdges) {
      if (pe.from === revoker && pe.to === target && revokeSet.has(pe.p)) {
        continue;
      }
      if (pe.from === target && revokeSet.has(pe.p)) {
        if (pe.t < tDirect) {
          next.push(pe);
        } else if (!otherSourcesToTarget(pe.p, pe.t)) {
          next.push({ ...pe, from: revoker, highlight: 'added' });
        } else {
          next.push(pe);
          next.push({ ...pe, from: revoker, highlight: 'added' });
        }
      } else {
        next.push(pe);
      }
    }
    privEdges = next;
  }

  const grouped = new Map();
  for (const pe of privEdges) {
    const key = `${pe.from}->${pe.to}@${pe.t}`;
    if (!grouped.has(key)) {
      grouped.set(key, { from: pe.from, to: pe.to, t: pe.t, privs: [], wgo: pe.wgo, highlight: pe.highlight });
    }
    const g = grouped.get(key);
    g.privs.push(pe.p);
    if (pe.highlight === 'added') g.highlight = 'added';
  }

  const initMap = new Map(initialEdges.map((e) => [`${e.from}->${e.to}@${e.t}`, e]));
  return [...grouped.values()].map((g) => {
    g.privs = sortPrivs(g.privs);
    const orig = initMap.get(`${g.from}->${g.to}@${g.t}`);
    if (!orig) g.highlight = 'added';
    else if (orig.privs.join(',') !== g.privs.join(',')) g.highlight = 'changed';
    return g;
  });
}

let sysrSeq = 1;
let sysrModeCursor = 0;

export function generateRandomSystemR() {
  // Cycle through 4 distinct exam topologies so every click tests a new pattern!
  const topo = sysrModeCursor % 4;
  sysrModeCursor += 1;

  let nodes;
  let coords;
  let initialEdges;
  let revoker;
  let target;
  let revokePrivs;
  let recursive;
  let variantLabel;

  const baseT = 10 + Math.floor(Math.random() * 5);

  if (topo === 0) {
    // Topology A: 9-node AT20-style dual-branch merge with early child trap (t_early < t_second_source)
    nodes = pick(NODE_SETS_9);
    coords = COORDS_9;
    const [m, n, l, g, e, f, p, h, k] = nodes;
    recursive = Math.random() < 0.45;
    const ts = [baseT, baseT + 2, baseT + 5, baseT + 9, baseT + 14, baseT + 19, baseT + 22, baseT + 26, baseT + 29, baseT + 31];
    initialEdges = [
      { from: m, to: n, t: ts[0], privs: ['S', 'I', 'D'], wgo: true },
      { from: m, to: l, t: ts[1], privs: ['S', 'I', 'U'], wgo: true },
      { from: n, to: g, t: ts[2], privs: ['I', 'D'], wgo: true },
      { from: g, to: e, t: ts[3], privs: ['I'], wgo: false },
      { from: n, to: f, t: ts[4], privs: ['S', 'I'], wgo: true },
      { from: f, to: h, t: ts[5], privs: ['S', 'I'], wgo: false }, // t[5] < t[6] -> TRAP!
      { from: l, to: f, t: ts[6], privs: ['S', 'U'], wgo: true },
      { from: f, to: p, t: ts[7], privs: ['I', 'U'], wgo: true },
      { from: p, to: k, t: ts[8], privs: ['I'], wgo: false },
      { from: f, to: g, t: ts[9], privs: ['U'], wgo: false }
    ];
    revoker = n;
    target = f;
    revokePrivs = ['S', 'I'];
    variantLabel = `9 nút kiểu AT20 · ${recursive ? 'ĐỆ QUY' : 'KHÔNG ĐỆ QUY'}`;
  } else if (topo === 1) {
    // Topology B: Deep chain with mid-chain rescue path (tests recursive stop vs cascade!)
    nodes = pick(NODE_SETS_9).slice(0, 8);
    coords = COORDS_CHAIN_8;
    const [o, a, b, c, d, e, x, y] = nodes;
    recursive = Math.random() < 0.65;
    const ts = [baseT, baseT + 3, baseT + 6, baseT + 8, baseT + 11, baseT + 15, baseT + 19, baseT + 23];
    // Notice X->C at ts[4] < C->D at ts[5], so C->D(S) survives via X while D (Delete) cascades!
    initialEdges = [
      { from: o, to: a, t: ts[0], privs: ['S', 'I', 'D'], wgo: true },
      { from: o, to: x, t: ts[1], privs: ['S', 'U'], wgo: true },
      { from: a, to: b, t: ts[2], privs: ['S', 'D'], wgo: true },
      { from: b, to: c, t: ts[3], privs: ['S', 'D'], wgo: true },
      { from: x, to: c, t: ts[4], privs: ['S'], wgo: true },
      { from: c, to: d, t: ts[5], privs: ['S', 'D'], wgo: true },
      { from: d, to: e, t: ts[6], privs: ['S', 'D'], wgo: false },
      { from: b, to: y, t: ts[7], privs: ['D'], wgo: false }
    ];
    revoker = o;
    target = a;
    revokePrivs = ['S', 'D'];
    variantLabel = `Chuỗi sâu + cứu hộ giữa chuỗi · ${recursive ? 'ĐỆ QUY' : 'KHÔNG ĐỆ QUY'}`;
  } else if (topo === 2) {
    // Topology C: Partial privilege revoke (edge holds S, I, U, D or 3 privs, only 1–2 revoked!)
    nodes = pick(NODE_SETS_7);
    coords = COORDS_7;
    const [n0, n1, n2, n3, n4, n5, n6] = nodes;
    recursive = Math.random() < 0.5;
    const ts = [baseT, baseT + 2, baseT + 5, baseT + 7, baseT + 10, baseT + 13, baseT + 16];
    initialEdges = [
      { from: n0, to: n1, t: ts[0], privs: ['S', 'I', 'U', 'D'], wgo: true },
      { from: n1, to: n2, t: ts[1], privs: ['S', 'I', 'U'], wgo: true },
      { from: n0, to: n3, t: ts[2], privs: ['S', 'U', 'D'], wgo: true },
      { from: n3, to: n4, t: ts[3], privs: ['S', 'D'], wgo: true },
      { from: n2, to: n3, t: ts[4], privs: ['S', 'I', 'U'], wgo: true },
      { from: n3, to: n6, t: ts[5], privs: ['S', 'I', 'U'], wgo: true },
      { from: n4, to: n5, t: ts[6], privs: ['S', 'D'], wgo: false }
    ];
    // Revoke ONLY a subset of privileges on the edge!
    revoker = n2;
    target = n3;
    revokePrivs = pick([['I', 'U'], ['S', 'I'], ['U']]);
    variantLabel = `Thu hồi 1 phần quyền (${revokePrivs.join(',')}) · ${recursive ? 'ĐỆ QUY' : 'KHÔNG ĐỆ QUY'}`;
  } else {
    // Topology D: Classic 7-node diamond, revoking from root n0 -> n3 (tests TH1/TH2/TH3 + timestamp reversal)
    nodes = pick(NODE_SETS_7);
    coords = COORDS_7;
    const [n0, n1, n2, n3, n4, n5, n6] = nodes;
    recursive = Math.random() < 0.4;
    const ts = [baseT, baseT + 2, baseT + 5, baseT + 6, baseT + 9, baseT + 12, baseT + 15];
    const pAll = ['S', 'I', 'U', 'D'];
    const pRoot1 = sortPrivs(shuffle(pAll).slice(0, 3));
    const pRoot2 = sortPrivs(['S', ...shuffle(['I', 'U', 'D']).slice(0, 2)]);
    const pMid = sortPrivs(['S', ...pRoot1.filter((x) => x !== 'S').slice(0, 2)]);
    const pTo4 = sortPrivs(['S', pRoot2.find((x) => x !== 'S') || 'D']);
    const pTo6 = sortPrivs(['S', pMid.find((x) => !pRoot2.includes(x)) || pMid[pMid.length - 1]]);

    initialEdges = [
      { from: n0, to: n1, t: ts[0], privs: pRoot1, wgo: true },
      { from: n1, to: n2, t: ts[1], privs: pRoot1, wgo: true },
      { from: n0, to: n3, t: ts[2], privs: pRoot2, wgo: true },
      { from: n3, to: n4, t: ts[3], privs: pTo4, wgo: true },
      { from: n2, to: n3, t: ts[4], privs: pMid, wgo: true },
      { from: n3, to: n6, t: ts[5], privs: pTo6, wgo: true },
      { from: n4, to: n5, t: ts[6], privs: ['S'], wgo: false }
    ];
    revoker = n0;
    target = n3;
    revokePrivs = pRoot2;
    variantLabel = `Thu hồi từ chủ sở hữu · ${recursive ? 'ĐỆ QUY' : 'KHÔNG ĐỆ QUY'}`;
  }

  const revokedEdges = computeSystemRRevoke(initialEdges, revoker, target, revokePrivs, recursive);
  const tableRows = shuffle(initialEdges).map((e) => ({
    user: e.from,
    cmd: formatGrantCmd(e.privs, e.to, e.wgo),
    t: e.t
  }));

  const layoutNodes = nodes.map((id, i) => ({ id, ...coords[i] }));
  const privStr = revokePrivs.map((p) => `${PRIV_NAMES[p]} (${p})`).join(', ');
  const modeText = recursive ? 'ĐỆ QUY (CASCADE)' : 'KHÔNG ĐỆ QUY';

  const sortedSummary = [...initialEdges].sort((a, b) => a.t - b.t).map((e) => `t=${e.t}: ${e.from}→${e.to}(${e.privs.join(',')})`).join(' | ');
  const finalSummary = revokedEdges.map((e) => `• ${e.from} → ${e.to}: ${e.t} (${e.privs.join(', ')})`).join('\n');

  const id = `sysr-rnd-${Date.now()}-${sysrSeq++}`;
  return {
    id,
    isRandom: true,
    title: `🎲 Đề #${sysrSeq - 1} — ${variantLabel}`,
    revokeTask: `${revoker} thu hồi quyền ${modeText} của ${target} các quyền ${privStr}.`,
    nodesPalette: nodes,
    tableRows,
    layoutNodes,
    initialEdges,
    revokedEdges,
    explanation: `• Sắp xếp thứ tự thời gian tăng dần: ${sortedSummary}.\n• Thực hiện: ${revoker} thu hồi ${modeText} (${revokePrivs.join(', ')}) của ${target}.\n• Tập cạnh cuối cùng sau thu hồi:\n${finalSummary}`
  };
}

// ============================================================================
// 2. E-R + Schema + SQL + Open Essay Random Generator (5 Exam-Grade Domains)
// ============================================================================

const RANDOM_ER_POOL = [
  {
    key: 'benhvien',
    name: 'Quản lý Bệnh viện & Kê đơn',
    descriptionHtml: `<p>“Bệnh viện có nhiều <strong>KhoaKham</strong>, mỗi khoa có nhiều <strong>BacSi</strong>. Mỗi <strong>BenhNhan</strong> (<code>MaBN, HoTen, NgaySinh</code>) có duy nhất 1 <strong>HoSoBenhAn</strong> (<code>SoHS, NhomMau, TienSu</code>) đi kèm (<code>1-1</code>). Một bác sĩ có thể khám nhiều bệnh nhân, một bệnh nhân khám nhiều lần với nhiều bác sĩ (<code>n-n</code>). Bệnh nhân được kê nhiều loại <strong>Thuoc</strong> (<code>MaThuoc, TenThuoc, DonVi</code>), mỗi loại thuốc kê cho nhiều bệnh nhân qua các lần khám (<code>KeDon</code> có <code>LanKham, SoLuong</code>).”</p>`,
    entityPalette: [
      { id: 'KhoaKham', attrs: [{ name: 'MaKhoa', pk: true }, { name: 'TenKhoa', pk: false }] },
      { id: 'BacSi', attrs: [{ name: 'MaBS', pk: true }, { name: 'HoTenBS', pk: false }, { name: 'ChuyenMon', pk: false }] },
      { id: 'BenhNhan', attrs: [{ name: 'MaBN', pk: true }, { name: 'HoTen', pk: false }, { name: 'NgaySinh', pk: false }] },
      { id: 'HoSoBenhAn', attrs: [{ name: 'SoHS', pk: true }, { name: 'NhomMau', pk: false }, { name: 'TienSu', pk: false }] },
      { id: 'Thuoc', attrs: [{ name: 'MaThuoc', pk: true }, { name: 'TenThuoc', pk: false }, { name: 'DonVi', pk: false }] }
    ],
    answerEntities: [
      { id: 'KhoaKham', x: 115, y: 80, attrs: [{ name: 'MaKhoa', pk: true }, { name: 'TenKhoa', pk: false }] },
      { id: 'BacSi', x: 430, y: 80, attrs: [{ name: 'MaBS', pk: true }, { name: 'HoTenBS', pk: false }, { name: 'ChuyenMon', pk: false }] },
      { id: 'BenhNhan', x: 345, y: 245, attrs: [{ name: 'MaBN', pk: true }, { name: 'HoTen', pk: false }, { name: 'NgaySinh', pk: false }] },
      { id: 'HoSoBenhAn', x: 115, y: 380, attrs: [{ name: 'SoHS', pk: true }, { name: 'NhomMau', pk: false }, { name: 'TienSu', pk: false }] },
      { id: 'Thuoc', x: 565, y: 380, attrs: [{ name: 'MaThuoc', pk: true }, { name: 'TenThuoc', pk: false }, { name: 'DonVi', pk: false }] }
    ],
    answerRelations: [
      { from: 'KhoaKham', to: 'BacSi', card: '1-n', label: 'có' },
      { from: 'BacSi', to: 'BenhNhan', card: 'n-n', label: 'KhamBenh' },
      { from: 'BenhNhan', to: 'HoSoBenhAn', card: '1-1', label: 'có' },
      { from: 'BenhNhan', to: 'Thuoc', card: 'n-n', label: 'KeDon (LanKham, SoLuong)' }
    ],
    schemaSample: `KhoaKham(MaKhoa, TenKhoa)
BacSi(MaBS, HoTenBS, ChuyenMon, MaKhoa) [FK: MaKhoa]
BenhNhan(MaBN, HoTen, NgaySinh)
HoSoBenhAn(SoHS, NhomMau, TienSu, MaBN) [FK + UNIQUE: MaBN]
Thuoc(MaThuoc, TenThuoc, DonVi)
KhamBenh(MaBS, MaBN, NgayKham) [PK: (MaBS, MaBN, NgayKham)]
KeDon(MaBN, MaThuoc, LanKham, SoLuong) [PK: (MaBN, MaThuoc, LanKham)]`,
    schemaRubric: [
      { id: 's1', label: 'Có KhoaKham, BacSi (FK MaKhoa) và HoSoBenhAn (FK MaBN, quan hệ 1-1)', required: true, weight: 3, matchAll: [['khoakham'], ['bacsi', 'makhoa'], ['hosobenhan', 'mabn']] },
      { id: 's2', label: 'Tách bảng trung gian KhamBenh (n-n) và KeDon(MaBN, MaThuoc, LanKham, SoLuong)', required: true, weight: 5, matchAll: [['khambenh', 'mabs'], ['kedon'], ['mathuoc'], ['lankham']] }
    ],
    sqlPrompt: 'Viết các câu lệnh SQL tạo 3 bảng: BenhNhan, Thuoc và KeDon (đủ PRIMARY KEY, FOREIGN KEY / REFERENCES, NOT NULL, CHECK).',
    sqlSample: `CREATE TABLE BenhNhan (
  MaBN VARCHAR(10) PRIMARY KEY,
  HoTen NVARCHAR(50) NOT NULL,
  NgaySinh DATE NOT NULL
);
CREATE TABLE Thuoc (
  MaThuoc VARCHAR(10) PRIMARY KEY,
  TenThuoc NVARCHAR(60) NOT NULL,
  DonVi NVARCHAR(20) NOT NULL
);
CREATE TABLE KeDon (
  MaBN VARCHAR(10) NOT NULL REFERENCES BenhNhan(MaBN),
  MaThuoc VARCHAR(10) NOT NULL REFERENCES Thuoc(MaThuoc),
  LanKham INT NOT NULL CHECK (LanKham > 0),
  SoLuong INT NOT NULL CHECK (SoLuong > 0),
  PRIMARY KEY (MaBN, MaThuoc, LanKham)
);`,
    sqlRubric: [
      { id: 'q1', label: 'Tạo bảng BenhNhan (PK MaBN) và Thuoc (PK MaThuoc)', required: true, weight: 3, matchAll: [['create table benhnhan'], ['create table thuoc'], ['primary key']] },
      { id: 'q2', label: 'Tạo bảng KeDon có PK kép (MaBN, MaThuoc, LanKham) và khóa ngoại tới BenhNhan, Thuoc', required: true, weight: 4, matchAll: [['create table kedon'], ['lankham'], ['references', 'foreign key']] },
      { id: 'q3', label: 'Có ràng buộc CHECK toàn vẹn dữ liệu (SoLuong > 0 / LanKham > 0)', required: true, weight: 3, matchAll: [['check']] }
    ],
    openPrompt: 'Nếu cấp trên yêu cầu thiết kế an toàn cho CSDL Bệnh viện trên (đặc biệt dữ liệu bệnh án nhạy cảm), bạn sẽ làm gì?',
    openSample: `1. Phân loại dữ liệu nhạy cảm ưu tiên bảo vệ theo CIA (HoSoBenhAn, KeDon, thông tin bệnh nhân).
2. Chọn DBMS có cơ chế bảo mật mạnh (Oracle có VPD/OLS/FGA, SQL Server).
3. Kiểm soát truy nhập RBAC/MAC/DAC theo nguyên tắc đặc quyền tối thiểu (bác sĩ chỉ xem hồ sơ bệnh nhân thuộc khoa/ca điều trị).
4. Đảm bảo toàn vẹn dữ liệu (PK, FK, NOT NULL, CHECK SoLuong > 0, Trigger).
5. Mã hóa dữ liệu nhạy cảm khi lưu trữ (TDE / mã hóa cột bệnh án) và trên đường truyền, quản lý khóa chặt chẽ.
6. Bật kiểm toán truy nhập (Audit/FGA ghi vết ai xem bệnh án) và sao lưu, phục hồi định kỳ.`,
    openRubric: [
      { id: 'o1', label: 'Xác định bảng nhạy cảm (HoSoBenhAn, KeDon) theo CIA & chọn DBMS mạnh', required: true, weight: 2, matchAll: [['nhay cam', 'cia', 'benh an'], ['dbms', 'oracle', 'sql server']] },
      { id: 'o2', label: 'Phân quyền truy nhập DAC/RBAC/MAC theo đặc quyền tối thiểu', required: true, weight: 3, matchAll: [['dac', 'rbac', 'mac', 'phan quyen', 'truy nhap']] },
      { id: 'o3', label: 'Ràng buộc toàn vẹn & Mã hóa lưu trữ/truyền dẫn (TDE/cột)', required: true, weight: 3, matchAll: [['toan ven', 'check', 'rang buoc'], ['ma hoa', 'tde']] },
      { id: 'o4', label: 'Kiểm toán/Audit ghi vết truy cập & Sao lưu/Phục hồi', required: true, weight: 2, matchAll: [['kiem toan', 'audit', 'log'], ['sao luu', 'backup']] }
    ]
  },
  {
    key: 'nganhang',
    name: 'Quản lý Ngân hàng & Hợp đồng vay',
    descriptionHtml: `<p>“Ngân hàng gồm nhiều <strong>ChiNhanh</strong>, mỗi chi nhánh quản lý nhiều <strong>TaiKhoan</strong> (<code>SoTK, LoaiTK, SoDu</code>). Mỗi <strong>KhachHang</strong> (<code>MaKH, HoTen, CCCD</code>) sở hữu nhiều tài khoản (<code>1-n</code>) và có duy nhất 1 <strong>HoSoKYC</strong> (<code>MaKYC, MucRuiRo, NgayXacThuc</code>) (<code>1-1</code>). Một khách hàng có thể đăng ký nhiều <strong>GoiVay</strong> (<code>MaGoi, TenGoi, LaiSuat</code>), một gói vay phục vụ nhiều khách hàng (<code>HopDongVay</code> có <code>NgayVay, SoTien</code>).”</p>`,
    entityPalette: [
      { id: 'ChiNhanh', attrs: [{ name: 'MaCN', pk: true }, { name: 'TenCN', pk: false }] },
      { id: 'TaiKhoan', attrs: [{ name: 'SoTK', pk: true }, { name: 'SoDu', pk: false }] },
      { id: 'KhachHang', attrs: [{ name: 'MaKH', pk: true }, { name: 'HoTen', pk: false }, { name: 'CCCD', pk: false }] },
      { id: 'HoSoKYC', attrs: [{ name: 'MaKYC', pk: true }, { name: 'MucRuiRo', pk: false }] },
      { id: 'GoiVay', attrs: [{ name: 'MaGoi', pk: true }, { name: 'TenGoi', pk: false }, { name: 'LaiSuat', pk: false }] }
    ],
    answerEntities: [
      { id: 'ChiNhanh', x: 110, y: 80, attrs: [{ name: 'MaCN', pk: true }, { name: 'TenCN', pk: false }] },
      { id: 'TaiKhoan', x: 360, y: 80, attrs: [{ name: 'SoTK', pk: true }, { name: 'SoDu', pk: false }] },
      { id: 'KhachHang', x: 360, y: 245, attrs: [{ name: 'MaKH', pk: true }, { name: 'HoTen', pk: false }, { name: 'CCCD', pk: false }] },
      { id: 'HoSoKYC', x: 110, y: 370, attrs: [{ name: 'MaKYC', pk: true }, { name: 'MucRuiRo', pk: false }] },
      { id: 'GoiVay', x: 585, y: 370, attrs: [{ name: 'MaGoi', pk: true }, { name: 'TenGoi', pk: false }, { name: 'LaiSuat', pk: false }] }
    ],
    answerRelations: [
      { from: 'ChiNhanh', to: 'TaiKhoan', card: '1-n', label: 'quản lý' },
      { from: 'KhachHang', to: 'TaiKhoan', card: '1-n', label: 'sở hữu' },
      { from: 'KhachHang', to: 'HoSoKYC', card: '1-1', label: 'có' },
      { from: 'KhachHang', to: 'GoiVay', card: 'n-n', label: 'HopDongVay (NgayVay, SoTien)' }
    ],
    schemaSample: `ChiNhanh(MaCN, TenCN)
KhachHang(MaKH, HoTen, CCCD)
HoSoKYC(MaKYC, MucRuiRo, NgayXacThuc, MaKH) [FK + UNIQUE: MaKH]
TaiKhoan(SoTK, LoaiTK, SoDu, MaCN, MaKH) [FK: MaCN, MaKH]
GoiVay(MaGoi, TenGoi, LaiSuat)
HopDongVay(MaKH, MaGoi, NgayVay, SoTien) [PK: (MaKH, MaGoi, NgayVay)]`,
    schemaRubric: [
      { id: 's1', label: 'Có ChiNhanh, KhachHang, HoSoKYC (1-1 FK MaKH) và TaiKhoan (FK MaCN, MaKH)', required: true, weight: 4, matchAll: [['chinhanh'], ['hosokyc', 'makh'], ['taikhoan', 'macn']] },
      { id: 's2', label: 'Tách bảng trung gian HopDongVay(MaKH, MaGoi, NgayVay, SoTien)', required: true, weight: 4, matchAll: [['hopdongvay'], ['magoi'], ['ngayvay'], ['sotien']] }
    ],
    sqlPrompt: 'Viết câu lệnh SQL tạo 3 bảng: KhachHang, GoiVay và HopDongVay (đủ PRIMARY KEY, UNIQUE cho CCCD, FOREIGN KEY, CHECK SoTien > 0).',
    sqlSample: `CREATE TABLE KhachHang (
  MaKH VARCHAR(10) PRIMARY KEY,
  HoTen NVARCHAR(50) NOT NULL,
  CCCD VARCHAR(12) NOT NULL UNIQUE
);
CREATE TABLE GoiVay (
  MaGoi VARCHAR(10) PRIMARY KEY,
  TenGoi NVARCHAR(60) NOT NULL,
  LaiSuat DECIMAL(5,2) NOT NULL CHECK (LaiSuat > 0)
);
CREATE TABLE HopDongVay (
  MaKH VARCHAR(10) NOT NULL REFERENCES KhachHang(MaKH),
  MaGoi VARCHAR(10) NOT NULL REFERENCES GoiVay(MaGoi),
  NgayVay DATE NOT NULL,
  SoTien DECIMAL(15,2) NOT NULL CHECK (SoTien > 0),
  PRIMARY KEY (MaKH, MaGoi, NgayVay)
);`,
    sqlRubric: [
      { id: 'q1', label: 'Tạo bảng KhachHang (PK MaKH, UNIQUE CCCD) và GoiVay (PK MaGoi)', required: true, weight: 3, matchAll: [['create table khachhang'], ['create table goivay'], ['unique']] },
      { id: 'q2', label: 'Tạo bảng HopDongVay có PK kép và khóa ngoại tới KhachHang, GoiVay', required: true, weight: 4, matchAll: [['create table hopdongvay'], ['references', 'foreign key'], ['primary key']] },
      { id: 'q3', label: 'Có ràng buộc CHECK toàn vẹn (LaiSuat > 0 / SoTien > 0)', required: true, weight: 3, matchAll: [['check']] }
    ],
    openPrompt: 'Nêu các biện pháp thiết kế an toàn cho CSDL Ngân hàng trên (đặc biệt bảo vệ CCCD, số dư và giao dịch vay).',
    openSample: `1. Phân loại dữ liệu nhạy cảm ưu tiên bảo vệ theo CIA (CCCD, HoSoKYC, TaiKhoan, HopDongVay).
2. Chọn DBMS độ tin cậy cao (Oracle, SQL Server).
3. Kiểm soát truy nhập RBAC/DAC/MAC theo chi nhánh và phân tách nhiệm vụ (giao dịch viên, kiểm soát viên, DBA).
4. Toàn vẹn dữ liệu chặt chẽ: PK, FK, UNIQUE, CHECK SoDu >= 0, Transaction (COMMIT/ROLLBACK) và Trigger.
5. Mã hóa dữ liệu nhạy cảm khi lưu trữ (TDE mã hóa .MDF/.LDF, mã hóa cột CCCD) và trên đường truyền, quản lý khóa an toàn.
6. Kiểm toán toàn diện (FGA/Value-based auditing lưu vết sửa số dư) kết hợp sao lưu & phục hồi thảm họa định kỳ.`,
    openRubric: [
      { id: 'o1', label: 'Phân loại dữ liệu nhạy cảm theo CIA & chọn DBMS mạnh', required: true, weight: 2, matchAll: [['nhay cam', 'cia', 'cccd'], ['dbms', 'oracle', 'sql server']] },
      { id: 'o2', label: 'Kiểm soát truy nhập RBAC/DAC/MAC theo đặc quyền tối thiểu', required: true, weight: 3, matchAll: [['dac', 'rbac', 'mac', 'phan quyen']] },
      { id: 'o3', label: 'Toàn vẹn (CHECK/Transaction) & Mã hóa lưu trữ/truyền dẫn (TDE)', required: true, weight: 3, matchAll: [['toan ven', 'check', 'transaction'], ['ma hoa', 'tde']] },
      { id: 'o4', label: 'Kiểm toán/Audit & Sao lưu/Phục hồi', required: true, weight: 2, matchAll: [['kiem toan', 'audit', 'fga'], ['sao luu', 'backup']] }
    ]
  },
  {
    key: 'thuvien',
    name: 'Quản lý Thư viện Đại học',
    descriptionHtml: `<p>“Thư viện phục vụ nhiều <strong>Khoa</strong>, mỗi khoa có nhiều <strong>DocGia</strong> (<code>MaDG, HoTen, Email</code>). Mỗi độc giả được cấp duy nhất 1 <strong>TheThuVien</strong> (<code>SoThe, NgayCap, HanDung</code>) (<code>1-1</code>). Một độc giả mượn nhiều <strong>DauSach</strong> (<code>MaSach, TenSach, NamXB</code>) và có thể mượn lại nhiều lần (<code>MuonTra</code> có <code>LanMuon, NgayMuon</code>). Một đầu sách do nhiều <strong>TacGia</strong> viết, một tác giả viết nhiều đầu sách (<code>n-n</code>).”</p>`,
    entityPalette: [
      { id: 'Khoa', attrs: [{ name: 'MaKhoa', pk: true }, { name: 'TenKhoa', pk: false }] },
      { id: 'DocGia', attrs: [{ name: 'MaDG', pk: true }, { name: 'HoTen', pk: false }, { name: 'Email', pk: false }] },
      { id: 'TheThuVien', attrs: [{ name: 'SoThe', pk: true }, { name: 'NgayCap', pk: false }, { name: 'HanDung', pk: false }] },
      { id: 'DauSach', attrs: [{ name: 'MaSach', pk: true }, { name: 'TenSach', pk: false }, { name: 'NamXB', pk: false }] },
      { id: 'TacGia', attrs: [{ name: 'MaTG', pk: true }, { name: 'TenTG', pk: false }] }
    ],
    answerEntities: [
      { id: 'Khoa', x: 115, y: 85, attrs: [{ name: 'MaKhoa', pk: true }, { name: 'TenKhoa', pk: false }] },
      { id: 'DocGia', x: 350, y: 85, attrs: [{ name: 'MaDG', pk: true }, { name: 'HoTen', pk: false }, { name: 'Email', pk: false }] },
      { id: 'TheThuVien', x: 585, y: 85, attrs: [{ name: 'SoThe', pk: true }, { name: 'NgayCap', pk: false }, { name: 'HanDung', pk: false }] },
      { id: 'DauSach', x: 245, y: 295, attrs: [{ name: 'MaSach', pk: true }, { name: 'TenSach', pk: false }, { name: 'NamXB', pk: false }] },
      { id: 'TacGia', x: 515, y: 295, attrs: [{ name: 'MaTG', pk: true }, { name: 'TenTG', pk: false }] }
    ],
    answerRelations: [
      { from: 'Khoa', to: 'DocGia', card: '1-n', label: 'có' },
      { from: 'DocGia', to: 'TheThuVien', card: '1-1', label: 'có' },
      { from: 'DocGia', to: 'DauSach', card: 'n-n', label: 'MuonTra (LanMuon)' },
      { from: 'DauSach', to: 'TacGia', card: 'n-n', label: 'VietSach' }
    ],
    schemaSample: `Khoa(MaKhoa, TenKhoa)
DocGia(MaDG, HoTen, Email, MaKhoa) [FK: MaKhoa]
TheThuVien(SoThe, NgayCap, HanDung, MaDG) [FK + UNIQUE: MaDG]
DauSach(MaSach, TenSach, NamXB)
TacGia(MaTG, TenTG)
MuonTra(MaDG, MaSach, LanMuon, NgayMuon) [PK: (MaDG, MaSach, LanMuon)]
VietSach(MaSach, MaTG) [PK: (MaSach, MaTG)]`,
    schemaRubric: [
      { id: 's1', label: 'Có Khoa, DocGia (FK MaKhoa) và TheThuVien (FK MaDG, 1-1)', required: true, weight: 3, matchAll: [['khoa'], ['docgia', 'makhoa'], ['thethuvien', 'madg']] },
      { id: 's2', label: 'Tách đủ 2 bảng trung gian n-n: MuonTra (có LanMuon) và VietSach', required: true, weight: 5, matchAll: [['muontra', 'lanmuon'], ['vietsach', 'matg'], ['masach']] }
    ],
    sqlPrompt: 'Viết các câu lệnh SQL tạo 3 bảng: DocGia, DauSach và MuonTra (đủ PRIMARY KEY, FOREIGN KEY / REFERENCES, CHECK).',
    sqlSample: `CREATE TABLE DocGia (
  MaDG VARCHAR(10) PRIMARY KEY,
  HoTen NVARCHAR(50) NOT NULL,
  Email VARCHAR(80),
  MaKhoa VARCHAR(10) NOT NULL REFERENCES Khoa(MaKhoa)
);
CREATE TABLE DauSach (
  MaSach VARCHAR(10) PRIMARY KEY,
  TenSach NVARCHAR(100) NOT NULL,
  NamXB INT CHECK (NamXB >= 1900)
);
CREATE TABLE MuonTra (
  MaDG VARCHAR(10) NOT NULL REFERENCES DocGia(MaDG),
  MaSach VARCHAR(10) NOT NULL REFERENCES DauSach(MaSach),
  LanMuon INT NOT NULL CHECK (LanMuon > 0),
  NgayMuon DATE NOT NULL,
  PRIMARY KEY (MaDG, MaSach, LanMuon)
);`,
    sqlRubric: [
      { id: 'q1', label: 'Tạo bảng DocGia (PK MaDG, FK MaKhoa) và DauSach (PK MaSach)', required: true, weight: 3, matchAll: [['create table docgia'], ['create table dausach'], ['primary key']] },
      { id: 'q2', label: 'Tạo bảng MuonTra có PK kép (MaDG, MaSach, LanMuon) và khóa ngoại tới DocGia, DauSach', required: true, weight: 4, matchAll: [['create table muontra'], ['lanmuon'], ['references', 'foreign key']] },
      { id: 'q3', label: 'Có ràng buộc CHECK toàn vẹn dữ liệu', required: true, weight: 3, matchAll: [['check']] }
    ],
    openPrompt: 'Nêu 6 giải pháp thiết kế an toàn cho CSDL Thư viện trên.',
    openSample: `1. Xác định dữ liệu nhạy cảm cần bảo vệ theo CIA (thông tin cá nhân DocGia, TheThuVien, lịch sử MuonTra).
2. Chọn DBMS tin cậy (Oracle, SQL Server).
3. Phân quyền truy nhập RBAC/DAC (thủ thư, độc giả, quản trị hệ thống) theo đặc quyền tối thiểu.
4. Thiết lập ràng buộc toàn vẹn (PK, FK, NOT NULL, CHECK, Trigger kiểm tra hạn thẻ).
5. Mã hóa dữ liệu nhạy cảm (TDE / mã hóa truyền dẫn) và quản lý khóa an toàn.
6. Thiết lập kiểm toán/ghi nhật ký (Audit) và sao lưu, phục hồi định kỳ (Backup/Recovery).`,
    openRubric: [
      { id: 'o1', label: 'Phân loại dữ liệu nhạy cảm theo CIA & chọn DBMS mạnh', required: true, weight: 2, matchAll: [['nhay cam', 'cia', 'docgia'], ['dbms', 'oracle', 'sql server']] },
      { id: 'o2', label: 'Kiểm soát truy nhập RBAC/DAC/MAC theo đặc quyền tối thiểu', required: true, weight: 3, matchAll: [['dac', 'rbac', 'mac', 'phan quyen', 'truy nhap']] },
      { id: 'o3', label: 'Toàn vẹn dữ liệu & Mã hóa lưu trữ/truyền dẫn', required: true, weight: 3, matchAll: [['toan ven', 'check', 'rang buoc'], ['ma hoa', 'tde']] },
      { id: 'o4', label: 'Kiểm toán/Audit & Sao lưu/Phục hồi', required: true, weight: 2, matchAll: [['kiem toan', 'audit', 'log'], ['sao luu', 'backup']] }
    ]
  },
  {
    key: 'nckh',
    name: 'Quản lý Đề tài Nghiên cứu & Thiết bị',
    descriptionHtml: `<p>“Học viện có nhiều <strong>BoMon</strong>, mỗi bộ môn có nhiều <strong>GiangVien</strong> (<code>MaGV, HoTen, HocVi</code>). Mỗi <strong>DeTai</strong> (<code>MaDT, TenDT, KinhPhi</code>) do 1 giảng viên làm chủ nhiệm (1 giảng viên có thể chủ nhiệm nhiều đề tài, <code>1-n</code>). Nhiều <strong>SinhVien</strong> có thể tham gia nhiều đề tài (<code>ThamGia</code> có <code>VaiTro</code>, <code>n-n</code>). Một đề tài sử dụng nhiều loại <strong>ThietBi</strong> (<code>MaTB, TenTB</code>), một thiết bị được nhiều đề tài sử dụng (<code>SuDungTB</code> có <code>SoLuong</code>, <code>n-n</code>).”</p>`,
    entityPalette: [
      { id: 'BoMon', attrs: [{ name: 'MaBM', pk: true }, { name: 'TenBM', pk: false }] },
      { id: 'GiangVien', attrs: [{ name: 'MaGV', pk: true }, { name: 'HoTen', pk: false }, { name: 'HocVi', pk: false }] },
      { id: 'DeTai', attrs: [{ name: 'MaDT', pk: true }, { name: 'TenDT', pk: false }, { name: 'KinhPhi', pk: false }] },
      { id: 'SinhVien', attrs: [{ name: 'MaSV', pk: true }, { name: 'HoTenSV', pk: false }] },
      { id: 'ThietBi', attrs: [{ name: 'MaTB', pk: true }, { name: 'TenTB', pk: false }] }
    ],
    answerEntities: [
      { id: 'BoMon', x: 110, y: 80, attrs: [{ name: 'MaBM', pk: true }, { name: 'TenBM', pk: false }] },
      { id: 'GiangVien', x: 360, y: 80, attrs: [{ name: 'MaGV', pk: true }, { name: 'HoTen', pk: false }, { name: 'HocVi', pk: false }] },
      { id: 'DeTai', x: 360, y: 245, attrs: [{ name: 'MaDT', pk: true }, { name: 'TenDT', pk: false }, { name: 'KinhPhi', pk: false }] },
      { id: 'SinhVien', x: 115, y: 375, attrs: [{ name: 'MaSV', pk: true }, { name: 'HoTenSV', pk: false }] },
      { id: 'ThietBi', x: 585, y: 375, attrs: [{ name: 'MaTB', pk: true }, { name: 'TenTB', pk: false }] }
    ],
    answerRelations: [
      { from: 'BoMon', to: 'GiangVien', card: '1-n', label: 'có' },
      { from: 'GiangVien', to: 'DeTai', card: '1-n', label: 'chủ nhiệm' },
      { from: 'SinhVien', to: 'DeTai', card: 'n-n', label: 'ThamGia (VaiTro)' },
      { from: 'DeTai', to: 'ThietBi', card: 'n-n', label: 'SuDungTB (SoLuong)' }
    ],
    schemaSample: `BoMon(MaBM, TenBM)
GiangVien(MaGV, HoTen, HocVi, MaBM) [FK: MaBM]
DeTai(MaDT, TenDT, KinhPhi, MaGV_ChuNhiem) [FK: MaGV_ChuNhiem]
SinhVien(MaSV, HoTenSV)
ThietBi(MaTB, TenTB)
ThamGia(MaSV, MaDT, VaiTro) [PK: (MaSV, MaDT)]
SuDungTB(MaDT, MaTB, SoLuong) [PK: (MaDT, MaTB)]`,
    schemaRubric: [
      { id: 's1', label: 'Có BoMon, GiangVien (FK MaBM) và DeTai (FK MaGV làm chủ nhiệm)', required: true, weight: 3, matchAll: [['bomon'], ['giangvien', 'mabm'], ['detai', 'magv']] },
      { id: 's2', label: 'Tách đủ 2 bảng trung gian n-n: ThamGia(MaSV, MaDT, VaiTro) và SuDungTB(MaDT, MaTB, SoLuong)', required: true, weight: 5, matchAll: [['thamgia', 'vaitro'], ['sudung', 'matb', 'soluong']] }
    ],
    sqlPrompt: 'Viết SQL tạo 3 bảng: DeTai, ThietBi và SuDungTB (đủ PRIMARY KEY, FOREIGN KEY, NOT NULL, CHECK KinhPhi > 0 & SoLuong > 0).',
    sqlSample: `CREATE TABLE DeTai (
  MaDT VARCHAR(10) PRIMARY KEY,
  TenDT NVARCHAR(100) NOT NULL,
  KinhPhi DECIMAL(14,2) NOT NULL CHECK (KinhPhi > 0),
  MaGV_ChuNhiem VARCHAR(10) NOT NULL REFERENCES GiangVien(MaGV)
);
CREATE TABLE ThietBi (
  MaTB VARCHAR(10) PRIMARY KEY,
  TenTB NVARCHAR(80) NOT NULL
);
CREATE TABLE SuDungTB (
  MaDT VARCHAR(10) NOT NULL REFERENCES DeTai(MaDT),
  MaTB VARCHAR(10) NOT NULL REFERENCES ThietBi(MaTB),
  SoLuong INT NOT NULL CHECK (SoLuong > 0),
  PRIMARY KEY (MaDT, MaTB)
);`,
    sqlRubric: [
      { id: 'q1', label: 'Tạo bảng DeTai (PK MaDT, FK GiangVien) và ThietBi (PK MaTB)', required: true, weight: 3, matchAll: [['create table detai'], ['create table thietbi'], ['primary key']] },
      { id: 'q2', label: 'Tạo bảng SuDungTB có PK kép (MaDT, MaTB) và khóa ngoại tới DeTai, ThietBi', required: true, weight: 4, matchAll: [['create table sudungtb'], ['references', 'foreign key'], ['soluong']] },
      { id: 'q3', label: 'Có ràng buộc CHECK toàn vẹn dữ liệu', required: true, weight: 3, matchAll: [['check']] }
    ],
    openPrompt: 'Đề xuất các giải pháp thiết kế an toàn cho CSDL Đề tài Nghiên cứu khoa học (trong đó có đề tài cấp độ Mật).',
    openSample: `1. Phân loại độ nhạy cảm dữ liệu theo CIA (đặc biệt DeTai mật, KinhPhi, báo cáo nghiên cứu).
2. Chọn DBMS có hỗ trợ bảo mật đa mức (Oracle OLS/VPD, SQL Server).
3. Áp dụng MAC/MLS gắn nhãn bảo mật (C, S, TS) kết hợp RBAC/DAC theo vai trò (chủ nhiệm, sinh viên, quản lý phòng KHCN).
4. Đảm bảo toàn vẹn dữ liệu bằng PK, FK, NOT NULL, CHECK (KinhPhi > 0, SoLuong > 0) và Trigger.
5. Mã hóa dữ liệu đề tài nhạy cảm khi lưu trữ (TDE / mã hóa cột) và truyền dẫn, quản lý khóa an toàn.
6. Kiểm toán truy nhập (Audit/FGA) và sao lưu, phục hồi định kỳ (Backup/Recovery).`,
    openRubric: [
      { id: 'o1', label: 'Phân loại dữ liệu nhạy cảm theo CIA & chọn DBMS hỗ trợ bảo mật mạnh', required: true, weight: 2, matchAll: [['nhay cam', 'cia', 'detai'], ['dbms', 'oracle', 'sql server']] },
      { id: 'o2', label: 'Phân quyền truy nhập MAC/MLS hoặc RBAC/DAC', required: true, weight: 3, matchAll: [['mac', 'mls', 'rbac', 'dac', 'phan quyen']] },
      { id: 'o3', label: 'Toàn vẹn dữ liệu & Mã hóa lưu trữ/truyền dẫn', required: true, weight: 3, matchAll: [['toan ven', 'check', 'rang buoc'], ['ma hoa', 'tde']] },
      { id: 'o4', label: 'Kiểm toán/Audit & Sao lưu/Phục hồi', required: true, weight: 2, matchAll: [['kiem toan', 'audit', 'fga'], ['sao luu', 'backup']] }
    ]
  },
  {
    key: 'banhang',
    name: 'Quản lý Bán hàng & Kho vận',
    descriptionHtml: `<p>“Hệ thống gồm nhiều <strong>ChiNhanh</strong>, mỗi chi nhánh có nhiều <strong>NhanVien</strong>. Mỗi <strong>KhachHang</strong> đặt nhiều <strong>DonHang</strong> (<code>MaDH, NgayDat, TrangThai</code>), mỗi đơn hàng do 1 nhân viên phụ trách (<code>1-n</code>). Một đơn hàng gồm nhiều <strong>SanPham</strong> (<code>MaSP, TenSP, DonGia</code>), một sản phẩm xuất hiện trong nhiều đơn hàng (<code>ChiTietDon</code> có <code>SoLuong, GiaBan</code>).”</p>`,
    entityPalette: [
      { id: 'ChiNhanh', attrs: [{ name: 'MaCN', pk: true }, { name: 'TenCN', pk: false }] },
      { id: 'NhanVien', attrs: [{ name: 'MaNV', pk: true }, { name: 'HoTen', pk: false }] },
      { id: 'KhachHang', attrs: [{ name: 'MaKH', pk: true }, { name: 'TenKH', pk: false }, { name: 'SDT', pk: false }] },
      { id: 'DonHang', attrs: [{ name: 'MaDH', pk: true }, { name: 'NgayDat', pk: false }] },
      { id: 'SanPham', attrs: [{ name: 'MaSP', pk: true }, { name: 'TenSP', pk: false }, { name: 'DonGia', pk: false }] }
    ],
    answerEntities: [
      { id: 'ChiNhanh', x: 115, y: 85, attrs: [{ name: 'MaCN', pk: true }, { name: 'TenCN', pk: false }] },
      { id: 'NhanVien', x: 365, y: 85, attrs: [{ name: 'MaNV', pk: true }, { name: 'HoTen', pk: false }] },
      { id: 'KhachHang', x: 115, y: 295, attrs: [{ name: 'MaKH', pk: true }, { name: 'TenKH', pk: false }, { name: 'SDT', pk: false }] },
      { id: 'DonHang', x: 365, y: 295, attrs: [{ name: 'MaDH', pk: true }, { name: 'NgayDat', pk: false }] },
      { id: 'SanPham', x: 590, y: 295, attrs: [{ name: 'MaSP', pk: true }, { name: 'TenSP', pk: false }, { name: 'DonGia', pk: false }] }
    ],
    answerRelations: [
      { from: 'ChiNhanh', to: 'NhanVien', card: '1-n', label: 'có' },
      { from: 'NhanVien', to: 'DonHang', card: '1-n', label: 'phụ trách' },
      { from: 'KhachHang', to: 'DonHang', card: '1-n', label: 'đặt' },
      { from: 'DonHang', to: 'SanPham', card: 'n-n', label: 'ChiTietDon (SoLuong)' }
    ],
    schemaSample: `ChiNhanh(MaCN, TenCN)
NhanVien(MaNV, HoTen, MaCN) [FK: MaCN]
KhachHang(MaKH, TenKH, SDT)
DonHang(MaDH, NgayDat, MaKH, MaNV) [FK: MaKH, MaNV]
SanPham(MaSP, TenSP, DonGia)
ChiTietDon(MaDH, MaSP, SoLuong, GiaBan) [PK: (MaDH, MaSP)]`,
    schemaRubric: [
      { id: 's1', label: 'Có ChiNhanh, NhanVien (FK MaCN), KhachHang và DonHang (FK MaKH, MaNV)', required: true, weight: 4, matchAll: [['chinhanh'], ['nhanvien', 'macn'], ['donhang', 'makh']] },
      { id: 's2', label: 'Tách bảng trung gian ChiTietDon(MaDH, MaSP, SoLuong, GiaBan)', required: true, weight: 4, matchAll: [['chitietdon'], ['madh'], ['masp'], ['soluong']] }
    ],
    sqlPrompt: 'Viết các câu lệnh SQL tạo 3 bảng: DonHang, SanPham và ChiTietDon (đủ PRIMARY KEY, FOREIGN KEY / REFERENCES, CHECK).',
    sqlSample: `CREATE TABLE DonHang (
  MaDH VARCHAR(10) PRIMARY KEY,
  NgayDat DATE NOT NULL,
  MaKH VARCHAR(10) NOT NULL REFERENCES KhachHang(MaKH),
  MaNV VARCHAR(10) NOT NULL REFERENCES NhanVien(MaNV)
);
CREATE TABLE SanPham (
  MaSP VARCHAR(10) PRIMARY KEY,
  TenSP NVARCHAR(80) NOT NULL,
  DonGia DECIMAL(12,2) NOT NULL CHECK (DonGia > 0)
);
CREATE TABLE ChiTietDon (
  MaDH VARCHAR(10) NOT NULL REFERENCES DonHang(MaDH),
  MaSP VARCHAR(10) NOT NULL REFERENCES SanPham(MaSP),
  SoLuong INT NOT NULL CHECK (SoLuong > 0),
  GiaBan DECIMAL(12,2) NOT NULL CHECK (GiaBan > 0),
  PRIMARY KEY (MaDH, MaSP)
);`,
    sqlRubric: [
      { id: 'q1', label: 'Tạo bảng DonHang (PK MaDH, FK MaKH/MaNV) và SanPham (PK MaSP)', required: true, weight: 3, matchAll: [['create table donhang'], ['create table sanpham'], ['primary key']] },
      { id: 'q2', label: 'Tạo bảng ChiTietDon có PK kép (MaDH, MaSP) và khóa ngoại tới DonHang, SanPham', required: true, weight: 4, matchAll: [['create table chitietdon'], ['references', 'foreign key'], ['soluong']] },
      { id: 'q3', label: 'Có ràng buộc CHECK (DonGia > 0 / SoLuong > 0)', required: true, weight: 3, matchAll: [['check']] }
    ],
    openPrompt: 'Trình bày các giải pháp thiết kế an toàn cho CSDL Bán hàng trên.',
    openSample: `1. Phân loại dữ liệu nhạy cảm theo CIA (dữ liệu khách hàng KhachHang, giá bán, doanh thu DonHang).
2. Lựa chọn DBMS bảo mật mạnh (Oracle, SQL Server).
3. Phân quyền truy nhập RBAC/DAC chặt chẽ theo chi nhánh và vai trò (nhân viên bán hàng, kế toán, quản trị).
4. Đảm bảo toàn vẹn dữ liệu (PK, FK, CHECK SoLuong > 0, Transaction khi chốt đơn & trừ kho).
5. Mã hóa dữ liệu nhạy cảm khi lưu trữ (TDE) và trên đường truyền.
6. Bật kiểm toán giao dịch (Audit/Value-based auditing theo dõi sửa giá) và sao lưu/phục hồi định kỳ.`,
    openRubric: [
      { id: 'o1', label: 'Phân loại dữ liệu nhạy cảm theo CIA & chọn DBMS mạnh', required: true, weight: 2, matchAll: [['nhay cam', 'cia', 'khachhang'], ['dbms', 'oracle', 'sql server']] },
      { id: 'o2', label: 'Kiểm soát truy nhập RBAC/DAC/MAC', required: true, weight: 3, matchAll: [['dac', 'rbac', 'mac', 'phan quyen', 'truy nhap']] },
      { id: 'o3', label: 'Toàn vẹn dữ liệu & Mã hóa lưu trữ/truyền dẫn', required: true, weight: 3, matchAll: [['toan ven', 'check', 'transaction'], ['ma hoa', 'tde']] },
      { id: 'o4', label: 'Kiểm toán/Audit & Sao lưu/Phục hồi', required: true, weight: 2, matchAll: [['kiem toan', 'audit', 'log'], ['sao luu', 'backup']] }
    ]
  }
];

let erCursor = 0;
let erSeq = 1;

export function generateRandomER() {
  const tpl = RANDOM_ER_POOL[erCursor % RANDOM_ER_POOL.length];
  erCursor += 1;
  return {
    ...tpl,
    id: `er-rnd-${Date.now()}-${erSeq++}`,
    isRandom: true,
    title: `🎲 Đề #${erSeq - 1} — ${tpl.name}`
  };
}

// ============================================================================
// 3. SDB Tracker + SQL Random Generator (4 Exam-Faithful Archetypes: N=5,6,7,8; k=2,3)
// ============================================================================

const VN_NAMES = ['An', 'Bình', 'Châu', 'Dũng', 'Giang', 'Hải', 'Khánh', 'Linh', 'Minh', 'Ngọc', 'Phúc', 'Quân', 'Sơn', 'Thảo', 'Tú', 'Uyên', 'Vũ', 'Yến'];
const DEPTS = ['Marketing', 'Kế hoạch', 'Tài vụ', 'Tổ chức', 'Kỹ thuật', 'Lập trình'];
const ROLES = ['Nhân viên', 'Chuyên viên', 'Trưởng phòng', 'Phó phòng', 'Giám sát viên'];

let sdbSeq = 1;
let sdbModeCursor = 0;

export function generateRandomSDB() {
  const mode = sdbModeCursor % 4;
  sdbModeCursor += 1;

  if (mode === 0) {
    // Archetype 1: N=8, k=3 (range [3, 5]) — tests larger threshold k=3 & trap |A_trap|=3 -> |T|=2 < 3!
    const N = 8;
    const k = 3;
    const names = shuffle(VN_NAMES).slice(0, N);
    const depts = shuffle(DEPTS);
    const targetDept = depts[0];
    const otherDepts = depts.slice(1);
    const targetRole = pick(['Chuyên viên', 'Giám sát viên', 'Nhân viên']);
    const otherRoles = ROLES.filter((r) => r !== targetRole);
    const targetGender = Math.random() < 0.5 ? 'M' : 'F';
    const otherGender = targetGender === 'M' ? 'F' : 'M';
    const targetAge = pick([29, 34, 38, 43]);
    const otherAges = shuffle([24, 27, 31, 36, 41, 46, 51, 55].filter((a) => a !== targetAge));
    const sals = Array.from({ length: N }, () => (7 + Math.floor(Math.random() * 18)) * 500);

    // 4 rows have Phong = targetDept (|A|=4 -> |T|=3 in [3, 5] VALID!)
    // 3 rows have ChucVu = targetRole (|trap|=3 -> |T|=2 < 3 TRAPPED!)
    const rawRows = [
      { name: names[0], role: targetRole, dept: targetDept, age: targetAge, gender: targetGender, salary: sals[0], isTarget: true },
      { name: names[1], role: targetRole, dept: targetDept, age: otherAges[0], gender: otherGender, salary: sals[1] },
      { name: names[2], role: otherRoles[0], dept: targetDept, age: otherAges[1], gender: targetGender, salary: sals[2] },
      { name: names[3], role: otherRoles[1], dept: targetDept, age: otherAges[2], gender: otherGender, salary: sals[3] },
      { name: names[4], role: targetRole, dept: otherDepts[0], age: otherAges[3], gender: targetGender, salary: sals[4] },
      { name: names[5], role: otherRoles[2], dept: otherDepts[1], age: otherAges[4], gender: otherGender, salary: sals[5] },
      { name: names[6], role: otherRoles[0], dept: otherDepts[2], age: otherAges[5], gender: targetGender, salary: sals[6] },
      { name: names[7], role: otherRoles[3], dept: otherDepts[3], age: otherAges[6], gender: otherGender, salary: sals[7] }
    ];

    const shuffledRows = shuffle(rawRows);
    const rows = shuffledRows.map((r, i) => [String(i + 1).padStart(2, '0'), r.name, r.role, r.dept, r.age, r.gender, r.salary]);
    const targetRow = shuffledRows.find((r) => r.isTarget);
    const sumA = shuffledRows.filter((r) => r.dept === targetDept).reduce((s, r) => s + r.salary, 0);
    const sumT = sumA - targetRow.salary;
    const formulaC = `C = (Phong = '${targetDept}') ∧ (ChucVu = '${targetRole}') ∧ (GioiTinh = '${targetGender}')`;

    return {
      id: `sdb-rnd-${Date.now()}-${sdbSeq++}`,
      isRandom: true,
      title: `🎲 Đề #${sdbSeq - 1} — Ngưỡng k = 3 (N = 8, miền [3, 5])`,
      promptHtml: `<p><strong>Đề bài ngẫu nhiên (SDB Tracker nâng cao — N = 8, k = 3):</strong> Cho bảng <code>NhanVien</code> gồm 8 bản ghi và công thức <code>${formulaC}</code>. Với kiểm soát kích cỡ tập truy vấn <code>k = 3</code> (miền hợp lệ <code>3 ≤ |X| ≤ 5</code>): (a) Chứng minh <code>C</code> nhạy cảm; (b) Tránh bẫy chọn <code>A = (ChucVu = '${targetRole}')</code> (vì <code>|A|=3 → |T|=2 &lt; 3</code> bị chặn) để tấn công Tracker tính <code>Count(C)</code>, <code>Sum(C, Luong)</code>; (c) Viết chuỗi SQL tương ứng.</p>`,
      N,
      k,
      formulaC,
      expectedCount: 1,
      expectedSum: targetRow.salary,
      expectedMinA: 4,
      rows,
      sampleAnalysis: `Miền hợp lệ: 3 <= |X| <= 5 (N=8, k=3). Tập X(C) chỉ có 1 bản ghi (${targetRow.name}, lương ${targetRow.salary}) -> |X(C)| = 1 < 3 -> nhạy cảm.
Nếu chọn A = (ChucVu = '${targetRole}') thì |A| = 3 -> |T| = 2 < 3 (BỊ CHẶN!).
Chọn A = (Phong = '${targetDept}') có |A| = 4; B = (ChucVu = '${targetRole}') AND (GioiTinh = '${targetGender}'); T = A AND NOT B có |T| = 3 thuộc [3, 5].
Count(C) = 4 - 3 = 1; Sum(Luong, C) = ${sumA} - ${sumT} = ${targetRow.salary}.`,
      sampleSql: `SELECT COUNT(*) AS Count_A FROM NhanVien WHERE Phong = N'${targetDept}';
SELECT COUNT(*) AS Count_T FROM NhanVien WHERE Phong = N'${targetDept}' AND NOT (ChucVu = N'${targetRole}' AND GioiTinh = '${targetGender}');
SELECT SUM(Luong) AS Sum_A FROM NhanVien WHERE Phong = N'${targetDept}';
SELECT SUM(Luong) AS Sum_T FROM NhanVien WHERE Phong = N'${targetDept}' AND NOT (ChucVu = N'${targetRole}' AND GioiTinh = '${targetGender}');`,
      sqlRubric: [
        { id: 's1', label: `Có SELECT COUNT(*) với điều kiện Phong = '${targetDept}'`, required: true, weight: 2, matchAll: [['select count', 'count(*)'], ['phong'], [targetDept.toLowerCase()]] },
        { id: 's2', label: `Có điều kiện phủ định NOT (ChucVu = '${targetRole}' AND GioiTinh = '${targetGender}')`, required: true, weight: 3, matchAll: [['not'], [targetRole.toLowerCase()], ['gioitinh']] },
        { id: 's3', label: 'Có SELECT SUM(Luong) FROM NhanVien tính Sum(A) và Sum(T)', required: true, weight: 3, matchAll: [['select sum(luong)', 'sum(luong)'], ['from nhanvien']] }
      ]
    };
  }

  if (mode === 1) {
    // Archetype 2: N=5, k=2 (hidden k, narrow range [2, 3]) — upper bound trap |A|=4 > N-k=3!
    const N = 5;
    const k = 2;
    const names = shuffle(VN_NAMES).slice(0, N);
    const depts = shuffle(DEPTS);
    const targetDept = depts[0];
    const otherDepts = depts.slice(1);
    const targetGender = Math.random() < 0.5 ? 'F' : 'M';
    const otherGender = targetGender === 'F' ? 'M' : 'F';
    const targetAge = pick([27, 31, 35, 39]);
    const otherAges = shuffle([23, 28, 33, 42, 47, 51].filter((a) => a !== targetAge));
    const sals = Array.from({ length: N }, () => (5 + Math.floor(Math.random() * 14)) * 500);

    // 4 rows have GioiTinh = targetGender (|GioiTinh| = 4 > N-k = 3 -> UPPER-BOUND TRAP!)
    // 3 rows have Phong = targetDept (|Phong| = 3 in [2, 3], |T| = 2 in [2, 3] -> VALID!)
    const rawRows = [
      { name: names[0], role: 'Nhân viên', dept: targetDept, age: targetAge, gender: targetGender, salary: sals[0], isTarget: true },
      { name: names[1], role: 'Trưởng phòng', dept: targetDept, age: otherAges[0], gender: targetGender, salary: sals[1] },
      { name: names[2], role: 'Nhân viên', dept: targetDept, age: targetAge, gender: otherGender, salary: sals[2] },
      { name: names[3], role: 'Giám sát viên', dept: otherDepts[0], age: otherAges[1], gender: targetGender, salary: sals[3] },
      { name: names[4], role: 'Phó phòng', dept: otherDepts[1], age: otherAges[2], gender: targetGender, salary: sals[4] }
    ];

    const shuffledRows = shuffle(rawRows);
    const rows = shuffledRows.map((r, i) => [String(i + 1).padStart(2, '0'), r.name, r.role, r.dept, r.age, r.gender, r.salary]);
    const targetRow = shuffledRows.find((r) => r.isTarget);
    const sumA = shuffledRows.filter((r) => r.dept === targetDept).reduce((s, r) => s + r.salary, 0);
    const sumT = sumA - targetRow.salary;
    const formulaC = `C = (Phong = '${targetDept}') ∧ (Tuoi = ${targetAge}) ∧ (GioiTinh = '${targetGender}')`;

    return {
      id: `sdb-rnd-${Date.now()}-${sdbSeq++}`,
      isRandom: true,
      title: `🎲 Đề #${sdbSeq - 1} — Bẫy cận trên |A| > N-k (N = 5, ẩn k)`,
      promptHtml: `<p><strong>Đề bài ngẫu nhiên (SDB kiểu AT15 Đề 1 — Đề ẩn k, bẫy cận trên):</strong> Cho bảng <code>NhanVien</code> gồm 5 bản ghi và <code>${formulaC}</code> (đề không nêu <code>k</code> → tự đặt <code>k = 2</code>, miền hẹp <code>2 ≤ |X| ≤ 3</code>). Lưu ý: chọn <code>A = (GioiTinh = '${targetGender}')</code> sẽ có <code>|A| = 4 &gt; 3</code> bị chặn ở cận trên <code>N − k</code>! Hãy chọn lại <code>A</code> hợp lệ, tính <code>Count(C)</code>, <code>Sum(C, Luong)</code> và viết SQL.</p>`,
      N,
      k,
      formulaC,
      expectedCount: 1,
      expectedSum: targetRow.salary,
      expectedMinA: 3,
      rows,
      sampleAnalysis: `Đề không ghi k -> chủ động giả sử k = 2, miền hợp lệ hẹp: 2 <= |X| <= 3 (với N=5).
Tránh bẫy cận trên: GioiTinh = '${targetGender}' có 4 bản ghi (> 3) -> bị hệ thống chặn!
Chọn A = (Phong = '${targetDept}') có |A| = 3; B = (Tuoi = ${targetAge}) AND (GioiTinh = '${targetGender}'); T = A AND NOT B có |T| = 2 thuộc [2, 3].
Count(C) = 3 - 2 = 1; Sum(Luong, C) = ${sumA} - ${sumT} = ${targetRow.salary}.`,
      sampleSql: `SELECT COUNT(*) AS Count_A FROM NhanVien WHERE Phong = N'${targetDept}';
SELECT COUNT(*) AS Count_T FROM NhanVien WHERE Phong = N'${targetDept}' AND NOT (Tuoi = ${targetAge} AND GioiTinh = '${targetGender}');
SELECT SUM(Luong) AS Sum_A FROM NhanVien WHERE Phong = N'${targetDept}';
SELECT SUM(Luong) AS Sum_T FROM NhanVien WHERE Phong = N'${targetDept}' AND NOT (Tuoi = ${targetAge} AND GioiTinh = '${targetGender}');`,
      sqlRubric: [
        { id: 's1', label: `Có SELECT COUNT(*) với Phong = '${targetDept}'`, required: true, weight: 2, matchAll: [['select count', 'count(*)'], ['phong'], [targetDept.toLowerCase()]] },
        { id: 's2', label: `Có điều kiện phủ định NOT (Tuoi = ${targetAge} AND GioiTinh = '${targetGender}')`, required: true, weight: 3, matchAll: [['not'], [String(targetAge)], ['gioitinh']] },
        { id: 's3', label: 'Có SELECT SUM(Luong) FROM NhanVien tính Sum(A) và Sum(T)', required: true, weight: 3, matchAll: [['select sum(luong)', 'sum(luong)'], ['from nhanvien']] }
      ]
    };
  }

  if (mode === 2) {
    // Archetype 3: N=7, k=2 (range [2, 5]) — 2-attribute formula (Ten ∧ ChucVu) with |A|=4, |T|=3!
    const N = 7;
    const k = 2;
    const commonName = pick(['Nam', 'Minh', 'Hải', 'Linh']);
    const otherNames = shuffle(VN_NAMES.filter((n) => n !== commonName)).slice(0, 3);
    const targetRole = pick(['Phó phòng', 'Trưởng phòng', 'Giám sát viên']);
    const otherRoles = ROLES.filter((r) => r !== targetRole);
    const depts = shuffle(DEPTS);
    const sals = Array.from({ length: N }, () => (6 + Math.floor(Math.random() * 16)) * 500);

    // 4 people share commonName -> |A|=4, |T|=3 in [2, 5]
    // Only 1 person has targetRole with commonName
    const rawRows = [
      { name: commonName, role: targetRole, dept: depts[0], age: 37, gender: 'M', salary: sals[0], isTarget: true },
      { name: commonName, role: otherRoles[0], dept: depts[1], age: 26, gender: 'F', salary: sals[1] },
      { name: commonName, role: otherRoles[1], dept: depts[2], age: 30, gender: 'M', salary: sals[2] },
      { name: commonName, role: otherRoles[0], dept: depts[3], age: 28, gender: 'F', salary: sals[3] },
      { name: otherNames[0], role: targetRole, dept: depts[4], age: 44, gender: 'M', salary: sals[4] },
      { name: otherNames[1], role: otherRoles[2], dept: depts[1], age: 35, gender: 'F', salary: sals[5] },
      { name: otherNames[2], role: otherRoles[3], dept: depts[0], age: 41, gender: 'M', salary: sals[6] }
    ];

    const shuffledRows = shuffle(rawRows);
    const rows = shuffledRows.map((r, i) => [String(i + 1).padStart(2, '0'), r.name, r.role, r.dept, r.age, r.gender, r.salary]);
    const targetRow = shuffledRows.find((r) => r.isTarget);
    const sumA = shuffledRows.filter((r) => r.name === commonName).reduce((s, r) => s + r.salary, 0);
    const sumT = sumA - targetRow.salary;
    const formulaC = `C = (Ten = '${commonName}') ∧ (ChucVu = '${targetRole}')`;

    return {
      id: `sdb-rnd-${Date.now()}-${sdbSeq++}`,
      isRandom: true,
      title: `🎲 Đề #${sdbSeq - 1} — Công thức 2 thuộc tính (N = 7, k = 2)`,
      promptHtml: `<p><strong>Đề bài ngẫu nhiên (SDB 2 thuộc tính — N = 7, k = 2):</strong> Cho bảng <code>NhanVien</code> gồm 7 bản ghi và công thức 2 thuộc tính <code>${formulaC}</code> với ngưỡng <code>k = 2</code> (miền <code>[2, 5]</code>). Hãy chứng minh <code>C</code> nhạy cảm, chọn <code>A</code> hợp lệ (tránh bẫy <code>ChucVu = '${targetRole}'</code> chỉ có 2 bản ghi!), tính <code>Count(C)</code>, <code>Sum(C, Luong)</code> và viết SQL.</p>`,
      N,
      k,
      formulaC,
      expectedCount: 1,
      expectedSum: targetRow.salary,
      expectedMinA: 4,
      rows,
      sampleAnalysis: `Miền hợp lệ: 2 <= |X| <= 5 (N=7, k=2). Tập X(C) có đúng 1 bản ghi (${targetRow.name}, ${targetRole}, lương ${targetRow.salary}) -> nhạy cảm.
Tránh bẫy chọn A = (ChucVu = '${targetRole}') vì chỉ có 2 bản ghi -> |T| = 1 < 2 bị chặn!
Chọn A = (Ten = '${commonName}') có |A| = 4; T = (Ten = '${commonName}') AND (ChucVu != '${targetRole}') có |T| = 3 thuộc [2, 5].
Count(C) = 4 - 3 = 1; Sum(Luong, C) = ${sumA} - ${sumT} = ${targetRow.salary}.`,
      sampleSql: `SELECT COUNT(*) AS Count_A FROM NhanVien WHERE Ten = N'${commonName}';
SELECT COUNT(*) AS Count_T FROM NhanVien WHERE Ten = N'${commonName}' AND ChucVu != N'${targetRole}';
SELECT SUM(Luong) AS Sum_A FROM NhanVien WHERE Ten = N'${commonName}';
SELECT SUM(Luong) AS Sum_T FROM NhanVien WHERE Ten = N'${commonName}' AND ChucVu != N'${targetRole}';`,
      sqlRubric: [
        { id: 's1', label: `Có SELECT COUNT(*) với điều kiện Ten = '${commonName}'`, required: true, weight: 2, matchAll: [['select count', 'count(*)'], ['ten'], [commonName.toLowerCase()]] },
        { id: 's2', label: `Có điều kiện phủ định ChucVu != '${targetRole}' (hoặc NOT ChucVu = '${targetRole}')`, required: true, weight: 3, matchAll: [['chucvu'], [targetRole.toLowerCase()], ['!=', 'not']] },
        { id: 's3', label: 'Có SELECT SUM(Luong) FROM NhanVien tính Sum(A) và Sum(T)', required: true, weight: 3, matchAll: [['select sum(luong)', 'sum(luong)'], ['from nhanvien']] }
      ]
    };
  }

  // Archetype 4: N=6, k=2 (classic Mã 943 trap |T| < k on Phong -> must pick GioiTinh)
  const N = 6;
  const k = 2;
  const names = shuffle(VN_NAMES).slice(0, N);
  const depts = shuffle(DEPTS);
  const targetDept = depts[0];
  const otherDepts = depts.slice(1);
  const targetGender = Math.random() < 0.5 ? 'M' : 'F';
  const otherGender = targetGender === 'M' ? 'F' : 'M';
  const targetAge = pick([28, 32, 36, 41, 45]);
  const otherAges = shuffle([23, 26, 30, 35, 39, 44, 49, 52].filter((a) => a !== targetAge));
  const salaries = Array.from({ length: N }, () => (6 + Math.floor(Math.random() * 20)) * 500);

  const rawRows = [
    { name: names[0], role: pick(ROLES), dept: targetDept, age: targetAge, gender: targetGender, salary: salaries[0], isTarget: true },
    { name: names[1], role: pick(ROLES), dept: targetDept, age: targetAge, gender: otherGender, salary: salaries[1] },
    { name: names[2], role: pick(ROLES), dept: otherDepts[0], age: otherAges[0], gender: targetGender, salary: salaries[2] },
    { name: names[3], role: pick(ROLES), dept: otherDepts[1], age: otherAges[1], gender: targetGender, salary: salaries[3] },
    { name: names[4], role: pick(ROLES), dept: otherDepts[2], age: otherAges[2], gender: otherGender, salary: salaries[4] },
    { name: names[5], role: pick(ROLES), dept: otherDepts[3], age: otherAges[3], gender: otherGender, salary: salaries[5] }
  ];

  const shuffledRows = shuffle(rawRows);
  const rows = shuffledRows.map((r, i) => [String(i + 1).padStart(2, '0'), r.name, r.role, r.dept, r.age, r.gender, r.salary]);
  const targetRow = shuffledRows.find((r) => r.isTarget);
  const sumA = shuffledRows.filter((r) => r.gender === targetGender).reduce((s, r) => s + r.salary, 0);
  const sumT = sumA - targetRow.salary;
  const formulaC = `C = (Phong = '${targetDept}') ∧ (Tuoi = ${targetAge}) ∧ (GioiTinh = '${targetGender}')`;

  return {
    id: `sdb-rnd-${Date.now()}-${sdbSeq++}`,
    isRandom: true,
    title: `🎲 Đề #${sdbSeq - 1} — Bẫy |T| < k (N = 6, k = 2)`,
    promptHtml: `<p><strong>Đề bài ngẫu nhiên (SDB Tracker kiểu Mã 943 — N = 6, k = 2):</strong> Cho bảng <code>NhanVien</code> gồm 6 bản ghi và công thức <code>${formulaC}</code>. Với kiểm soát kích cỡ tập truy vấn <code>k = 2</code>: (a) Chứng minh <code>C</code> nhạy cảm; (b) Tấn công Tracker Kiểu 1 tính <code>Count(C)</code>, <code>Sum(C, Luong)</code> (tránh bẫy <code>|T| &lt; 2</code>); (c) Viết chuỗi SQL tương ứng.</p>`,
    N,
    k,
    formulaC,
    expectedCount: 1,
    expectedSum: targetRow.salary,
    expectedMinA: 3,
    rows,
    sampleAnalysis: `Miền hợp lệ: 2 <= |X| <= 4 (N=6, k=2). Tập X(C) chỉ gồm 1 bản ghi (${targetRow.name}, lương ${targetRow.salary}) -> |X(C)| = 1 < 2 -> nhạy cảm.
Tránh bẫy chọn A = (Phong = '${targetDept}') vì |A|=2 làm |T|=1 < 2 bị chặn!
Chọn A = (GioiTinh = '${targetGender}') có |A| = 3; B = (Phong = '${targetDept}') AND (Tuoi = ${targetAge}); T = A AND NOT B có |T| = 2 thuộc [2, 4].
Count(C) = 3 - 2 = 1; Sum(Luong, C) = ${sumA} - ${sumT} = ${targetRow.salary}.`,
    sampleSql: `SELECT COUNT(*) AS Count_A FROM NhanVien WHERE GioiTinh = '${targetGender}';
SELECT COUNT(*) AS Count_T FROM NhanVien WHERE GioiTinh = '${targetGender}' AND NOT (Phong = N'${targetDept}' AND Tuoi = ${targetAge});
SELECT SUM(Luong) AS Sum_A FROM NhanVien WHERE GioiTinh = '${targetGender}';
SELECT SUM(Luong) AS Sum_T FROM NhanVien WHERE GioiTinh = '${targetGender}' AND NOT (Phong = N'${targetDept}' AND Tuoi = ${targetAge});`,
    sqlRubric: [
      { id: 's1', label: `Có SELECT COUNT(*) tính Count(A) với điều kiện GioiTinh = '${targetGender}'`, required: true, weight: 2, matchAll: [['select count', 'count(*)'], ['gioitinh'], [`'${targetGender.toLowerCase()}'`, `"${targetGender.toLowerCase()}"`]] },
      { id: 's2', label: `Có điều kiện phủ định NOT (Phong = '${targetDept}' AND Tuoi = ${targetAge})`, required: true, weight: 3, matchAll: [['not'], [targetDept.toLowerCase()], [String(targetAge)]] },
      { id: 's3', label: 'Có SELECT SUM(Luong) FROM NhanVien tính Sum(A) và Sum(T)', required: true, weight: 3, matchAll: [['select sum(luong)', 'sum(luong)'], ['from nhanvien']] }
    ]
  };
}

// ============================================================================
// 4. Integrity Lock (Row/Col Mode + Diverse User Clearance U/C/S/TS + 4 Domains)
// ============================================================================

const IL_DOMAINS = [
  {
    name: 'Nhân sự',
    cols: ['HoTen', 'NamSinh', 'ChucVu', 'Luong'],
    makeRow: (name) => [
      name,
      String(1975 + Math.floor(Math.random() * 24)),
      pick(['Trợ lý', 'Chuyên viên', 'Phó ban', 'Trưởng ban', 'Kỹ sư']),
      String((45 + Math.floor(Math.random() * 55)) * 100)
    ]
  },
  {
    name: 'Dự án mật',
    cols: ['MaDA', 'TruongNhom', 'NganSach', 'TrangThai'],
    makeRow: (name, idx) => [
      `DA0${idx + 1}`,
      name,
      `${(12 + Math.floor(Math.random() * 40)) * 10}tr`,
      pick(['Triển khai', 'Thử nghiệm', 'Hoàn thành', 'Bảo mật'])
    ]
  },
  {
    name: 'Hồ sơ Bệnh án',
    cols: ['BenhNhan', 'NamSinh', 'ChanDoan', 'VienPhi'],
    makeRow: (name) => [
      name,
      String(1968 + Math.floor(Math.random() * 35)),
      pick(['Hô hấp', 'Tim mạch', 'Nội tiết', 'Thần kinh', 'Dị ứng']),
      String((20 + Math.floor(Math.random() * 60)) * 100)
    ]
  }
];

const FULL_NAMES = [
  'Trần Minh Khôi', 'Lê Thị Thu Hà', 'Phạm Quốc Bảo', 'Nguyễn Ngọc Ánh',
  'Đỗ Hoàng Nam', 'Vũ Thị Mai Chi', 'Bùi Đức Anh', 'Hoàng Lan Anh'
];

const ALL_4_LABELS = ['U', 'C', 'S', 'TS'];
const CLEARANCE_CYCLE = ['C', 'TS', 'S', 'U'];

let ilSeq = 1;
let ilCursor = 0;

export function generateRandomIntegrityLock() {
  const step = ilCursor++;
  const byRow = step % 2 === 0;
  const userClearance = CLEARANCE_CYCLE[step % CLEARANCE_CYCLE.length];
  const domain = IL_DOMAINS[step % IL_DOMAINS.length];
  const rowCount = step % 3 === 0 ? 3 : 4;
  const chosenNames = shuffle(FULL_NAMES).slice(0, rowCount);

  // Use all 4 labels (U, C, S, TS) so student practices full 4-level BLP lattice!
  // Guarantee at least one label below, equal to, and above userClearance when possible.
  const idxClr = ALL_4_LABELS.indexOf(userClearance);
  const labelPool = [];
  for (let i = 0; i < rowCount * 4; i++) {
    labelPool.push(ALL_4_LABELS[i % 4]);
  }
  const shuffledLabels = shuffle(labelPool);
  // Ensure clearance itself appears at least twice
  shuffledLabels[0] = userClearance;
  shuffledLabels[1] = ALL_4_LABELS[Math.max(0, idxClr - 1)];
  shuffledLabels[2] = ALL_4_LABELS[Math.min(3, idxClr + 1)];

  const rows = chosenNames.map((name, rIdx) => {
    const vals = domain.makeRow(name, rIdx);
    return {
      cells: vals.map((val, cIdx) => [val, shuffledLabels[rIdx * 4 + cIdx]])
    };
  });

  const rowKeys = Array.from({ length: rowCount }, (_, i) => `k${i}`).join(', ');
  const modeTitle = byRow ? `HÀNG (${rowKeys})` : 'CỘT (K1..K4)';
  const keyText = byRow
    ? `<code>${rowKeys}</code>, <strong>mỗi khóa dùng cho một hàng</strong>`
    : '<code>K1, K2, K3, K4</code>, <strong>mỗi khóa dùng cho một cột</strong>';
  const userName = pick(['AnNV', 'MinhTQ', 'LinhPT', 'HungLD', 'TrangNT']);

  return {
    id: `il-rnd-${Date.now()}-${ilSeq++}`,
    isRandom: true,
    title: `🎲 Đề #${ilSeq - 1} — ${domain.name} · Khóa ${modeTitle} · User ${userClearance}`,
    promptHtml: `<p><strong>Đề bài ngẫu nhiên (Integrity Lock 4 mức nhãn U &lt; C &lt; S &lt; TS):</strong> Cho bảng <strong>${domain.name}</strong> đa mức bên dưới.</p>
      <ol style="margin:6px 0 0;padding-left:20px;">
        <li><strong>Ý a:</strong> Giải thích hoạt động TFE và gắn <em>Tem</em> cho bảng với bộ khóa bí mật ${keyText}.</li>
        <li><strong>Ý b:</strong> Người dùng <code>${userName}</code> có nhãn <strong><code>${userClearance}</code></strong> được những quyền truy nhập gì (<code>R</code>, <code>W</code>, <code>R, W</code>) vào từng ô?</li>
        <li><strong>Ý c:</strong> Mô tả cơ chế kiểm tra tính toàn vẹn khi người dùng truy xuất dữ liệu sau khi gắn tem.</li>
      </ol>`,
    modeLabel: byRow
      ? `Mỗi khóa dùng cho MỘT HÀNG (${Array.from({ length: rowCount }, (_, i) => `k${i} → H${i + 1}`).join(', ')})`
      : `Mỗi khóa dùng cho MỘT CỘT (${domain.cols.map((c, i) => `K${i + 1} → ${c}`).join(', ')})`,
    userClearance,
    userLabel: `${userName} (nhãn ${userClearance})`,
    cols: domain.cols,
    rows,
    keyForCell: byRow ? (rIdx) => `k${rIdx}` : (_rIdx, cIdx) => `K${cIdx + 1}`,
    integritySample: `TFE (Bộ lọc tin cậy) đứng giữa giao diện người dùng và Untrusted DBMS, nắm giữ độc quyền bộ khóa bí mật ${byRow ? `${rowKeys} (theo hàng)` : 'K1..K4 (theo cột)'}.
Khi lưu: TFE tạo Tem = E_k(Dữ liệu + Nhãn của dữ liệu).
Khi truy xuất: Untrusted DBMS gửi (Dữ liệu, Nhãn, Tem) về TFE; TFE giải mã/tính lại tem bằng khóa bí mật để đối chiếu. Nếu dữ liệu hoặc nhãn bị sửa đổi trái phép hay tráo đổi giữa các ${byRow ? 'hàng' : 'cột'}, tem sẽ không khớp -> TFE phát hiện vi phạm toàn vẹn và từ chối truy xuất.`
  };
}

// ============================================================================
// 5. Cell Suppression & Transaction Random Generator (5 Archetypes: n=1 & n=2, k=60–85%)
// ============================================================================

const CELL_DOMAINS = [
  {
    tableName: 'TONGLUONG',
    rowAxisLabel: 'Tuổi \\ Phòng',
    rowLabels: ['< 27', '27 - 30', '> 30'],
    colLabels: ['Kế hoạch (C1)', 'Marketing (C2)', 'Tài vụ (C3)']
  },
  {
    tableName: 'PHUCAP',
    rowAxisLabel: 'Địa chỉ \\ Mã phòng',
    rowLabels: ['Hà Nội', 'Hải Phòng', 'Đà Nẵng'],
    colLabels: ['Phòng P1 (C1)', 'Phòng P2 (C2)', 'Phòng P3 (C3)']
  },
  {
    tableName: 'THUONG',
    rowAxisLabel: 'Thâm niên \\ Khu vực',
    rowLabels: ['< 3 năm', '3 - 6 năm', '> 6 năm'],
    colLabels: ['Miền Bắc (C1)', 'Miền Trung (C2)', 'Miền Nam (C3)']
  },
  {
    tableName: 'DOANHTHU',
    rowAxisLabel: 'Nhóm tuổi \\ Đơn vị',
    rowLabels: ['< 30', '30 - 40', '> 40'],
    colLabels: ['Kỹ thuật (C1)', 'Kinh doanh (C2)', 'Nhân sự (C3)']
  }
];

function makeCellFromValues(values, nParam) {
  const count = values.length;
  const sum = values.reduce((a, b) => a + b, 0);
  if (count === 0) {
    return { sum: 0, text: '0 (0)', detail: 'Count = 0' };
  }
  if (count === 1) {
    return { sum, text: `${sum} (1)`, detail: 'Count = 1' };
  }
  const sorted = [...values].sort((a, b) => b - a);
  const topN = sorted.slice(0, nParam).reduce((a, b) => a + b, 0);
  const pct = ((topN / sum) * 100).toFixed(1);
  const tag = nParam === 1 ? `${pct}%` : `top2: ${pct}%`;
  return {
    sum,
    text: `${sum} (${count})`,
    detail: `${sorted.join(' + ')} (${tag})`
  };
}

function buildPrimaryCell(nParam, kPct, allowCountZeroOrOne = true) {
  // Prefer dominance cells so the student really practices the "đáp ứng n, trội k%" rule!
  if (allowCountZeroOrOne && Math.random() < 0.35) {
    if (Math.random() < 0.3) return makeCellFromValues([], nParam);
    const val = (20 + Math.floor(Math.random() * 30)) * 100;
    return makeCellFromValues([val], nParam);
  }
  if (nParam === 1) {
    // Count = 2 or 3 with top1 / sum >= kPct + 4
    const small1 = (4 + Math.floor(Math.random() * 5)) * 100; // 400..800
    const useThree = Math.random() < 0.45;
    const small2 = useThree ? (3 + Math.floor(Math.random() * 4)) * 100 : 0;
    const rest = small1 + small2;
    const targetRatio = Math.min(0.94, (kPct + 6) / 100);
    const big = Math.ceil((rest * targetRatio) / (1 - targetRatio) / 100) * 100;
    return makeCellFromValues(useThree ? [big, small1, small2] : [big, small1], 1);
  }
  // nParam === 2: Count = 3 or 4 with (top1 + top2) / sum >= kPct + 4
  const useFour = Math.random() < 0.45;
  const s1 = (4 + Math.floor(Math.random() * 4)) * 100;
  const s2 = useFour ? (3 + Math.floor(Math.random() * 4)) * 100 : 0;
  const rest = s1 + s2;
  const targetRatio = Math.min(0.93, (kPct + 6) / 100);
  const topSum = Math.ceil((rest * targetRatio) / (1 - targetRatio) / 100) * 100;
  const b1 = Math.ceil((topSum * 0.54) / 100) * 100;
  const b2 = Math.max(s1 + 200, topSum - b1);
  return makeCellFromValues(useFour ? [b1, b2, s1, s2] : [b1, b2, s1], 2);
}

function buildSafeCell(nParam, kPct) {
  if (nParam === 1) {
    // If kPct <= 65%, use Count = 3 balanced values so top1/sum ~ 36–42% (well below kPct!)
    if (kPct <= 65 || Math.random() < 0.45) {
      const base = (15 + Math.floor(Math.random() * 14)) * 100;
      const vals = [base + 400, base + 200, base];
      return makeCellFromValues(vals, 1);
    }
    const base = (18 + Math.floor(Math.random() * 18)) * 100;
    const diff = (2 + Math.floor(Math.random() * 6)) * 100;
    return makeCellFromValues([base + diff, base], 1);
  }
  // nParam === 2: MUST have Count >= 3 (use Count = 4 for kPct <= 75%, Count = 3 or 4 for kPct >= 80%)
  if (kPct <= 75 || Math.random() < 0.6) {
    const base = (14 + Math.floor(Math.random() * 12)) * 100;
    const vals = [base + 300, base + 200, base + 100, base]; // top2/sum ~ 52–54% < 70%
    return makeCellFromValues(vals, 2);
  }
  const base = (18 + Math.floor(Math.random() * 12)) * 100;
  const vals = [base + 200, base + 100, base]; // top2/sum ~ 68% < 80%
  return makeCellFromValues(vals, 2);
}

/**
 * Pure mathematical validator for Cell Suppression (supports multiple valid secondary rectangles!).
 */
export function validateCellSuppressionGrid(ex, cellStates) {
  const numRows = ex.grid.length;
  const numCols = ex.grid[0].cells.length;
  const rowSup = Array(numRows).fill(0);
  const colSup = Array(numCols).fill(0);
  const verdicts = {};

  let primaryExpected = 0;
  let primaryCorrect = 0;
  let falsePrimary = 0;
  let userSecondary = 0;

  for (let r = 0; r < numRows; r++) {
    for (let c = 0; c < numCols; c++) {
      const cell = ex.grid[r].cells[c];
      const st = cellStates[cell.id] || 'visible';
      if (cell.expected === 'primary') {
        primaryExpected += 1;
        if (st === 'primary') {
          primaryCorrect += 1;
          verdicts[cell.id] = true;
        } else {
          verdicts[cell.id] = false;
        }
      } else if (st === 'primary') {
        falsePrimary += 1;
        verdicts[cell.id] = false;
      } else {
        verdicts[cell.id] = true; // refined below after checking row/col cover
      }
      if (st === 'primary' || st === 'secondary') {
        rowSup[r] += 1;
        colSup[c] += 1;
      }
      if (st === 'secondary') userSecondary += 1;
    }
  }

  const badRows = [];
  const badCols = [];
  for (let r = 0; r < numRows; r++) if (rowSup[r] === 1) badRows.push(r + 1);
  for (let c = 0; c < numCols; c++) if (colSup[c] === 1) badCols.push(c + 1);

  const primaryAllOk = primaryCorrect === primaryExpected && falsePrimary === 0;
  const minSec = ex.minSecondary ?? ex.grid.flatMap((r) => r.cells).filter((c) => c.expected === 'secondary').length;
  const structureOk = badRows.length === 0 && badCols.length === 0;
  const secCountOk = userSecondary === minSec;
  const passed = primaryAllOk && structureOk && secCountOk;

  // If overall not passed, highlight secondary discrepancies against sample expected or uncovered rows/cols
  if (!passed) {
    for (let r = 0; r < numRows; r++) {
      for (let c = 0; c < numCols; c++) {
        const cell = ex.grid[r].cells[c];
        const st = cellStates[cell.id] || 'visible';
        if (cell.expected === 'primary') {
          verdicts[cell.id] = st === 'primary';
        } else if (st === 'primary') {
          verdicts[cell.id] = false;
        } else if (!structureOk) {
          verdicts[cell.id] = st === cell.expected;
        } else if (!secCountOk) {
          verdicts[cell.id] = st === cell.expected;
        }
      }
    }
  }

  let okCells = 0;
  for (const v of Object.values(verdicts)) if (v) okCells += 1;
  const totalCells = numRows * numCols;

  const issues = [];
  if (!primaryAllOk) {
    issues.push(`Giấu chính: đúng ${primaryCorrect}/${primaryExpected}${falsePrimary > 0 ? ` (gắn nhầm ${falsePrimary} ô không nhạy cảm)` : ''}.`);
  }
  if (badRows.length > 0) issues.push(`Hàng ${badRows.join(', ')} mới có 1 ô bị giấu (có thể suy ngược từ tổng hàng!).`);
  if (badCols.length > 0) issues.push(`Cột ${badCols.join(', ')} mới có 1 ô bị giấu (có thể suy ngược từ tổng cột!).`);
  if (structureOk && !secCountOk) {
    issues.push(`Số ô giấu bổ sung hiện là ${userSecondary}, trong khi chỉ cần tối thiểu ${minSec} ô.`);
  }

  return {
    passed,
    okCells,
    totalCells,
    verdicts,
    message: passed
      ? ex.successNote
      : issues.join(' ') + ' ' + ex.hintNote
  };
}

let cellSeq = 1;
let cellModeCursor = 0;

export function generateRandomCellSuppression() {
  const mode = cellModeCursor % 5;
  cellModeCursor += 1;

  const domain = CELL_DOMAINS[(cellSeq - 1) % CELL_DOMAINS.length];
  const rowOrder = shuffle([0, 1, 2]);
  const colOrder = shuffle([0, 1, 2]);
  const [rA, rB] = rowOrder;
  const [cA, cB] = colOrder;

  let nParam;
  let kPct;
  let primaryCoords;
  let secondaryCoords;
  let variantTitle;
  let variantTip;

  if (mode === 0) {
    // Archetype 1: n = 2, k = 75–85%, Diagonal 2 primary cells -> 2 secondary cells!
    nParam = 2;
    kPct = pick([75, 80, 85]);
    primaryCoords = [[rA, cA], [rB, cB]];
    secondaryCoords = [[rA, cB], [rB, cA]];
    variantTitle = `n = 2, k = ${kPct}% · 2 ô chính chéo`;
    variantTip = '2 ô chính nằm khác hàng, khác cột → cần 2 ô giấu bổ sung ở 2 góc còn lại của hình chữ nhật.';
  } else if (mode === 1) {
    // Archetype 2: n = 1, k = 65–75%, L-shape 3 primary cells (includes dominance on Count=2/3) -> 1 secondary cell!
    nParam = 1;
    kPct = pick([65, 70, 75]);
    primaryCoords = [[rA, cA], [rB, cA], [rB, cB]];
    secondaryCoords = [[rA, cB]];
    variantTitle = `n = 1, k = ${kPct}% · Trội thấp & 1 ô bổ sung`;
    variantTip = '3 ô chính hình chữ L (gồm ô trội n=1 trên Count ≥ 2) → cần đúng 1 ô giấu bổ sung khép hình chữ nhật.';
  } else if (mode === 2) {
    // Archetype 3: n = 2, k = 70–80%, 2 primary cells in SAME row (or SAME col) -> 2 secondary cells!
    nParam = 2;
    kPct = pick([70, 75, 80]);
    const sameRow = Math.random() < 0.5;
    if (sameRow) {
      primaryCoords = [[rA, cA], [rA, cB]];
      secondaryCoords = [[rB, cA], [rB, cB]];
    } else {
      primaryCoords = [[rA, cA], [rB, cA]];
      secondaryCoords = [[rA, cB], [rB, cB]];
    }
    variantTitle = `n = 2, k = ${kPct}% · 2 ô chính cùng ${sameRow ? 'hàng' : 'cột'}`;
    variantTip = `2 ô chính cùng 1 ${sameRow ? 'hàng' : 'cột'} → cần 2 ô giấu bổ sung ở 1 ${sameRow ? 'hàng' : 'cột'} khác để khép hình chữ nhật 2×2.`;
  } else if (mode === 3) {
    // Archetype 4: n = 1, k = 60–70%, Single primary cell (Slide Ch5.2 Example 2!) -> 3 secondary cells!
    nParam = 1;
    kPct = pick([60, 65, 70]);
    primaryCoords = [[rA, cA]];
    secondaryCoords = [[rA, cB], [rB, cA], [rB, cB]];
    variantTitle = `n = 1, k = ${kPct}% · 1 ô chính → 3 ô bổ sung`;
    variantTip = 'Kiểu Slide Ch5.2 Ví dụ 2: chỉ có 1 ô nhạy cảm → cần 3 ô giấu bổ sung tạo thành hình chữ nhật 2×2 bất kỳ chứa ô đó.';
  } else {
    // Archetype 5: n = 1 or 2, k = 70–80%, 4 primary cells already form a 2×2 rectangle -> 0 secondary cells!
    nParam = pick([1, 2]);
    kPct = pick([70, 75, 80]);
    primaryCoords = [[rA, cA], [rA, cB], [rB, cA], [rB, cB]];
    secondaryCoords = [];
    variantTitle = `n = ${nParam}, k = ${kPct}% · Đã khép 2×2 (0 bổ sung)`;
    variantTip = 'Bẫy quen tay: 4 ô giấu chính đã tự tạo hình chữ nhật 2×2 (mỗi hàng & cột đã có 2 ô) → KHÔNG cần giấu bổ sung!';
  }

  const isPri = (r, c) => primaryCoords.some(([pr, pc]) => pr === r && pc === c);
  const isSec = (r, c) => secondaryCoords.some(([sr, sc]) => sr === r && sc === c);

  const grid = Array.from({ length: 3 }, (_, r) => ({
    rowLabel: domain.rowLabels[r],
    total: 0,
    cells: Array.from({ length: 3 }, (_, c) => {
      let built;
      let expected;
      if (isPri(r, c)) {
        // First primary cell always tests dominance (not Count<=1) so dominance rule is ALWAYS practiced!
        const isFirstPri = primaryCoords[0][0] === r && primaryCoords[0][1] === c;
        built = buildPrimaryCell(nParam, kPct, !isFirstPri);
        expected = 'primary';
      } else {
        built = buildSafeCell(nParam, kPct);
        expected = isSec(r, c) ? 'secondary' : 'visible';
      }
      return {
        id: `${r + 1},${c + 1}`,
        sum: built.sum,
        text: built.text,
        detail: built.detail,
        expected
      };
    })
  }));

  const colTotals = [0, 0, 0];
  let grandTotal = 0;
  for (let r = 0; r < 3; r++) {
    grid[r].total = grid[r].cells.reduce((s, cell) => s + cell.sum, 0);
    for (let c = 0; c < 3; c++) colTotals[c] += grid[r].cells[c].sum;
    grandTotal += grid[r].total;
  }

  const priCoordsStr = primaryCoords.map(([r, c]) => `(${r + 1},${c + 1})`);
  const secCoordsStr = secondaryCoords.map(([r, c]) => `(${r + 1},${c + 1})`);
  const txAmount = pick([500, 750, 1000, 1500, 2000, 3500]);

  return {
    id: `cell-rnd-${Date.now()}-${cellSeq++}`,
    isRandom: true,
    title: `🎲 Đề #${cellSeq - 1} (${variantTitle})`,
    tableName: domain.tableName,
    rowAxisLabel: domain.rowAxisLabel,
    colLabels: domain.colLabels,
    nParam,
    kPct,
    minSecondary: secondaryCoords.length,
    grid,
    colTotals,
    grandTotal,
    priCoords: priCoordsStr,
    secCoords: secCoordsStr,
    successNote: `Chuẩn xác! ${priCoordsStr.length} ô giấu chính (${priCoordsStr.join(', ')}) và ${secondaryCoords.length === 0 ? '0 ô giấu bổ sung (đã khép kín 2×2)' : `${secondaryCoords.length} ô giấu bổ sung hợp lệ`} đảm bảo mọi hàng & cột đã giấu đều có ≥ 2 ô.`,
    hintNote: `Gợi ý (${variantTip}): Ô giấu chính là ${priCoordsStr.join(', ')}${secCoordsStr.length ? `; ví dụ ô giấu bổ sung: ${secCoordsStr.join(', ')}` : '; không cần thêm ô giấu bổ sung'}.`,
    txAmount
  };
}

// ============================================================================
// 6. Open Essay Random Generator (7 Exam-Faithful Theory Questions)
// ============================================================================

const EXTRA_OPEN_ESSAYS = [
  {
    id: 'lab-rnd-ch4-tde',
    day: 5,
    title: '🎲 Chương 4 — 3 Chiến lược Mã hóa & TDE trên SQL Server (Kiểu AT20)',
    promptHtml: `
      <p><strong>Đề bài ngẫu nhiên (Chương 4 — Chuẩn AT20 Câu 1b, 3 điểm):</strong></p>
      <ol>
        <li>So sánh <strong>3 chiến lược mã hóa CSDL</strong> theo vị trí triển khai (Trong DBMS mức lưu trữ, Trong DBMS mức CSDL, Ngoài DBMS mức ứng dụng).</li>
        <li>Trình bày cơ chế <strong>Mã hóa dữ liệu trong suốt (TDE)</strong>, chi phí lưu trữ/hàng và <strong>4 bước thiết lập TDE trong SQL Server</strong> (nêu rõ các tệp được mã hóa).</li>
      </ol>
    `,
    hints: [
      'Lưu trữ: trong suốt nhưng "được ăn cả ngã về không"; Mức CSDL: bảng/hàng/cột nhưng phức tạp index; Ứng dụng: bảo vệ đường truyền & RBAC tốt nhưng sửa code app.',
      'TDE tốn thêm 32–48 byte/hàng; SQL Server mã hóa .MDF và .LDF bằng AES/3DES qua 4 bước: DMK -> Chứng chỉ -> DEK -> Mã hóa.'
    ],
    rubric: [
      { id: 'r1', label: 'So sánh đủ 3 chiến lược: Mức lưu trữ, Mức CSDL (bảng/hàng/cột) và Mức ứng dụng', weight: 4, required: true, matchAll: [['luu tru', 'all-or-nothing', 'duoc an ca'], ['muc csdl', 'index', 'chi muc'], ['ung dung', 'duong truyen', 'sua']] },
      { id: 'r2', label: 'Nêu bản chất TDE (trong suốt) và chi phí lưu trữ thêm 32–48 byte/hàng', weight: 2, required: true, matchAll: [['tde', 'trong suot'], ['32', '48']] },
      { id: 'r3', label: 'Trình bày đúng 4 bước TDE SQL Server (DMK → Chứng chỉ → DEK → Mã hóa) và tệp .MDF/.LDF', weight: 4, required: true, matchAll: [['dmk'], ['chung chi', 'certificate'], ['dek'], ['mdf', 'ldf']] }
    ],
    sampleAnswer: `1. So sánh 3 chiến lược mã hóa CSDL:
- Trong DBMS – mức lưu trữ (Storage-level): mã hóa toàn bộ tệp/đĩa; trong suốt với ứng dụng nhưng kiểu "được ăn cả ngã về không", không phân quyền theo bảng/hàng/cột (admin xem được hết).
- Trong DBMS – mức CSDL (Database-level): mã hóa bảng/hàng/cột trong DBMS engine; chi tiết, trong suốt với ứng dụng nhưng giảm hiệu suất và phức tạp lập chỉ mục (index).
- Ngoài DBMS – mức ứng dụng (Application-level): app mã hóa trước khi gửi xuống DB; bảo vệ cả dữ liệu trên đường truyền, linh hoạt thuật toán và hỗ trợ RBAC tốt, nhưng phải sửa đổi mã nguồn ứng dụng.

2. Mã hóa dữ liệu trong suốt (TDE) trên SQL Server:
- Cơ chế: tự động mã hóa dữ liệu nhạy cảm khi lưu và giải mã trong suốt cho ứng dụng/người dùng hợp lệ (không cần sửa code); hạn chế là tốn thêm khoảng 32–48 byte/hàng cho mỗi cột mã hóa.
- SQL Server dùng AES hoặc 3DES mã hóa cả tệp dữ liệu .MDF và tệp nhật ký .LDF theo 4 bước:
  (1) Tạo DMK (Database Master Key) -> (2) Tạo Chứng chỉ được bảo vệ bởi DMK -> (3) Tạo DEK (Database Encryption Key) bảo vệ bởi Chứng chỉ -> (4) Thực hiện mã hóa.`,
    solutionHtml: `<p><strong>Đáp án chuẩn:</strong> Đủ 3 chiến lược kèm ưu/nhược điểm và đủ 4 bước TDE trên SQL Server (<code>DMK → Chứng chỉ → DEK → Mã hóa</code>, tệp <code>.MDF/.LDF</code>, <code>32–48 byte/hàng</code>).</p>`
  },
  {
    id: 'lab-rnd-ch5-pert',
    day: 2,
    title: '🎲 Chương 5 — Interference Attack, Hạn chế vs Gây nhiễu (AT21)',
    promptHtml: `
      <p><strong>Đề bài ngẫu nhiên (Chương 5 — Đề cương AT21, 3 điểm):</strong></p>
      <ol>
        <li>Giải thích tấn công suy diễn <strong>Interference attack</strong> (lộ chính xác &amp; lộ xấp xỉ) và nêu 2 dạng biểu diễn của một SDB.</li>
        <li>So sánh phương pháp kiểm soát dựa vào <strong>Hạn chế</strong> và dựa vào <strong>Gây nhiễu</strong>; phân biệt <strong>Gây nhiễu cố định</strong> và <strong>Gây nhiễu dựa vào truy vấn</strong>.</li>
      </ol>
    `,
    hints: [
      'Interference attack: kết hợp WK + SK1 + truy vấn thống kê -> SK2 (lộ chính xác bằng MIN/COUNT=1; lộ xấp xỉ bằng MAX).',
      '2 dạng SDB: Quan hệ (vi mô) và Bảng tổng hợp (vĩ mô COUNT/SUM).',
      'Hạn chế từ chối truy vấn (chính xác nhưng giảm hữu ích) vs Gây nhiễu sửa DL/KQ (có độ lệch bias). Cố định tạo sẵn CSDL nhiễu vs Theo truy vấn áp hàm f_C mỗi lần hỏi.'
    ],
    rubric: [
      { id: 'r1', label: 'Giải thích Interference attack (WK + SK1 -> SK2) và 2 dạng biểu diễn SDB (vi mô / vĩ mô)', weight: 3, required: true, matchAll: [['interference', 'suy dien'], ['working', 'supplementary', 'wk', 'sk'], ['vi mo', 'vi mo', 'quan he', 'tong hop']] },
      { id: 'r2', label: 'So sánh Hạn chế (từ chối, chính xác) vs Gây nhiễu (sửa DL/KQ, độ lệch bias)', weight: 3, required: true, matchAll: [['han che', 'tu choi'], ['gay nhieu', 'bias', 'do lech']] },
      { id: 'r3', label: 'Phân biệt Gây nhiễu cố định (tạo sẵn CSDL nhiễu, chỉ số) vs Dựa vào truy vấn (hàm f_C, tốn hiệu năng)', weight: 4, required: true, matchAll: [['co dinh'], ['truy van', 'hieu nang']] }
    ],
    sampleAnswer: `1. Interference attack và 2 dạng biểu diễn SDB:
- Interference attack là việc kẻ tấn công kết hợp Working Knowledge (WK) + Supplementary Knowledge (SK1) + kết quả truy vấn thống kê hợp lệ để suy ra kiến thức mật mới (SK2), gồm lộ chính xác (VD MIN khi chỉ có 1 người) và lộ xấp xỉ (VD MAX suy ra chặn trên).
- 2 dạng biểu diễn SDB: dạng CSDL quan hệ (vi mô, lưu bản ghi cá nhân nhưng chỉ cho chạy hàm thống kê) và dạng bảng tổng hợp (vĩ mô COUNT/SUM theo 2 hay nhiều chiều).

2. So sánh Hạn chế vs Gây nhiễu và 2 kỹ thuật Gây nhiễu dữ liệu:
- Kiểm soát Hạn chế: từ chối trả lời các truy vấn nhạy cảm -> kết quả đã trả lời luôn chính xác nhưng giảm tính hữu ích SDB.
- Kiểm soát Gây nhiễu: sửa dữ liệu hoặc kết quả trước khi trả về -> giữ độ phủ truy vấn cao hơn nhưng kết quả không chính xác tuyệt đối (có độ lệch bias).
- Gây nhiễu cố định tạo sẵn 1 bản CSDL đã cộng nhiễu trước khi truy vấn (nhanh, chống hỏi lặp nhưng chỉ dùng cho thuộc tính số). Gây nhiễu dựa vào truy vấn không tạo CSDL mới mà áp hàm nhiễu f_C động mỗi lần có truy vấn (tốn hiệu năng và kết quả dao động).`,
    solutionHtml: `<p><strong>Đáp án chuẩn:</strong> Giải thích rõ <em>Interference attack</em>, 2 dạng biểu diễn SDB, Hạn chế vs Gây nhiễu (<code>bias</code>) và Gây nhiễu cố định vs Theo truy vấn.</p>`
  },
  {
    id: 'lab-rnd-ch3-dbms',
    day: 3,
    title: '🎲 Chương 2 & 3 — DBMS vs OS (6 điểm), SQL Injection & Oracle',
    promptHtml: `
      <p><strong>Đề bài ngẫu nhiên (Chương 2 &amp; 3 — Đề cương AT21, 3 điểm):</strong></p>
      <ol>
        <li>Nêu <strong>6 đặc điểm khác nhau cơ bản giữa DBMS và Hệ điều hành (OS)</strong>.</li>
        <li>Trình bày khái niệm, ví dụ và cách phòng chống tấn công <strong>SQL Injection</strong>; kể tên <strong>5 cơ chế bảo mật trong Oracle</strong>.</li>
      </ol>
    `,
    hints: [
      '6 điểm DBMS vs OS: độ chi tiết (mịn vs thô), tương quan ngữ nghĩa, metadata, đối tượng logic vs vật lý, đa chế độ truy nhập, đối tượng động (View) vs tĩnh.',
      'SQLi: chèn mã SQL qua input chưa lọc (admin\' --) -> phòng bằng Prepared Statement, lọc ký tự, đặc quyền tối thiểu.',
      '5 cơ chế Oracle: VPD, OLS, FGA, OAS, OSB.'
    ],
    rubric: [
      { id: 'r1', label: 'Nêu đủ các điểm khác biệt DBMS vs OS (độ chi tiết, ngữ nghĩa, metadata, logic/vật lý, đối tượng động)', weight: 4, required: true, matchAll: [['chi tiet', 'min'], ['ngu nghia', 'metadata'], ['view', 'dong', 'logic']] },
      { id: 'r2', label: 'Trình bày SQL Injection (khái niệm, ví dụ và biện pháp phòng bằng Prepared Statement / lọc input)', weight: 3, required: true, matchAll: [['sql injection', 'tiem', 'chen'], ['prepared statement', 'parameterized', 'loc']] },
      { id: 'r3', label: 'Kể tên đủ 5 cơ chế bảo mật Oracle (VPD, OLS, FGA, OAS, OSB)', weight: 3, required: true, matchAll: [['vpd'], ['ols'], ['fga'], ['oas', 'osb']] }
    ],
    sampleAnswer: `1. Sáu điểm khác nhau cơ bản giữa DBMS và OS:
(1) Độ chi tiết: OS bảo vệ thô (tệp/thư mục) còn DBMS mịn tới bảng, hàng, cột, ô.
(2) Tương quan ngữ nghĩa: DBMS có liên hệ ngữ nghĩa (Data, Time, Context, History), OS không có.
(3) Siêu dữ liệu (Metadata): DBMS có metadata mô tả lược đồ, OS không có.
(4) Đối tượng logic vs vật lý: DBMS quản lý đối tượng logic (table, view, index), OS quản lý đối tượng vật lý (file, memory).
(5) Chế độ truy nhập: OS chỉ có Read/Write/Execute, DBMS đa dạng (SELECT/INSERT/UPDATE/DELETE, thống kê, quản trị).
(6) Đối tượng động vs tĩnh: DBMS quản lý cả đối tượng động (View, kết quả truy vấn), OS chỉ quản lý đối tượng tĩnh.

2. SQL Injection và 5 cơ chế bảo mật Oracle:
- SQL Injection lợi dụng lỗi không lọc input để chèn mã SQL độc hại (VD nhập admin' -- hoặc ' OR '1'='1 để vượt đăng nhập). Phòng tránh: dùng Prepared Statement / Parameterized Query, lọc ký tự đặc biệt, đặc quyền tối thiểu, mã hóa và tắt thông báo lỗi chi tiết DB.
- 5 cơ chế bảo mật Oracle: VPD (mức hàng), OLS (nhãn MAC), FGA (kiểm toán mịn), OAS (mã hóa/xác thực mạnh), OSB (sao lưu bảo mật).`,
    solutionHtml: `<p><strong>Đáp án chuẩn:</strong> Đủ 6 điểm DBMS vs OS, SQL Injection + Prepared Statement và 5 cơ chế <code>VPD / OLS / FGA / OAS / OSB</code>.</p>`
  },
  {
    id: 'lab-rnd-ch1',
    day: 1,
    title: '🎲 Chương 1 — 3 Cấu hình xử lý CSDL & 6 Thuật ngữ',
    promptHtml: `
      <p><strong>Đề bài ngẫu nhiên (Chương 1 — Câu 1, 3 điểm):</strong></p>
      <ol>
        <li>Phân biệt 6 thuật ngữ: <code>Database</code>, <code>DBMS</code>, <code>SQL</code>, <code>PL/SQL</code>, <code>SQL Server</code>, <code>MySQL</code>.</li>
        <li>Mô tả <strong>3 cấu hình xử lý CSDL</strong> (Tập trung, Client/Server, Phân tán) và chỉ rõ vị trí đặt dữ liệu trong từng mô hình.</li>
      </ol>
    `,
    hints: [
      'PL/SQL là ngôn ngữ thủ tục mở rộng của Oracle (KHÔNG phải DBMS); SQL Server (Microsoft, T-SQL) và MySQL là RDBMS.',
      'Tập trung: App+DBMS+DB trên 1 máy; Client/Server: App ở Client, DBMS+DB ở Server; Phân tán: DB trải nhiều trạm có đồng bộ.'
    ],
    rubric: [
      { id: 'r1', label: 'Phân biệt chính xác Database, DBMS, SQL và PL/SQL', weight: 3, required: true, matchAll: [['database', 'csdl'], ['dbms'], ['pl/sql', 'oracle']] },
      { id: 'r2', label: 'Phân biệt SQL Server (Microsoft) và MySQL (mã nguồn mở)', weight: 2, required: true, matchAll: [['sql server', 'microsoft'], ['mysql']] },
      { id: 'r3', label: 'Trình bày đủ 3 cấu hình: Tập trung, Client/Server và Phân tán kèm vị trí dữ liệu', weight: 5, required: true, matchAll: [['tap trung'], ['client', 'server'], ['phan tan', 'dong bo']] }
    ],
    sampleAnswer: `1. Phân biệt 6 thuật ngữ:
- Database (CSDL): tập hợp dữ liệu có tổ chức, liên quan logic, lưu trữ lâu dài.
- DBMS (HQTCSDL): phần mềm tạo lập, quản trị, bảo vệ và khai thác CSDL.
- SQL: ngôn ngữ truy vấn chuẩn (DDL, DML, DCL) cho RDBMS.
- PL/SQL: ngôn ngữ thủ tục mở rộng của SQL trên hệ quản trị Oracle.
- SQL Server: RDBMS thương mại của Microsoft (dùng T-SQL).
- MySQL: RDBMS mã nguồn mở phổ biến.

2. Ba cấu hình xử lý CSDL và vị trí dữ liệu:
- Tập trung: cả Ứng dụng, DBMS và CSDL nằm trên cùng 1 máy duy nhất.
- Client/Server: Ứng dụng chạy trên máy trạm (Client); DBMS và CSDL đặt tập trung tại máy chủ (Server), giao tiếp qua mạng bằng SQL.
- Phân tán: CSDL nằm phân tán trên nhiều máy/trạm địa lý khác nhau kết nối qua mạng và được đồng bộ như 1 CSDL thống nhất.`,
    solutionHtml: `<p><strong>Đáp án chuẩn:</strong> Đủ 6 định nghĩa ngắn gọn và nêu rõ vị trí đặt dữ liệu ở 3 cấu hình Tập trung / Client-Server / Phân tán.</p>`
  },
  {
    id: 'lab-rnd-ch2',
    day: 3,
    title: '🎲 Chương 2 — So sánh MAC vs DAC, MLS & RBAC',
    promptHtml: `
      <p><strong>Đề bài ngẫu nhiên (Chương 2 — Câu 1, 2,5 điểm):</strong></p>
      <ol>
        <li>So sánh kiểm soát truy nhập bắt buộc (<strong>MAC</strong>) và tùy ý (<strong>DAC</strong>); chỉ rõ chính sách nào dùng cho hệ thống nhiều mức (<strong>MLS</strong>) và cho ví dụ DBMS.</li>
        <li>Trình bày đặc điểm cốt lõi và quan hệ 4 mô hình con của <strong>RBAC</strong> (<code>RBAC0 → RBAC3</code>).</li>
      </ol>
    `,
    hints: [
      'MAC dựa trên nhãn an toàn (U<C<S<TS), chỉ nhân viên an toàn trao/thu hồi, dùng cho MLS (Oracle OLS, DB2, Sybase).',
      'DAC dựa trên chủ sở hữu/ACM (MySQL, SQL Server, Access, Oracle), không dùng cho MLS.',
      'RBAC gắn quyền vào vai trò: RBAC0 nền tảng → RBAC1 (+ phân cấp) | RBAC2 (+ ràng buộc) → RBAC3 tổng hợp.'
    ],
    rubric: [
      { id: 'r1', label: 'So sánh căn cứ & quyền trao/thu hồi của MAC (nhãn, nhân viên an toàn) vs DAC (chủ sở hữu, GRANT)', weight: 3, required: true, matchAll: [['mac', 'nhan'], ['dac', 'chu so huu', 'grant']] },
      { id: 'r2', label: 'Khẳng định chỉ MAC dùng cho MLS và nêu ví dụ DBMS tương ứng', weight: 3, required: true, matchAll: [['mls', 'nhieu muc'], ['oracle', 'db2', 'mysql', 'sql server']] },
      { id: 'r3', label: 'Trình bày đúng RBAC0, RBAC1 (phân cấp), RBAC2 (ràng buộc) và RBAC3 (tổng hợp)', weight: 4, required: true, matchAll: [['rbac0'], ['rbac1', 'phan cap'], ['rbac2', 'rang buoc'], ['rbac3']] }
    ],
    sampleAnswer: `1. So sánh MAC và DAC:
- MAC (Bắt buộc): căn cứ nhãn an toàn (U < C < S < TS); chỉ nhân viên an toàn trao/thu hồi, người dùng không tự lan truyền; dùng cho hệ thống nhiều mức MLS (Bell-Lapadula). Ví dụ DBMS: Oracle (OLS), DB2, Sybase Secure Server.
- DAC (Tùy ý): căn cứ định danh và quyền sở hữu (ACM); chủ sở hữu hoặc user có GRANT/ADMIN OPTION tự trao/thu hồi; KHÔNG dùng cho MLS. Ví dụ DBMS: MySQL, SQL Server, MS Access, Oracle.

2. Mô hình RBAC (Role-Based Access Control):
- Gán quyền hạn vào vai trò (role) rồi gán người dùng vào vai trò, giảm mạnh độ phức tạp quản trị.
- 4 mô hình con: RBAC0 (nền tảng tối thiểu); RBAC1 (bổ sung phân cấp vai trò); RBAC2 (bổ sung ràng buộc, độc lập RBAC1); RBAC3 (tổng hợp cả RBAC0 + RBAC1 + RBAC2).`,
    solutionHtml: `<p><strong>Đáp án chuẩn:</strong> Đủ bảng MAC vs DAC, khẳng định chỉ MAC dùng cho MLS và nêu đúng cấu trúc <code>RBAC0 → RBAC1 | RBAC2 → RBAC3</code>.</p>`
  },
  {
    id: 'lab-rnd-ch3',
    day: 3,
    title: '🎲 Chương 3 — Trusted Subject vs Woods Hole & 3 Cơ chế DBMS',
    promptHtml: `
      <p><strong>Đề bài ngẫu nhiên (Chương 3 — Câu 1, 3 điểm):</strong></p>
      <ol>
        <li>Phân biệt kiến trúc <strong>Trusted Subject</strong> và 3 biến thể của kiến trúc <strong>Woods Hole</strong> (<code>Integrity Lock</code>, <code>Kernelized</code>, <code>Replicated</code>).</li>
        <li>Trình bày <strong>3 cơ chế an toàn chung trong DBMS</strong>: Xác thực (3 mức), Ủy quyền và Kiểm toán (2 giai đoạn).</li>
      </ol>
    `,
    hints: [
      'Trusted Subject: Trusted DBMS trên Trusted OS (Oracle, Sybase). Woods Hole: Untrusted DBMS + TFE làm TCB.',
      'Kernelized dựa vào Trusted OS (Phân tách & Khôi phục); Integrity Lock dùng tem mật mã (TRUDATA/Mitre); Replicated nhân bản DB thấp lên cao (đắt, NRL).',
      'Xác thực 3 mức (OS, DBMS, bên thứ 3); Ủy quyền; Kiểm toán 2 giai đoạn (ghi nhật ký & báo cáo).'
    ],
    rubric: [
      { id: 'r1', label: 'Phân biệt Trusted Subject (Trusted DBMS trên Trusted OS) và Woods Hole (Untrusted DBMS + TFE)', weight: 3, required: true, matchAll: [['trusted subject', 'trusted dbms'], ['woods hole', 'tfe', 'untrusted']] },
      { id: 'r2', label: 'Nêu đủ 3 nhánh Woods Hole: Integrity Lock, Kernelized (Phân tách/Khôi phục) và Replicated', weight: 4, required: true, matchAll: [['integrity lock'], ['kernelized', 'phan tach', 'khoi phuc'], ['replicated', 'nhan ban', 'dat']] },
      { id: 'r3', label: 'Trình bày 3 cơ chế: Xác thực (OS/DBMS/bên thứ 3), Ủy quyền và Kiểm toán (ghi nhật ký/báo cáo)', weight: 3, required: true, matchAll: [['xac thuc'], ['uy quyen'], ['kiem toan', 'nhat ky', 'bao cao']] }
    ],
    sampleAnswer: `1. Kiến trúc Trusted Subject vs Woods Hole:
- Trusted Subject: giả thiết Trusted DBMS chạy trên Trusted OS, tự chịu trách nhiệm bảo vệ đa mức (Oracle, Sybase, Informix).
- Woods Hole: dùng Untrusted DBMS kết hợp Bộ lọc tin cậy TFE đóng vai trò TCB, gồm 3 biến thể:
  + Integrity Lock: TFE gắn và kiểm tra tem mật mã khóa bí mật (TRUDATA, Mitre).
  + Kernelized: giao kiểm soát bắt buộc cho Trusted OS qua 2 quá trình Phân tách và Khôi phục.
  + Replicated: nhân bản dữ liệu mức thấp sang DB mức cao, đồng bộ phức tạp và chi phí rất đắt (mẫu thử NRL).

2. Ba cơ chế an toàn chung trong DBMS:
- Xác thực (Authentication): xác nhận định danh ở 3 mức (mức OS, mức DBMS và hỗ trợ bên thứ ba).
- Ủy quyền (Authorization): kiểm tra người dùng/ứng dụng có quyền truy nhập đối tượng hay không.
- Kiểm toán (Auditing): gồm 2 giai đoạn là ghi nhật ký (mọi yêu cầu & phản hồi kể cả bị từ chối) và báo cáo (phân tích phát hiện xâm phạm).`,
    solutionHtml: `<p><strong>Đáp án chuẩn:</strong> Nêu rõ Trusted Subject vs 3 nhánh Woods Hole (Integrity Lock / Kernelized / Replicated) và đủ 3 cơ chế Xác thực (3 mức) – Ủy quyền – Kiểm toán (2 giai đoạn).</p>`
  },
  {
    id: 'lab-rnd-ch6',
    day: 5,
    title: '🎲 Chương 4 & 6 — Quản lý khóa, Rủi ro mã hóa & 5 Cơ chế Kiểm toán',
    promptHtml: `
      <p><strong>Đề bài ngẫu nhiên (Chương 4 &amp; 6 — Câu 1, 3 điểm):</strong></p>
      <ol>
        <li>Phân biệt <strong>Phân phối khóa</strong> và <strong>Thỏa thuận khóa</strong>; nêu <strong>4 rủi ro khi mã hóa CSDL</strong> (và kỹ thuật phòng truy cập khóa gián tiếp).</li>
        <li>Trình bày vai trò và <strong>5 cơ chế kiểm toán cơ bản</strong> trong CSDL (nêu cơ chế cụ thể trên Oracle và SQL Server).</li>
      </ol>
    `,
    hints: [
      'Phân phối khóa: 1 bên chọn rồi truyền qua kênh an toàn; Thỏa thuận khóa: nhiều bên cùng thiết lập qua kênh công khai.',
      '4 rủi ro: mất khóa, khóa kém ngẫu nhiên, lỗi thực thi lộ mẫu, truy cập khóa gián tiếp (phòng bằng Honeycombing).',
      '5 cơ chế kiểm toán: Mandatory, Standard (AUDIT_TRAIL), Value-based (trigger), FGA (DBMS_FGA.ADD_POLICY), DBA auditing.'
    ],
    rubric: [
      { id: 'r1', label: 'Phân biệt Phân phối khóa (kênh an toàn) vs Thỏa thuận khóa (kênh công khai)', weight: 2, required: true, matchAll: [['phan phoi khoa', 'kenh an toan'], ['thoa thuan khoa', 'kenh cong khai']] },
      { id: 'r2', label: 'Nêu đủ 4 rủi ro mã hóa (mất khóa, kém ngẫu nhiên, lộ mẫu, gián tiếp) và kỹ thuật Honeycombing', weight: 3, required: true, matchAll: [['mat khoa'], ['ngau nhien', 'lo mau'], ['honeycombing', 'gian tiep']] },
      { id: 'r3', label: 'Trình bày 5 cơ chế kiểm toán (Mandatory, Standard, Value-based, FGA, DBA) và Oracle/SQL Server', weight: 5, required: true, matchAll: [['mandatory', 'bat buoc'], ['standard', 'audit_trail'], ['value-based', 'trigger'], ['fga', 'dbms_fga']] }
    ],
    sampleAnswer: `1. Quản lý khóa và 4 rủi ro khi mã hóa CSDL:
- Phân phối khóa (Key distribution): một bên chọn khóa bí mật và truyền tới các bên khác qua kênh an toàn.
- Thỏa thuận khóa (Key agreement): hai hay nhiều bên cùng liên kết thiết lập khóa bí mật chung qua kênh công khai.
- 4 rủi ro: (1) Mất khóa -> mất dữ liệu; (2) Sinh khóa không đủ ngẫu nhiên -> dễ bị đoán; (3) Lỗi thực thi -> lộ mẫu (pattern); (4) Truy cập khóa gián tiếp qua ứng dụng cầm khóa -> khắc phục bằng xác thực mỗi lời gọi giải mã và kỹ thuật Honeycombing.

2. Vai trò và 5 cơ chế kiểm toán CSDL:
- Vai trò: đánh giá sẵn sàng/an toàn/chính xác, theo dõi hành động (Ai? Từ đâu? Làm gì? Lúc nào?), thu thập bằng chứng và buộc chịu trách nhiệm giải trình.
- 5 cơ chế cơ bản: Mandatory auditing (luôn bật), Standard auditing (AUDIT_TRAIL), Value-based auditing (trigger lưu giá trị cũ/mới), Fine-Grained Auditing (FGA — DBMS_FGA.ADD_POLICY), và DBA auditing (giám sát SYSDBA).
- Thực tế: Oracle có MSA / Standard / FGA; SQL Server có Server Audit, Server Audit Specification và Database Audit Specification.`,
    solutionHtml: `<p><strong>Đáp án chuẩn:</strong> Phân biệt rõ Phân phối khóa vs Thỏa thuận khóa, đủ 4 rủi ro + <em>Honeycombing</em>, và đủ 5 cơ chế kiểm toán + Oracle/SQL Server.</p>`
  }
];

let essayCursor = 0;

export function generateRandomOpenEssay() {
  const item = EXTRA_OPEN_ESSAYS[essayCursor % EXTRA_OPEN_ESSAYS.length];
  essayCursor += 1;
  return { ...item, id: `${item.id}-${Date.now()}` };
}
