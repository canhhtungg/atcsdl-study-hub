export const EXAM_FREQUENCY = [
  { topic: 'System R (Đệ quy / Không đệ quy theo nhãn t)', count: '7 / 9 đề', score: '3.0 – 3.5đ', day: 1, priority: 'Cao nhất' },
  { topic: 'SDB: Tracker Kiểu 1/2 + SQL + Hạn chế/Gây nhiễu', count: '6 / 9 đề', score: '3.0 – 4.0đ', day: 2, priority: 'Cao nhất' },
  { topic: 'MAC vs DAC, MLS & Bell-Lapadula', count: '5 / 9 đề', score: '2.5 – 3.0đ', day: 3, priority: 'Rất cao' },
  { topic: 'Integrity Lock (Gắn tem Hàng/Cột + BLP + Toàn vẹn)', count: '2 / 9 đề', score: '3.0 – 4.0đ', day: 3, priority: 'Trọng tâm mới' },
  { topic: 'Chương 4: Mật mã trong CSDL (Lợi ích, 3 chiến lược, TDE)', count: '3 / 9 đề', score: '2.0 – 3.0đ', day: 5, priority: 'Trọng tâm mới' },
  { topic: 'Thiết kế CSDL an toàn (E-R → Lược đồ → SQL → 6 ý)', count: '2 / 9 đề', score: '3.0 – 4.0đ', day: 4, priority: 'Quan trọng' },
  { topic: 'Toàn vẹn dữ liệu, Giao dịch & Kỹ thuật Giấu ô', count: '2 / 9 đề', score: '2.5 – 3.0đ', day: 4, priority: 'Trung bình' },
  { topic: 'Chương 6: Kiểm toán CSDL & Database IDS', count: '2 / 9 đề', score: '2.0 – 3.0đ', day: 5, priority: 'Theo đề cương' }
];

export const EXAMS = [
  {
    id: 'at20-831',
    title: 'Đề chính thức AT20 — Mã đề 831',
    period: 'HK1 2025–2026 · 90 phút',
    tags: ['Mật mã Ch4 (3đ)', 'System R không đệ quy (3đ)', 'Integrity Lock theo HÀNG (4đ)'],
    assets: [{ type: 'pdf', src: './assets/exams/at20-ma-831.pdf', label: 'Đề gốc PDF (2 trang)' }],
    summaryHtml: `
      <ul>
        <li><strong>Câu 1 (3đ):</strong> (a) Lợi ích, nguyên tắc và tác động của mã hóa dữ liệu đối với tổ chức/doanh nghiệp. (b) Các phương pháp/chiến lược mã hóa CSDL.</li>
        <li><strong>Câu 2 (3đ):</strong> Vẽ sơ đồ 10 lệnh gán quyền System R (<code>M, N, L, G, F, E, H, P, K</code>; lưu ý đảo nhãn <code>t=30</code> sau <code>t=36</code>). Thực hiện <strong>N thu hồi không đệ quy của F hai quyền S và I</strong>.</li>
        <li><strong>Câu 3 (4đ):</strong> Kiến trúc Khóa toàn vẹn (Integrity Lock) với 4 khóa <code>k0, k1, k2, k3</code> <strong>mỗi khóa dùng cho một HÀNG</strong>; xác định quyền của <code>Minhph</code> nhãn <code>S</code> vào từng ô; mô tả tính toàn vẹn khi truy xuất.</li>
      </ul>
    `,
    answerHtml: `
      <p><strong>Câu 1:</strong> 8 lợi ích · 2 nguyên tắc (khóa ngẫu nhiên; phụ thuộc thuật toán/khóa/kích thước/thực thi) · Tác động hiệu suất · 3 chiến lược (Trong DBMS mức lưu trữ / mức CSDL; Ngoài DBMS mức ứng dụng) + Truy vấn bản mã + TDE.</p>
      <p><strong>Câu 2:</strong> Sắp xếp <code>t = 11, 13, 16, 20, 25, 30, 33, 36, 39, 41</code>. Xóa <code>N→F(25,SI)</code>; <code>F</code> còn <code>(S,U)</code> từ <code>L(33)</code>; <code>F→H(30,SI)</code> xảy ra tại <code>30 &lt; 33</code> nên thay bằng <code>N→H(30,SI)</code>; <code>F→P(36,IU)</code> tách thành <code>N→P(36,I)</code> + giữ <code>F→P(36,U)</code>; <code>K</code> giữ <code>I</code> từ <code>P(39)</code>; <code>G</code> giữ <code>U</code> từ <code>F(41)</code>.</p>
      <p><strong>Câu 3:</strong> Gắn tem theo hàng <code>k0</code> (H1), <code>k1</code> (H2), <code>k2</code> (H3), <code>k3</code> (H4) theo mẫu <code>E_ki(DL + Nhãn)</code>. Quyền <code>Minhph (S)</code>: H1 <code>(R,R,R,R/W)</code>; H2 <code>(R/W,R,R,R/W)</code>; H3 <code>(W,R/W,W,W)</code>; H4 <code>(R/W,R,W,W)</code>. TFE kiểm tra tem bằng khóa bí mật để phát hiện sửa/tráo.</p>
    `
  },
  {
    id: 'de-943',
    title: 'Đề chính thức — Mã đề 943',
    period: 'HK1 2024–2025 · 90 phút',
    tags: ['Ch1 6 thuật ngữ (3đ)', 'System R đệ quy (3đ)', 'SDB Tracker + SQL (4đ)'],
    assets: [
      { type: 'image', src: './assets/exams/de-943-p1.jpg', label: 'Trang 1' },
      { type: 'image', src: './assets/exams/de-943-p2.jpg', label: 'Trang 2' }
    ],
    summaryHtml: `
      <ul>
        <li><strong>Câu 1 (3đ):</strong> (a) Tại sao phải bảo vệ CSDL & các hiểm họa tấn công. (b) Phân biệt 6 thuật ngữ: <code>Database, DBMS, SQL, PL/SQL, SQL Server, MySQL</code>.</li>
        <li><strong>Câu 2 (3đ):</strong> Vẽ sơ đồ 8 lệnh System R (<code>B, A, C, E, D, G, H</code>). Thực hiện <strong>E thu hồi đệ quy của C hai quyền S và D</strong>.</li>
        <li><strong>Câu 3 (4đ):</strong> (a) <code>Working knowledge</code> & <code>Supplementary knowledge</code>. (b) Bảng <code>NhanVien</code> 6 bản ghi, <code>k=2</code>, <code>C = (Phong='Marketing') ∧ (Tuoi=42) ∧ (GioiTinh='M')</code> → chứng minh nhạy cảm, tấn công tính <code>Count(C)</code>, <code>Sum(C, Luong)</code> và viết chuỗi SQL.</li>
      </ul>
    `,
    answerHtml: `
      <p><strong>Câu 1:</strong> 4 lý do bảo vệ + 2 nhóm hiểm họa (Ngẫu nhiên / Có chủ ý) + bảng phân biệt 6 thuật ngữ.</p>
      <p><strong>Câu 2:</strong> Sắp xếp <code>t = 12, 13, 14, 17, 20, 25, 30, 33</code>. Xóa <code>E→C(20,SD)</code> → mất dây chuyền quyền <code>D</code> ở <code>C, D, H, G</code>; giữ nguyên quyền <code>S</code> ở <code>C→D(25), D→H(30), H→G(33)</code> nhờ nguồn <code>B→C(13 &lt; 25)</code>.</p>
      <p><strong>Câu 3:</strong> Miền hợp lệ <code>[2, 4]</code>. Tránh bẫy <code>A=(Phong='Marketing')</code> (làm <code>|T|=1 &lt; 2</code>)! Chọn <code>A=(GioiTinh='M')</code> (<code>|A|=3</code>), <code>T = A ∧ ¬((Phong='Marketing') ∧ (Tuoi=42))</code> (<code>|T|=2</code>). <code>Count(C) = 3 - 2 = 1</code>; <code>Sum = 33500 - 24000 = 9500</code> + 4 lệnh SQL chuẩn.</p>
    `
  },
  {
    id: 'at15-01',
    title: 'Đề chính thức AT15 — Đề số 01',
    period: '05/12/2021 · 90 phút',
    tags: ['MAC vs DAC (2.5đ)', 'System R đệ quy (3.5đ)', 'SDB N=5 + SQL (4đ)'],
    assets: [{ type: 'pdf', src: './assets/exams/at15-de-01.pdf', label: 'Đề gốc PDF (2 trang)' }],
    summaryHtml: `
      <ul>
        <li><strong>Câu 1 (2.5đ):</strong> Đặc điểm MAC và DAC trong CSDL, sự khác nhau và ví dụ các DBMS sử dụng.</li>
        <li><strong>Câu 2 (3.5đ):</strong> Trình bày gán/thu hồi System R + cú pháp SQL; vẽ sơ đồ & thu hồi đệ quy <code>E → C (S, D)</code>.</li>
        <li><strong>Câu 3 (4đ):</strong> SDB là gì, phân biệt với CSDL thường; bảng <code>NhanVien</code> (N=5), <code>C = (Phong='Tổ chức') ∧ (Tuoi=33) ∧ (GioiTinh='F')</code> → tấn công tính <code>Count(C), Sum(C, Luong)</code> + SQL + cơ chế chống tấn công.</li>
      </ul>
    `,
    answerHtml: `
      <p><strong>Câu 1:</strong> So sánh MAC vs DAC (nhãn vs chủ sở hữu, MLS, ưu/nhược, ví dụ Oracle OLS/DB2 vs MySQL/SQL Server).</p>
      <p><strong>Câu 2:</strong> Trùng dữ liệu System R với Mã 943: quyền <code>D</code> mất hoàn toàn ở <code>C, D, H, G</code>; quyền <code>S</code> giữ nhờ <code>B→C(13)</code>.</p>
      <p><strong>Câu 3:</strong> Chủ động giả sử <code>k = 2</code> (<code>2 ≤ |X| ≤ 3</code>). Chọn <code>A = (Phong='Tổ chức')</code> (<code>|A|=3</code>), <code>T = A ∧ ¬B</code> (<code>|T|=2</code>) → <code>Count(C)=1</code>, <code>Sum = 13300 - 10800 = 2500</code> + SQL. Chống lại bằng Kiểm soát kích cỡ mở rộng / Giấu ô / Gây nhiễu.</p>
    `
  },
  {
    id: 'at15-02',
    title: 'Đề chính thức AT15 — Đề số 02',
    period: '05/12/2021 · 90 phút',
    tags: ['Toàn vẹn & Giao dịch (2.5đ)', 'System R không đệ quy (3.5đ)', 'Thiết kế CSDL (4đ)'],
    assets: [{ type: 'pdf', src: './assets/exams/at15-de-02.pdf', label: 'Đề gốc PDF (2 trang)' }],
    summaryHtml: `
      <ul>
        <li><strong>Câu 1 (2.5đ):</strong> Các phương pháp toàn vẹn tích hợp trong DBMS; 5 giai đoạn giao dịch & mô tả giao dịch chuyển 500 giữa <code>accountA</code> và <code>accountB</code>.</li>
        <li><strong>Câu 2 (3.5đ):</strong> Kiểm soát hạn chế kích cỡ tập truy vấn SDB; vẽ sơ đồ & <strong>B thu hồi không đệ quy của C các quyền S, U, D</strong>.</li>
        <li><strong>Câu 3 (4đ):</strong> Thiết kế CSDL Trường Cao đẳng Cộng đồng (E-R, lược đồ, SQL <code>SinhVien, Diem, MonHoc</code>, giải pháp thiết kế an toàn).</li>
      </ul>
    `,
    answerHtml: `
      <p><strong>Câu 1:</strong> 8 cơ chế toàn vẹn (Data Type, NOT NULL, DEFAULT, IDENTITY, Constraints, Rules, Triggers, Indexes) + 5 bước Transaction + SQL chuyển 500 kèm <code>INSERT INTO journal</code> và <code>COMMIT/ROLLBACK</code>.</p>
      <p><strong>Câu 2:</strong> Xóa <code>B→C(15,SUD)</code>. <code>C</code> còn <code>(S,I,U)</code> từ <code>E(18)</code>. Thay <code>C→D(16,SD)</code> thành <code>B→D(16,SD)</code> (giữ <code>D→H</code>). Với <code>C→G(20,SI)</code>: quyền <code>S</code> vừa giữ <code>C→G(20,S)</code> vừa thêm <code>B→G(20,S)</code> (TH3), giữ <code>C→G(20,I)</code>.</p>
      <p><strong>Câu 3:</strong> 7 lược đồ chuẩn (có <code>HoSoLyLich</code> 1-1 và <code>Diem(MaSV, MaMon, LanThi, DiemThi)</code>) + SQL 3 bảng + 6 ý thiết kế an toàn.</p>
    `
  },
  {
    id: 'at12-mb-02',
    title: 'Đề AT12_MB — Đề số 02',
    period: '24/12/2018 · 90 phút',
    tags: ['MLS & BLP (2.5đ)', 'Mã hóa & System R không đệ quy (3.5đ)', 'SDB CONGNHAN (4đ)'],
    assets: [{ type: 'image', src: './assets/exams/at12-mb-de-02.jpg', label: 'Ảnh đề gốc' }],
    summaryHtml: `
      <ul>
        <li><strong>Câu 1 (2.5đ):</strong> Mô hình an toàn, hệ thống MLS (MAC hay DAC?), mô hình Bell-Lapadula và ứng dụng.</li>
        <li><strong>Câu 2 (3.5đ):</strong> Các vấn đề cần quan tâm khi mã hóa CSDL; System R khi <strong>E thu hồi không đệ quy của C các quyền S, I, U</strong>.</li>
        <li><strong>Câu 3 (4đ):</strong> Working/Supplementary knowledge; bảng <code>CONGNHAN</code> (N=6, k=2), <code>C = (Phong='Lập trình') ∧ (ChucVu='Giám sát viên') ∧ (GioiTinh='M')</code> → tấn công Tracker + SQL.</li>
      </ul>
    `,
    answerHtml: `
      <p><strong>Câu 2:</strong> Xóa <code>E→C(18,SIU)</code>. Giữ <code>C→D(16,SD)</code> và <code>D→H(21,S)</code> vì <code>16 &lt; 18</code> (TH1). Với <code>C→G(20,SI)</code>: vừa giữ <code>C→G(20,S)</code> vừa thêm <code>E→G(20,S,I)</code> (TH2+TH3).</p>
      <p><strong>Câu 3:</strong> <code>A=(Phong='Lập trình')</code> (<code>|A|=3</code>), <code>T=A∧¬B</code> (<code>|T|=2</code>) → <code>Count(C)=1</code>, <code>Sum = 12700 - 7700 = 5000</code>.</p>
    `
  },
  {
    id: 'de-mau-03',
    title: 'Đề mẫu 03 — Thu hồi 2 lần & SDB',
    period: 'Đề lưu hành · 90 phút',
    tags: ['Ch1 6 thuật ngữ (2.5đ)', 'System R không đệ quy 2 lần (3.5đ)', 'SDB N=5 (4đ)'],
    assets: [{ type: 'image', src: './assets/exams/de-mau-03.jpg', label: 'Ảnh đề gốc' }],
    summaryHtml: `
      <ul>
        <li><strong>Câu 1 (2.5đ):</strong> Lý do bảo vệ CSDL, hiểm họa & phân biệt 6 thuật ngữ Ch1.</li>
        <li><strong>Câu 2 (3.5đ):</strong> So sánh thu hồi đệ quy vs không đệ quy; 10 lệnh System R → thực hiện <strong>B thu hồi không đệ quy (D, I) của F</strong>, sau đó <strong>F thu hồi không đệ quy (U) của D</strong>.</li>
        <li><strong>Câu 3 (4đ):</strong> SDB bảng <code>NhanVien</code> (N=5), <code>C = (Phong='Tổ chức') ∧ (Tuoi=33) ∧ (GioiTinh='F')</code>.</li>
      </ul>
    `,
    answerHtml: `
      <p><strong>Câu 2:</strong> Lần 1 (xóa <code>B→F(15,ID)</code>): chuyển <code>I</code> trên <code>F→D(19)</code> thành <code>B→D(19,I)</code>; chuyển <code>D</code> trên <code>F→G(21)</code> thành <code>B→G(21,D)</code>; chuyển <code>I</code> trên <code>F→H(23)</code> thành <code>B→H(23,I)</code>. Lần 2 (xóa <code>F→D(19,U)</code>): <code>D</code> không có cạnh ra mang <code>U</code> → chỉ mất duy nhất quyền <code>U</code> của <code>D</code>.</p>
      <p><strong>Câu 3:</strong> Giả sử <code>k=2</code>, chọn <code>A=(Phong='Tổ chức')</code> → <code>Count(C)=1</code>, <code>Sum=2500</code>.</p>
    `
  },
  {
    id: 'at9-01',
    title: 'Đề AT9 — Đề số 01 (Giấu ô & Gây nhiễu)',
    period: 'HK2 2015–2016 · 90 phút',
    tags: ['3 cấu hình xử lý (2.5đ)', 'Bộ nhớ (2.5đ)', 'Giấu ô TONGLUONG (3đ)', 'Hạn chế vs Gây nhiễu (2đ)'],
    assets: [
      { type: 'image', src: './assets/exams/at9-de-01-p1.jpg', label: 'Trang 1' },
      { type: 'image', src: './assets/exams/at9-de-01-p2.jpg', label: 'Trang 2' }
    ],
    summaryHtml: `
      <ul>
        <li><strong>Câu 1 (2.5đ):</strong> Các mô hình xử lý CSDL (vẽ hình, vị trí đặt dữ liệu).</li>
        <li><strong>Câu 2 (2.5đ):</strong> Bảo vệ bộ nhớ bằng thanh ghi rào và tái định vị (<code>Vật lý = Logic + K</code>).</li>
        <li><strong>Câu 3 (3đ):</strong> Kỹ thuật Giấu ô trên bảng <code>TONGLUONG</code> với <code>n = 1, k = 90%</code>.</li>
        <li><strong>Câu 4 (2đ):</strong> So sánh Hạn chế vs Gây nhiễu; vẽ hình phân biệt Gây nhiễu dữ liệu và Gây nhiễu đầu ra.</li>
      </ul>
    `,
    answerHtml: `
      <p><strong>Câu 3:</strong> 3 ô giấu chính theo <code>Count ≤ 1</code>: <code>(1,2)</code>, <code>(2,2)</code>, <code>(2,3)</code>. Kiểm tra <code>n=1, k=90%</code>: cao nhất là <code>(3,3)</code> đạt <code>86.7% &lt; 90%</code> → không thêm ô chính. <strong>Giấu bổ sung ô <code>(1,3)</code></strong> để Hàng 1 và Cột 3 đều có 2 ô bị giấu.</p>
    `
  },
  {
    id: 'at9-02',
    title: 'Đề AT9 — Đề số 02 (Thiết kế CSDL & IDS)',
    period: 'HK2 2015–2016 · 90 phút',
    tags: ['Mô hình & BLP (2.5đ)', 'Bộ nhớ (2.5đ)', 'Thiết kế công ty ABC (3đ)', 'HIDS vs NIDS (2đ)'],
    assets: [{ type: 'image', src: './assets/exams/at9-de-02.jpg', label: 'Ảnh đề gốc' }],
    summaryHtml: `
      <ul>
        <li><strong>Câu 1 (2.5đ):</strong> Mô hình an toàn (2 loại, ví dụ) & Bell-Lapadula.</li>
        <li><strong>Câu 2 (2.5đ):</strong> Bảo vệ bộ nhớ bằng thanh ghi cơ sở và thanh ghi giới hạn.</li>
        <li><strong>Câu 3 (3đ):</strong> Thiết kế CSDL công ty ABC (Phòng ban, Nhân viên, Phân xưởng, Dự án, Vật tư), SQL tạo bảng và thiết kế an toàn.</li>
        <li><strong>Câu 4 (2đ):</strong> IDS là gì? So sánh HIDS và NIDS kèm ví dụ (OSSEC, Snort).</li>
      </ul>
    `,
    answerHtml: `
      <p><strong>Câu 3:</strong> Chú ý tạo đủ <strong>2 bảng trung gian</strong> cho 2 quan hệ <code>n-n</code>: <code>ThamGia(MaPX, MaDA)</code> và <code>SuDung(MaDA, MaVT, SoLuong)</code>; các bảng còn lại gồm <code>PhongBan</code>, <code>NhanVien(FK MaPB)</code>, <code>PhanXuong</code>, <code>DuAn(FK MaNV_ChuNhiem)</code>, <code>VatTu</code>.</p>
    `
  },
  {
    id: 'at9-03',
    title: 'Đề AT9 — Đề số 03 (Integrity Lock theo CỘT)',
    period: 'HK2 2015–2016 · 90 phút',
    tags: ['MLS & BLP (2.5đ)', 'System R & SQL (2.5đ)', 'Integrity Lock theo CỘT (3đ)', 'Oracle & Mã hóa (2đ)'],
    assets: [{ type: 'image', src: './assets/exams/at9-de-03.jpg', label: 'Ảnh đề gốc' }],
    summaryHtml: `
      <ul>
        <li><strong>Câu 1 (2.5đ):</strong> Mô hình an toàn, MLS (MAC hay DAC?) và Bell-Lapadula.</li>
        <li><strong>Câu 2 (2.5đ):</strong> Đặc quyền hệ thống vs đối tượng + SQL; so sánh thu hồi đệ quy vs không đệ quy.</li>
        <li><strong>Câu 3 (3đ):</strong> Kiến trúc Integrity Lock (dùng cho DBMS nào? tại sao gọi là khóa toàn vẹn?); gắn tem bằng 4 khóa <code>K1, K2, K3, K4</code> <strong>mỗi khóa dùng cho một CỘT</strong>; quyền user <code>A</code> nhãn <code>S</code>; mô tả toàn vẹn.</li>
        <li><strong>Câu 4 (2đ):</strong> Bảo mật trong Oracle (5 cơ chế) & 4 câu hỏi/vấn đề khi mã hóa CSDL.</li>
      </ul>
    `,
    answerHtml: `
      <p><strong>Câu 3:</strong> Dùng cho TRUDATA/Mitre. Gắn tem theo cột: cột <code>HoTen</code> dùng <code>K1</code>, <code>Tuoi</code> dùng <code>K2</code>, <code>ChucVu</code> dùng <code>K3</code>, <code>Luong</code> dùng <code>K4</code> theo mẫu <code>E_Ki(DL + Nhãn)</code>. User <code>A (S)</code>: ô <code>C → R</code>, ô <code>S → R, W</code>, ô <code>TS → W</code>.</p>
    `
  }
];
