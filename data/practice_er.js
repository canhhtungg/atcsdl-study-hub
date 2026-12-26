import { normalizeText } from '../js/essay_grader.js';

export const ER_EXERCISES = [
  {
    id: 'er-cdcd',
    title: 'AT15 Đề 2 — Trường Cao đẳng Cộng đồng',
    descriptionHtml: `
      <p>“Trường Cao Đẳng Cộng Đồng có nhiều <strong>Khoa</strong>, mỗi khoa có nhiều <strong>Ngành đào tạo</strong>, mỗi ngành có nhiều <strong>Lớp học</strong> (<code>MaLop, TenLop, SiSo</code>). Một <strong>Sinh viên</strong> (<code>MaSV, HoTen, NgaySinh, GioiTinh, DiaChi</code>) thuộc 1 lớp. Sinh viên học nhiều <strong>Môn học</strong> (<code>MaMon, TenMon, SoTrinh</code>), có điểm thi và có thể thi lại lần 1, 2, 3. Mỗi sinh viên có 1 <strong>Hồ sơ lý lịch</strong> (<code>SoLyLich, NgayVaoDoan, NgayVaoDang...</code>).”</p>
    `,
    entityPalette: [
      { id: 'Khoa', attrs: [{ name: 'MaKhoa', pk: true }, { name: 'TenKhoa', pk: false }] },
      { id: 'Nganh', attrs: [{ name: 'MaNganh', pk: true }, { name: 'TenNganh', pk: false }] },
      { id: 'Lop', attrs: [{ name: 'MaLop', pk: true }, { name: 'TenLop', pk: false }, { name: 'SiSo', pk: false }] },
      { id: 'SinhVien', attrs: [{ name: 'MaSV', pk: true }, { name: 'HoTen', pk: false }, { name: 'NgaySinh', pk: false }, { name: 'GioiTinh', pk: false }] },
      { id: 'HoSoLyLich', attrs: [{ name: 'SoLyLich', pk: true }, { name: 'NgayVaoDoan', pk: false }, { name: 'NgayVaoDang', pk: false }] },
      { id: 'MonHoc', attrs: [{ name: 'MaMon', pk: true }, { name: 'TenMon', pk: false }, { name: 'SoTrinh', pk: false }] }
    ],
    answerEntities: [
      { id: 'Khoa', x: 95, y: 75, attrs: [{ name: 'MaKhoa', pk: true }, { name: 'TenKhoa', pk: false }] },
      { id: 'Nganh', x: 335, y: 75, attrs: [{ name: 'MaNganh', pk: true }, { name: 'TenNganh', pk: false }] },
      { id: 'Lop', x: 575, y: 75, attrs: [{ name: 'MaLop', pk: true }, { name: 'TenLop', pk: false }, { name: 'SiSo', pk: false }] },
      { id: 'SinhVien', x: 335, y: 245, attrs: [{ name: 'MaSV', pk: true }, { name: 'HoTen', pk: false }, { name: 'NgaySinh', pk: false }, { name: 'GioiTinh', pk: false }] },
      { id: 'HoSoLyLich', x: 105, y: 375, attrs: [{ name: 'SoLyLich', pk: true }, { name: 'NgayVaoDoan', pk: false }, { name: 'NgayVaoDang', pk: false }] },
      { id: 'MonHoc', x: 575, y: 375, attrs: [{ name: 'MaMon', pk: true }, { name: 'TenMon', pk: false }, { name: 'SoTrinh', pk: false }] }
    ],
    answerRelations: [
      { from: 'Khoa', to: 'Nganh', card: '1-n', label: 'có' },
      { from: 'Nganh', to: 'Lop', card: '1-n', label: 'có' },
      { from: 'Lop', to: 'SinhVien', card: '1-n', label: 'gồm' },
      { from: 'SinhVien', to: 'HoSoLyLich', card: '1-1', label: 'có' },
      { from: 'SinhVien', to: 'MonHoc', card: 'n-n', label: 'Diem (LanThi, DiemThi)' }
    ],
    schemaSample: `Khoa(MaKhoa, TenKhoa)
Nganh(MaNganh, TenNganh, MaKhoa) [FK: MaKhoa]
Lop(MaLop, TenLop, SiSo, MaNganh) [FK: MaNganh]
SinhVien(MaSV, HoTen, NgaySinh, GioiTinh, DiaChi, MaLop) [FK: MaLop]
HoSoLyLich(SoLyLich, NgayVaoDoan, NgayVaoDang, QuaTrinhHocTap, MaSV) [FK + UNIQUE: MaSV]
MonHoc(MaMon, TenMon, SoTrinh)
Diem(MaSV, MaMon, LanThi, DiemThi) [PK: (MaSV, MaMon, LanThi)]`,
    schemaRubric: [
      { id: 'sc1', label: 'Có bảng Khoa, Nganh (FK MaKhoa) và Lop (FK MaNganh)', required: true, weight: 2, matchAll: [['khoa'], ['nganh', 'makhoa'], ['lop', 'manganh']] },
      { id: 'sc2', label: 'Có bảng SinhVien (FK MaLop) và HoSoLyLich (FK MaSV, quan hệ 1-1)', required: true, weight: 3, matchAll: [['sinhvien', 'malop'], ['hosolylich', 'lylich', 'masv']] },
      { id: 'sc3', label: 'Tách bảng trung gian Diem (n-n) với khóa chính có LanThi (MaSV, MaMon, LanThi)', required: true, weight: 3, matchAll: [['diem'], ['masv'], ['mamon'], ['lanthi']] }
    ],
    sqlPrompt: 'Viết các câu lệnh SQL tạo 3 bảng: SinhVien, MonHoc, Diem (đủ PRIMARY KEY, FOREIGN KEY / REFERENCES, NOT NULL, CHECK).',
    sqlSample: `CREATE TABLE SinhVien (
  MaSV VARCHAR(10) PRIMARY KEY,
  HoTen NVARCHAR(50) NOT NULL,
  NgaySinh DATE NOT NULL,
  GioiTinh NVARCHAR(5) CHECK (GioiTinh IN (N'Nam', N'Nữ')),
  DiaChi NVARCHAR(100),
  MaLop VARCHAR(10) NOT NULL REFERENCES Lop(MaLop)
);

CREATE TABLE MonHoc (
  MaMon VARCHAR(10) PRIMARY KEY,
  TenMon NVARCHAR(50) NOT NULL,
  SoTrinh INT NOT NULL CHECK (SoTrinh > 0)
);

CREATE TABLE Diem (
  MaSV VARCHAR(10) NOT NULL REFERENCES SinhVien(MaSV),
  MaMon VARCHAR(10) NOT NULL REFERENCES MonHoc(MaMon),
  LanThi INT NOT NULL CHECK (LanThi BETWEEN 1 AND 4),
  DiemThi FLOAT NOT NULL CHECK (DiemThi BETWEEN 0 AND 10),
  PRIMARY KEY (MaSV, MaMon, LanThi)
);`,
    sqlRubric: [
      { id: 'sq1', label: 'Tạo bảng SinhVien có khóa chính MaSV và khóa ngoại tham chiếu Lop(MaLop)', required: true, weight: 3, matchAll: [['create table sinhvien'], ['masv'], ['primary key'], ['lop']] },
      { id: 'sq2', label: 'Tạo bảng MonHoc có khóa chính MaMon và cột SoTrinh', required: true, weight: 2, matchAll: [['create table monhoc'], ['mamon'], ['sotrinh']] },
      { id: 'sq3', label: 'Tạo bảng Diem có khóa chính kép (MaSV, MaMon, LanThi) và khóa ngoại tới SinhVien, MonHoc', required: true, weight: 3, matchAll: [['create table diem'], ['lanthi'], ['references', 'foreign key']] },
      { id: 'sq4', label: 'Có ràng buộc CHECK toàn vẹn dữ liệu (điểm 0..10 hoặc số trình > 0)', required: true, weight: 2, matchAll: [['check']] }
    ],
    openPrompt: 'Nếu cấp trên yêu cầu bạn thiết kế an toàn cho cơ sở dữ liệu trên, bạn sẽ làm gì?',
    openSample: `1. Xác định dữ liệu nhạy cảm cần bảo vệ ưu tiên theo 3 tiêu chí CIA (đặc biệt bảng Diem và HoSoLyLich).
2. Lựa chọn hệ quản trị CSDL có cơ chế bảo mật mạnh (như Oracle, SQL Server).
3. Triển khai kiểm soát truy nhập chặt chẽ (DAC với GRANT/REVOKE, RBAC theo vai trò giảng viên/sinh viên/phòng đào tạo, hoặc MAC/MLS với nguyên tắc đặc quyền tối thiểu).
4. Áp dụng đầy đủ ràng buộc toàn vẹn dữ liệu (PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, CHECK, TRIGGER).
5. Mã hóa dữ liệu nhạy cảm khi lưu trữ và trên đường truyền (TDE / mã hóa cột) kèm quản lý khóa an toàn.
6. Bật kiểm toán/ghi nhật ký truy nhập (Audit & Logging) và thiết lập sao lưu, phục hồi định kỳ (Backup/Recovery).`,
    openRubric: [
      { id: 'op1', label: 'Xác định dữ liệu nhạy cảm ưu tiên bảo vệ theo CIA (Diem, HoSoLyLich) & chọn DBMS mạnh', required: true, weight: 2, matchAll: [['nhay cam', 'cia', 'diem', 'ly lich'], ['dbms', 'oracle', 'sql server']] },
      { id: 'op2', label: 'Áp dụng kiểm soát truy nhập (DAC/RBAC/MAC, đặc quyền tối thiểu)', required: true, weight: 3, matchAll: [['dac', 'rbac', 'mac', 'phan quyen', 'truy nhap']] },
      { id: 'op3', label: 'Đảm bảo toàn vẹn dữ liệu & mã hóa lưu trữ/truyền dẫn (TDE/cột)', required: true, weight: 3, matchAll: [['toan ven', 'check', 'trigger', 'rang buoc'], ['ma hoa', 'tde']] },
      { id: 'op4', label: 'Thiết lập Kiểm toán/Lưu vết (Audit/Log) và Sao lưu/Phục hồi (Backup)', required: true, weight: 2, matchAll: [['kiem toan', 'audit', 'log'], ['sao luu', 'backup', 'phuc hoi']] }
    ]
  },
  {
    id: 'er-abc',
    title: 'AT9 Đề 2 — Công ty ABC (2 quan hệ n-n)',
    descriptionHtml: `
      <p>“Công ty gồm nhiều <strong>Phòng ban</strong>, mỗi phòng ban có nhiều <strong>Nhân viên</strong>. Có nhiều <strong>Phân xưởng</strong>, mỗi phân xưởng tham gia nhiều <strong>Dự án</strong>, một dự án do nhiều phân xưởng đảm nhiệm (<code>n-n</code>). Mỗi dự án do 1 nhân viên chủ nhiệm, một nhân viên có thể chủ nhiệm nhiều dự án (<code>1-n</code>). Một dự án cần nhiều <strong>Vật tư</strong>, một vật tư được nhiều dự án sử dụng (<code>n-n</code>).”</p>
    `,
    entityPalette: [
      { id: 'PhongBan', attrs: [{ name: 'MaPB', pk: true }, { name: 'TenPB', pk: false }] },
      { id: 'NhanVien', attrs: [{ name: 'MaNV', pk: true }, { name: 'HoTen', pk: false }, { name: 'GioiTinh', pk: false }] },
      { id: 'DuAn', attrs: [{ name: 'MaDA', pk: true }, { name: 'TenDA', pk: false }] },
      { id: 'PhanXuong', attrs: [{ name: 'MaPX', pk: true }, { name: 'TenPX', pk: false }] },
      { id: 'VatTu', attrs: [{ name: 'MaVT', pk: true }, { name: 'TenVT', pk: false }, { name: 'SoLuong', pk: false }] }
    ],
    answerEntities: [
      { id: 'PhongBan', x: 115, y: 85, attrs: [{ name: 'MaPB', pk: true }, { name: 'TenPB', pk: false }] },
      { id: 'NhanVien', x: 430, y: 85, attrs: [{ name: 'MaNV', pk: true }, { name: 'HoTen', pk: false }, { name: 'GioiTinh', pk: false }] },
      { id: 'DuAn', x: 145, y: 265, attrs: [{ name: 'MaDA', pk: true }, { name: 'TenDA', pk: false }] },
      { id: 'PhanXuong', x: 475, y: 265, attrs: [{ name: 'MaPX', pk: true }, { name: 'TenPX', pk: false }] },
      { id: 'VatTu', x: 310, y: 405, attrs: [{ name: 'MaVT', pk: true }, { name: 'TenVT', pk: false }] }
    ],
    answerRelations: [
      { from: 'PhongBan', to: 'NhanVien', card: '1-n', label: 'có' },
      { from: 'NhanVien', to: 'DuAn', card: '1-n', label: 'chủ nhiệm' },
      { from: 'PhanXuong', to: 'DuAn', card: 'n-n', label: 'ThamGia' },
      { from: 'DuAn', to: 'VatTu', card: 'n-n', label: 'SuDung (SoLuong)' }
    ],
    schemaSample: `PhongBan(MaPB, TenPB)
NhanVien(MaNV, HoTen, GioiTinh, MaPB) [FK: MaPB]
DuAn(MaDA, TenDA, MaNV_ChuNhiem) [FK: MaNV_ChuNhiem -> NhanVien(MaNV)]
PhanXuong(MaPX, TenPX)
VatTu(MaVT, TenVT)
ThamGia(MaPX, MaDA) [PK: (MaPX, MaDA) — bảng trung gian n-n]
SuDung(MaDA, MaVT, SoLuong) [PK: (MaDA, MaVT) — bảng trung gian n-n]`,
    schemaRubric: [
      { id: 'sc1', label: 'Có PhongBan và NhanVien (FK MaPB)', required: true, weight: 2, matchAll: [['phongban'], ['nhanvien', 'mapb']] },
      { id: 'sc2', label: 'Có DuAn gắn khóa ngoại tới nhân viên chủ nhiệm (MaNV / MaNV_ChuNhiem)', required: true, weight: 2, matchAll: [['duan'], ['manv']] },
      { id: 'sc3', label: 'Tách đủ 2 bảng trung gian n-n: ThamGia(MaPX, MaDA) và SuDung(MaDA, MaVT)', required: true, weight: 4, matchAll: [['thamgia', 'px_da', 'da_px'], ['sudung', 'da_vt', 'vt_da'], ['mapx'], ['mavt']] }
    ],
    sqlPrompt: 'Viết các câu lệnh SQL tạo các bảng cốt lõi (gồm tối thiểu DuAn, PhanXuong, VatTu và 2 bảng trung gian ThamGia, SuDung).',
    sqlSample: `CREATE TABLE PhongBan (
  MaPB VARCHAR(10) PRIMARY KEY,
  TenPB NVARCHAR(50) NOT NULL
);
CREATE TABLE NhanVien (
  MaNV VARCHAR(10) PRIMARY KEY,
  HoTen NVARCHAR(50) NOT NULL,
  MaPB VARCHAR(10) NOT NULL REFERENCES PhongBan(MaPB)
);
CREATE TABLE DuAn (
  MaDA VARCHAR(10) PRIMARY KEY,
  TenDA NVARCHAR(100) NOT NULL,
  MaNV_ChuNhiem VARCHAR(10) NOT NULL REFERENCES NhanVien(MaNV)
);
CREATE TABLE PhanXuong (
  MaPX VARCHAR(10) PRIMARY KEY,
  TenPX NVARCHAR(50) NOT NULL
);
CREATE TABLE VatTu (
  MaVT VARCHAR(10) PRIMARY KEY,
  TenVT NVARCHAR(50) NOT NULL
);
CREATE TABLE ThamGia (
  MaPX VARCHAR(10) NOT NULL REFERENCES PhanXuong(MaPX),
  MaDA VARCHAR(10) NOT NULL REFERENCES DuAn(MaDA),
  PRIMARY KEY (MaPX, MaDA)
);
CREATE TABLE SuDung (
  MaDA VARCHAR(10) NOT NULL REFERENCES DuAn(MaDA),
  MaVT VARCHAR(10) NOT NULL REFERENCES VatTu(MaVT),
  SoLuong INT CHECK (SoLuong > 0),
  PRIMARY KEY (MaDA, MaVT)
);`,
    sqlRubric: [
      { id: 'sq1', label: 'Tạo bảng DuAn có khóa chính MaDA và khóa ngoại tới NhanVien', required: true, weight: 3, matchAll: [['create table duan'], ['mada'], ['references', 'foreign key']] },
      { id: 'sq2', label: 'Tạo bảng trung gian ThamGia có khóa chính kép (MaPX, MaDA)', required: true, weight: 3, matchAll: [['create table thamgia', 'thamgia'], ['mapx'], ['mada'], ['primary key']] },
      { id: 'sq3', label: 'Tạo bảng trung gian SuDung có khóa chính kép (MaDA, MaVT)', required: true, weight: 4, matchAll: [['create table sudung', 'sudung'], ['mavt'], ['primary key']] }
    ],
    openPrompt: 'Nếu cấp trên yêu cầu bạn thiết kế an toàn cho cơ sở dữ liệu công ty ABC, bạn sẽ làm gì?',
    openSample: `1. Phân loại dữ liệu nhạy cảm theo CIA (bảng DuAn, NhanVien, định mức VatTu).
2. Chọn DBMS có cơ chế bảo mật tốt (Oracle, SQL Server).
3. Kiểm soát truy nhập theo vai trò RBAC/DAC (phân quyền riêng cho trưởng phòng, chủ nhiệm dự án, quản đốc phân xưởng, kế toán).
4. Áp dụng đầy đủ ràng buộc toàn vẹn (PK, FK, NOT NULL, CHECK SoLuong > 0, Trigger).
5. Mã hóa dữ liệu nhạy cảm khi lưu trữ (TDE/cột) và trên đường truyền.
6. Thiết lập Kiểm toán (Audit log) và Sao lưu/Phục hồi định kỳ (Backup/Recovery).`,
    openRubric: [
      { id: 'op1', label: 'Phân loại dữ liệu nhạy cảm theo CIA và chọn DBMS mạnh', required: true, weight: 2, matchAll: [['nhay cam', 'cia', 'duan'], ['dbms', 'oracle', 'sql server']] },
      { id: 'op2', label: 'Áp dụng kiểm soát truy nhập (DAC/RBAC/MAC)', required: true, weight: 3, matchAll: [['dac', 'rbac', 'mac', 'phan quyen', 'truy nhap']] },
      { id: 'op3', label: 'Thiết lập toàn vẹn dữ liệu & mã hóa lưu trữ/truyền dẫn', required: true, weight: 3, matchAll: [['toan ven', 'check', 'rang buoc'], ['ma hoa', 'tde']] },
      { id: 'op4', label: 'Bật Kiểm toán (Audit/Log) và Sao lưu/Phục hồi (Backup)', required: true, weight: 2, matchAll: [['kiem toan', 'audit', 'log'], ['sao luu', 'backup']] }
    ]
  }
];

function canonicalCard(card, flipped) {
  let c = String(card || '').trim().toLowerCase().replace(/[:\s]+/g, '-');
  if (c === '11') c = '1-1';
  else if (c === '1n' || c === '1m') c = '1-n';
  else if (c === 'n1' || c === 'm1') c = 'n-1';
  else if (c === 'nn' || c === 'nm' || c === 'mn' || c === 'n-m' || c === 'm-n') c = 'n-n';
  else if (c === '1-m') c = '1-n';
  else if (c === 'm-1') c = 'n-1';

  if (!flipped) return c;
  if (c === '1-n') return 'n-1';
  if (c === 'n-1') return '1-n';
  return c;
}

/**
 * Pure grader for E-R model (entities + PKs + relationships & cardinalities).
 */
export function gradeERDiagram(userEntities, userRelations, expectedEntities, expectedRelations) {
  const userEntMap = new Map(
    (userEntities || []).map((e) => [normalizeText(e.id), e])
  );

  const missingEntities = [];
  const missingPks = [];

  for (const exp of expectedEntities) {
    const k = normalizeText(exp.id);
    const found = userEntMap.get(k);
    if (!found) {
      missingEntities.push(exp.id);
    } else {
      const hasPk = (found.attrs || []).some((a) => a.pk);
      if (!hasPk) missingPks.push(exp.id);
    }
  }

  const missingRels = [];
  for (const er of expectedRelations) {
    const a = normalizeText(er.from);
    const b = normalizeText(er.to);
    const match = (userRelations || []).some((ur) => {
      const ua = normalizeText(ur.from);
      const ub = normalizeText(ur.to);
      if (ua === a && ub === b) return canonicalCard(ur.card, false) === canonicalCard(er.card, false);
      if (ua === b && ub === a) return canonicalCard(ur.card, true) === canonicalCard(er.card, false);
      return false;
    });
    if (!match) missingRels.push(`${er.from} (${er.card}) ${er.to}`);
  }

  const totalChecks = expectedEntities.length + expectedRelations.length;
  const hitChecks = (expectedEntities.length - missingEntities.length) + (expectedRelations.length - missingRels.length);
  const passed = missingEntities.length === 0 && missingPks.length === 0 && missingRels.length === 0;
  const percentage = totalChecks > 0 ? Math.round((hitChecks / totalChecks) * 100) : 0;

  return { passed, percentage, missingEntities, missingPks, missingRels };
}
