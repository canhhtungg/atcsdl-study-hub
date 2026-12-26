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
// 1. System R Random Exercise Generator (Exact Recursive & Non-Cascading Engine)
// ============================================================================

const NODE_SETS = [
  ['B', 'A', 'E', 'C', 'D', 'H', 'G'],
  ['M', 'N', 'P', 'L', 'K', 'Q', 'R'],
  ['U', 'V', 'W', 'X', 'Y', 'Z', 'T']
];

const BASE_COORDS = [
  { x: 90, y: 85 },
  { x: 255, y: 85 },
  { x: 425, y: 85 },
  { x: 215, y: 215 },
  { x: 395, y: 215 },
  { x: 560, y: 215 },
  { x: 215, y: 345 }
];

function computeSystemRRevoke(initialEdges, revoker, target, revokePrivs, recursive) {
  const revokeSet = new Set(revokePrivs);
  const direct = initialEdges.find((e) => e.from === revoker && e.to === target);
  if (!direct) return { edges: initialEdges, explanation: '' };
  const tDirect = direct.t;

  // Build per-privilege edge list
  let privEdges = [];
  for (const e of initialEdges) {
    for (const p of e.privs) {
      privEdges.push({ from: e.from, to: e.to, t: e.t, p, wgo: e.wgo, highlight: null });
    }
  }

  if (recursive) {
    // Remove direct revoked privileges
    privEdges = privEdges.filter((pe) => !(pe.from === revoker && pe.to === target && revokeSet.has(pe.p)));

    // Iteratively remove unsupported outgoing edges (System R timestamp rule)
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
    // Non-cascading 3-case Slide Ch2.1 algorithm:
    // Remove direct revoked privileges revoker -> target
    const otherSourcesToTarget = (p, beforeT) =>
      privEdges.some((pe) => pe.to === target && pe.from !== revoker && pe.p === p && pe.wgo && pe.t < beforeT);

    const next = [];
    for (const pe of privEdges) {
      if (pe.from === revoker && pe.to === target && revokeSet.has(pe.p)) {
        continue; // Deleted direct edge
      }
      if (pe.from === target && revokeSet.has(pe.p)) {
        if (pe.t < tDirect) {
          // Case 1: granted before receiving from revoker -> keep
          next.push(pe);
        } else if (!otherSourcesToTarget(pe.p, pe.t)) {
          // Case 2: only source -> replace target->X with revoker->X
          next.push({ ...pe, from: revoker, highlight: 'added' });
        } else {
          // Case 3: has another earlier source -> keep target->X AND add revoker->X
          next.push(pe);
          next.push({ ...pe, from: revoker, highlight: 'added' });
        }
      } else {
        next.push(pe);
      }
    }
    privEdges = next;
  }

  // Merge per-privilege edges back by (from, to, t, wgo)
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
  const finalEdges = [...grouped.values()].map((g) => {
    g.privs = sortPrivs(g.privs);
    const orig = initMap.get(`${g.from}->${g.to}@${g.t}`);
    if (!orig) g.highlight = 'added';
    else if (orig.privs.join(',') !== g.privs.join(',')) g.highlight = 'changed';
    return g;
  });

  return finalEdges;
}

let sysrSeq = 1;

export function generateRandomSystemR() {
  const [n0, n1, n2, n3, n4, n5, n6] = pick(NODE_SETS);
  const recursive = Math.random() < 0.5;
  const baseT = 10 + Math.floor(Math.random() * 5);
  const ts = [baseT, baseT + 2, baseT + 5, baseT + 6, baseT + 9, baseT + 12, baseT + 15];

  // Classic HVKTMM diamond-with-two-sources topology (guarantees rich timestamp interactions!)
  // n0 -> n1 (t0), n1 -> n2 (t1), n0 -> n3 (t2), n3 -> n4 (t3), n2 -> n3 (t4), n3 -> n6 (t5), n4 -> n5 (t6)
  const pAll = ['S', 'I', 'U', 'D'];
  const pRoot1 = sortPrivs(shuffle(pAll).slice(0, 3));
  const pRoot2 = sortPrivs(['S', ...shuffle(['I', 'U', 'D']).slice(0, 2)]);
  const pMid = sortPrivs(['S', ...pRoot1.filter((x) => x !== 'S').slice(0, 2)]);
  const pTo4 = sortPrivs(['S', pRoot2.find((x) => x !== 'S') || 'D']);
  const pTo6 = sortPrivs(['S', pMid.find((x) => !pRoot2.includes(x)) || pMid[pMid.length - 1]]);

  const initialEdges = [
    { from: n0, to: n1, t: ts[0], privs: pRoot1, wgo: true },
    { from: n1, to: n2, t: ts[1], privs: pRoot1, wgo: true },
    { from: n0, to: n3, t: ts[2], privs: pRoot2, wgo: true },
    { from: n3, to: n4, t: ts[3], privs: pTo4, wgo: true },
    { from: n2, to: n3, t: ts[4], privs: pMid, wgo: true },
    { from: n3, to: n6, t: ts[5], privs: pTo6, wgo: true },
    { from: n4, to: n5, t: ts[6], privs: ['S'], wgo: false }
  ];

  // Pick revoker: either n2 -> n3 (t4) or n0 -> n3 (t2)
  const revokeFromN2 = Math.random() < 0.6;
  const revoker = revokeFromN2 ? n2 : n0;
  const revokePrivs = revokeFromN2 ? pMid : pRoot2;
  const revokedEdges = computeSystemRRevoke(initialEdges, revoker, n3, revokePrivs, recursive);

  // Shuffle table rows so student MUST sort timestamps!
  const tableRows = shuffle(initialEdges).map((e) => ({
    user: e.from,
    cmd: formatGrantCmd(e.privs, e.to, e.wgo),
    t: e.t
  }));

  const layoutNodes = [n0, n1, n2, n3, n4, n5, n6].map((id, i) => ({ id, ...BASE_COORDS[i] }));
  const privStr = revokePrivs.map((p) => `${PRIV_NAMES[p]} (${p})`).join(', ');
  const modeText = recursive ? 'ĐỆ QUY (CASCADE)' : 'KHÔNG ĐỆ QUY';

  const sortedSummary = initialEdges.map((e) => `t=${e.t}: ${e.from}→${e.to}(${e.privs.join(',')})`).join(' | ');
  const finalSummary = revokedEdges.map((e) => `• ${e.from} → ${e.to}: ${e.t} (${e.privs.join(', ')})`).join('\n');

  const id = `sysr-rnd-${Date.now()}-${sysrSeq++}`;
  return {
    id,
    isRandom: true,
    title: `🎲 Đề ngẫu nhiên #${sysrSeq - 1} — ${recursive ? 'ĐỆ QUY' : 'KHÔNG ĐỆ QUY'}`,
    revokeTask: `${revoker} thu hồi quyền ${modeText} của ${n3} các quyền ${privStr}.`,
    nodesPalette: [n0, n1, n2, n3, n4, n5, n6],
    tableRows,
    layoutNodes,
    initialEdges,
    revokedEdges,
    explanation: `• Sắp xếp thứ tự thời gian tăng dần: ${sortedSummary}.\n• Thực hiện: ${revoker} thu hồi ${modeText} (${revokePrivs.join(', ')}) của ${n3}.\n• Tập cạnh cuối cùng sau thu hồi:\n${finalSummary}`
  };
}

// ============================================================================
// 2. E-R + Schema + SQL + Open Essay Random Generator (4 Exam-Grade Domains)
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
    title: `🎲 Đề ngẫu nhiên #${erSeq - 1} — ${tpl.name}`
  };
}

// ============================================================================
// 3. SDB Tracker + SQL Random Generator (Mathematically Verified Trap!)
// ============================================================================

const VN_NAMES = ['An', 'Bình', 'Châu', 'Dũng', 'Giang', 'Hải', 'Khánh', 'Linh', 'Minh', 'Ngọc', 'Phúc', 'Quân', 'Sơn', 'Thảo', 'Tú', 'Uyên', 'Vũ', 'Yến'];
const DEPTS = ['Marketing', 'Kế hoạch', 'Tài vụ', 'Tổ chức', 'Kỹ thuật'];
const ROLES = ['Nhân viên', 'Chuyên viên', 'Trưởng phòng', 'Phó phòng', 'Giám sát viên'];

let sdbSeq = 1;

export function generateRandomSDB() {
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

  // Construct 6 rows so:
  // - Exactly 2 rows have Phong = targetDept (1 with targetGender & targetAge -> THE TARGET, 1 with otherGender) -> traps picking A=(Phong=targetDept)!
  // - Exactly 3 rows have GioiTinh = targetGender (including the target!) -> A=(GioiTinh=targetGender) has |A|=3, |T|=2 (100% VALID!)
  const rawRows = [
    { name: names[0], role: pick(ROLES), dept: targetDept, age: targetAge, gender: targetGender, salary: salaries[0], isTarget: true },
    { name: names[1], role: pick(ROLES), dept: targetDept, age: targetAge, gender: otherGender, salary: salaries[1] },
    { name: names[2], role: pick(ROLES), dept: otherDepts[0], age: otherAges[0], gender: targetGender, salary: salaries[2] },
    { name: names[3], role: pick(ROLES), dept: otherDepts[1], age: otherAges[1], gender: targetGender, salary: salaries[3] },
    { name: names[4], role: pick(ROLES), dept: otherDepts[2], age: otherAges[2], gender: otherGender, salary: salaries[4] },
    { name: names[5], role: pick(ROLES), dept: otherDepts[3], age: otherAges[3], gender: otherGender, salary: salaries[5] }
  ];

  const shuffledRows = shuffle(rawRows);
  const rows = shuffledRows.map((r, i) => [
    String(i + 1).padStart(2, '0'),
    r.name,
    r.role,
    r.dept,
    r.age,
    r.gender,
    r.salary
  ]);

  const targetRow = shuffledRows.find((r) => r.isTarget);
  const sumA = shuffledRows.filter((r) => r.gender === targetGender).reduce((s, r) => s + r.salary, 0);
  const sumT = sumA - targetRow.salary;

  const formulaC = `C = (Phong = '${targetDept}') ∧ (Tuoi = ${targetAge}) ∧ (GioiTinh = '${targetGender}')`;

  return {
    id: `sdb-rnd-${Date.now()}-${sdbSeq++}`,
    isRandom: true,
    title: `🎲 Đề ngẫu nhiên #${sdbSeq - 1} — Bẫy |T| < k (N = ${N}, k = ${k})`,
    promptHtml: `<p><strong>Đề bài ngẫu nhiên (SDB Tracker — Câu 3, 4 điểm):</strong> Cho bảng SDB <code>NhanVien</code> gồm ${N} bản ghi và công thức <code>${formulaC}</code>. Với kiểm soát kích cỡ tập truy vấn <code>k = ${k}</code>: (a) Chứng minh <code>C</code> nhạy cảm; (b) Tấn công Tracker Kiểu 1 tính <code>Count(C)</code>, <code>Sum(C, Luong)</code> (chú ý tránh bẫy <code>|T| &lt; 2</code>); (c) Viết chuỗi câu lệnh SQL tương ứng.</p>`,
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
SELECT COUNT(*) AS Count_T FROM NhanVien WHERE GioiTinh = '${targetGender}' AND NOT (Phong = '${targetDept}' AND Tuoi = ${targetAge});
SELECT SUM(Luong) AS Sum_A FROM NhanVien WHERE GioiTinh = '${targetGender}';
SELECT SUM(Luong) AS Sum_T FROM NhanVien WHERE GioiTinh = '${targetGender}' AND NOT (Phong = '${targetDept}' AND Tuoi = ${targetAge});`,
    sqlRubric: [
      { id: 's1', label: `Có SELECT COUNT(*) tính Count(A) với điều kiện GioiTinh = '${targetGender}'`, required: true, weight: 2, matchAll: [['select count', 'count(*)'], ['gioitinh'], [`'${targetGender.toLowerCase()}'`, `"${targetGender.toLowerCase()}"`]] },
      { id: 's2', label: `Có điều kiện phủ định NOT (Phong = '${targetDept}' AND Tuoi = ${targetAge})`, required: true, weight: 3, matchAll: [['not'], [targetDept.toLowerCase()], [String(targetAge)]] },
      { id: 's3', label: 'Có SELECT SUM(Luong) FROM NhanVien tính Sum(A) và Sum(T)', required: true, weight: 3, matchAll: [['select sum(luong)', 'sum(luong)'], ['from nhanvien']] }
    ]
  };
}

// ============================================================================
// 4. Integrity Lock (Row or Column Mode) Random Generator
// ============================================================================

const FULL_NAMES = [
  'Trần Minh Khôi', 'Lê Thị Thu Hà', 'Phạm Quốc Bảo', 'Nguyễn Ngọc Ánh',
  'Đỗ Hoàng Nam', 'Vũ Thị Mai Chi', 'Bùi Đức Anh', 'Hoàng Lan Anh'
];
const POSITIONS = ['Trợ lý', 'Chuyên viên', 'Phó ban', 'Trưởng ban', 'Kỹ sư'];
const LABELS = ['C', 'S', 'TS'];

let ilSeq = 1;

export function generateRandomIntegrityLock() {
  const byRow = Math.random() < 0.5;
  const chosenNames = shuffle(FULL_NAMES).slice(0, 4);
  const rows = chosenNames.map((name) => {
    const year = String(1975 + Math.floor(Math.random() * 24));
    const pos = pick(POSITIONS);
    const sal = String((45 + Math.floor(Math.random() * 55)) * 100);
    return {
      cells: [
        [name, pick(LABELS)],
        [year, pick(['C', 'S'])],
        [pos, pick(LABELS)],
        [sal, pick(['S', 'TS', 'C'])]
      ]
    };
  });

  const modeTitle = byRow ? 'theo HÀNG (k0..k3)' : 'theo CỘT (K1..K4)';
  const keyText = byRow ? '<code>k0, k1, k2, k3</code>, <strong>mỗi khóa dùng cho một hàng</strong>' : '<code>K1, K2, K3, K4</code>, <strong>mỗi khóa dùng cho một cột</strong>';
  const userName = pick(['AnNV', 'MinhTQ', 'LinhPT', 'HungLD']);

  return {
    id: `il-rnd-${Date.now()}-${ilSeq++}`,
    isRandom: true,
    title: `🎲 Đề ngẫu nhiên #${ilSeq - 1} — Khóa ${modeTitle}`,
    promptHtml: `<p><strong>Đề bài ngẫu nhiên (Integrity Lock — Câu 3, 4 điểm):</strong> Cho bảng CSDL đa mức bên dưới.</p>
      <ol style="margin:6px 0 0;padding-left:20px;">
        <li><strong>Ý a:</strong> Giải thích hoạt động TFE và gắn <em>Tem</em> cho bảng với 4 khóa bí mật ${keyText}.</li>
        <li><strong>Ý b:</strong> Người dùng <code>${userName}</code> có nhãn <code>S</code> được những quyền truy nhập gì (<code>R</code>, <code>W</code>, <code>R, W</code>) vào từng ô?</li>
        <li><strong>Ý c:</strong> Mô tả cơ chế kiểm tra tính toàn vẹn khi người dùng truy xuất dữ liệu sau khi gắn tem.</li>
      </ol>`,
    modeLabel: byRow
      ? 'Mỗi khóa dùng cho MỘT HÀNG (k0 → H1, k1 → H2, k2 → H3, k3 → H4)'
      : 'Mỗi khóa dùng cho MỘT CỘT (K1 → HoTen, K2 → NamSinh, K3 → ChucVu, K4 → Luong)',
    userLabel: `${userName} (nhãn S)`,
    cols: ['HoTen', 'NamSinh', 'ChucVu', 'Luong'],
    rows,
    keyForCell: byRow ? (rIdx) => `k${rIdx}` : (_rIdx, cIdx) => `K${cIdx + 1}`,
    integritySample: `TFE (Bộ lọc tin cậy) đứng giữa giao diện người dùng và Untrusted DBMS, nắm giữ độc quyền bộ khóa bí mật ${byRow ? 'k0..k3 (theo hàng)' : 'K1..K4 (theo cột)'}.
Khi lưu: TFE tạo Tem = E_k(Dữ liệu + Nhãn của dữ liệu).
Khi truy xuất: Untrusted DBMS gửi (Dữ liệu, Nhãn, Tem) về TFE; TFE giải mã/tính lại tem bằng khóa bí mật để đối chiếu. Nếu dữ liệu hoặc nhãn bị sửa đổi trái phép hay tráo đổi giữa các ${byRow ? 'hàng' : 'cột'}, tem sẽ không khớp -> TFE phát hiện vi phạm toàn vẹn và từ chối truy xuất.`
  };
}

// ============================================================================
// 5. Cell Suppression (TONGLUONG) & Transaction Random Generator
// ============================================================================

let cellSeq = 1;

export function generateRandomCellSuppression() {
  const kPct = pick([80, 85, 90]);
  // Generate 3x3 grid with guaranteed primary cells (Count <= 1 and/or n=1 dominance)
  // Place 3 primary cells in an L-shape (rA,cA), (rB,cA), (rB,cB) so (rA,cB) is uniquely the clean secondary suppression!
  const rowOrder = shuffle([0, 1, 2]);
  const colOrder = shuffle([0, 1, 2]);
  const rA = rowOrder[0], rB = rowOrder[1], rC = rowOrder[2];
  const cA = colOrder[0], cB = colOrder[1], cC = colOrder[2];

  const rowLabels = ['< 27', '27 - 30', '> 30'];
  const grid = Array.from({ length: 3 }, (_, r) => ({
    rowLabel: rowLabels[r],
    total: 0,
    cells: Array.from({ length: 3 }, (_, c) => ({
      id: `${r + 1},${c + 1}`,
      sum: 0,
      text: '',
      detail: '',
      expected: 'visible'
    }))
  }));

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const cell = grid[r].cells[c];
      if ((r === rA && c === cA) || (r === rB && c === cA)) {
        // Count = 1 -> primary
        const val = (25 + Math.floor(Math.random() * 25)) * 100;
        cell.sum = val;
        cell.text = `${val} (1)`;
        cell.detail = 'Count = 1';
        cell.expected = 'primary';
      } else if (r === rB && c === cB) {
        // Either Count = 0 OR Dominance >= kPct -> primary!
        if (Math.random() < 0.5) {
          cell.sum = 0;
          cell.text = '0 (0)';
          cell.detail = 'Count = 0';
          cell.expected = 'primary';
        } else {
          const small = 500;
          const big = 5500; // 5500/6000 = 91.7% >= 90%
          cell.sum = small + big;
          cell.text = `${cell.sum} (2)`;
          cell.detail = `${small} + ${big} (${((big / cell.sum) * 100).toFixed(1)}%)`;
          cell.expected = 'primary';
        }
      } else {
        // Safe Count = 2 cell (< kPct, e.g. 52% - 68%)
        const a = (20 + Math.floor(Math.random() * 20)) * 100;
        const b = (25 + Math.floor(Math.random() * 20)) * 100;
        const hi = Math.max(a, b);
        const lo = Math.min(a, b);
        const sum = hi + lo;
        cell.sum = sum;
        cell.text = `${sum} (2)`;
        cell.detail = `${lo} + ${hi} (${((hi / sum) * 100).toFixed(1)}%)`;
        cell.expected = (r === rA && c === cB) ? 'secondary' : 'visible';
      }
    }
  }

  // Compute row & col totals
  const colTotals = [0, 0, 0];
  let grandTotal = 0;
  for (let r = 0; r < 3; r++) {
    grid[r].total = grid[r].cells.reduce((s, cell) => s + cell.sum, 0);
    for (let c = 0; c < 3; c++) colTotals[c] += grid[r].cells[c].sum;
    grandTotal += grid[r].total;
  }

  const txAmount = pick([500, 750, 1000, 1500, 2000]);
  const secCoord = `(${rA + 1},${cB + 1})`;
  const priCoords = [`(${rA + 1},${cA + 1})`, `(${rB + 1},${cA + 1})`, `(${rB + 1},${cB + 1})`];

  return {
    id: `cell-rnd-${Date.now()}-${cellSeq++}`,
    isRandom: true,
    title: `🎲 Đề ngẫu nhiên #${cellSeq - 1} (n = 1, k = ${kPct}%)`,
    kPct,
    grid,
    colTotals,
    grandTotal,
    priCoords,
    secCoord,
    txAmount
  };
}

// ============================================================================
// 6. Open Essay Random Generator (Additional Exam-Faithful Theory Questions)
// ============================================================================

const EXTRA_OPEN_ESSAYS = [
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
