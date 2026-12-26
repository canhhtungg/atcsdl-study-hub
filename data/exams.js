export const EXAM_FREQUENCY = [
  { topic: 'System R (Vẽ sơ đồ & thu hồi Đệ quy / Không đệ quy)', count: '7 / 9 đề', score: '3.0 – 3.5đ', day: 1, practice: '#/practice/systemr', priority: 'Cao nhất' },
  { topic: 'SDB: Tracker Kiểu 1/2 + SQL + Hạn chế/Gây nhiễu', count: '6 / 9 đề', score: '3.0 – 4.0đ', day: 2, practice: '#/practice/sdb', priority: 'Cao nhất' },
  { topic: 'MAC vs DAC, MLS & Bell-Lapadula', count: '5 / 9 đề', score: '2.5 – 3.0đ', day: 3, practice: '#/practice/blp-il', priority: 'Rất cao' },
  { topic: 'Integrity Lock (Gắn tem Hàng/Cột + BLP + Toàn vẹn)', count: '2 / 9 đề', score: '3.0 – 4.0đ', day: 3, practice: '#/practice/blp-il', priority: 'Trọng tâm mới' },
  { topic: 'Chương 4: Mật mã trong CSDL (Lợi ích, 3 chiến lược, TDE)', count: '3 / 9 đề', score: '2.0 – 3.0đ', day: 5, practice: '#/practice/essay', priority: 'Trọng tâm mới' },
  { topic: 'Thiết kế CSDL an toàn (E-R → Lược đồ → SQL → 6 ý)', count: '2 / 9 đề', score: '3.0 – 4.0đ', day: 4, practice: '#/practice/er-sql', priority: 'Quan trọng' },
  { topic: 'Toàn vẹn dữ liệu, Giao dịch & Kỹ thuật Giấu ô', count: '2 / 9 đề', score: '2.5 – 3.0đ', day: 4, practice: '#/practice/cell-tx', priority: 'Trung bình' },
  { topic: 'Chương 6: Kiểm toán CSDL & Database IDS', count: '2 / 9 đề', score: '2.0 – 3.0đ', day: 5, practice: '#/practice/essay', priority: 'Theo đề cương' }
];

export const EXAMS = [
  {
    id: 'at20-831',
    title: 'Đề chính thức AT20 — Mã đề 831',
    period: 'Học viện KTMM · HK1 2025–2026 · 90 phút',
    tags: ['Mật mã Ch4 (3đ)', 'System R không đệ quy (3đ)', 'Integrity Lock theo HÀNG (4đ)'],
    assets: [{ type: 'pdf', src: './assets/exams/at20-ma-831.pdf', label: 'Đề gốc PDF (2 trang)' }],
    summaryHtml: `
      <div class="exam-full-body">
        <h4>Câu 1. (3 điểm)</h4>
        <p>a) Bạn hãy nêu các lợi ích, nguyên tắc và tác động của việc mã hóa dữ liệu đối với một tổ chức, doanh nghiệp?</p>
        <p>b) Bạn hãy trình bày các phương pháp mã hóa CSDL?</p>

        <h4>Câu 2. (3 điểm)</h4>
        <p>a) Bạn hãy vẽ sơ đồ thể hiện kết quả quyền truy cập CSDL sau khi thực hiện dãy các câu lệnh sau:</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Người dùng</th><th>Câu lệnh</th><th class="center">Nhãn thời gian</th></tr></thead>
          <tbody>
            <tr><td>M</td><td>Grant Select, Insert, Delete to N with grant option</td><td class="center">11</td></tr>
            <tr><td>M</td><td>Grant Select, Insert, Update to L with grant option</td><td class="center">13</td></tr>
            <tr><td>N</td><td>Grant Insert, Update to G with grant option</td><td class="center">16</td></tr>
            <tr><td>N</td><td>Grant Select, Insert to F with grant option</td><td class="center">25</td></tr>
            <tr><td>G</td><td>Grant Insert to E without grant option</td><td class="center">20</td></tr>
            <tr><td>L</td><td>Grant Select, Update to F with grant option</td><td class="center">33</td></tr>
            <tr><td>F</td><td>Grant Insert, Update to P with grant option</td><td class="center">36</td></tr>
            <tr><td>F</td><td>Grant Select, Insert to H without grant option</td><td class="center">30</td></tr>
            <tr><td>F</td><td>Grant Update to G without grant option</td><td class="center">41</td></tr>
            <tr><td>P</td><td>Grant Insert to K without grant option</td><td class="center">39</td></tr>
          </tbody>
        </table></div>
        <p>b) Thực hiện thêm: <strong>N thu hồi quyền không đệ quy của F hai quyền Select (S) và Insert (I)</strong>. Bạn hãy vẽ lại sơ đồ thể hiện quyền truy cập và giải thích?</p>

        <h4>Câu 3. (4 điểm)</h4>
        <p>Cho bảng cơ sở dữ liệu sau:</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>HoTen</th><th class="center">Label</th><th class="center">NamSinh</th><th class="center">Label</th><th>ChucVu</th><th class="center">Label</th><th class="center">Luong</th><th class="center">Label</th></tr></thead>
          <tbody>
            <tr><td>Nguyễn Mạnh Hưng</td><td class="center">C</td><td class="center">1989</td><td class="center">C</td><td>Trợ lý</td><td class="center">C</td><td class="center">5000</td><td class="center">S</td></tr>
            <tr><td>Hoàng Thu Huyền</td><td class="center">S</td><td class="center">1995</td><td class="center">C</td><td>Trợ lý</td><td class="center">C</td><td class="center">5500</td><td class="center">S</td></tr>
            <tr><td>Nguyễn Lan Phương</td><td class="center">TS</td><td class="center">1975</td><td class="center">S</td><td>Trưởng ban</td><td class="center">TS</td><td class="center">9000</td><td class="center">TS</td></tr>
            <tr><td>Vũ Minh Toàn</td><td class="center">S</td><td class="center">1983</td><td class="center">C</td><td>Phó ban</td><td class="center">TS</td><td class="center">7500</td><td class="center">TS</td></tr>
          </tbody>
        </table></div>
        <p>a) Bạn hãy giải thích hoạt động của TFE (Trusted Front End) trong kiến trúc Khóa toàn vẹn. Áp dụng kiến trúc Khóa toàn vẹn hãy gắn <em>Tem</em> cho bảng trên với 4 khóa bí mật là <code>k0, k1, k2, k3</code>, <strong>mỗi khóa dùng cho một hàng</strong>.</p>
        <p>b) Sau khi đã gắn tem cho bảng trên, người dùng <em>Minhph</em> có nhãn là <code>S</code> sẽ được các quyền truy nhập gì vào bảng trên.</p>
        <p>c) Bạn hãy mô tả tính toàn vẹn khi người dùng truy xuất dữ liệu vào bảng trên sau khi được gắn Tem.</p>
      </div>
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
    period: 'Học viện KTMM · HK1 2024–2025 · 90 phút',
    tags: ['Ch1 6 thuật ngữ (3đ)', 'System R đệ quy (3đ)', 'SDB Tracker + SQL (4đ)'],
    assets: [
      { type: 'image', src: './assets/exams/de-943-p1.jpg', label: 'Trang 1' },
      { type: 'image', src: './assets/exams/de-943-p2.jpg', label: 'Trang 2' }
    ],
    summaryHtml: `
      <div class="exam-full-body">
        <h4>Câu 1. (3 điểm)</h4>
        <p>a) Tại sao phải bảo vệ cơ sở dữ liệu? Nêu một số hiểm họa, tấn công vào cơ sở dữ liệu.</p>
        <p>b) Bạn hãy phân biệt các khái niệm và thuật ngữ sau: <code>Database</code>, <code>DBMS</code>, <code>SQL</code>, <code>PL/SQL</code>, <code>SQL Server</code>, <code>MySQL</code>.</p>

        <h4>Câu 2. (3 điểm)</h4>
        <p>a) Vẽ sơ đồ thể hiện kết quả quyền truy cập CSDL sau khi thực hiện dãy các câu lệnh sau:</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Người dùng</th><th>Câu lệnh</th><th class="center">Nhãn thời gian</th></tr></thead>
          <tbody>
            <tr><td>B</td><td>Grant Select, Insert, Delete to A with grant option</td><td class="center">12</td></tr>
            <tr><td>B</td><td>Grant Select, Insert, Update to C with grant option</td><td class="center">13</td></tr>
            <tr><td>A</td><td>Grant Select, Insert, Delete to E with grant option</td><td class="center">14</td></tr>
            <tr><td>E</td><td>Grant Select, Delete to C with grant option</td><td class="center">20</td></tr>
            <tr><td>C</td><td>Grant Select, Delete to D with grant option</td><td class="center">25</td></tr>
            <tr><td>C</td><td>Grant Insert to G with grant option</td><td class="center">17</td></tr>
            <tr><td>D</td><td>Grant Select, Delete to H with grant option</td><td class="center">30</td></tr>
            <tr><td>H</td><td>Grant Select, Delete to G without grant option</td><td class="center">33</td></tr>
          </tbody>
        </table></div>
        <p>b) Thực hiện thêm: <strong>E thu hồi quyền đệ quy của C cả hai quyền Select (S) và Delete (D)</strong>. Bạn hãy vẽ lại sơ đồ thể hiện quyền truy cập và giải thích?</p>

        <h4>Câu 3. (4 điểm)</h4>
        <p>a) Bạn hãy trình bày về hai khái niệm <em>Supplementary knowledge</em> và <em>Working knowledge</em> trong cơ sở dữ liệu thống kê.</p>
        <p>b) Cho một bảng cơ sở dữ liệu thống kê <code>NhanVien</code> của một công ty như sau:</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>ID</th><th>Ten</th><th>ChucVu</th><th>Phong</th><th class="center">Tuoi</th><th class="center">GioiTinh</th><th class="center">Luong</th></tr></thead>
          <tbody>
            <tr><td>01</td><td>Hà</td><td>Nhân viên</td><td>Tài vụ</td><td class="center">24</td><td class="center">M</td><td class="center">9000</td></tr>
            <tr><td>02</td><td>Trang</td><td>Trưởng phòng</td><td>Marketing</td><td class="center">42</td><td class="center">F</td><td class="center">22000</td></tr>
            <tr><td>03</td><td>Diệp</td><td>Nhân viên</td><td>Tổ chức</td><td class="center">33</td><td class="center">F</td><td class="center">8000</td></tr>
            <tr><td>04</td><td>Mạnh</td><td>Giám sát viên</td><td>Marketing</td><td class="center">42</td><td class="center">M</td><td class="center">9500</td></tr>
            <tr><td>05</td><td>Vân Anh</td><td>Nhân viên</td><td>Tổ chức</td><td class="center">50</td><td class="center">F</td><td class="center">6500</td></tr>
            <tr><td>06</td><td>Hoàng</td><td>Phó phòng</td><td>Kế hoạch</td><td class="center">48</td><td class="center">M</td><td class="center">15000</td></tr>
          </tbody>
        </table></div>
        <p>Cho <code>C = (Phong = 'Marketing') ∧ (Tuoi = 42) ∧ (GioiTinh = 'M')</code>:</p>
        <ul>
          <li>Các thống kê trên <code>C</code> có phải nhạy cảm không? Vì sao?</li>
          <li>Khi hệ thống áp dụng kiểm soát kích cỡ tập truy vấn với <code>k = 2</code>, bạn hãy tìm cách tấn công để tính các thống kê <code>Count(C)</code> và <code>Sum(C, Luong)</code> trên <code>C</code>. Viết chuỗi các câu lệnh SQL theo cách tấn công để tính được <code>Count(C)</code> và <code>Sum(C, Luong)</code>.</li>
        </ul>
      </div>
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
    period: 'Phân hiệu HVKTMM · 05/12/2021 · 90 phút',
    tags: ['MAC vs DAC (2.5đ)', 'System R đệ quy (3.5đ)', 'SDB N=5 + SQL (4đ)'],
    assets: [{ type: 'pdf', src: './assets/exams/at15-de-01.pdf', label: 'Đề gốc PDF (2 trang)' }],
    summaryHtml: `
      <div class="exam-full-body">
        <h4>Câu 1 (2,5 điểm)</h4>
        <p>Nêu đặc điểm của kiểm soát truy nhập MAC và DAC trong cơ sở dữ liệu và sự khác nhau giữa chúng. Cho ví dụ một số hệ quản trị cơ sở dữ liệu sử dụng các kiểm soát truy nhập này?</p>

        <h4>Câu 2 (3,5 điểm)</h4>
        <p>a) Trình bày việc gán và thu hồi quyền trong mô hình System – R, viết cú pháp câu lệnh cấp quyền và thu hồi quyền?</p>
        <p>b) Vẽ sơ đồ cho dãy câu lệnh gán quyền trong bảng dưới đây:</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Người dùng</th><th>Câu lệnh</th><th class="center">Nhãn thời gian</th></tr></thead>
          <tbody>
            <tr><td>B</td><td>Grant Select, Insert, Delete to A with grant option</td><td class="center">12</td></tr>
            <tr><td>B</td><td>Grant Select, Insert, Update to C with grant option</td><td class="center">13</td></tr>
            <tr><td>A</td><td>Grant Select, Insert, Delete to E with grant option</td><td class="center">14</td></tr>
            <tr><td>E</td><td>Grant Select, Delete to C with grant option</td><td class="center">20</td></tr>
            <tr><td>C</td><td>Grant Select, Delete to D with grant option</td><td class="center">25</td></tr>
            <tr><td>C</td><td>Grant Insert to G with grant option</td><td class="center">17</td></tr>
            <tr><td>D</td><td>Grant Select, Delete to H with grant option</td><td class="center">30</td></tr>
            <tr><td>H</td><td>Grant Select, Delete to G without grant option</td><td class="center">33</td></tr>
          </tbody>
        </table></div>
        <p>c) Vẽ lại sơ đồ khi <strong>E thu hồi quyền đệ quy của C cả hai quyền Select (S) và Delete (D)</strong>.</p>

        <h4>Câu 3 (4 điểm)</h4>
        <p>a) Cơ sở dữ liệu thống kê (statistical database) là gì? Phân biệt cơ sở dữ liệu thống kê với cơ sở dữ liệu quan hệ thông thường?</p>
        <p>b) Áp dụng với cơ sở dữ liệu thống kê về nhân viên sau (<code>NhanVien</code>):</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>ID</th><th>Tên</th><th>Chức vụ</th><th>Phòng</th><th class="center">Tuổi</th><th class="center">Giới tính</th><th class="center">Lương</th></tr></thead>
          <tbody>
            <tr><td>01</td><td>Hà</td><td>Nhân viên</td><td>Tài vụ</td><td class="center">24</td><td class="center">F</td><td class="center">4200</td></tr>
            <tr><td>02</td><td>Thủy</td><td>Trưởng phòng</td><td>Tổ chức</td><td class="center">42</td><td class="center">M</td><td class="center">7000</td></tr>
            <tr><td>03</td><td>Bình</td><td>Nhân viên</td><td>Tổ chức</td><td class="center">33</td><td class="center">M</td><td class="center">3800</td></tr>
            <tr><td>04</td><td>Mai</td><td>Giám sát viên</td><td>Marketing</td><td class="center">50</td><td class="center">F</td><td class="center">6000</td></tr>
            <tr><td>05</td><td>Hồng</td><td>Nhân viên</td><td>Tổ chức</td><td class="center">33</td><td class="center">F</td><td class="center">2500</td></tr>
          </tbody>
        </table></div>
        <p>Cho <code>C = (Phong = 'Tổ chức') ∧ (Tuoi = 33) ∧ (GioiTinh = 'F')</code>:</p>
        <ul>
          <li>Theo bạn các câu truy vấn <code>Count(C)</code> và <code>Sum(C, Lương)</code> có phải nhạy cảm không? Vì sao? Hãy tìm cách tính các thống kê trên <code>C</code> và viết câu lệnh SQL để thực hiện.</li>
          <li>Theo bạn, hệ thống dùng kiểm soát nào để chống tấn công này, mô tả?</li>
        </ul>
      </div>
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
    period: 'Phân hiệu HVKTMM · 05/12/2021 · 90 phút',
    tags: ['Toàn vẹn & Giao dịch (2.5đ)', 'System R không đệ quy (3.5đ)', 'Thiết kế CSDL (4đ)'],
    assets: [{ type: 'pdf', src: './assets/exams/at15-de-02.pdf', label: 'Đề gốc PDF (2 trang)' }],
    summaryHtml: `
      <div class="exam-full-body">
        <h4>Câu 1 (2,5 điểm)</h4>
        <p>a) Nêu và giải thích một số phương pháp (được tích hợp sẵn trong các DBMS) để đảm bảo tính toàn vẹn dữ liệu.</p>
        <p>b) Có mấy giai đoạn để hoàn tất (commit) một giao dịch? Giả sử có một giao dịch (transaction) như sau:</p>
        <pre><code>{ accountA := accountA - 500
  accountB := accountB + 500 }</code></pre>
        <p>Mô tả ngắn gọn quá trình thực hiện giao dịch này trong các DBMS.</p>

        <h4>Câu 2 (3,5 điểm)</h4>
        <p>a) Hãy mô tả phương pháp kiểm soát dựa vào hạn chế kích cỡ tập truy vấn của một cơ sở dữ liệu thống kê, cho ví dụ.</p>
        <p>b) Vẽ sơ đồ cho dãy các câu lệnh gán quyền trong bảng dưới đây:</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Người dùng</th><th>Câu lệnh</th><th class="center">Nhãn thời gian</th></tr></thead>
          <tbody>
            <tr><td>B</td><td>Grant Select, Insert, Update to A with grant option</td><td class="center">10</td></tr>
            <tr><td>B</td><td>Grant Select, Update, Delete to C with grant option</td><td class="center">15</td></tr>
            <tr><td>A</td><td>Grant Select, Insert, Update to E with grant option</td><td class="center">12</td></tr>
            <tr><td>E</td><td>Grant Select, Insert, Update to C with grant option</td><td class="center">18</td></tr>
            <tr><td>C</td><td>Grant Select, Delete to D with grant option</td><td class="center">16</td></tr>
            <tr><td>C</td><td>Grant Select, Insert to G with grant option</td><td class="center">20</td></tr>
            <tr><td>D</td><td>Grant Select to H without grant option</td><td class="center">21</td></tr>
          </tbody>
        </table></div>
        <p>c) Vẽ lại sơ đồ và giải thích khi <strong>B thu hồi quyền không đệ quy của C cả ba quyền Select (S), Update (U), Delete (D)</strong>.</p>

        <h4>Câu 3 (4 điểm)</h4>
        <p>Xét bài toán quản lý như sau:</p>
        <div class="callout">
          “Trường Cao Đẳng Cộng Đồng có nhu cầu tin học hóa công tác quản lý của mình. Trường có nhiều khoa, mỗi khoa có nhiều Ngành đào tạo. Mỗi Ngành có nhiều lớp học. Thông tin về lớp học gồm: Mã lớp, tên lớp, sĩ số.<br/>
          Một sinh viên khi nhập học được xếp vào một lớp và thuộc lớp này trong suốt khóa học. Thông tin về sinh viên gồm: mã SV, họ tên, ngày sinh, giới tính, địa chỉ.<br/>
          Sinh viên học nhiều môn học. Kết thúc mỗi môn học, sinh viên có một điểm thi. Sinh viên phải thi lại lần 1 nếu điểm lần đầu không qua (điểm &lt; 5), sẽ phải thi lại lần 2 hoặc lần 3 nếu vẫn trượt. Mỗi môn học có thông tin: mã môn, tên môn, số trình.<br/>
          Mỗi sinh viên khi vào trường có một hồ sơ lý lịch kèm theo. Trong đó có thông tin về sinh viên như: số lý lịch, ngày vào Đoàn, ngày vào Đảng, quá trình học tập, họ tên bố, họ tên mẹ, anh chị em...”
        </div>
        <p>a) Vẽ mô hình E-R và viết các lược đồ CSDL cho bài toán quản lý hoạt động trên.</p>
        <p>b) Viết các câu lệnh SQL để tạo ba bảng: <code>SinhVien</code>, <code>Diem</code>, <code>MonHoc</code>.</p>
        <p>c) Nếu cấp trên yêu cầu bạn thiết kế an toàn cho cơ sở dữ liệu trên, bạn sẽ làm gì?</p>
      </div>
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
    period: 'HVKTMM · HK1 2018–2019 (24/12/2018) · 90 phút',
    tags: ['MLS & BLP (2.5đ)', 'Mã hóa & System R không đệ quy (3.5đ)', 'SDB CONGNHAN (4đ)'],
    assets: [{ type: 'image', src: './assets/exams/at12-mb-de-02.jpg', label: 'Ảnh đề gốc' }],
    summaryHtml: `
      <div class="exam-full-body">
        <h4>Câu 1 (2,5 điểm)</h4>
        <p>a) Mô hình an toàn là gì? Thế nào là hệ thống Multi-level Security? Hai chính sách MAC và DAC có dùng cho hệ thống Multi-level không?</p>
        <p>b) Mô tả mô hình Bell-Lapadula và ứng dụng của nó.</p>

        <h4>Câu 2 (3,5 điểm)</h4>
        <p>a) Khi nói đến mã hóa CSDL, chúng ta cần quan tâm đến những vấn đề gì?</p>
        <p>b) Vẽ sơ đồ cho dãy các câu lệnh gán quyền trong bảng dưới đây:</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Người dùng</th><th>Câu lệnh</th><th class="center">Nhãn thời gian</th></tr></thead>
          <tbody>
            <tr><td>B</td><td>Grant Select, Insert, Update to A with grant option</td><td class="center">10</td></tr>
            <tr><td>B</td><td>Grant Select, Update, Delete to C with grant option</td><td class="center">15</td></tr>
            <tr><td>A</td><td>Grant Select, Insert, Update to E with grant option</td><td class="center">12</td></tr>
            <tr><td>E</td><td>Grant Select, Insert, Update to C with grant option</td><td class="center">18</td></tr>
            <tr><td>C</td><td>Grant Select, Delete to D with grant option</td><td class="center">16</td></tr>
            <tr><td>C</td><td>Grant Select, Insert to G with grant option</td><td class="center">20</td></tr>
            <tr><td>D</td><td>Grant Select to H without grant option</td><td class="center">21</td></tr>
          </tbody>
        </table></div>
        <p>c) Vẽ lại sơ đồ và giải thích khi <strong>E thu hồi quyền không đệ quy của C cả ba quyền Select (S), Insert (I), Update (U)</strong>.</p>

        <h4>Câu 3 (4 điểm)</h4>
        <p>a) Working knowledge và Supplementary knowledge trong SDB là gì?</p>
        <p>b) Cho cơ sở dữ liệu thống kê về công nhân của một công ty như sau (<code>CONGNHAN</code>):</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>ID</th><th>Ten</th><th>ChucVu</th><th>Phong</th><th class="center">Tuoi</th><th class="center">GioiTinh</th><th class="center">Luong</th></tr></thead>
          <tbody>
            <tr><td>01</td><td>Nam</td><td>Nhân viên</td><td>Thuế</td><td class="center">54</td><td class="center">F</td><td class="center">3500</td></tr>
            <tr><td>02</td><td>Bằng</td><td>Nhân viên</td><td>Kế hoạch</td><td class="center">22</td><td class="center">M</td><td class="center">3000</td></tr>
            <tr><td>03</td><td>Sang</td><td>Trưởng phòng</td><td>Kế hoạch</td><td class="center">40</td><td class="center">M</td><td class="center">5600</td></tr>
            <tr><td>04</td><td>Tuyến</td><td>Giám sát viên</td><td>Lập trình</td><td class="center">19</td><td class="center">M</td><td class="center">5000</td></tr>
            <tr><td>05</td><td>Phượng</td><td>Giám sát viên</td><td>Lập trình</td><td class="center">33</td><td class="center">F</td><td class="center">4500</td></tr>
            <tr><td>06</td><td>Hương</td><td>Phó phòng</td><td>Lập trình</td><td class="center">38</td><td class="center">M</td><td class="center">3200</td></tr>
          </tbody>
        </table></div>
        <p>Cho <code>C = (Phong = 'Lập trình') ∧ (ChucVu = 'Giám sát viên') ∧ (GioiTinh = 'M')</code>:</p>
        <ul>
          <li>Các thống kê trên <code>C</code> có phải nhạy cảm không? Vì sao?</li>
          <li>Giả sử áp dụng biện pháp kiểm soát kích cỡ tập truy vấn với <code>k = 2</code>, bạn hãy trình bày tấn công Trình theo dõi để tính được các thống kê trên <code>C</code>. Viết một số câu lệnh SQL để thực hiện.</li>
        </ul>
      </div>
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
      <div class="exam-full-body">
        <h4>Câu 1 (2,5 điểm)</h4>
        <p>a) Tại sao phải bảo vệ cơ sở dữ liệu? Nêu một số hiểm họa, tấn công vào cơ sở dữ liệu.</p>
        <p>b) Phân biệt các khái niệm và thuật ngữ sau: <code>Database</code>, <code>DBMS</code>, <code>SQL</code>, <code>PL/SQL</code>, <code>SQL Server</code>, <code>MySQL</code>.</p>

        <h4>Câu 2 (3,5 điểm)</h4>
        <p>a) Trình bày sự khác nhau giữa thu hồi quyền đệ quy và thu hồi quyền không đệ quy? Cho ví dụ.</p>
        <p>b) Vẽ sơ đồ cho dãy các câu lệnh gán quyền trong bảng dưới đây:</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Người dùng</th><th>Câu lệnh</th><th class="center">Nhãn thời gian</th></tr></thead>
          <tbody>
            <tr><td>A</td><td>Grant Select, Insert, Delete to B with grant option</td><td class="center">10</td></tr>
            <tr><td>A</td><td>Grant Select, Delete, Update to C with grant option</td><td class="center">12</td></tr>
            <tr><td>B</td><td>Grant Select, Insert, Delete to D with grant option</td><td class="center">11</td></tr>
            <tr><td>B</td><td>Grant Insert, Delete to F with grant option</td><td class="center">15</td></tr>
            <tr><td>D</td><td>Grant Select, Insert to E without grant option</td><td class="center">16</td></tr>
            <tr><td>C</td><td>Grant Select, Update to F with grant option</td><td class="center">18</td></tr>
            <tr><td>F</td><td>Grant Update, Delete to G with grant option</td><td class="center">21</td></tr>
            <tr><td>F</td><td>Grant Select, Insert to H without grant option</td><td class="center">23</td></tr>
            <tr><td>F</td><td>Grant Insert, Update to D with grant option</td><td class="center">19</td></tr>
            <tr><td>G</td><td>Grant Update to I with grant option</td><td class="center">25</td></tr>
          </tbody>
        </table></div>
        <p>c) Vẽ lại sơ đồ khi <strong>B thu hồi không đệ quy quyền Delete (D), Insert (I) của F</strong>. Sau đó, <strong>F thu hồi không đệ quy quyền Update (U) của D</strong> thì những quyền gì bị mất?</p>

        <h4>Câu 3 (4 điểm)</h4>
        <p>a) Cơ sở dữ liệu thống kê (statistical database) là gì? Phân biệt cơ sở dữ liệu thống kê với cơ sở dữ liệu quan hệ thông thường?</p>
        <p>b) Áp dụng với bảng <code>NhanVien</code> gồm 5 bản ghi (01 Hà – Tài vụ – 24 – F – 4200; 02 Thủy – Tổ chức – 42 – M – 7000; 03 Bình – Tổ chức – 33 – M – 3800; 04 Mai – Marketing – 50 – F – 6000; 05 Hồng – Tổ chức – 33 – F – 2500) và <code>C = (Phong='Tổ chức') ∧ (Tuoi=33) ∧ (GioiTinh='F')</code>: giải thích nhạy cảm, tính <code>Count(C)</code>, <code>Sum(C, Lương)</code> + viết SQL và nêu cơ chế chống tấn công.</p>
      </div>
    `,
    answerHtml: `
      <p><strong>Câu 2:</strong> Lần 1 (xóa <code>B→F(15,ID)</code>): chuyển <code>I</code> trên <code>F→D(19)</code> thành <code>B→D(19,I)</code>; chuyển <code>D</code> trên <code>F→G(21)</code> thành <code>B→G(21,D)</code>; chuyển <code>I</code> trên <code>F→H(23)</code> thành <code>B→H(23,I)</code>. Lần 2 (xóa <code>F→D(19,U)</code>): <code>D</code> không có cạnh ra mang <code>U</code> → chỉ mất duy nhất quyền <code>U</code> của <code>D</code>.</p>
      <p><strong>Câu 3:</strong> Giả sử <code>k=2</code>, chọn <code>A=(Phong='Tổ chức')</code> → <code>Count(C)=1</code>, <code>Sum=2500</code>.</p>
    `
  },
  {
    id: 'at9-01',
    title: 'Đề AT9 — Đề số 01 (Giấu ô & Gây nhiễu)',
    period: 'HVKTMM · HK2 2015–2016 · 90 phút',
    tags: ['3 cấu hình xử lý (2.5đ)', 'Bộ nhớ (2.5đ)', 'Giấu ô TONGLUONG (3đ)', 'Hạn chế vs Gây nhiễu (2đ)'],
    assets: [
      { type: 'image', src: './assets/exams/at9-de-01-p1.jpg', label: 'Trang 1' },
      { type: 'image', src: './assets/exams/at9-de-01-p2.jpg', label: 'Trang 2' }
    ],
    summaryHtml: `
      <div class="exam-full-body">
        <h4>Câu 1 (2,5 điểm)</h4>
        <p>Mô tả các mô hình xử lý cơ sở dữ liệu (vẽ hình minh họa), lưu ý trong từng mô hình, dữ liệu nằm ở đâu?</p>

        <h4>Câu 2 (2,5 điểm)</h4>
        <p>Nêu biện pháp bảo vệ bộ nhớ dựa vào thanh ghi rào và tái định vị (vẽ hình).</p>

        <h4>Câu 3 (3 điểm)</h4>
        <p>Cho cơ sở dữ liệu thống kê về nhân viên gồm 14 bản ghi (01 Nam–MKT–29–F–3500; 02 Lan–MKT–33–F–6200; 03 Huệ–KH–27–M–4000; 04 Minh–MKT–24–F–3600; 05 Bình–TV–23–F–2000; 06 Hải–KH–25–M–1500; 07 Hiền–TV–21–F–1700; 08 Thành–KH–20–M–3000; 09 Trường–KH–27–M–5000; 10 Bích–TV–33–F–1000; 11 Hoàng–KH–35–M–2500; 12 Phượng–KH–52–F–4500; 13 Cường–TV–34–F–6500; 14 Việt–MKT–57–F–5000). Từ đó lập bảng tổng hợp <code>TONGLUONG</code>:</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Tuổi \ Phòng</th><th class="center">Kế hoạch</th><th class="center">Marketing</th><th class="center">Tài vụ</th><th class="center">Tổng lương</th></tr></thead>
          <tbody>
            <tr><td><code>&lt; 27</code></td><td class="center">4500 (2)</td><td class="center">3600 (1)</td><td class="center">3700 (2)</td><td class="center">11800</td></tr>
            <tr><td><code>27 - 30</code></td><td class="center">9000 (2)</td><td class="center">3500 (1)</td><td class="center">0 (0)</td><td class="center">12500</td></tr>
            <tr><td><code>&gt; 30</code></td><td class="center">7000 (2)</td><td class="center">11200 (2)</td><td class="center">7500 (2)</td><td class="center">27200</td></tr>
            <tr><td><strong>Tổng lương</strong></td><td class="center"><strong>20500</strong></td><td class="center"><strong>18300</strong></td><td class="center"><strong>12700</strong></td><td class="center"><strong>51500</strong></td></tr>
          </tbody>
        </table></div>
        <p>1. Theo kỹ thuật kiểm soát Giấu ô, bạn hãy giải thích quy tắc giấu ô đối với thống kê <code>Count</code>, và quy tắc với thống kê <code>Sum</code> "đáp ứng <code>n</code>, trội <code>k%</code>". Cho ví dụ về quy tắc này.</p>
        <p>2. Áp dụng quy tắc trên với <code>n = 1, k = 90%</code> để tìm các ô cần giấu trong bảng <code>TONGLUONG</code>.</p>

        <h4>Câu 4 (2 điểm)</h4>
        <p>1. So sánh phương pháp kiểm soát dựa vào hạn chế và phương pháp dựa vào gây nhiễu trong cơ sở dữ liệu thống kê.</p>
        <p>2. Phương pháp gây nhiễu dữ liệu và gây nhiễu đầu ra có gì khác nhau? (vẽ hình)</p>
      </div>
    `,
    answerHtml: `
      <p><strong>Câu 3:</strong> 3 ô giấu chính theo <code>Count ≤ 1</code>: <code>(1,2)</code>, <code>(2,2)</code>, <code>(2,3)</code>. Kiểm tra <code>n=1, k=90%</code>: cao nhất là <code>(3,3)</code> đạt <code>6500/7500 = 86.7% &lt; 90%</code> → không thêm ô chính. <strong>Giấu bổ sung ô <code>(1,3)</code></strong> để Hàng 1 và Cột 3 đều có 2 ô bị giấu.</p>
    `
  },
  {
    id: 'at9-02',
    title: 'Đề AT9 — Đề số 02 (Thiết kế CSDL & IDS)',
    period: 'HVKTMM · HK2 2015–2016 · 90 phút',
    tags: ['Mô hình & BLP (2.5đ)', 'Bộ nhớ (2.5đ)', 'Thiết kế công ty ABC (3đ)', 'HIDS vs NIDS (2đ)'],
    assets: [{ type: 'image', src: './assets/exams/at9-de-02.jpg', label: 'Ảnh đề gốc' }],
    summaryHtml: `
      <div class="exam-full-body">
        <h4>Câu 1 (2,5 điểm)</h4>
        <p>1. Thế nào là mô hình an toàn, có mấy loại và cho ví dụ?</p>
        <p>2. Nêu đặc điểm của mô hình Bell-Lapadula. Mô hình này thường áp dụng cho những loại cơ sở dữ liệu như thế nào?</p>

        <h4>Câu 2 (2,5 điểm)</h4>
        <p>Nêu biện pháp bảo vệ bộ nhớ dựa vào thanh ghi cơ sở và thanh ghi giới hạn, nêu ưu nhược điểm (vẽ hình).</p>

        <h4>Câu 3 (3 điểm)</h4>
        <p>Hoạt động của công ty ABC như sau:</p>
        <div class="callout">
          “Công ty gồm nhiều phòng ban, mỗi phòng ban có nhiều nhân viên. Công ty có nhiều phân xưởng, mỗi phân xưởng có thể tham gia nhiều dự án, một dự án có thể do nhiều phân xưởng đảm nhiệm. Mỗi dự án phải do 1 nhân viên chủ nhiệm, một nhân viên có thể làm chủ nhiều dự án. Một dự án cần nhiều vật tư. Một loại vật tư có thể được nhiều dự án sử dụng.”
        </div>
        <p>1. Bạn hãy thiết kế cơ sở dữ liệu cho bài toán quản lý trên.</p>
        <p>2. Viết các câu lệnh SQL để thực hiện.</p>
        <p>3. Nếu cấp trên yêu cầu bạn thiết kế an toàn cho cơ sở dữ liệu trên, bạn sẽ làm gì?</p>

        <h4>Câu 4 (2 điểm)</h4>
        <p>1. IDS là gì? Cho ví dụ.</p>
        <p>2. So sánh hệ thống IDS trên máy trạm (HIDS) và hệ thống IDS trên mạng (NIDS), cho ví dụ về các hệ thống này.</p>
      </div>
    `,
    answerHtml: `
      <p><strong>Câu 3:</strong> Chú ý tạo đủ <strong>2 bảng trung gian</strong> cho 2 quan hệ <code>n-n</code>: <code>ThamGia(MaPX, MaDA)</code> và <code>SuDung(MaDA, MaVT, SoLuong)</code>; các bảng còn lại gồm <code>PhongBan</code>, <code>NhanVien(FK MaPB)</code>, <code>PhanXuong</code>, <code>DuAn(FK MaNV_ChuNhiem)</code>, <code>VatTu</code>.</p>
    `
  },
  {
    id: 'at9-03',
    title: 'Đề AT9 — Đề số 03 (Integrity Lock theo CỘT)',
    period: 'HVKTMM · HK2 2015–2016 · 90 phút',
    tags: ['MLS & BLP (2.5đ)', 'System R & SQL (2.5đ)', 'Integrity Lock theo CỘT (3đ)', 'Oracle & Mã hóa (2đ)'],
    assets: [{ type: 'image', src: './assets/exams/at9-de-03.jpg', label: 'Ảnh đề gốc' }],
    summaryHtml: `
      <div class="exam-full-body">
        <h4>Câu 1 (2,5 điểm)</h4>
        <p>1. Mô hình an toàn là gì? Thế nào là hệ thống Multi-level Security? 2 chính sách MAC và DAC có dùng cho hệ thống Multi-level không?</p>
        <p>2. Mô tả mô hình Bell-Lapadula và ứng dụng của nó.</p>

        <h4>Câu 2 (2,5 điểm)</h4>
        <p>1. Thế nào là đặc quyền hệ thống và đặc quyền đối tượng trong cơ sở dữ liệu, cho ví dụ. Viết các câu lệnh SQL để gán và thu hồi các quyền này.</p>
        <p>2. Thu hồi quyền đệ quy và thu hồi quyền không đệ quy khác nhau như thế nào? Cho ví dụ.</p>

        <h4>Câu 3 (3 điểm)</h4>
        <p>1. Mô tả kiến trúc Integrity Lock, nó được dùng cho DBMS nào? Tại sao gọi kiến trúc này là khóa toàn vẹn?</p>
        <p>2. Áp dụng kiến trúc này để bảo vệ cơ sở dữ liệu sau:</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>HoTen</th><th class="center">Label</th><th class="center">Tuoi</th><th class="center">Label</th><th>ChucVu</th><th class="center">Label</th><th class="center">Luong</th><th class="center">Label</th></tr></thead>
          <tbody>
            <tr><td>Hải</td><td class="center">TS</td><td class="center">29</td><td class="center">C</td><td>Trưởng phòng</td><td class="center">TS</td><td class="center">7000</td><td class="center">TS</td></tr>
            <tr><td>Nguyễn Mai</td><td class="center">S</td><td class="center">40</td><td class="center">C</td><td>Nhân viên</td><td class="center">C</td><td class="center">3000</td><td class="center">C</td></tr>
            <tr><td>Minh</td><td class="center">C</td><td class="center">37</td><td class="center">C</td><td>Nhân viên</td><td class="center">S</td><td class="center">4500</td><td class="center">S</td></tr>
          </tbody>
        </table></div>
        <p>a) Áp dụng kiến trúc Khóa toàn vẹn hãy gắn tem cho cơ sở dữ liệu trên (với 4 khóa bí mật <code>K1, K2, K3, K4</code>, <strong>mỗi khóa cho một cột</strong>).</p>
        <p>b) Giả sử <code>userA</code> có nhãn <code>S</code>, thì được những truy nhập gì vào bảng trên (sau khi đã gắn tem).</p>
        <p>c) Mô tả tính toàn vẹn khi các user truy xuất dữ liệu vào bảng trên.</p>

        <h4>Câu 4 (2 điểm)</h4>
        <p>1. Hãy nêu một số phương pháp có thể áp dụng để bảo mật cơ sở dữ liệu trong hệ quản trị Oracle.</p>
        <p>2. Khi nói đến mã hóa CSDL, chúng ta cần quan tâm đến những vấn đề gì?</p>
      </div>
    `,
    answerHtml: `
      <p><strong>Câu 3:</strong> Dùng cho TRUDATA/Mitre. Gắn tem theo cột: cột <code>HoTen</code> dùng <code>K1</code>, <code>Tuoi</code> dùng <code>K2</code>, <code>ChucVu</code> dùng <code>K3</code>, <code>Luong</code> dùng <code>K4</code> theo mẫu <code>E_Ki(DL + Nhãn)</code>. User <code>A (S)</code>: ô <code>C → R</code>, ô <code>S → R, W</code>, ô <code>TS → W</code>.</p>
    `
  }
];
