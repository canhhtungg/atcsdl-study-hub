// Ngân hàng 43 câu hỏi Học lý thuyết (34 câu Đề cương + đầy đủ Đề cương AT21)
// Sắp xếp theo thứ tự ưu tiên:
//   1. 'top'    — Đề gần đây (AT20 2025-2026, Mã 943 2024-2025, AT15 2021, AT12_MB) & Trọng tâm *
//   2. 'star'   — Các câu đánh dấu * quan trọng còn lại
//   3. 'at21'   — Các nội dung bắt buộc trong Đề cương AT21 (Ch1–Ch6)
//   4. 'backup' — Kiến thức dự phòng (đề cũ AT9 2015-2016)

export const PRIORITY_GROUPS = [
  {
    id: 'top',
    title: 'Nhóm 1 · Ưu tiên cao nhất — Đề gần đây (2021–2026) & Trọng tâm *',
    desc: 'Học thuộc kỹ trước tiên: các câu đã ra trực tiếp ở AT20 (2025–2026), Mã 943 (2024–2025), AT15, AT12_MB và xuất hiện lặp lại nhiều nhất.'
  },
  {
    id: 'star',
    title: 'Nhóm 2 · Trọng tâm đánh dấu * còn lại',
    desc: 'Các câu được đánh dấu * trong đề cương 34 câu và nằm trong phạm vi AT21.'
  },
  {
    id: 'at21',
    title: 'Nhóm 3 · Trọng tâm Đề cương AT21 (Chương 1–6)',
    desc: 'Các câu hỏi bắt buộc trong Đề cương ôn tập AT21 (gồm Kiểm toán & Database IDS Ch6, DBMS vs OS, Woods Hole, 3 cơ chế, Giấu ô, Gây nhiễu...).'
  },
  {
    id: 'backup',
    title: 'Nhóm 4 · Dự phòng (Đề cũ AT9 2015–2016)',
    desc: 'Nằm ngoài trọng tâm AT21 nhưng có trong bộ 34 câu (HIDS/NIDS và Bảo vệ bộ nhớ OS) — đọc nắm ý chính phòng câu hỏi mở rộng.'
  }
];

export const THEORY_QUESTIONS = [
  // ==========================================================================
  // NHÓM 1: ƯU TIÊN CAO NHẤT — ĐỀ GẦN ĐÂY & TRỌNG TÂM *
  // ==========================================================================
  {
    id: 'tb-at21-ch4-1',
    code: 'AT21 · Ch4',
    chapter: 'Chương 4',
    priority: 'top',
    starred: true,
    at21: true,
    exams: ['Đề AT20 · 2025–2026 (3đ)'],
    question: 'Nêu các lợi ích, nguyên tắc và tác động của việc mã hóa dữ liệu đối với một tổ chức, doanh nghiệp?',
    memoryHook: '8 lợi ích · 2 nguyên tắc (khóa ngẫu nhiên; 4 yếu tố an toàn) · Tác động giảm hiệu suất nếu chiến lược kém.',
    answerHtml: `
      <h5>1. Lợi ích của mã hóa dữ liệu (8 lợi ích chính)</h5>
      <ol>
        <li><strong>Bảo đảm tính bí mật</strong> cho thông tin cá nhân và tổ chức.</li>
        <li>Là phương pháp <strong>đơn giản, hiệu quả nhất</strong> để đáp ứng các yêu cầu an toàn của tổ chức.</li>
        <li><strong>Bảo vệ những dữ liệu có giá trị nhất</strong> (tài chính, hồ sơ khách hàng, bí mật kinh doanh).</li>
        <li>Nâng cao mức độ bảo vệ và <strong>giảm thiểu rủi ro</strong> lộ lọt dữ liệu.</li>
        <li>Góp phần <strong>đảm bảo an toàn hoạt động</strong> liên tục của tổ chức.</li>
        <li>Giúp tổ chức <strong>duy trì lợi thế cạnh tranh</strong> và uy tín thương hiệu.</li>
        <li><strong>Bảo vệ dữ liệu thuê ngoài (outsource)</strong> khi lưu trữ/xử lý trên hạ tầng bên thứ ba.</li>
        <li>Đáp ứng các <strong>yêu cầu quản trị và quy định pháp lý</strong> về bảo vệ dữ liệu.</li>
      </ol>

      <h5>2. Hai nguyên tắc cốt lõi của mã hóa dữ liệu</h5>
      <ul>
        <li><strong>Nguyên tắc 1 (Dùng khóa ngẫu nhiên):</strong> Sử dụng các <em>khóa ngẫu nhiên</em> để mã hóa dữ liệu; các khóa tương ứng được dùng để giải mã.</li>
        <li><strong>Nguyên tắc 2 (4 yếu tố quyết định độ an toàn):</strong> Tính bảo mật của dữ liệu đã mã hóa phụ thuộc vào: (1) <em>thuật toán mã hóa</em>, (2) <em>khóa</em>, (3) <em>kích thước khóa</em>, và (4) <em>cách triển khai (thực thi) thuật toán</em>.</li>
      </ul>

      <h5>3. Tác động của mã hóa dữ liệu</h5>
      <ul>
        <li>Có thể <strong>ảnh hưởng nghiêm trọng đến hiệu suất hệ thống</strong> nếu không lập kế hoạch chiến lược mã hóa hợp lý ngay từ đầu.</li>
        <li>Quá trình mã hóa/giải mã luôn phát sinh chi phí tính toán và làm suy giảm tốc độ truy vấn, mức độ phụ thuộc vào: <strong>lượng dữ liệu cần mã hóa</strong>, <strong>thuật toán sử dụng</strong> và <strong>độ dài khóa</strong>.</li>
      </ul>
    `
  },
  {
    id: 'tb-at21-ch4-2',
    code: 'AT21 · Ch4',
    chapter: 'Chương 4',
    priority: 'top',
    starred: true,
    at21: true,
    exams: ['Đề AT20 · 2025–2026 (3đ)'],
    question: 'Trình bày các chiến lược và phương pháp mã hóa CSDL (bên trong DBMS, bên ngoài DBMS, truy vấn bản mã và TDE)?',
    memoryHook: '3 chiến lược (Lưu trữ / CSDL / Ứng dụng) · 3 thuật toán truy vấn bản mã · TDE 4 bước SQL Server (.MDF/.LDF, 32–48 byte).',
    answerHtml: `
      <h5>1. Ba chiến lược mã hóa CSDL theo vị trí triển khai</h5>
      <div class="table-wrap"><table class="hairline-table">
        <thead>
          <tr><th>Chiến lược</th><th>Cơ chế &amp; Vị trí khóa</th><th>Ưu điểm</th><th>Nhược điểm</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Trong DBMS – Mức lưu trữ</strong><br><small>(Storage-level)</small></td>
            <td>Mã hóa toàn bộ tệp/thư mục trên đĩa ở Storage layer; <code>Keys</code> ở Server RAM.</td>
            <td>Trong suốt với ứng dụng (không sửa code); chống mất trộm ổ đĩa/tệp.</td>
            <td>Kiểu "được ăn cả ngã về không"; không phân quyền theo bảng/hàng/cột (admin xem được hết).</td>
          </tr>
          <tr>
            <td><strong>Trong DBMS – Mức CSDL</strong><br><small>(Database-level)</small></td>
            <td>Mã hóa trong DBMS engine ở mức <strong>bảng, hàng hoặc cột</strong>; <code>Data &amp; Keys</code> ở Server RAM.</td>
            <td>Bảo vệ chi tiết theo lược đồ; vẫn trong suốt với ứng dụng.</td>
            <td>Giảm hiệu suất xử lý và phức tạp khi lập chỉ mục (index).</td>
          </tr>
          <tr>
            <td><strong>Ngoài DBMS – Mức ứng dụng</strong><br><small>(Application-level)</small></td>
            <td>Ứng dụng mã hóa trước khi gửi xuống DB và giải mã khi đọc về; <code>Data &amp; Keys</code> ở Client RAM.</td>
            <td>Bảo vệ cả trên đường truyền; linh hoạt thuật toán; mở rộng tốt &amp; hỗ trợ RBAC tốt (chặn cả DBA).</td>
            <td>Phải sửa đổi mã nguồn / kiến trúc ứng dụng.</td>
          </tr>
        </tbody>
      </table></div>

      <h5>2. Các dạng thuật toán hỗ trợ truy vấn trên dữ liệu mã</h5>
      <ul>
        <li><strong>Mã hóa đồng cấu riêng tư (Privacy Homomorphism):</strong> tính toán trực tiếp trên bản mã cho kết quả khớp với tính trên bản rõ.</li>
        <li><strong>Mã hóa bảo toàn thứ tự (OPE):</strong> giữ nguyên thứ tự lớn/nhỏ để so sánh <code>=, &lt;, &gt;</code> và lập chỉ mục trực tiếp trên bản mã.</li>
        <li><strong>Mã hóa so sánh nhanh:</strong> giải mã từng phần <em>byte-by-byte</em>, dừng ngay tại byte khác biệt đầu tiên.</li>
        <li><em>Kiến trúc triển khai:</em> <strong>Proxy-based</strong> (<code>CryptDB</code>, <code>Monomi</code>, <code>ZeroDB</code>, <code>CipherCloud</code>) và <strong>Proxy-less</strong>.</li>
      </ul>

      <h5>3. Mã hóa dữ liệu trong suốt (TDE – Transparent Data Encryption)</h5>
      <ul>
        <li><strong>Khái niệm:</strong> tự động mã hóa dữ liệu nhạy cảm (thẻ tín dụng, CCCD…) khi lưu và tự động giải mã trong suốt cho ứng dụng/người dùng hợp lệ (không phải sửa app). <em>Hạn chế:</em> tốn thêm ~<strong>32–48 byte/hàng</strong> cho mỗi cột mã hóa.</li>
        <li><strong>SQL Server TDE:</strong> dùng <strong>AES</strong> hoặc <strong>3DES</strong> mã hóa cả tệp dữ liệu <code>.MDF</code> và tệp nhật ký <code>.LDF</code> theo <strong>4 bước</strong>:
          (1) Tạo <code>DMK</code> (Database Master Key) → (2) Tạo <strong>Chứng chỉ</strong> bảo vệ bằng <code>DMK</code> → (3) Tạo <code>DEK</code> (Database Encryption Key) bảo vệ bằng Chứng chỉ → (4) Thực hiện mã hóa.
        </li>
      </ul>
    `
  },
  {
    id: 'tb-c16',
    code: '★ Câu 16',
    chapter: 'Chương 3',
    priority: 'top',
    starred: true,
    at21: true,
    exams: ['Đề AT20 · 2025–2026 (4đ)', 'AT9 Đề 3'],
    question: 'Mô tả kiến trúc Integrity Lock, nó được dùng cho DBMS nào? Tại sao gọi kiến trúc này là khóa toàn vẹn?',
    memoryHook: 'Sơ đồ TFE (giữ K bí mật) · Tem = E_K(DL + Nhãn) · Dùng cho TRUDATA & Mitre · Sửa/tráo không tạo được tem hợp lệ.',
    answerHtml: `
      <h5>1. Nguồn gốc &amp; Hệ quản trị áp dụng</h5>
      <p>Kiến trúc <strong>Integrity Lock (Khóa toàn vẹn)</strong> thuộc nhóm kiến trúc <em>Woods Hole</em>, đề xuất bởi Viện nghiên cứu Không quân Mỹ (<code>[AF83]</code>), được áp dụng trong hệ quản trị CSDL thương mại <strong>TRUDATA</strong> và mẫu thử nghiên cứu <strong>Mitre</strong>.</p>

      <h5>2. Sơ đồ và cơ chế hoạt động của TFE</h5>
      <pre><code>[User mức cao]  ↔ [Giao diện không tin cậy] ↘
                                             ↔ [Bộ lọc tin cậy (TFE)]
[User mức thấp] ↔ [Giao diện không tin cậy] ↗    └─ Bộ phận mật mã (giữ khóa bí mật K): Gắn tem | Kiểm tra tem
                                                    ↓ Lưu trữ               ↑ Phản hồi
                                             [DBMS không tin cậy] ↔ [CSDL: Dữ liệu + Nhãn + Tem]</code></pre>
      <ul>
        <li><strong>Vai trò của TFE (Trusted Front End):</strong> đứng giữa giao diện người dùng không tin cậy và HQTCSDL không tin cậy, là thành phần <strong>duy nhất nắm giữ khóa bí mật <code>K</code></strong>.</li>
        <li><strong>Khi lưu dữ liệu (Gắn tem):</strong> TFE gắn nhãn an toàn vào đối tượng dưới dạng một trường đặc biệt gọi là <strong>Tem (Stamp)</strong>: <code>Tem = E_K(Dữ liệu + Nhãn an toàn)</code> (hoặc mã hóa <code>Checksum</code> của dữ liệu + nhãn) rồi gửi xuống DBMS không tin cậy lưu trữ.</li>
        <li><strong>Khi truy xuất (Kiểm tra tem &amp; lọc nhãn):</strong> DBMS trả về <code>(Dữ liệu, Nhãn, Tem)</code>; TFE dùng khóa <code>K</code> giải mã/tính lại tem để kiểm tra tính toàn vẹn, đồng thời kiểm tra nhãn quyền người dùng (theo Bell-Lapadula) trước khi trả kết quả.</li>
      </ul>

      <h5>3. Tại sao gọi là "Khóa toàn vẹn"?</h5>
      <ul>
        <li>Vì <strong>chỉ TFE biết khóa bí mật <code>K</code></strong> (cả DBMS không tin cậy lẫn người dùng đều không biết).</li>
        <li>Nếu dữ liệu hoặc nhãn bị sửa đổi trái phép trong CSDL, hoặc bị lỗi trên đường truyền, kẻ tấn công <strong>không thể tính ra được tem hợp lệ</strong>.</li>
        <li>Khi TFE kiểm tra lại mà tem giải mã không khớp với dữ liệu + nhãn nhận được → phát hiện ngay vi phạm toàn vẹn và từ chối truy xuất. (Dùng nhiều khóa theo hàng hoặc cột còn ngăn tráo đổi tem giữa các hàng/cột.)</li>
      </ul>
    `
  },
  {
    id: 'tb-c07',
    code: '★ Câu 7',
    chapter: 'Chương 2',
    priority: 'top',
    starred: true,
    at21: true,
    exams: ['7/9 đề: AT20', 'Đề 943', 'AT15 Đ1 & Đ2', 'AT12_MB'],
    question: 'Trình bày mô hình System R. Đặc biệt chú ý vấn đề thu hồi quyền đệ quy và không đệ quy?',
    memoryHook: 'IBM, mức table/view, phi tập trung, 5 quyền S/I/U/D/Drop · Đệ quy theo timestamp t · Không đệ quy 3 trường hợp.',
    answerHtml: `
      <h5>1. Đặc điểm mô hình cấp quyền System R</h5>
      <ul>
        <li>Là HQTCSDL quan hệ đầu tiên của IBM, bảo vệ dữ liệu ở <strong>mức bảng (table) và khung nhìn (view)</strong> theo cơ chế <strong>quản trị quyền phi tập trung</strong>.</li>
        <li><strong>Chủ thể:</strong> người dùng (user). <strong>Đối tượng:</strong> bảng và khung nhìn.</li>
        <li><strong>Bộ quyền truy nhập:</strong> <code>Select/Read (S)</code>, <code>Insert (I)</code>, <code>Update (U)</code>, <code>Delete (D)</code>, <code>Drop</code>.</li>
        <li><strong>Nguyên tắc sở hữu:</strong> người tạo ra bảng có mọi đặc quyền trên bảng đó và có thể <code>GRANT / REVOKE</code> cho người dùng khác (kèm <code>WITH GRANT OPTION</code> để cho phép lan truyền quyền).</li>
      </ul>
      <pre><code>GRANT privileges ON object TO users | PUBLIC [WITH GRANT OPTION];
REVOKE privileges ON object FROM users {CASCADE};</code></pre>
      <p><em>Lưu ý:</em> Nếu <code>X</code> thu hồi quyền của <code>Y</code> mà trước đó <code>X</code> chưa từng cấp quyền đó cho <code>Y</code> thì lệnh bị bỏ qua.</p>

      <h5>2. Thu hồi quyền đệ quy (Cascading Revoke — dựa trên nhãn thời gian <code>t</code>)</h5>
      <ul>
        <li>Khi <code>A</code> thu hồi quyền <code>P</code> của <code>B</code>: xóa cạnh <code>A → B (P)</code>, đồng thời thu hồi dây chuyền mọi quyền <code>P</code> mà <code>B</code> đã cấp cho các người dùng khác (<code>C, D...</code>).</li>
        <li><strong>Điều kiện giữ lại theo nhãn thời gian:</strong> cạnh <code>B → C (P, t_BC)</code> chỉ được giữ lại nếu <code>B</code> có <strong>một nguồn cấp khác</strong> <code>X → B (P, t_XB)</code> xảy ra <strong>trước</strong> thời điểm cấp (<code>t_XB &lt; t_BC</code>). Nếu <code>t_XB &gt; t_BC</code> hoặc không có nguồn khác thì bị thu hồi đệ quy.</li>
      </ul>

      <h5>3. Thu hồi quyền không đệ quy (Non-cascading Revoke — 3 trường hợp)</h5>
      <ul>
        <li><em>Mục đích:</em> khi nhân sự <code>B</code> chuyển công tác, cắt quyền của <code>B</code> nhưng <strong>không làm gián đoạn công việc</strong> của những người đã nhận quyền từ <code>B</code>.</li>
        <li>Khi <code>A</code> thu hồi không đệ quy quyền <code>P</code> trên <code>A → B (t_AB)</code>, xét từng cạnh ra <code>B → C (P, t_BC)</code>:
          <ol>
            <li><strong>TH1 (<code>t_BC &lt; t_AB</code>):</strong> <code>B</code> cấp cho <code>C</code> trước khi nhận từ <code>A</code> → <strong>giữ nguyên <code>B → C</code></strong>, không thêm <code>A → C</code>.</li>
            <li><strong>TH2 (<code>t_BC &gt; t_AB</code>, không có nguồn khác <code>&lt; t_BC</code>):</strong> <strong>thay <code>B → C</code> bằng <code>A → C</code></strong> (giữ nguyên nhãn thời gian <code>t_BC</code>).</li>
            <li><strong>TH3 (<code>t_BC &gt; t_AB</code>, có thêm nguồn khác <code>X → B</code> với <code>t_XB &lt; t_BC</code>):</strong> <strong>vừa giữ <code>B → C</code></strong> (từ nguồn <code>X</code>), <strong>vừa thêm <code>A → C</code></strong> (cùng nhãn <code>t_BC</code>).</li>
          </ol>
        </li>
      </ul>
    `
  },
  {
    id: 'tb-c05',
    code: '★ Câu 5',
    chapter: 'Chương 1',
    priority: 'top',
    starred: true,
    at21: true,
    exams: ['Đề 943 · 2024–2025 (3đ)', 'Đề mẫu 03'],
    question: 'Tại sao phải bảo vệ cơ sở dữ liệu? Nêu một số hiểm họa tấn công CSDL?',
    memoryHook: '4 lý do bảo vệ (nhạy cảm, lời hơn nghe lén, lưu bản rõ, uy tín) · 2 nhóm hiểm họa: Ngẫu nhiên vs Có chủ ý.',
    answerHtml: `
      <h5>1. Tại sao phải bảo vệ cơ sở dữ liệu? (4 lý do chính)</h5>
      <ol>
        <li><strong>Chứa thông tin trọng yếu, nhạy cảm:</strong> dữ liệu cá nhân, bí mật tổ chức, tài chính, lịch sử giao dịch…</li>
        <li><strong>Mục tiêu hấp dẫn của tin tặc:</strong> tấn công trực tiếp vào CSDL mang lại lượng dữ liệu tập trung và lợi ích lớn hơn nhiều so với nghe lén đường truyền mạng.</li>
        <li><strong>Khoảng trống lưu trữ bản rõ:</strong> dữ liệu thường được mã hóa khi truyền qua mạng nhưng lại thường lưu ở dạng <strong>bản rõ (plaintext)</strong> bên trong CSDL.</li>
        <li><strong>Thiệt hại nghiêm trọng khi gặp sự cố:</strong> mất uy tín tổ chức, tổn thất tài chính, vi phạm pháp lý và đánh mất niềm tin khách hàng.</li>
      </ol>

      <h5>2. Các hiểm họa và tấn công vào CSDL (2 nhóm nguyên nhân)</h5>
      <ul>
        <li><strong>Nhóm 1 — Hiểm họa ngẫu nhiên (không chủ ý):</strong>
          <ul>
            <li>Thảm họa thiên nhiên (cháy nổ, lũ lụt, mất điện đột ngột).</li>
            <li>Lỗi phần cứng hoặc phần mềm khiến chính sách an toàn vận hành sai lệch hoặc hỏng dữ liệu.</li>
            <li>Sai sót vô ý do con người thao tác nhầm (xóa/ghi đè nhầm dữ liệu, cấu hình sai quyền).</li>
          </ul>
        </li>
        <li><strong>Nhóm 2 — Hiểm họa có chủ ý (tấn công chủ động):</strong>
          <ul>
            <li><strong>Người dùng hợp pháp lạm quyền:</strong> sử dụng vượt quá quyền hạn được cấp hoặc đánh cắp dữ liệu nội bộ.</li>
            <li><strong>Truy nhập trái phép từ bên ngoài hoặc nội bộ:</strong> tấn công <em>SQL Injection</em>, <em>leo thang đặc quyền</em>, khai thác lỗ hổng DBMS, tấn công <em>suy diễn</em> (trên SDB), đánh cắp bản sao lưu hoặc phá hoại dữ liệu (xóa/sửa/mã hóa tống tiền).</li>
          </ul>
        </li>
      </ul>
    `
  },
  {
    id: 'tb-c06',
    code: '★ Câu 6',
    chapter: 'Chương 1',
    priority: 'top',
    starred: true,
    at21: true,
    exams: ['Đề 943 · 2024–2025 (3đ)', 'Đề mẫu 03'],
    question: 'Phân biệt các khái niệm và thuật ngữ: Database, DBMS, SQL, PL/SQL, SQL Server, MySQL?',
    memoryHook: 'Bảng 6 thuật ngữ: Dữ liệu (DB) · Phần mềm quản trị (DBMS) · Ngôn ngữ chuẩn (SQL) · Thủ tục Oracle (PL/SQL) · 2 sản phẩm RDBMS (SQL Server, MySQL).',
    answerHtml: `
      <div class="table-wrap"><table class="hairline-table">
        <thead>
          <tr><th style="width:20%;">Thuật ngữ</th><th>Định nghĩa, bản chất &amp; đặc điểm nổi bật</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Database (CSDL)</strong></td>
            <td>Tập hợp các dữ liệu có tổ chức, có liên quan logic với nhau, được lưu trữ lâu dài để nhiều người dùng/ứng dụng cùng khai thác.</td>
          </tr>
          <tr>
            <td><strong>DBMS (HQTCSDL)</strong></td>
            <td><em>Database Management System</em> — phần mềm/hệ thống dùng để định nghĩa, tạo lập, quản trị, bảo vệ và khai thác CSDL.<br><em>Ưu:</em> kiểm soát dư thừa, đảm bảo nhất quán, tăng chia sẻ &amp; toàn vẹn. <em>Nhược:</em> phức tạp, tốn bộ nhớ, chi phí cao, tổng quát nên có thể chậm.</td>
          </tr>
          <tr>
            <td><strong>SQL</strong></td>
            <td><em>Structured Query Language</em> — ngôn ngữ truy vấn có cấu trúc chuẩn dùng để quản lý dữ liệu trong các RDBMS (gồm <code>DDL</code>, <code>DML</code>, <code>DCL</code>), được hầu hết DBMS (Oracle, SQL Server, MySQL, PostgreSQL…) hỗ trợ.</td>
          </tr>
          <tr>
            <td><strong>PL/SQL</strong></td>
            <td><em>Procedural Language / SQL</em> — ngôn ngữ <strong>thủ tục mở rộng của SQL</strong> (trên hệ quản trị Oracle), bổ sung khối lệnh, biến, rẽ nhánh, vòng lặp, xử lý ngoại lệ, stored procedure và trigger; hỗ trợ tốt các lệnh DML và điều khiển giao dịch.</td>
          </tr>
          <tr>
            <td><strong>SQL Server</strong></td>
            <td>Một hệ quản trị CSDL quan hệ (<strong>RDBMS thương mại</strong>) do <strong>Microsoft</strong> phát triển, sử dụng ngôn ngữ mở rộng <strong>Transact-SQL (T-SQL)</strong> để trao đổi và xử lý dữ liệu giữa Client và Server.</td>
          </tr>
          <tr>
            <td><strong>MySQL</strong></td>
            <td>Một hệ quản trị CSDL quan hệ (<strong>RDBMS mã nguồn mở</strong>) rất phổ biến, gọn nhẹ, tốc độ cao, được ưa chuộng rộng rãi trong phát triển ứng dụng web.</td>
          </tr>
        </tbody>
      </table></div>
    `
  },
  {
    id: 'tb-c04',
    code: '★ Câu 4',
    chapter: 'Chương 5',
    priority: 'top',
    starred: true,
    at21: true,
    exams: ['Đề 943 · 2024–2025 (4đ)', 'AT12_MB'],
    question: 'Thế nào là thống kê nhạy cảm với một cơ sở dữ liệu thống kê? Cho ví dụ. Working knowledge và Supplementary knowledge là gì?',
    memoryHook: 'Nhạy cảm: suy ra thông tin bí mật 1 cá nhân (|X(C)|=1) · WK = biết hợp lệ trong SDB · SK = biết thêm ngoài hệ thống.',
    answerHtml: `
      <h5>1. Thống kê nhạy cảm (Sensitive Statistic)</h5>
      <ul>
        <li><strong>Định nghĩa:</strong> Là thống kê có thể được sử dụng để nhận dạng hoặc suy diễn ra <strong>thông tin bí mật về một cá nhân cụ thể</strong> được biểu diễn trong SDB.</li>
        <li>Thường là thống kê tính trên thuộc tính bí mật (như Lương, Bệnh án) trên tập truy vấn có kích cỡ bằng 1 (<code>|X(C)| = 1</code>).</li>
        <li><strong>Ví dụ:</strong> Trong bảng <code>NhanVien</code>, nếu truy vấn <code>COUNT(Tuoi &gt; 50) = 1</code> (chỉ có duy nhất 1 người trên 50 tuổi), thì truy vấn <code>SUM(Luong, Tuoi &gt; 50)</code> là một <strong>thống kê nhạy cảm</strong> vì kết quả chính là lương của cá nhân đó.</li>
      </ul>

      <h5>2. Phân biệt Working Knowledge và Supplementary Knowledge</h5>
      <div class="table-wrap"><table class="hairline-table">
        <thead>
          <tr><th>Khái niệm</th><th>Bản chất &amp; Vai trò trong tấn công suy diễn</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Working Knowledge</strong><br><small>(Kiến thức làm việc)</small></td>
            <td>Tập các mục thông tin (tên bảng, trường/field), miền giá trị thuộc tính và các kiểu phép toán thống kê có sẵn trong SDB mà người dùng <strong>biết một cách hợp lệ</strong>.</td>
          </tr>
          <tr>
            <td><strong>Supplementary Knowledge</strong><br><small>(Kiến thức bổ sung)</small></td>
            <td>Thông tin <strong>bên ngoài hệ thống</strong> mà người dùng biết trước về một số cá nhân có trong SDB (ví dụ: biết anh Mạnh làm phòng Marketing, 42 tuổi, giới tính Nam). Kẻ tấn công kết hợp kiến thức này với các truy vấn thống kê hợp lệ để suy ra thông tin mật (như mức lương của anh Mạnh).</td>
          </tr>
        </tbody>
      </table></div>
    `
  },
  {
    id: 'tb-c08',
    code: '★ Câu 8',
    chapter: 'Chương 5',
    priority: 'top',
    starred: true,
    at21: true,
    exams: ['AT15 Đề 1 (4đ)', 'Đề mẫu 03'],
    question: 'Cơ sở dữ liệu thống kê (SDB) là gì? Phân biệt SDB với CSDL thông thường? Ứng dụng thực tế và các dạng biểu diễn?',
    memoryHook: 'Chỉ trả thống kê (COUNT/SUM/AVG/MIN/MAX), cấm truy vấn cá nhân · Ứng dụng: dân số, y tế, kinh tế, NASS · 2 dạng: Vi mô (quan hệ) & Vĩ mô (bảng tổng hợp).',
    answerHtml: `
      <h5>1. Khái niệm Cơ sở dữ liệu thống kê (SDB – Statistical Database)</h5>
      <p>Là CSDL dùng cho mục đích phân tích thống kê, chứa các bản ghi nhạy cảm về cá nhân nhưng <strong>chỉ cho phép trả lời các câu truy vấn thống kê</strong> (<code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MAX</code>, <code>MIN</code>…); mọi truy vấn trực tiếp vào bản ghi hay thuộc tính riêng lẻ của từng cá nhân đều bị từ chối.</p>

      <h5>2. Phân biệt SDB và CSDL quan hệ thông thường</h5>
      <div class="table-wrap"><table class="hairline-table">
        <thead>
          <tr><th>Tiêu chí</th><th>CSDL quan hệ thông thường</th><th>CSDL thống kê (SDB)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Phạm vi truy vấn</strong></td><td>Cho phép truy vấn trực tiếp từng bản ghi, thuộc tính cá nhân (<code>SELECT * WHERE ID=...</code>).</td><td><strong>Bị giới hạn</strong>: chỉ cho phép truy vấn thống kê tập hợp; truy vấn cá nhân bị coi là không hợp lệ.</td></tr>
          <tr><td><strong>Phép toán hỗ trợ</strong></td><td>Đầy đủ phép toán quan hệ và thao tác bản ghi chi tiết.</td><td>Giới hạn ở các hàm thống kê (đếm, tổng, trung bình, lớn nhất, nhỏ nhất…).</td></tr>
          <tr><td><strong>Mục tiêu bảo mật đặc thù</strong></td><td>Chống truy nhập trái phép (DAC/MAC/RBAC).</td><td>Đặc biệt phải <strong>chống tấn công suy diễn</strong> để không lộ thông tin cá nhân từ kết quả thống kê.</td></tr>
        </tbody>
      </table></div>

      <h5>3. Ứng dụng thực tế &amp; 2 dạng biểu diễn (Đề cương AT21)</h5>
      <ul>
        <li><strong>Ứng dụng thực tế:</strong> điều tra dân số, thống kê y tế/tử vong, lập kế hoạch kinh tế, thống kê tai nạn giao thông, thống kê tội phạm, thống kê nông–lâm–ngư nghiệp (NASS).</li>
        <li><strong>2 dạng biểu diễn của SDB:</strong>
          <ol>
            <li><strong>Dạng CSDL quan hệ (vi mô – microdata):</strong> lưu từng bản ghi cá nhân theo bảng quan hệ (VD <code>NhanVien(ID, Ten, Phong, Tuoi, Luong)</code>), chỉ cho chạy hàm thống kê (<code>SELECT SUM(Luong) FROM NhanVien WHERE Phong = N'Kế hoạch';</code>).</li>
            <li><strong>Dạng CSDL vĩ mô (macrodata – bảng tổng hợp):</strong> lưu trực tiếp các bảng thống kê chéo theo 2 hay nhiều chiều thuộc tính (bảng <code>COUNT</code> hoặc bảng <code>SUM</code>, ví dụ bảng <code>TONGLUONG</code> theo <code>Tuổi × Phòng</code>).</li>
          </ol>
        </li>
      </ul>
    `
  },
  {
    id: 'tb-c27',
    code: '★ Câu 27',
    chapter: 'Chương 2',
    priority: 'top',
    starred: true,
    at21: true,
    exams: ['AT15 Đề 1 (2.5đ)'],
    question: 'Nêu rõ đặc điểm của kiểm soát truy nhập MAC và DAC trong CSDL, nêu sự khác nhau giữa chúng và ứng dụng thực tế?',
    memoryHook: 'MAC = Nhãn an toàn + nhân viên an toàn trung tâm (quân sự, Oracle OLS/DB2/Sybase) · DAC = Chủ sở hữu + ACM (thương mại, MySQL/SQL Server/Access).',
    answerHtml: `
      <h5>1. Đặc điểm của MAC và DAC</h5>
      <ul>
        <li><strong>MAC (Mandatory Access Control – Bắt buộc):</strong> áp dụng cho dữ liệu yêu cầu bảo vệ nghiêm ngặt; kiểm soát truy nhập dựa trên <strong>nhãn an toàn (Label)</strong> gắn cố định cho chủ thể và đối tượng (<code>U &lt; C &lt; S &lt; TS</code>) bởi quản trị viên trung tâm.</li>
        <li><strong>DAC (Discretionary Access Control – Tùy ý):</strong> định nghĩa trên tập <em>chủ thể</em>, <em>đối tượng</em> và <em>đặc quyền</em> (hệ thống &amp; đối tượng), biểu diễn bởi Ma trận truy nhập (ACM). Chủ sở hữu đối tượng được <strong>tùy ý</strong> trao và thu hồi quyền cho người dùng khác.</li>
      </ul>

      <h5>2. Bảng so sánh MAC và DAC</h5>
      <div class="table-wrap"><table class="hairline-table">
        <thead>
          <tr><th>Tiêu chí</th><th>MAC (Bắt buộc)</th><th>DAC (Tùy ý)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Căn cứ kiểm soát</strong></td><td>Nhãn an toàn gắn trên chủ thể và đối tượng.</td><td>Định danh người dùng và quyền sở hữu đối tượng.</td></tr>
          <tr><td><strong>Người trao / thu hồi quyền</strong></td><td>Chỉ duy nhất <strong>nhân viên an toàn / quản trị trung tâm</strong>.</td><td><strong>Chủ sở hữu (owner)</strong> hoặc user có <code>GRANT/ADMIN OPTION</code>.</td></tr>
          <tr><td><strong>Khả năng thay đổi quyền</strong></td><td>User <strong>không thể</strong> tự thay đổi nhãn hay lan truyền quyền.</td><td>User có thể tùy ý trao/thu hồi quyền mà mình sở hữu.</td></tr>
          <tr><td><strong>Dùng cho hệ thống MLS</strong></td><td><strong>Có</strong> (ví dụ mô hình Bell-Lapadula).</td><td>Không.</td></tr>
          <tr><td><strong>Ưu / Nhược điểm</strong></td><td>An toàn rất cao nhưng phức tạp, thiếu gán nhãn tự động, vẫn có nguy cơ kênh ngầm (Trojan Horse).</td><td>Linh hoạt, dễ quản lý nhưng độ an toàn thấp hơn, khó kiểm soát khi quyền lan truyền rộng.</td></tr>
        </tbody>
      </table></div>

      <h5>3. Ứng dụng thực tế trên các HQTCSDL</h5>
      <ul>
        <li><strong>MAC:</strong> dùng trong quân sự, quốc phòng, chính phủ — triển khai trên <strong>Oracle (Oracle Label Security – OLS)</strong>, <strong>IBM DB2</strong>, <strong>Sybase Secure SQL Server</strong>.</li>
        <li><strong>DAC:</strong> dùng phổ biến trong hầu hết hệ thống thương mại, doanh nghiệp — triển khai trên <strong>MySQL</strong>, <strong>SQL Server</strong>, <strong>MS Access</strong>, <strong>Oracle</strong>.</li>
      </ul>
    `
  },
  {
    id: 'tb-c10',
    code: '★ Câu 10',
    chapter: 'Chương 1',
    priority: 'top',
    starred: true,
    at21: true,
    exams: ['AT15 Đề 2 (2.5đ)'],
    question: 'Nêu và giải thích một số phương pháp đảm bảo tính toàn vẹn dữ liệu được tích hợp sẵn trong các DBMS?',
    memoryHook: '8 cơ chế (Slide Ch1 tr.43): Data Type · NOT NULL · DEFAULT · IDENTITY · Constraints · Rules · Triggers · Indexes.',
    answerHtml: `
      <p>Các HQTCSDL hiện đại tích hợp sẵn <strong>8 cơ chế</strong> giúp duy trì tính toàn vẹn (đúng đắn, nhất quán và hợp lệ ngữ nghĩa) của dữ liệu:</p>
      <ol>
        <li><strong>Kiểu dữ liệu (Data Type):</strong> quy định loại giá trị hợp lệ cho từng cột (ví dụ cột kiểu <code>INT</code> không cho phép nhập chuỗi ký tự).</li>
        <li><strong>Ràng buộc <code>NOT NULL</code>:</strong> bắt buộc cột phải có giá trị (lưu ý <code>NULL</code> có nghĩa là <em>chưa biết/chưa định nghĩa</em>, hoàn toàn khác với số <code>0</code> hay chuỗi rỗng <code>""</code>).</li>
        <li><strong>Giá trị mặc định (<code>DEFAULT</code>):</strong> tự động gán một giá trị định sẵn cho cột khi người dùng không nhập dữ liệu.</li>
        <li><strong>Thuộc tính định danh (<code>IDENTITY</code> / Auto-increment):</strong> tự động sinh giá trị tăng dần duy nhất cho từng bản ghi trong bảng.</li>
        <li><strong>Các ràng buộc (<code>Constraints</code>):</strong> áp đặt quy luật trực tiếp trên bảng/cột để đảm bảo toàn vẹn thực thể, tham chiếu và ngữ nghĩa: <code>PRIMARY KEY</code>, <code>FOREIGN KEY</code>, <code>UNIQUE</code>, <code>CHECK</code>.</li>
        <li><strong>Các luật (<code>Rules</code>):</strong> đối tượng độc lập tương đương <code>CHECK</code> constraint, nhưng có thể tạo riêng rồi gắn dùng chung cho nhiều cột/bảng khác nhau.</li>
        <li><strong><code>Triggers</code>:</strong> thủ tục lưu trữ đặc biệt tự động kích hoạt mỗi khi xảy ra thao tác <code>INSERT</code>, <code>UPDATE</code> hoặc <code>DELETE</code> để kiểm tra các quy tắc nghiệp vụ phức tạp (kể cả liên bảng).</li>
        <li><strong>Các chỉ mục (<code>Indexes</code>):</strong> ngoài tăng tốc truy vấn, chỉ mục duy nhất (<code>UNIQUE INDEX</code>) giúp ngăn chặn trùng lặp giá trị khóa trong bảng.</li>
      </ol>
    `
  },
  {
    id: 'tb-c14',
    code: '★ Câu 14',
    chapter: 'Chương 1',
    priority: 'top',
    starred: true,
    at21: true,
    exams: ['AT15 Đề 2 (2.5đ)'],
    question: 'Có mấy giai đoạn để hoàn tất một giao dịch? Giả sử có giao dịch {accountA = accountA - X; accountB = accountB + X}, mô tả ngắn gọn quá trình thực hiện trong DBMS?',
    memoryHook: 'All-or-nothing · 5 giai đoạn: BEGIN → DML → Kiểm tra lỗi → COMMIT / ROLLBACK · 3 thao tác SQL (trừ A, cộng B, ghi journal).',
    answerHtml: `
      <h5>1. Khái niệm &amp; 5 giai đoạn hoàn tất một giao dịch (Transaction)</h5>
      <p>Giao dịch là một đơn vị công việc logic tuân theo nguyên tắc <strong>"tất cả hoặc không gì cả" (all-or-nothing)</strong> để đảm bảo toàn vẹn dữ liệu thao tác, gồm <strong>5 giai đoạn</strong>:</p>
      <ol>
        <li><strong>Bắt đầu giao dịch:</strong> bằng câu lệnh <code>START TRANSACTION;</code> hoặc <code>BEGIN;</code>.</li>
        <li><strong>Thực thi các lệnh DML:</strong> chạy một hoặc nhiều câu lệnh <code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>.</li>
        <li><strong>Kiểm tra lỗi &amp; tính hợp lệ:</strong> xác nhận mọi thao tác đều đúng yêu cầu nghiệp vụ và không phát sinh lỗi.</li>
        <li><strong>Xác nhận (<code>COMMIT</code>):</strong> nếu tất cả thành công → thực thi <code>COMMIT</code> để ghi vĩnh viễn mọi thay đổi xuống CSDL.</li>
        <li><strong>Hủy bỏ (<code>ROLLBACK</code>):</strong> nếu bất kỳ bước nào gặp lỗi → thực thi <code>ROLLBACK</code> để hủy toàn bộ và khôi phục CSDL về trạng thái ban đầu trước giao dịch.</li>
      </ol>

      <h5>2. Mô tả quá trình thực hiện giao dịch chuyển tiền X(N) từ accountA sang accountB</h5>
      <p>Giao dịch gồm <strong>3 thao tác riêng biệt</strong> (trừ tiền A, cộng tiền B, ghi vết vào bảng nhật ký <code>journal</code>). Nếu bước nào lỗi (VD mất điện sau khi trừ A), DBMS sẽ <code>ROLLBACK</code> để tránh mất tiền:</p>
      <pre><code>START TRANSACTION;
UPDATE account_A SET balance = balance - X WHERE account = 3209;
UPDATE account_B SET balance = balance + X WHERE account = 3208;
INSERT INTO journal VALUES (journal_seq.NEXTVAL, '1B', 3209, 3208, X);
COMMIT WORK;   -- Nếu có lỗi ở bất kỳ lệnh nào ở trên: ROLLBACK;</code></pre>
    `
  },
  {
    id: 'tb-c13',
    code: '★ Câu 13',
    chapter: 'Chương 5',
    priority: 'top',
    starred: true,
    at21: true,
    exams: ['AT15 Đề 2 (3.5đ)'],
    question: 'Hãy mô tả phương pháp kiểm soát dựa vào hạn chế kích cỡ tập truy vấn của một SDB (q(C), X(C), |X(C)|), cho ví dụ và ưu/nhược điểm?',
    memoryHook: 'k ≤ |X(C)| ≤ N − k (0 ≤ k ≤ N/2) · Ưu: chính xác, đơn giản · Nhược: bị Tracker & Hệ tuyến tính vượt qua, giảm hữu ích SDB.',
    answerHtml: `
      <h5>1. Các ký hiệu cơ bản</h5>
      <ul>
        <li><code>C</code>: công thức đặc trưng kết hợp các thuộc tính bằng <code>∧</code>, <code>∨</code>, <code>¬</code>.</li>
        <li><code>q(C)</code>: câu truy vấn thống kê trên <code>C</code> (<code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>).</li>
        <li><code>X(C)</code>: tập truy vấn — tập tất cả các bản ghi trong SDB thỏa mãn công thức <code>C</code>.</li>
        <li><code>|X(C)|</code>: lực lượng (kích cỡ) của tập truy vấn <code>X(C)</code>, chính bằng <code>Count(C)</code>.</li>
      </ul>

      <h5>2. Quy tắc kiểm soát</h5>
      <p>Một thống kê <code>q(C)</code> chỉ được phép trả lời nếu tập truy vấn <code>X(C)</code> thỏa mãn điều kiện:</p>
      <pre><code>k ≤ |X(C)| ≤ N - k     (với 0 ≤ k ≤ N / 2)</code></pre>
      <p>Trong đó <code>N</code> là tổng số bản ghi trong SDB và <code>k</code> là ngưỡng do DBA quy định. Điều kiện này chặn cả tập quá nhỏ (<code>&lt; k</code>) lẫn tập quá lớn (<code>&gt; N − k</code>, tránh lấy bù).</p>

      <h5>3. Ví dụ minh họa</h5>
      <p>Xét bảng SDB <code>NhanVien</code> gồm <code>N = 5</code> nhân viên, trong đó chỉ có 1 trưởng phòng. DBA đặt <code>k = 2</code> → miền hợp lệ là <code>2 ≤ |X(C)| ≤ 3</code>. Với công thức <code>C = (ChucVu = 'Trưởng phòng')</code>, ta có <code>|X(C)| = 1 &lt; 2</code> → không thỏa mãn điều kiện nên mọi thống kê <code>Count(C)</code>, <code>Sum(C, Luong)</code> đều bị hệ thống <strong>từ chối</strong>.</p>

      <h5>4. Ưu và nhược điểm</h5>
      <ul>
        <li><strong>Ưu điểm:</strong> đơn giản, dễ cài đặt; các câu truy vấn được trả lời luôn cho <strong>kết quả chính xác</strong>; chặn được tấn công suy diễn đơn giản (dựa trên tập quá nhỏ/quá lớn).</li>
        <li><strong>Nhược điểm:</strong> <strong>không chống được</strong> các tấn công phức tạp như <em>Trình theo dõi (Tracker)</em> và <em>Hệ tuyến tính</em>; đồng thời chặn nhiều truy vấn hợp lệ làm <strong>giảm tính hữu ích của SDB</strong>.</li>
      </ul>
    `
  },
  {
    id: 'tb-c25',
    code: '★ Câu 25',
    chapter: 'Chương 1',
    priority: 'top',
    starred: true,
    at21: true,
    exams: ['AT15 Đề 2 (4đ)', 'AT9 Đề 2 (3đ)'],
    question: 'Trình bày các bước thiết kế cơ sở dữ liệu an toàn và các biện pháp cần làm khi thực hiện thiết kế an toàn cho một CSDL?',
    memoryHook: '5 bước: Phân tích sơ bộ → Yêu cầu & Chính sách → Khái niệm (E-R) → Logic (Lược đồ) → Vật lý (SQL) + 6 ý thiết kế an toàn.',
    answerHtml: `
      <h5>1. Năm bước thiết kế một cơ sở dữ liệu an toàn</h5>
      <ol>
        <li><strong>Bước 1 — Phân tích sơ bộ:</strong> xác định phạm vi ứng dụng, đánh giá rủi ro tổng quan và ước lượng chi phí thiết kế.</li>
        <li><strong>Bước 2 — Xác định yêu cầu và chính sách an toàn:</strong>
          <ul>
            <li><em>Phân tích yêu cầu:</em> phân tích giá trị/mức độ nhạy cảm dữ liệu; nhận dạng đe dọa &amp; điểm yếu; đánh giá rủi ro; xác định yêu cầu bảo vệ.</li>
            <li><em>Lựa chọn chính sách:</em> chọn chính sách kiểm soát truy nhập (DAC, RBAC, MAC) và định nghĩa chế độ truy nhập (đọc/ghi) giữa chủ thể và đối tượng.</li>
          </ul>
        </li>
        <li><strong>Bước 3 — Thiết kế khái niệm:</strong> xây dựng <strong>mô hình E-R</strong> (xác định tập thực thể, thuộc tính, khóa định danh, mối quan hệ và bản số <code>1-1</code>, <code>1-n</code>, <code>n-n</code>).</li>
        <li><strong>Bước 4 — Thiết kế logic:</strong> chuyển đổi mô hình E-R sang <strong>lược đồ CSDL quan hệ</strong> chuẩn hóa (tách bảng trung gian cho quan hệ <code>n-n</code>, xác định PK/FK).</li>
        <li><strong>Bước 5 — Thiết kế vật lý:</strong> cài đặt thực tế trên DBMS (tạo bảng bằng SQL DDL, lập chỉ mục, cấu hình phân quyền, mã hóa và sao lưu).</li>
      </ol>

      <h5>2. Các việc cần làm khi thực hiện thiết kế an toàn (khung 6 ý ăn trọn điểm)</h5>
      <ol>
        <li><strong>Phân loại dữ liệu nhạy cảm:</strong> xác định bảng/cột ưu tiên bảo vệ (VD bảng <code>Diem</code>, <code>HoSoLyLich</code>, <code>Luong</code>) theo 3 tiêu chí CIA.</li>
        <li><strong>Chọn DBMS có độ bảo mật cao:</strong> như Oracle, SQL Server…</li>
        <li><strong>Thiết lập kiểm soát truy nhập:</strong> phân quyền theo DAC (<code>GRANT/REVOKE</code>), RBAC theo vai trò, hoặc MAC/MLS với dữ liệu mật; áp dụng nguyên tắc đặc quyền tối thiểu.</li>
        <li><strong>Đảm bảo toàn vẹn dữ liệu:</strong> khai báo đủ <code>PRIMARY KEY</code>, <code>FOREIGN KEY</code>, <code>NOT NULL</code>, <code>CHECK</code>, <code>UNIQUE</code>, <code>TRIGGER</code>.</li>
        <li><strong>Mã hóa dữ liệu nhạy cảm:</strong> mã hóa khi lưu trữ (TDE / mã hóa cột) và trên đường truyền + quản lý khóa an toàn.</li>
        <li><strong>Kiểm toán &amp; Sao lưu phục hồi:</strong> bật Audit/Logging để lưu vết mọi thao tác và thiết lập lịch Backup/Recovery định kỳ.</li>
      </ol>
    `
  },
  {
    id: 'tb-c11',
    code: '★ Câu 11',
    chapter: 'Chương 2',
    priority: 'top',
    starred: true,
    at21: true,
    exams: ['AT12_MB (2.5đ)', 'AT9 Đề 3 (2.5đ)'],
    question: 'Mô hình an toàn là gì? Chủ thể & đối tượng an toàn? Thế nào là hệ thống Multi-level Security? Hai chính sách MAC và DAC có dùng cho Multi-level không?',
    memoryHook: 'Chủ thể (chủ động) & Đối tượng (bị động, mịn tới ô) · MLS gắn nhãn U<C<S<TS + Đa thể hiện · Chỉ MAC dùng cho MLS.',
    answerHtml: `
      <h5>1. Mô hình an toàn, Chủ thể &amp; Đối tượng an toàn (AT21 Ch2.10)</h5>
      <ul>
        <li><strong>Mô hình an toàn:</strong> là mô hình khái niệm mức cao, độc lập phần mềm, xuất phát từ đặc tả yêu cầu của tổ chức để mô tả nhu cầu bảo vệ hệ thống.</li>
        <li><strong>Chủ thể an toàn (Subject):</strong> thực thể <em>chủ động</em> gửi yêu cầu truy nhập (người dùng, tiến trình, ứng dụng).</li>
        <li><strong>Đối tượng an toàn (Object):</strong> thực thể <em>bị động</em> cần được bảo vệ (file, bảng, khung nhìn; trong CSDL đa mức còn chi tiết tới <strong>hàng, cột, ô</strong>).</li>
      </ul>

      <h5>2. Hệ thống an toàn nhiều mức (MLS – Multi-level Security)</h5>
      <ul>
        <li><strong>Định nghĩa:</strong> là hệ thống trong đó mọi chủ thể và đối tượng đều được gán một <strong>nhãn an toàn (security label)</strong> thể hiện mức độ tin cậy của chủ thể và mức độ nhạy cảm của dữ liệu (thường phân 4 mức: <code>U &lt; C &lt; S &lt; TS</code> — <em>Unclassified, Confidential, Secret, Top Secret</em>).</li>
        <li><strong>Mục đích:</strong> phân loại thông tin theo độ mật và phân quyền truy nhập nghiêm ngặt nhằm bảo vệ tính bí mật (phổ biến trong quân sự, chính phủ).</li>
        <li><strong>Đặc điểm:</strong> chủ thể khi truy nhập bị ràng buộc chặt bởi quy tắc bắt buộc <em>"Not Read Up, Not Write Down"</em> (Bell-Lapadula). Ngoài ra CSDL đa mức dùng cơ chế <strong>Đa thể hiện (Polyinstantiation)</strong> cho phép nhiều bản ghi cùng khóa chính ở các nhãn khác nhau để tránh kênh ngầm.</li>
      </ul>

      <h5>3. MAC và DAC có dùng cho hệ thống Multi-level không?</h5>
      <p>Trong hai chính sách MAC và DAC, <strong>chỉ có chính sách MAC</strong> được sử dụng cho hệ thống Multi-level Security (tiêu biểu là mô hình <strong>Bell-Lapadula</strong>); chính sách DAC không hỗ trợ kiểm soát đa mức dựa trên nhãn an toàn.</p>
    `
  },
  {
    id: 'tb-c02',
    code: '★ Câu 2',
    chapter: 'Chương 2',
    priority: 'top',
    starred: true,
    at21: true,
    exams: ['AT12_MB', 'AT9 Đề 2', 'AT9 Đề 3'],
    question: 'Nêu đặc điểm của mô hình Bell-Lapadula. Mô hình này thường áp dụng cho những loại dữ liệu nào?',
    memoryHook: '1975, bảo vệ BÍ MẬT, mô hình tĩnh · Not Read Up (Clear ≥ Class) & Not Write Down (Clear ≤ Class) · > → R; = → R,W; < → W.',
    answerHtml: `
      <h5>1. Đặc điểm cốt lõi của mô hình Bell-Lapadula (BLP)</h5>
      <ul>
        <li>Ra đời năm 1975 (quân đội Mỹ), là mô hình chính tắc đầu tiên về điều khiển luồng thông tin.</li>
        <li><strong>Mục đích duy nhất:</strong> bảo vệ <strong>tính bí mật (Confidentiality)</strong>.</li>
        <li><strong>Tính chất tĩnh:</strong> nhãn an toàn của chủ thể (<code>Clear(S)</code>) và mức nhạy cảm của đối tượng (<code>Class(O)</code>) không thay đổi trong suốt quá trình vận hành.</li>
      </ul>

      <h5>2. Hai quy tắc kiểm soát bắt buộc</h5>
      <ol>
        <li><strong>Simple Security Property (<code>Not Read Up</code> — Không đọc lên):</strong> Chủ thể <code>S</code> chỉ được <strong>Đọc (<code>R</code>)</strong> đối tượng <code>O</code> khi và chỉ khi <code>Clear(S) ≥ Class(O)</code> → ngăn người mức thấp xem thông tin mức cao.</li>
        <li><strong><code>*</code>-Property (<code>Not Write Down</code> — Không ghi xuống):</strong> Chủ thể <code>S</code> chỉ được <strong>Ghi (<code>W</code>)</strong> vào đối tượng <code>O</code> khi và chỉ khi <code>Clear(S) ≤ Class(O)</code> → ngăn lộ/tuồn thông tin mức cao xuống vùng mức thấp.</li>
      </ol>
      <div class="table-wrap"><table class="hairline-table is-compact">
        <thead><tr><th>Quan hệ nhãn</th><th class="center"><code>Clear(S) &gt; Class(O)</code></th><th class="center"><code>Clear(S) = Class(O)</code></th><th class="center"><code>Clear(S) &lt; Class(O)</code></th></tr></thead>
        <tbody><tr><td><strong>Quyền của S trên O</strong></td><td class="center"><strong>Chỉ Đọc (<code>R</code>)</strong></td><td class="center"><strong>Đọc &amp; Ghi (<code>R, W</code>)</strong></td><td class="center"><strong>Chỉ Ghi (<code>W</code>)</strong></td></tr></tbody>
      </table></div>

      <h5>3. Ưu, nhược điểm &amp; Phạm vi áp dụng</h5>
      <ul>
        <li><strong>Ưu điểm:</strong> chặt chẽ về mặt toán học, nhãn không bị thay đổi tùy tiện, kiểm soát luồng bí mật hiệu quả.</li>
        <li><strong>Nhược điểm:</strong> chỉ quan tâm tính bí mật (chưa bảo vệ tính toàn vẹn — phải bổ sung mô hình Biba); chưa quy định cách thay đổi quyền, tạo/xóa chủ thể và đối tượng động.</li>
        <li><strong>Loại dữ liệu áp dụng:</strong> dữ liệu có yêu cầu bảo vệ bí mật nghiêm ngặt, phân cấp độ mật rõ ràng (quân sự, quốc phòng, an ninh, chính phủ, CSDL đa mức).</li>
      </ul>
    `
  },

  // ==========================================================================
  // NHÓM 2: TRỌNG TÂM ĐÁNH DẤU * CÒN LẠI
  // ==========================================================================
  {
    id: 'tb-c01',
    code: '★ Câu 1',
    chapter: 'Chương 2',
    priority: 'star',
    starred: true,
    at21: true,
    exams: ['AT9 Đề 2 (2.5đ)'],
    question: 'Thế nào là mô hình an toàn? Có mấy loại? Cho ví dụ. Sự khác nhau giữa mô hình an toàn và chính sách an toàn?',
    memoryHook: '2 loại: Tùy ý (ACM, Take-Grant) & Bắt buộc (BLP, Biba, SeaView, Dion) · Mô hình = Chủ thể/Đối tượng (xây trước) vs Chính sách = CIA (xây từ mô hình).',
    answerHtml: `
      <h5>1. Khái niệm &amp; Phân loại Mô hình an toàn</h5>
      <p><strong>Mô hình an toàn (Security Model)</strong> là một mô hình khái niệm mức cao, độc lập với phần mềm, xuất phát từ đặc tả yêu cầu của tổ chức để mô tả nhu cầu bảo vệ của hệ thống. Có <strong>2 loại</strong>:</p>
      <ul>
        <li><strong>Mô hình an toàn tùy ý (Discretionary):</strong> Ví dụ <em>Ma trận truy nhập (ACM)</em>, <em>Take-Grant</em>, <em>Action-Entity</em>.</li>
        <li><strong>Mô hình an toàn bắt buộc (Mandatory):</strong> Ví dụ <em>Bell-Lapadula</em>, <em>Biba</em>, <em>SeaView</em>, <em>Dion</em>.</li>
      </ul>

      <h5>2. Sự khác nhau giữa Mô hình an toàn và Chính sách an toàn</h5>
      <div class="table-wrap"><table class="hairline-table">
        <thead>
          <tr><th>Tiêu chí</th><th>Mô hình an toàn (Security Model)</th><th>Chính sách an toàn (Security Policy)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Bản chất</strong></td><td>Mô hình khái niệm mức cao, độc lập phần mềm, mô tả nhu cầu bảo vệ hệ thống.</td><td>Tập các quy tắc, hướng dẫn mức tổng quát về ATTT từ nhà quản lý để thiết kế &amp; quản trị hệ thống trao quyền.</td></tr>
          <tr><td><strong>Trọng tâm quan tâm</strong></td><td>2 thành phần: <strong>Chủ thể (Subject)</strong> và <strong>Đối tượng (Object)</strong>.</td><td>3 thuộc tính: <strong>Bí mật (C) – Toàn vẹn (I) – Sẵn sàng (A)</strong> của dữ liệu.</td></tr>
          <tr><td><strong>Thứ tự xây dựng</strong></td><td>Được xây dựng <strong>đầu tiên</strong> trong quá trình thiết kế hệ thống.</td><td>Được xây dựng <strong>từ</strong> mô hình an toàn.</td></tr>
        </tbody>
      </table></div>
    `
  },
  {
    id: 'tb-c18',
    code: '★ Câu 18',
    chapter: 'Chương 2',
    priority: 'star',
    starred: true,
    at21: true,
    exams: ['AT9 Đề 3 (2.5đ)'],
    question: 'Nêu ví dụ về đặc quyền hệ thống và đặc quyền đối tượng kèm SQL. Phân biệt ADMIN OPTION và GRANT OPTION (kèm SQL)?',
    memoryHook: 'Hệ thống (CREATE TABLE, BACKUP...) dùng WITH ADMIN OPTION · Đối tượng (SELECT, UPDATE...) dùng WITH GRANT OPTION.',
    answerHtml: `
      <h5>1. Đặc quyền hệ thống (System Privilege) &amp; Ví dụ SQL</h5>
      <p>Cho phép người dùng thực hiện tác vụ quản trị ở mức hệ thống/CSDL như tạo CSDL, tạo đối tượng mới hoặc sao lưu: <code>CREATE DATABASE</code>, <code>CREATE TABLE</code>, <code>CREATE VIEW</code>, <code>CREATE PROCEDURE</code>, <code>BACKUP DATABASE</code>…</p>
      <pre><code>CREATE TABLE SinhVien (
  MaSV VARCHAR(10) NOT NULL PRIMARY KEY,
  HoTen NVARCHAR(50) NOT NULL,
  MaLop VARCHAR(10) REFERENCES Lop(MaLop)
);</code></pre>

      <h5>2. Đặc quyền đối tượng (Object Privilege) &amp; Ví dụ SQL</h5>
      <p>Cho phép người dùng hoặc role thao tác trên một đối tượng cụ thể (bảng, khung nhìn, thủ tục): <code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>, <code>EXECUTE</code>, <code>REFERENCE</code>.</p>
      <pre><code>SELECT * FROM SinhVien WHERE MaLop = 'ML01';
UPDATE SinhVien SET HoTen = N'Nguyễn Thị Minh' WHERE MaSV = 'SV17';</code></pre>

      <h5>3. Phân biệt <code>ADMIN OPTION</code> và <code>GRANT OPTION</code></h5>
      <div class="table-wrap"><table class="hairline-table">
        <thead>
          <tr><th>Tiêu chí</th><th><code>ADMIN OPTION</code></th><th><code>GRANT OPTION</code></th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Phạm vi áp dụng</strong></td><td>Dùng khi gán <strong>đặc quyền hệ thống</strong>.</td><td>Dùng khi gán <strong>đặc quyền đối tượng</strong>.</td></tr>
          <tr><td><strong>Tác dụng</strong></td><td>Cho phép người nhận lan truyền đặc quyền hệ thống đó (và thu hồi) cho chủ thể khác.</td><td>Cho phép người nhận lan truyền đặc quyền đối tượng đó (và thu hồi) cho chủ thể khác.</td></tr>
          <tr><td><strong>Ví dụ SQL</strong></td>
            <td><code>GRANT CREATE TABLE TO userA WITH ADMIN OPTION;</code><br><code>REVOKE CREATE TABLE FROM userA;</code></td>
            <td><code>GRANT SELECT, UPDATE ON SinhVien TO userA WITH GRANT OPTION;</code><br><code>REVOKE SELECT ON SinhVien FROM userA CASCADE;</code></td>
          </tr>
        </tbody>
      </table></div>
    `
  },
  {
    id: 'tb-c19',
    code: '★ Câu 19',
    chapter: 'Chương 2',
    priority: 'star',
    starred: true,
    at21: true,
    exams: [],
    question: 'Mô tả chính sách DAC. Trong DAC ai là người có thẩm quyền cao nhất để trao quyền trên một đối tượng cơ sở dữ liệu?',
    memoryHook: 'Định danh + 3 tập (Chủ thể, Đối tượng, Đặc quyền) + ACM · Thẩm quyền cao nhất: CHỦ SỞ HỮU (owner), không phải DBA.',
    answerHtml: `
      <h5>1. Mô tả chính sách kiểm soát truy nhập tùy ý (DAC)</h5>
      <ul>
        <li>Kiểm soát truy nhập dựa trên <strong>định danh của chủ thể</strong> (hoặc định danh nhóm) và <strong>quyền sở hữu đối tượng</strong>.</li>
        <li>Được định nghĩa trên 3 tập: (1) <em>các chủ thể an toàn</em>, (2) <em>các đối tượng an toàn</em>, và (3) <em>các đặc quyền truy nhập</em> (đặc quyền hệ thống &amp; đặc quyền đối tượng).</li>
        <li>Mọi yêu cầu truy nhập đều được kiểm tra qua cơ chế kiểm soát tùy ý (biểu diễn bằng <strong>Ma trận truy nhập – ACM</strong>) và chỉ cấp phép khi thỏa mãn quy tắc ủy quyền.</li>
        <li>Việc gán và thu hồi quyền mang tính <strong>"tùy ý"</strong>: chủ thể có quyền (kèm tùy chọn lan truyền như <code>GRANT OPTION</code>) có thể tự chuyển quyền của mình cho chủ thể khác.</li>
      </ul>

      <h5>2. Ai có thẩm quyền cao nhất trên một đối tượng trong DAC?</h5>
      <div class="callout info">
        Trong chính sách DAC, <strong>người chủ sở hữu (owner)</strong> — tức người tạo ra đối tượng CSDL đó — là người có <strong>thẩm quyền cao nhất</strong> để trao và thu hồi quyền trên đối tượng do mình tạo ra (<em>không phải nhân viên quản trị</em>).
      </div>
    `
  },
  {
    id: 'tb-c30',
    code: '★ Câu 30',
    chapter: 'Chương 2',
    priority: 'star',
    starred: true,
    at21: true,
    exams: [],
    question: 'Trình bày việc gán và thu hồi quyền trong MAC và DAC?',
    memoryHook: 'DAC: Owner gán/thu hồi, có lan truyền (GRANT/ADMIN OPTION) · MAC: Quản trị trung tâm gán nhãn, user không tự trao/thu hồi.',
    answerHtml: `
      <h5>1. Gán và thu hồi quyền trong DAC (Tùy ý)</h5>
      <ul>
        <li><strong>Gán quyền (Trao truyền):</strong> do <strong>chủ sở hữu đối tượng</strong> thực hiện và cho phép <strong>lan truyền quyền</strong> sang các người dùng khác. Để tránh mất kiểm soát khi lan truyền, các DBMS cung cấp cơ chế tùy chọn rõ ràng như <code>WITH GRANT OPTION</code> (đối tượng) và <code>WITH ADMIN OPTION</code> (hệ thống).</li>
        <li><strong>Thu hồi quyền:</strong> người dùng chỉ được thu hồi quyền nếu có đặc quyền thu hồi (chủ sở hữu hoặc người đã trực tiếp gán quyền đó với <code>GRANT OPTION</code>). Trong các hệ như System R có 2 chế độ: <em>thu hồi đệ quy</em> (<code>CASCADE</code>) và <em>thu hồi không đệ quy</em>.</li>
      </ul>

      <h5>2. Gán và thu hồi quyền trong MAC (Bắt buộc)</h5>
      <ul>
        <li><strong>Quản lý tập trung:</strong> hệ thống do một <strong>nhân viên an toàn / quản trị viên trung tâm</strong> (người trao quyền) kiểm soát toàn bộ.</li>
        <li><strong>Gán quyền gián tiếp qua nhãn:</strong> quản trị viên gán các <em>nhãn an toàn</em> cho từng chủ thể và đối tượng; từ đó quy tắc bắt buộc (như Bell-Lapadula) tự động quyết định chủ thể được đọc hay ghi đối tượng nào.</li>
        <li><strong>Không tự ý thay đổi:</strong> người dùng thông thường <strong>không thể tự trao, lan truyền hay thu hồi</strong> quyền/nhãn; mọi điều chỉnh đều phải do nhân viên an toàn trung tâm thực hiện.</li>
      </ul>
    `
  },
  {
    id: 'tb-c24',
    code: '★ Câu 24',
    chapter: 'Chương 4',
    priority: 'star',
    starred: true,
    at21: true,
    exams: ['AT12_MB', 'AT9 Đề 3'],
    question: 'Trình bày những vấn đề cần thiết khi mã hóa CSDL (mã hóa ở đâu, bảo vệ khóa, phân phối và thỏa thuận khóa)?',
    memoryHook: '4 câu hỏi trước khi mã hóa · Mã hóa lưu trữ & truyền dẫn · Quản lý/bảo vệ khóa · Phân phối (1 bên, kênh an toàn) vs Thỏa thuận (nhiều bên, kênh công khai).',
    answerHtml: `
      <h5>1. Bốn câu hỏi cần xác định trước khi mã hóa CSDL (Slide Ch4)</h5>
      <ol>
        <li>Dữ liệu sẽ được mã hóa bởi <strong>DBMS</strong> hay bởi <strong>ứng dụng</strong>?</li>
        <li><strong>Ai</strong> được phép giải mã dữ liệu?</li>
        <li>Mã hóa <strong>tác động đến hiệu suất</strong> của DBMS như thế nào?</li>
        <li>Có cần thiết phải <strong>mã hóa tất cả dữ liệu</strong> không (hay chỉ các cột/bảng nhạy cảm)?</li>
      </ol>

      <h5>2. Mã hóa ở đâu?</h5>
      <ul>
        <li><strong>Dữ liệu lưu trữ (Data at rest):</strong> mã hóa ổ đĩa, tệp CSDL (<code>.MDF</code>, <code>.LDF</code>), bản sao lưu hoặc mã hóa chọn lọc theo bảng/hàng/cột.</li>
        <li><strong>Dữ liệu truyền dẫn (Data in transit):</strong> mã hóa trên mạng/Internet, email, kênh kết nối giữa Client và Server (mã hóa mật khẩu và dữ liệu qua mạng).</li>
      </ul>

      <h5>3. Quản lý &amp; Bảo vệ khóa</h5>
      <ul>
        <li><strong>Các vấn đề quản lý khóa:</strong> nơi lưu trữ khóa, ai có quyền truy cập khóa, số lượng khóa, giới hạn người dùng được ủy quyền và <strong>tần suất thay đổi khóa</strong>.</li>
        <li><strong>Bảo vệ khóa:</strong> tăng cường độ mạnh thuật toán &amp; độ dài khóa (tăng độ khó bài toán mật mã như phân tích thừa số nguyên tố), đảm bảo tính bí mật – toàn vẹn – xác thực cho khóa, kiểm soát chặt cả truy cập trực tiếp lẫn gián tiếp (dùng xác thực từng lời gọi giải mã và <em>Honeycombing</em>).</li>
      </ul>

      <h5>4. Phân biệt Phân phối khóa và Thỏa thuận khóa</h5>
      <ul>
        <li><strong>Phân phối khóa (Key Distribution):</strong> cơ chế trong đó <strong>một bên</strong> tự chọn khóa bí mật rồi truyền tới các bên khác thông qua một <strong>kênh truyền an toàn</strong>.</li>
        <li><strong>Thỏa thuận khóa (Key Agreement):</strong> giao thức cho phép <strong>hai hay nhiều bên</strong> cùng liên kết trao đổi để thiết lập chung một khóa bí mật thông qua <strong>kênh công khai</strong> (ví dụ Diffie-Hellman).</li>
      </ul>
    `
  },
  {
    id: 'tb-c03',
    code: '★ Câu 3',
    chapter: 'Chương 1',
    priority: 'star',
    starred: true,
    at21: true,
    exams: [],
    question: 'Nêu định nghĩa về ngôn ngữ DDL và ngôn ngữ DML trong SQL. Cho ví dụ câu lệnh SQL minh họa?',
    memoryHook: 'DDL định nghĩa cấu trúc (CREATE, ALTER, DROP) · DML thao tác dữ liệu (SELECT, INSERT, UPDATE, DELETE) · Mở rộng thêm DCL (GRANT, REVOKE).',
    answerHtml: `
      <h5>1. DDL (Data Definition Language — Ngôn ngữ định nghĩa dữ liệu)</h5>
      <p>Dùng để định nghĩa, thay đổi và xóa <strong>lược đồ / cấu trúc</strong> các đối tượng trong CSDL (bảng, khung nhìn, chỉ mục…). Gồm 3 lệnh chính:</p>
      <ul>
        <li><code>CREATE</code>: tạo mới bảng, khung nhìn (view) hoặc đối tượng CSDL.</li>
        <li><code>ALTER</code>: sửa đổi cấu trúc đối tượng đang tồn tại (thêm/sửa/xóa cột, ràng buộc).</li>
        <li><code>DROP</code>: xóa hoàn toàn bảng, khung nhìn hoặc đối tượng khỏi CSDL.</li>
      </ul>
      <pre><code>CREATE TABLE NhanVien (
  MaNV VARCHAR(10) PRIMARY KEY,
  HoTen NVARCHAR(50) NOT NULL,
  Luong INT CHECK (Luong &gt; 0)
);
ALTER TABLE NhanVien ADD Phong NVARCHAR(30);</code></pre>

      <h5>2. DML (Data Manipulation Language — Ngôn ngữ thao tác dữ liệu)</h5>
      <p>Dùng để truy vấn và cập nhật <strong>dữ liệu (các bản ghi)</strong> bên trong các bảng. Gồm 4 lệnh chính:</p>
      <ul>
        <li><code>SELECT</code>: truy xuất các bản ghi thỏa mãn điều kiện từ một hay nhiều bảng.</li>
        <li><code>INSERT</code>: thêm bản ghi mới vào bảng.</li>
        <li><code>UPDATE</code>: cập nhật, sửa đổi giá trị trong các bản ghi hiện có.</li>
        <li><code>DELETE</code>: xóa các bản ghi thỏa mãn điều kiện khỏi bảng.</li>
      </ul>
      <pre><code>INSERT INTO NhanVien VALUES ('NV01', N'Nguyễn An', 8000, N'Kế hoạch');
SELECT HoTen, Luong FROM NhanVien WHERE Luong &gt;= 5000;
UPDATE NhanVien SET Luong = 9000 WHERE MaNV = 'NV01';
DELETE FROM NhanVien WHERE MaNV = 'NV01';</code></pre>
      <p><em>(Bổ sung điểm cộng: ngoài DDL &amp; DML, SQL còn có nhóm <strong>DCL – Data Control Language</strong> gồm <code>GRANT</code>, <code>REVOKE</code> để điều khiển quyền truy nhập.)</em></p>
    `
  },

  // ==========================================================================
  // NHÓM 3: TRỌNG TÂM ĐỀ CƯƠNG AT21 (CHƯƠNG 1–6)
  // ==========================================================================
  {
    id: 'tb-at21-ch6-1',
    code: 'AT21 · Ch6',
    chapter: 'Chương 6',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['Trọng tâm Đề cương AT21'],
    question: 'Trình bày khái niệm, vai trò và các cơ chế kiểm toán cơ bản cho CSDL (kèm triển khai trên Oracle và SQL Server)?',
    memoryHook: 'Trả lời Ai/Từ đâu/Làm gì/Lúc nào · 3 vai trò · 5 cơ chế (Mandatory, Standard, Value-based, FGA, DBA) · Oracle (MSA/Standard/FGA) vs SQL Server (3 thành phần).',
    answerHtml: `
      <h5>1. Khái niệm &amp; Vai trò của kiểm toán CSDL (Database Auditing)</h5>
      <p>Kiểm toán CSDL là quá trình theo dõi và ghi lại các hành động được chọn vào nhật ký kiểm toán (<em>audit log</em>), trả lời 4 câu hỏi: <strong>Ai? Từ đâu? Làm gì? Vào lúc nào?</strong></p>
      <ul>
        <li><strong>Đánh giá 3 tính chất:</strong> tính sẵn sàng (mọi thời điểm), tính an toàn (chỉ người có thẩm quyền) và tính chính xác/trung thực/kịp thời của dữ liệu.</li>
        <li><strong>Theo dõi &amp; phát hiện bất thường:</strong> giám sát thao tác tới mức lược đồ, bảng, hàng, cột, nội dung cụ thể; phát hiện người dùng bất hợp pháp.</li>
        <li><strong>Thu thập bằng chứng &amp; trách nhiệm giải trình (Accountability):</strong> hỗ trợ điều tra sự cố và buộc người dùng chịu trách nhiệm về hành vi của mình.</li>
      </ul>

      <h5>2. Năm cơ chế kiểm toán cơ bản trong CSDL</h5>
      <ol>
        <li><strong>Kiểm toán bắt buộc (Mandatory Auditing):</strong> luôn mặc định bật để ghi lại các sự kiện hệ thống cốt lõi (không thể tắt).</li>
        <li><strong>Kiểm toán chuẩn (Standard Auditing):</strong> bật ở mức hệ thống (qua tham số <code>AUDIT_TRAIL</code>), gồm kiểm toán câu lệnh, đặc quyền và đối tượng lược đồ.</li>
        <li><strong>Kiểm toán dựa trên giá trị (Value-based Auditing):</strong> ghi lại cả <strong>giá trị cũ và giá trị mới</strong> khi dữ liệu thay đổi (thường cài đặt bằng <code>Trigger</code>).</li>
        <li><strong>Kiểm toán mịn (Fine-Grained Auditing – FGA):</strong> kiểm toán chi tiết theo điều kiện nội dung Boolean trên bảng/cột (VD <code>DBMS_FGA.ADD_POLICY</code> trong Oracle).</li>
        <li><strong>Kiểm toán quản trị viên (DBA Auditing):</strong> giám sát riêng hành động của các tài khoản đặc quyền cao nhất như <code>SYSDBA</code>.</li>
      </ol>

      <h5>3. Triển khai trên 2 DBMS phổ biến</h5>
      <ul>
        <li><strong>Oracle:</strong> gồm 3 cơ chế chính là <strong>MSA</strong> (bắt buộc), <strong>Standard Auditing</strong> và <strong>FGA</strong>.</li>
        <li><strong>SQL Server (2 mức Instance &amp; Database):</strong> gồm 3 thành phần là <strong>Server Audit</strong> (đích lưu File / Windows Event Log), <strong>Server Audit Specification</strong> và <strong>Database Audit Specification</strong>.</li>
      </ul>
    `
  },
  {
    id: 'tb-c33',
    code: 'Câu 33 · AT21',
    chapter: 'Chương 6',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['Trọng tâm Đề cương AT21'],
    question: 'Trình bày 2 mô hình phát hiện xâm nhập CSDL (Lạm dụng & Bất thường), ưu/nhược điểm. Vẽ kiến trúc IDS CSDL kết hợp và vẽ + giải thích 2 giai đoạn của Anomaly Database IDS?',
    memoryHook: 'Misuse (chữ ký → nhanh, ít báo giả, sót zero-day) vs Anomaly (Normal Profile → bắt zero-day/nội bộ, báo giả cao) + BẮT BUỘC vẽ đủ 2 hình.',
    answerHtml: `
      <h5>1. So sánh 2 mô hình phát hiện xâm nhập CSDL</h5>
      <div class="table-wrap"><table class="hairline-table">
        <thead>
          <tr><th>Tiêu chí</th><th>Phát hiện Lạm dụng (Misuse / Signature)</th><th>Phát hiện Bất thường (Anomaly)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Nguyên lý</strong></td><td>So sánh truy vấn/sự kiện với <strong>CSDL mẫu chữ ký tấn công đã biết</strong>.</td><td>Xây dựng <strong>Hồ sơ hành vi bình thường (Normal Profile)</strong>; phát hiện truy vấn lệch khỏi hồ sơ (dựa ngưỡng, tự học, bất thường giao thức).</td></tr>
          <tr><td><strong>Ưu điểm</strong></td><td>Phát hiện <strong>nhanh, chính xác</strong>, tỷ lệ cảnh báo giả thấp; chỉ rõ loại lỗ hổng.</td><td><strong>Phát hiện được tấn công mới (zero-day) và tấn công nội bộ</strong> chưa có mẫu chữ ký.</td></tr>
          <tr><td><strong>Nhược điểm</strong></td><td><strong>Không phát hiện được tấn công mới</strong>; phải cập nhật CSDL mẫu liên tục.</td><td>Tỷ lệ <strong>cảnh báo giả (false positive) cao</strong>; tốn chi phí huấn luyện &amp; cập nhật profile.</td></tr>
          <tr><td><strong>Ví dụ CSDL</strong></td><td>Phát hiện chuỗi chữ ký SQL Injection (<code>' OR '1'='1</code>, <code>UNION SELECT</code>).</td><td>Nhân viên bình thường chỉ <code>SELECT</code> giờ hành chính bỗng chạy <code>DELETE/DROP</code> hàng loạt lúc 2h sáng.</td></tr>
        </tbody>
      </table></div>

      <h5>2. Hình 1 — Kiến trúc Database IDS kết hợp cả 2 mô hình</h5>
      <pre><code>[Người dùng / Ứng dụng] ──(Truy vấn SQL / Nhật ký)──▶ [HQTCSDL (DBMS)]
                                                            │ (Bản sao truy vấn / Log)
                                                            ▼
                                           [Bộ thu thập &amp; Trích xuất đặc trưng]
                                                   ↙                 ↘
                        ┌─────────────────────────────────┐   ┌─────────────────────────────────┐
                        │   Mô hình Phát hiện Lạm dụng    │   │  Mô hình Phát hiện Bất thường   │
                        └───────────────┬─────────────────┘   └───────────────┬─────────────────┘
                                        ↕                                     ↕
                          [CSDL Mẫu chữ ký tấn công]           [CSDL Hồ sơ hành vi bình thường]
                                        ↘                                     ↙
                                         [Bộ tổng hợp, Ra quyết định &amp; Phản ứng]
                                           ├──▶ Bình thường: Cho phép / Ghi nhật ký
                                           └──▶ Xâm nhập: Cảnh báo quản trị viên / Chặn phiên</code></pre>

      <h5>3. Hình 2 — Hai giai đoạn của Anomaly Database IDS (Đào tạo &amp; Phát hiện)</h5>
      <pre><code>(1) GIAI ĐOẠN ĐÀO TẠO (dữ liệu sạch, không tấn công):
[Log SQL hợp lệ] ─▶ [Trích xuất đặc trưng (Role, Lệnh SQL, Bảng/Cột, Giờ)] ─▶ [Học/Thống kê] ─▶ [Hồ sơ bình thường]

(2) GIAI ĐOẠN PHÁT HIỆN (vận hành thực tế):
[SQL mới] ─▶ [Trích xuất đặc trưng] ─▶ [So sánh Hồ sơ bình thường] ─┬─ Lệch ≤ ngưỡng ─▶ Hợp lệ (Cho phép)
                                                                     └─ Lệch &gt; ngưỡng ─▶ BẤT THƯỜNG (Cảnh báo/Chặn)</code></pre>
      <ul>
        <li><strong>Giai đoạn đào tạo (Training):</strong> thu thập nhật ký SQL sạch (không bị tấn công) của từng user/role, phân tích đặc trưng cú pháp (loại lệnh <code>SELECT/UPDATE</code>, bảng/cột truy cập, khung giờ, tần suất) để xây dựng và lưu <strong>Hồ sơ hành vi bình thường</strong>.</li>
        <li><strong>Giai đoạn phát hiện (Detection):</strong> mọi truy vấn SQL mới đều được trích đặc trưng tương tự và đối chiếu với hồ sơ tương ứng; nếu độ sai lệch vượt ngưỡng quy định → gắn cờ <strong>bất thường</strong> để cảnh báo quản trị viên hoặc chặn phiên kịp thời.</li>
      </ul>
    `
  },
  {
    id: 'tb-c28',
    code: 'Câu 28 · AT21',
    chapter: 'Chương 5',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['Đề 943', 'AT15 Đề 1', 'AT12_MB'],
    question: 'Trình bày đặc điểm & sự khác nhau của 2 kiểu tấn công Trình theo dõi (Tracker) và tấn công dựa vào Hệ tuyến tính, cho ví dụ?',
    memoryHook: 'Tracker Kiểu 1: C=A∧B, T=A∧¬B, Q(C)=Q(A)−Q(T) · Kiểu 2: mọi C, Q(C)=Q(C∨T)+Q(C∨¬T)−[Q(T)+Q(¬T)] · Hệ tuyến tính: H·X = Q.',
    answerHtml: `
      <h5>1. Khái niệm Trình theo dõi (Tracker)</h5>
      <p><strong>Trình theo dõi (<code>T</code>)</strong> là một công thức đặc trưng thỏa mãn điều kiện kiểm soát kích cỡ <code>k ≤ |X(T)| ≤ N − k</code>, được dùng để "bổ sung" thêm bản ghi vào tập truy vấn quá nhỏ của <code>C</code> nhằm vượt qua kiểm soát kích cỡ và tính gián tiếp thống kê nhạy cảm <code>Q(C)</code>.</p>

      <h5>2. So sánh 2 kiểu tấn công Trình theo dõi</h5>
      <div class="table-wrap"><table class="hairline-table">
        <thead>
          <tr><th>Tiêu chí</th><th>Kiểu 1 (Individual Tracker)</th><th>Kiểu 2 (General Tracker)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Điều kiện áp dụng</strong></td><td>Phải tách được <code>C = A ∧ B</code> với <code>|X(A)| ≥ k + 1</code>.</td><td>Áp dụng cho <strong>mọi công thức <code>C</code> bất kỳ</strong>.</td></tr>
          <tr><td><strong>Cách chọn <code>T</code></strong></td><td>Cố định <code>T = A ∧ ¬B</code> sao cho <code>|X(A)|, |X(T)| ∈ [k, N − k]</code>.</td><td>Chọn tự do <code>T</code> sao cho cả <code>|X(T)|</code> và <code>|X(¬T)|</code> thuộc <code>[k, N − k]</code>.</td></tr>
          <tr><td><strong>Công thức tính <code>Q(C)</code></strong></td><td><code>Q(C) = Q(A) − Q(T)</code> (chỉ cần 2 truy vấn).</td><td>Tính <code>Q(D) = Q(T) + Q(¬T)</code>, rồi:<br><code>Q(C) = Q(C ∨ T) + Q(C ∨ ¬T) − Q(D)</code> (4 truy vấn).</td></tr>
        </tbody>
      </table></div>
      <p><em>Ví dụ Kiểu 1 (N=6, k=2):</em> Cần tính <code>Sum(Luong, C)</code> với <code>C = (Phong='Lập trình') ∧ (ChucVu='GSV') ∧ (GT='M')</code> (<code>|C|=1</code>, bị chặn). Tách <code>A = (Phong='Lập trình')</code> (<code>|A|=3</code>), <code>T = A ∧ ¬B</code> (<code>|T|=2</code>) → cả hai đều thuộc <code>[2, 4]</code> → <code>Sum(C) = Sum(A) − Sum(T) = 12700 − 7700 = 5000</code>.</p>

      <h5>3. Tấn công dựa vào Hệ phương trình tuyến tính</h5>
      <ul>
        <li><strong>Ý tưởng:</strong> biểu diễn các câu truy vấn thống kê hợp lệ dưới dạng hệ phương trình <code>H · X = Q</code>, trong đó <code>H</code> là ma trận truy vấn (<code>H[i,j] = 1</code> nếu bản ghi <code>x_j ∈ X(C_i)</code>, ngược lại <code>0</code>), <code>X = (x_1,...,x_N)^T</code> là vector giá trị bí mật cần tìm và <code>Q = (q_1,...,q_m)^T</code> là vector kết quả thống kê.</li>
        <li><strong>Ví dụ:</strong> cần tìm lương của nữ nhân viên duy nhất phòng Kế hoạch (<code>x_3</code>). Gửi 2 truy vấn hợp lệ: <code>q_1 = Sum(Phong='Kế hoạch') = x_1 + x_2 + x_3 = 13100</code> và <code>q_2 = Sum(Phong='Kế hoạch' ∧ GT='M') = x_1 + x_2 = 10200</code> → trừ hai phương trình thu được <code>x_3 = q_1 − q_2 = 2900</code>.</li>
      </ul>
    `
  },
  {
    id: 'tb-at21-ch5-1',
    code: 'AT21 · Ch5',
    chapter: 'Chương 5',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['Trọng tâm Đề cương AT21'],
    question: 'Kể tên các tấn công suy diễn vào SDB (kèm ví dụ tấn công dựa vào đếm), giải thích "Interference attack" và nêu khái niệm Công thức đặc trưng C kèm ví dụ SQL COUNT, SUM, MIN?',
    memoryHook: '4 tấn công SDB (Trực tiếp, Đếm, Tracker, Hệ tuyến tính) · Interference = WK + SK1 + Query → SK2 (chính xác / xấp xỉ) · SQL trên C.',
    answerHtml: `
      <h5>1. Công thức đặc trưng <code>C</code> &amp; Ví dụ SQL (<code>COUNT, SUM, MIN</code>)</h5>
      <p><strong>Công thức đặc trưng <code>C</code></strong> là biểu thức logic kết hợp các điều kiện thuộc tính bằng phép toán <code>∧ (AND)</code>, <code>∨ (OR)</code>, <code>¬ (NOT)</code> (số thuộc tính khác nhau trong <code>C</code> là bậc <code>m</code>).</p>
      <p><em>Ví dụ</em> với <code>C = (Phong = 'Kế hoạch') ∧ (GioiTinh = 'F')</code>:</p>
      <pre><code>SELECT COUNT(*) FROM NhanVien WHERE Phong = N'Kế hoạch' AND GioiTinh = 'F';
SELECT SUM(Luong) FROM NhanVien WHERE Phong = N'Kế hoạch' AND GioiTinh = 'F';
SELECT MIN(Luong) FROM NhanVien WHERE Phong = N'Kế hoạch' AND GioiTinh = 'F';</code></pre>

      <h5>2. Bốn dạng tấn công suy diễn vào SDB</h5>
      <ol>
        <li><strong>Tấn công trực tiếp:</strong> gửi thẳng truy vấn cá nhân (VD <code>SELECT Ten FROM NhanVien WHERE Luong &gt; 5000</code>) → bị bộ lọc (Filter) chặn.</li>
        <li><strong>Tấn công dựa vào đếm (Count-based):</strong> kết hợp phép đếm <code>COUNT(C) = 1</code> với <code>SUM(C, Luong)</code> để lộ thông tin cá nhân.<br>
          <em>Ví dụ:</em> <code>SELECT COUNT(*) FROM NhanVien WHERE ChucVu = N'Trưởng phòng' AND Phong = N'Kế hoạch';</code> trả về <code>1</code> → tiếp tục chạy <code>SELECT SUM(Luong) ...</code> thu được đúng mức lương của trưởng phòng đó.</li>
        <li><strong>Tấn công Trình theo dõi (Tracker):</strong> vượt qua kiểm soát kích cỡ bằng công thức phụ <code>T</code> (Kiểu 1 &amp; Kiểu 2).</li>
        <li><strong>Tấn công Hệ phương trình tuyến tính:</strong> lập và giải hệ <code>H · X = Q</code> từ nhiều truy vấn hợp lệ.</li>
      </ol>

      <h5>3. Tấn công suy diễn "Interference Attack"</h5>
      <p>Là kỹ thuật kẻ tấn công kết hợp <strong>Working Knowledge (<code>WK</code>)</strong> + <strong>Supplementary Knowledge (<code>SK1</code>)</strong> + kết quả truy vấn thống kê hợp lệ để suy ra kiến thức mới (<code>SK2</code>) làm lộ dữ liệu nhạy cảm, gồm 2 mức:</p>
      <ul>
        <li><strong>Lộ chính xác:</strong> <code>WK = {Nam Định ∈ Que}</code>, <code>SK1 = chỉ có 1 công nhân ở Nam Định</code> → hỏi <code>MIN(Luong, Que='Nam Định') = 4000</code> → biết chính xác lương người đó là <code>4000</code>.</li>
        <li><strong>Lộ xấp xỉ:</strong> <code>WK = {GioiTinh ∈ {M, F}}</code>, <code>SK1 = lương ∈ [0, 7000]</code> → hỏi <code>MAX(Luong, GioiTinh='F') = 4500</code> → suy ra mọi nữ nhân viên đều có lương <code>≤ 4500</code>.</li>
      </ul>
    `
  },
  {
    id: 'tb-at21-ch5-2',
    code: 'AT21 · Ch5',
    chapter: 'Chương 5',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['AT9 Đề 1 (3đ)', 'Trọng tâm AT21'],
    question: 'Trình bày đặc điểm cơ bản, các quy tắc và ưu/nhược điểm của Kỹ thuật Giấu ô (Cell Suppression) trong SDB?',
    memoryHook: 'Giấu chính: Count ≤ 1 & Sum "đáp ứng n, trội k%" · Giấu bổ sung: mọi hàng/cột đã giấu phải có ≥ 2 ô bị giấu · Chống kết hợp Count+Sum nhưng mất thông tin ô.',
    answerHtml: `
      <h5>1. Khái niệm Kỹ thuật Giấu ô (Cell Suppression)</h5>
      <p>Áp dụng cho SDB dạng bảng tổng hợp vĩ mô (macrodata): che giấu tất cả các ô tương ứng với <strong>thống kê nhạy cảm (giấu chính)</strong> và che giấu thêm các ô phụ trợ để ngăn kẻ tấn công tính ngược từ tổng hàng/cột (<strong>giấu bổ sung</strong>).</p>

      <h5>2. Hai quy tắc giấu ô chính &amp; Quy tắc giấu bổ sung</h5>
      <ol>
        <li><strong>Giấu chính với thống kê <code>Count</code>:</strong> giấu mọi ô có lực lượng tập truy vấn <code>|X(C)| ≤ 1</code> (tức <code>Count = 0</code> hoặc <code>Count = 1</code>).</li>
        <li><strong>Giấu chính với thống kê <code>Sum</code> — Quy tắc "đáp ứng <code>n</code>, trội <code>k%</code>":</strong> một ô <code>Sum</code> là nhạy cảm nếu tổng giá trị của <code>n</code> (hoặc ít hơn <code>n</code>) bản ghi lớn nhất chiếm <code>≥ k%</code> tổng giá trị của cả ô:
          <pre><code>d = a_j1 + a_j2 + ... + a_jn ≥ (k / 100) × q(C)</code></pre>
          <em>(Tham số <code>n</code> và <code>k</code> do DBA quy định và giữ bí mật.)</em><br>
          <em>Ví dụ:</em> Ô có 2 nhân viên lương <code>6500</code> và <code>1000</code> (tổng <code>7500</code>). Nếu <code>n = 1, k = 80%</code> thì <code>6500 / 7500 = 86.7% ≥ 80%</code> → ô nhạy cảm, phải giấu.
        </li>
        <li><strong>Giấu bổ sung (Secondary Suppression):</strong> sau khi giấu chính, nếu có hàng hoặc cột nào <strong>chỉ có đúng 1 ô bị giấu</strong> thì kẻ tấn công lấy <code>Tổng hàng/cột − tổng các ô còn lại</code> sẽ khôi phục được giá trị ô đó → phải giấu thêm ít nhất 1 ô khác sao cho <strong>mọi hàng và mọi cột có ô bị giấu đều có ≥ 2 ô bị giấu</strong>.</li>
      </ol>

      <h5>3. Ưu và nhược điểm</h5>
      <ul>
        <li><strong>Ưu điểm:</strong> chống hiệu quả tấn công suy diễn kết hợp giữa <code>Count</code> và <code>Sum</code> trên bảng thống kê vĩ mô; các ô không bị giấu vẫn giữ nguyên độ chính xác.</li>
        <li><strong>Nhược điểm:</strong> làm mất thông tin hữu ích ở cả các ô nhạy cảm lẫn các ô phải giấu bổ sung; bài toán chọn tập ô giấu bổ sung tối ưu khá phức tạp.</li>
      </ul>
    `
  },
  {
    id: 'tb-c29',
    code: 'Câu 29 · AT21',
    chapter: 'Chương 5',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['AT15 Đề 1', 'Trọng tâm AT21'],
    question: 'Tổng hợp các kỹ thuật chống suy diễn trong CSDL thống kê và nêu ưu, nhược điểm của từng phương pháp?',
    memoryHook: '5 nhóm: Kích cỡ tập truy vấn · Kích cỡ mở rộng (2^m) · Giấu ô · Kỹ thuật gộp (NASS) · Gây nhiễu (Cố định vs Truy vấn).',
    answerHtml: `
      <div class="table-wrap"><table class="hairline-table">
        <thead>
          <tr><th>Kỹ thuật</th><th>Nguyên lý cốt lõi</th><th>Ưu điểm</th><th>Nhược điểm</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Kiểm soát kích cỡ tập truy vấn</strong></td>
            <td>Chỉ trả lời <code>q(C)</code> nếu <code>k ≤ |X(C)| ≤ N − k</code> (<code>0 ≤ k ≤ N/2</code>).</td>
            <td>Đơn giản; kết quả <strong>chính xác</strong>; chống suy diễn đơn giản.</td>
            <td><strong>Không chống được</strong> Tracker &amp; Hệ tuyến tính; giảm tính hữu ích SDB.</td>
          </tr>
          <tr>
            <td><strong>2. Kích cỡ tập truy vấn mở rộng</strong></td>
            <td>Với thống kê bậc <code>m</code>, kiểm tra thêm toàn bộ <code>2^m</code> tập truy vấn ngầm định liên quan.</td>
            <td>Chống được Tracker &amp; Hệ tuyến tính trên các tập ngầm định.</td>
            <td>Chi phí hàm mũ <code>2^m</code> rất lớn, khó triển khai thực tế; vẫn có thể bị khai thác qua công thức khác.</td>
          </tr>
          <tr>
            <td><strong>3. Kỹ thuật giấu ô</strong><br><small>(Cell suppression)</small></td>
            <td>Giấu ô nhạy cảm (<code>Count ≤ 1</code>, Sum <code>n–k%</code>) + giấu bổ sung (mỗi hàng/cột đã giấu có <code>≥ 2</code> ô bị giấu).</td>
            <td>Chống tốt tấn công kết hợp <code>Count</code> &amp; <code>Sum</code> trên bảng vĩ mô.</td>
            <td>Hạn chế tính hữu ích SDB do mất thông tin ở nhiều ô.</td>
          </tr>
          <tr>
            <td><strong>4. Kỹ thuật gộp</strong><br><small>(Aggregation)</small></td>
            <td>Gom dữ liệu cá thể thành nhóm/vùng và thay bằng giá trị trung bình của nhóm (VD: cục NASS công bố theo vùng).</td>
            <td>Ngăn chặn khám phá dữ liệu cá thể riêng lẻ.</td>
            <td>Kết quả đưa ra không chi tiết / không chính xác cho từng cá thể.</td>
          </tr>
          <tr>
            <td><strong>5. Kỹ thuật gây nhiễu</strong><br><small>(Cố định / Truy vấn)</small></td>
            <td><em>Cố định:</em> cộng nhiễu vào dữ liệu lưu trong SDB.<br><em>Theo truy vấn:</em> áp hàm nhiễu <code>f_C</code> động khi có truy vấn.</td>
            <td>Chống nhiều kiểu tấn công (cố định chống cả hỏi lặp trung bình).</td>
            <td>Kết quả không chính xác (có độ lệch <strong>bias</strong>); cố định chỉ dùng cho thuộc tính số; theo truy vấn tốn hiệu năng.</td>
          </tr>
        </tbody>
      </table></div>
    `
  },
  {
    id: 'tb-c23',
    code: 'Câu 23 · AT21',
    chapter: 'Chương 5',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['AT9 Đề 1 (2đ)', 'Trọng tâm AT21'],
    question: 'So sánh kiểm soát dựa vào Hạn chế và dựa vào Gây nhiễu trong SDB. Vẽ hình & so sánh 2 kỹ thuật Gây nhiễu dữ liệu (Cố định vs Truy vấn) và Gây nhiễu đầu ra?',
    memoryHook: 'Hạn chế (từ chối → chính xác, giảm độ phủ) vs Gây nhiễu (sửa DL/KQ → độ phủ cao, có bias) · 2 sơ đồ: Gây nhiễu DL vs Đầu ra & Cố định vs Truy vấn.',
    answerHtml: `
      <h5>1. So sánh Kiểm soát Hạn chế (Restriction) và Gây nhiễu (Perturbation)</h5>
      <div class="table-wrap"><table class="hairline-table">
        <thead>
          <tr><th>Tiêu chí</th><th>Kiểm soát dựa vào Hạn chế</th><th>Kiểm soát dựa vào Gây nhiễu</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Cách chống suy diễn</strong></td><td><strong>Từ chối trả lời</strong> các truy vấn nhạy cảm (tập quá nhỏ/lớn, nhiều bản ghi chung, giấu ô).</td><td><strong>Vẫn trả lời</strong> nhưng sửa đổi dữ liệu lưu trong SDB hoặc sửa kết quả tính toán trước khi trả về.</td></tr>
          <tr><td><strong>Độ chính xác kết quả</strong></td><td>Các truy vấn được trả lời luôn <strong>chính xác tuyệt đối</strong>.</td><td>Kết quả <strong>không chính xác tuyệt đối</strong>, xuất hiện <strong>độ lệch (bias)</strong>.</td></tr>
          <tr><td><strong>Khả năng sử dụng SDB</strong></td><td>Hạn chế nhiều câu truy vấn → giảm tính hữu ích của SDB.</td><td>Giữ độ phủ truy vấn cao hơn; cần kiểm soát độ lệch để giữ tính tương thích thống kê.</td></tr>
        </tbody>
      </table></div>

      <h5>2. Gây nhiễu dữ liệu vs Gây nhiễu đầu ra (Sơ đồ)</h5>
      <pre><code>• Gây nhiễu dữ liệu:  [CSDL gốc] ─▶ [Thêm nhiễu] ─▶ [Dữ liệu bị sửa đổi] ─▶ [Tính thống kê] ─▶ [Kết quả]
• Gây nhiễu đầu ra:   [CSDL gốc] ─▶ [Tính thống kê chính xác] ─▶ [Làm tròn / Gây nhiễu KQ] ─▶ [Kết quả trả về]</code></pre>

      <h5>3. So sánh &amp; Vẽ hình 2 kỹ thuật Gây nhiễu dữ liệu (Đề cương AT21)</h5>
      <pre><code>(a) GÂY NHIỄU CỐ ĐỊNH (Fixed Perturbation — tạo sẵn CSDL nhiễu x'_ij = x_ij + e_i):
    [CSDL gốc] ──(+ Nhiễu e_i)──▶ [CSDL đã gây nhiễu] ◀──▶ [Người dùng 1, 2... (Truy vấn / Kết quả)]

(b) GÂY NHIỄU DỰA VÀO TRUY VẤN (Query-based — không tạo CSDL mới, áp hàm f_C mỗi truy vấn):
    [Người dùng] ──(Truy vấn C)──▶ [CSDL gốc] ──(Lấy X(C))──▶ [Hàm gây nhiễu f_C(x_ij)] ──▶ [Kết quả nhiễu]</code></pre>
      <div class="table-wrap"><table class="hairline-table is-compact">
        <thead><tr><th>Tiêu chí</th><th>Gây nhiễu cố định</th><th>Gây nhiễu dựa vào truy vấn</th></tr></thead>
        <tbody>
          <tr><td><strong>Lưu trữ &amp; Thời điểm</strong></td><td>Tạo sẵn CSDL đã gây nhiễu 1 lần trước khi truy vấn.</td><td>Giữ nguyên CSDL gốc; tính nhiễu động mỗi lần có truy vấn.</td></tr>
          <tr><td><strong>Hiệu năng &amp; Phạm vi</strong></td><td>Truy vấn nhanh; chống được hỏi lặp trung bình; nhưng chỉ áp dụng thuộc tính số.</td><td>Tốn công tính hàm <code>f_C</code> → giảm hiệu năng; kết quả dao động mỗi lần hỏi.</td></tr>
        </tbody>
      </table></div>
    `
  },
  {
    id: 'tb-at21-ch3-1',
    code: 'AT21 · Ch3',
    chapter: 'Chương 3',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['Trọng tâm Đề cương AT21'],
    question: 'Trình bày 6 đặc điểm khác nhau cơ bản giữa Hệ quản trị CSDL (DBMS) và Hệ điều hành (OS)?',
    memoryHook: '6 tiêu chí: (1) Độ chi tiết (mịn vs thô), (2) Tương quan ngữ nghĩa, (3) Metadata, (4) Logic vs Vật lý, (5) Đa chế độ truy nhập, (6) Động (View) vs Tĩnh.',
    answerHtml: `
      <div class="table-wrap"><table class="hairline-table">
        <thead>
          <tr><th style="width:26%;">Tiêu chí so sánh</th><th>Hệ điều hành (OS)</th><th>Hệ quản trị CSDL (DBMS)</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Độ chi tiết đối tượng</strong><br><small>(Object granularity)</small></td>
            <td>Thô: bảo vệ ở mức tệp (<em>file</em>), thư mục, thiết bị.</td>
            <td>Mịn hơn rất nhiều: bảo vệ tới mức <strong>bảng, hàng, cột/field, thậm chí từng ô (entry)</strong>.</td>
          </tr>
          <tr>
            <td><strong>2. Tương quan ngữ nghĩa</strong><br><small>(Semantic correlations)</small></td>
            <td>Không có mối liên hệ ngữ nghĩa giữa các tệp.</td>
            <td>Dữ liệu mang ngữ nghĩa và phụ thuộc nhau theo 4 chiều: <em>Data, Time, Context, History</em>.</td>
          </tr>
          <tr>
            <td><strong>3. Siêu dữ liệu</strong><br><small>(Metadata)</small></td>
            <td>Không có siêu dữ liệu mô tả cấu trúc logic nội dung.</td>
            <td>Có <strong>Metadata</strong> mô tả cấu trúc lược đồ (<code>table, view, rows, fields, constraints…</code>).</td>
          </tr>
          <tr>
            <td><strong>4. Đối tượng logic &amp; vật lý</strong></td>
            <td>Quản lý đối tượng <strong>vật lý</strong> (file, memory, process, thiết bị).</td>
            <td>Quản lý đối tượng <strong>logic</strong> (table, view, index, row…) độc lập với lưu trữ vật lý của OS.</td>
          </tr>
          <tr>
            <td><strong>5. Kiểu dữ liệu &amp; chế độ truy nhập</strong></td>
            <td>Chế độ truy nhập vật lý đơn giản: <code>Read, Write, Execute</code>.</td>
            <td>Đa kiểu dữ liệu → nhiều chế độ truy nhập phong phú: thống kê, quản trị, <code>SELECT, INSERT, UPDATE, DELETE</code>.</td>
          </tr>
          <tr>
            <td><strong>6. Đối tượng động &amp; tĩnh</strong></td>
            <td>Các đối tượng mang tính <strong>tĩnh</strong>, ứng với thực thể thật trên đĩa/bộ nhớ.</td>
            <td>Quản lý cả đối tượng tạo ra <strong>động</strong> (<code>View</code>, bảng kết quả câu truy vấn) không có thực thể vật lý cố định.</td>
          </tr>
        </tbody>
      </table></div>
    `
  },
  {
    id: 'tb-at21-ch3-2',
    code: 'AT21 · Ch3',
    chapter: 'Chương 3',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['Trọng tâm Đề cương AT21'],
    question: 'Trình bày đặc điểm cơ bản của Kiến trúc Chủ thể tin cậy (Trusted Subject) và Kiến trúc Woods Hole?',
    memoryHook: 'Trusted Subject = Trusted DBMS trên Trusted OS (Oracle, Sybase) · Woods Hole = Untrusted DBMS + TFE làm TCB với 3 nhánh (Integrity Lock, Kernelized, Replicated).',
    answerHtml: `
      <h5>1. Kiến trúc Chủ thể tin cậy (Trusted Subject Architecture)</h5>
      <ul>
        <li><strong>Cơ chế:</strong> giả thiết có một <strong>Trusted DBMS</strong> chạy trên nền <strong>Trusted OS</strong>. DBMS hoạt động như một chủ thể tin cậy của OS và <strong>tự chịu trách nhiệm kiểm soát đa mức (MLS)</strong> tới từng hàng/ô dữ liệu.</li>
        <li>Người dùng kết nối qua <em>untrusted front end</em>; chỉ chủ thể mang nhãn DBMS mới được thực thi mã DBMS và truy cập trực tiếp dữ liệu lưu trữ.</li>
        <li><strong>Ứng dụng thực tế:</strong> được nhiều hãng thương mại triển khai như <strong>Sybase</strong> (gán nhãn mức hàng), <strong>Oracle</strong>, <strong>Informix</strong>, <strong>Ingres</strong>, <strong>DEC</strong>, <strong>Rubix</strong>.</li>
      </ul>

      <h5>2. Kiến trúc Woods Hole (National Research Council, 1982)</h5>
      <p><strong>Đặc điểm chung:</strong> dùng <strong>Untrusted DBMS</strong> kết hợp <strong>Untrusted Front End</strong> (phân tích, tối ưu truy vấn) và đặt một <strong>Bộ lọc tin cậy (TFE – Trusted Front End)</strong> ở giữa làm TCB chịu trách nhiệm bảo vệ đa mức (không đòi hỏi phải viết lại toàn bộ DBMS tin cậy). Gồm <strong>3 biến thể</strong>:</p>
      <ol>
        <li><strong>Integrity Lock (Khóa toàn vẹn):</strong> TFE nắm khóa bí mật <code>K</code> để gắn và kiểm tra tem mật mã cho từng đối tượng + nhãn (áp dụng trong <em>TRUDATA</em>, mẫu thử <em>Mitre</em>).</li>
        <li><strong>Kernelized (Kiến trúc nhân hóa):</strong> giao kiểm soát truy nhập bắt buộc cho <strong>Trusted OS</strong>; tách các đối tượng cùng mức nhãn lưu thành từng CSDL đơn mức riêng (<code>High DBMS</code>, <code>Low DBMS</code>) nhờ 2 quá trình: <strong>Phân tách</strong> (tách bảng đa mức thành các bảng đơn mức) và <strong>Khôi phục</strong> (ghép lại thành khung nhìn đa mức trả cho user).</li>
        <li><strong>Replicated (Kiến trúc lặp / phân tán):</strong> nhân bản dữ liệu mức thấp sang CSDL mức cao (<code>DB low data</code> và <code>DB high &amp; low data</code>). User mức thấp chỉ vào DB thấp; user mức cao truy nhập cả hai → đòi hỏi thuật toán đồng bộ phức tạp, <strong>chi phí rất đắt</strong> (chỉ dừng ở mẫu thử <em>NRL</em>, chưa thương mại hóa).</li>
      </ol>
    `
  },
  {
    id: 'tb-at21-ch3-3',
    code: 'AT21 · Ch3',
    chapter: 'Chương 3',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['Trọng tâm Đề cương AT21'],
    question: 'Trình bày đặc điểm cơ bản của ba cơ chế an toàn chung trong DBMS: Xác thực, Ủy quyền và Kiểm toán?',
    memoryHook: '3 cơ chế: Xác thực (3 mức: OS, DBMS, Bên thứ 3) · Ủy quyền (kiểm tra quyền trên đối tượng) · Kiểm toán (2 giai đoạn: Ghi nhật ký & Báo cáo).',
    answerHtml: `
      <ol>
        <li><strong>Xác thực (Authentication):</strong>
          <ul>
            <li>Là cơ chế xác nhận đúng định danh của cá nhân hoặc ứng dụng gửi yêu cầu truy nhập vào hệ thống.</li>
            <li>Được thực hiện ở <strong>3 mức</strong>: (1) <em>mức hệ điều hành (OS)</em>, (2) <em>mức hệ quản trị CSDL (DBMS)</em>, và (3) <em>xác thực có sự hỗ trợ của bên thứ ba</em> (Kerberos, LDAP, chứng thư số…).</li>
          </ul>
        </li>
        <li><strong>Ủy quyền (Authorization):</strong>
          <ul>
            <li>Là cơ chế kiểm tra và đảm bảo cá nhân hoặc ứng dụng (sau khi đã xác thực) có được phép truy nhập vào môi trường, đối tượng cụ thể (bảng, khung nhìn, cột, hàng) với chế độ tương ứng (<code>SELECT/INSERT/UPDATE/DELETE</code>) hay không.</li>
          </ul>
        </li>
        <li><strong>Kiểm toán (Auditing):</strong>
          <ul>
            <li>Là cơ chế giám sát việc sử dụng tài nguyên hệ thống của người dùng, gồm <strong>2 giai đoạn</strong>:
              <ul>
                <li><em>Giai đoạn ghi nhật ký (Logging):</em> ghi nhận mọi yêu cầu truy nhập và phản hồi liên quan (kể cả truy nhập thành công lẫn bị từ chối).</li>
                <li><em>Giai đoạn báo cáo (Reporting):</em> phân tích, kiểm tra nhật ký để phát hiện các hành vi xâm phạm hoặc tấn công.</li>
              </ul>
            </li>
          </ul>
        </li>
      </ol>
    `
  },
  {
    id: 'tb-c31',
    code: 'Câu 31 · AT21',
    chapter: 'Chương 3',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['Trọng tâm AT21'],
    question: 'Trình bày khái niệm, ý tưởng tấn công SQL Injection (kèm ví dụ) và các biện pháp phòng tránh?',
    memoryHook: 'Chèn mã SQL qua input chưa lọc + lỗi DB trả về · VD: admin\' -- hoặc \' OR \'1\'=\'1 · Phòng: Prepared Statement, lọc ký tự, đặc quyền tối thiểu, mã hóa, ẩn lỗi.',
    answerHtml: `
      <h5>1. Khái niệm &amp; Ý tưởng tấn công</h5>
      <ul>
        <li><strong>SQL Injection</strong> là kỹ thuật tấn công lợi dụng lỗ hổng <strong>không kiểm tra/lọc chặt dữ liệu đầu vào</strong> ở tầng ứng dụng web (và các thông báo lỗi CSDL trả về) để <strong>chèn (tiêm) đoạn mã SQL độc hại</strong> vào chuỗi truy vấn, làm thay đổi logic câu lệnh SQL và thi hành trái phép trên DBMS (SQL Server, MySQL, Oracle…).</li>
        <li><strong>Hậu quả:</strong> vượt qua xác thực đăng nhập, đánh cắp dữ liệu nhạy cảm, thực hiện <code>INSERT / UPDATE / DELETE / DROP</code> trái phép hoặc chiếm toàn quyền máy chủ CSDL.</li>
      </ul>

      <h5>2. Ví dụ minh họa</h5>
      <pre><code>-- Câu lệnh SQL gốc trong ứng dụng (nối chuỗi không an toàn):
SELECT * FROM Users WHERE username = '$u' AND password = '$p';

-- Kẻ tấn công nhập $u = admin' --   (hoặc ' OR '1'='1):
SELECT * FROM Users WHERE username = 'admin' --' AND password = '...';
-- Phần sau '--' bị biến thành chú thích → vượt qua kiểm tra mật khẩu!</code></pre>

      <h5>3. Biện pháp phòng tránh</h5>
      <ul>
        <li>Sử dụng <strong>Parameterized Query / Prepared Statement</strong> (tách bạch mã SQL và tham số dữ liệu).</li>
        <li>Kiểm tra, lọc và loại bỏ các ký tự đặc biệt nguy hiểm (<code>'</code>, <code>--</code>, <code>;</code>, <code>/</code>, <code>/*</code>) và giới hạn độ dài/kiểu dữ liệu ô nhập (input).</li>
        <li>Áp dụng <strong>nguyên tắc đặc quyền tối thiểu</strong> cho tài khoản kết nối CSDL của ứng dụng.</li>
        <li>Mã hóa các trường dữ liệu nhạy cảm (mật khẩu, thẻ tín dụng) và <strong>tắt hiển thị thông báo lỗi chi tiết</strong> của DBMS ra trình duyệt.</li>
      </ul>
    `
  },
  {
    id: 'tb-at21-ch2-1',
    code: 'AT21 · Ch2',
    chapter: 'Chương 2',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['Trọng tâm Đề cương AT21'],
    question: 'Trình bày đặc điểm cơ bản của hai phương pháp kiểm soát truy cập phụ thuộc dữ liệu: Dựa trên khung nhìn (View) và Sửa đổi truy vấn (Query Modification)?',
    memoryHook: 'Phụ thuộc nội dung dữ liệu (VD lương < 30000) · View-based: tạo bảng ảo (cần CREATE VIEW + SELECT) · Query Modification: DBMS tự thêm điều kiện WHERE (VD Oracle VPD).',
    answerHtml: `
      <p>Khi quyền truy cập của người dùng phụ thuộc vào <strong>nội dung giá trị dữ liệu</strong> (ví dụ: chỉ xem nhân viên thuộc phòng mình hoặc có lương <code>&lt; 30000</code>), DAC dùng <strong>2 phương pháp kiểm soát phụ thuộc dữ liệu</strong>:</p>
      <div class="table-wrap"><table class="hairline-table">
        <thead>
          <tr><th>Phương pháp</th><th>Đặc điểm &amp; Cơ chế hoạt động</th><th>Ví dụ minh họa</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Dựa trên khung nhìn</strong><br><small>(View-based)</small></td>
            <td>Thay vì cho truy cập trực tiếp bảng cơ sở (<em>base table</em>), người dùng chỉ được truy cập qua một bảng ảo (<code>VIEW</code>) chứa đúng các hàng/cột được phép.<br><em>Quy tắc:</em> muốn tạo view cần có quyền <code>CREATE VIEW</code> và ít nhất quyền <code>SELECT</code> trên bảng gốc; quyền trên view bị giới hạn bởi quyền trên bảng gốc.</td>
            <td><code>CREATE VIEW NV_Toy AS<br>SELECT Name, Salary FROM Employee<br>WHERE Dept = 'Toy';</code><br>Rồi cấp <code>SELECT</code> trên <code>NV_Toy</code>.</td>
          </tr>
          <tr>
            <td><strong>2. Sửa đổi truy vấn</strong><br><small>(Query modification)</small></td>
            <td>Khi người dùng gửi câu lệnh SQL vào bảng cơ sở, <strong>DBMS tự động chèn thêm điều kiện lọc vào mệnh đề <code>WHERE</code></strong> sao cho chỉ trả về các bản ghi phù hợp với quyền của người dùng.<br><em>Ứng dụng thực tế:</em> cơ chế <strong>VPD</strong> trong Oracle.</td>
            <td>Thomas được cấp quyền xem <code>Dept='Toy'</code>. Khi chạy <code>SELECT Name, Salary FROM Employee;</code> → DBMS tự sửa thành <code>... WHERE Dept='Toy';</code>.</td>
          </tr>
        </tbody>
      </table></div>
    `
  },
  {
    id: 'tb-c09',
    code: 'Câu 9 · AT21',
    chapter: 'Chương 2',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['Trọng tâm AT21'],
    question: 'Trình bày đặc điểm cơ bản mô hình RBAC. Vẽ sơ đồ mối quan hệ giữa các mô hình RBAC (RBAC0–RBAC3) và giải thích?',
    memoryHook: 'User → Role → Permission · Đơn giản quản trị khi hệ thống lớn · RBAC0 nền tảng → RBAC1 (Phân cấp) & RBAC2 (Ràng buộc, độc lập nhau) → RBAC3 tổng hợp.',
    answerHtml: `
      <h5>1. Đặc điểm cơ bản của mô hình RBAC (Role-Based Access Control)</h5>
      <ul>
        <li>Áp dụng từ đầu những năm 1970, ý tưởng cốt lõi là <strong>gắn quyền hạn (permissions) vào các vai trò (roles)</strong> thay vì gán trực tiếp cho từng người dùng, sau đó gán người dùng vào vai trò phù hợp với chức năng, trách nhiệm công việc.</li>
        <li><strong>Lợi ích:</strong> khi số lượng chủ thể và đối tượng rất lớn, RBAC giảm mạnh độ phức tạp khi cấp/thu hồi quyền (nhân sự đổi vị trí chỉ cần đổi vai trò, không phải sửa từng quyền đơn lẻ). Có thể dùng độc lập hoặc kết hợp DAC/MAC.</li>
      </ul>

      <h5>2. Sơ đồ mối quan hệ 4 mô hình RBAC</h5>
      <pre><code>                     [ RBAC3 ]  ◀── Mô hình tổng hợp (RBAC0 + RBAC1 + RBAC2)
                      ↗     ↖
     [ RBAC1 ]                       [ RBAC2 ]     (RBAC1 và RBAC2 độc lập nhau)
 (+ Phân cấp vai trò)             (+ Các ràng buộc)
                      ↖     ↗
                     [ RBAC0 ]  ◀── Mô hình nền tảng (yêu cầu tối thiểu)</code></pre>

      <h5>3. Giải thích từng mô hình</h5>
      <ul>
        <li><strong><code>RBAC0</code> (Mô hình nền tảng):</strong> nằm ở đáy, định nghĩa tập tối thiểu bắt buộc gồm <em>Users, Roles, Permissions, Sessions</em> cho mọi hệ thống hỗ trợ RBAC.</li>
        <li><strong><code>RBAC1</code> (Phân cấp vai trò):</strong> phát triển từ <code>RBAC0</code>, bổ sung <strong>hệ thống phân cấp vai trò (role hierarchy)</strong> cho phép vai trò cấp trên thừa kế quyền hạn từ vai trò cấp dưới.</li>
        <li><strong><code>RBAC2</code> (Ràng buộc):</strong> phát triển từ <code>RBAC0</code>, bổ sung <strong>các ràng buộc (constraints)</strong> như phân tách nhiệm vụ (<em>Separation of Duties</em> — không cho 1 người đồng thời giữ 2 vai trò xung đột). <em>Lưu ý: <code>RBAC1</code> và <code>RBAC2</code> độc lập nhau.</em></li>
        <li><strong><code>RBAC3</code> (Tổng hợp):</strong> kết hợp đầy đủ tính năng của cả <code>RBAC0</code>, <code>RBAC1</code> và <code>RBAC2</code>.</li>
      </ul>
    `
  },
  {
    id: 'tb-c17',
    code: 'Câu 17 · AT21',
    chapter: 'Chương 2',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['AT9 Đề 3 (2đ)', 'Trọng tâm AT21'],
    question: 'Hãy nêu một số phương pháp có thể áp dụng để bảo mật cơ sở dữ liệu trong hệ quản trị Oracle?',
    memoryHook: '5 cơ chế chuẩn trong Oracle: VPD (mức hàng) · OLS (nhãn MAC) · FGA (kiểm toán mịn) · OAS (mã hóa/xác thực mạnh) · OSB (sao lưu bảo mật).',
    answerHtml: `
      <p>Hệ quản trị CSDL Oracle cung cấp <strong>5 cơ chế bảo mật tiêu biểu</strong>:</p>
      <ol>
        <li><strong>Cơ sở dữ liệu riêng ảo (<code>VPD</code> — Virtual Private Database):</strong> cung cấp bảo mật <strong>mức hàng (row-level security)</strong> thông qua sửa đổi truy vấn tự động trên <code>table, view, synonym</code>. <em>Ưu điểm:</em> chi phí thấp, hoàn toàn trong suốt với người dùng và ứng dụng.</li>
        <li><strong>An toàn dựa trên nhãn (<code>OLS</code> — Oracle Label Security):</strong> triển khai chính sách <strong>MAC</strong> tới mức hàng/bản ghi bằng cách gắn <em>nhãn người dùng</em> (quyền hạn) và <em>nhãn dữ liệu</em> (độ nhạy cảm), kèm tùy chọn thực thi chính sách đọc/ghi.</li>
        <li><strong>Kiểm toán mịn (<code>FGA</code> — Fine-Grained Auditing):</strong> giám sát và ghi vết truy nhập chi tiết dựa trên <strong>nội dung dữ liệu và điều kiện cột</strong> (<code>DBMS_FGA.ADD_POLICY</code>), mịn hơn nhiều so với kiểm toán câu lệnh/đối tượng thông thường.</li>
        <li><strong>An toàn nâng cao (<code>OAS</code> — Oracle Advanced Security):</strong> cung cấp cơ chế phòng ngừa mạnh mẽ gồm <strong>mã hóa dữ liệu lưu trữ/đường truyền</strong>, kiểm tra toàn vẹn và xác thực mạnh nhằm chống rò rỉ dữ liệu.</li>
        <li><strong>Sao lưu bảo mật (<code>OSB</code> — Oracle Secure Backup):</strong> bảo vệ dữ liệu trên hệ thống tập tin sao lưu (băng từ, ổ đĩa, môi trường SAN), giảm chi phí phần mềm ngoài và hỗ trợ khôi phục dự phòng an toàn.</li>
      </ol>
    `
  },
  {
    id: 'tb-c15',
    code: 'Câu 15 · AT21',
    chapter: 'Chương 2',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['Trọng tâm AT21'],
    question: 'Trình bày những lớp người dùng chính của một hệ thống ATCSDL và vai trò của họ?',
    memoryHook: '4 lớp người dùng: Quản lý ứng dụng (app/thư viện) · DBA (lược đồ) · Nhân viên an toàn (quyền/quy tắc) · Kiểm toán viên (kiểm tra xâm phạm).',
    answerHtml: `
      <p>Một hệ thống an toàn CSDL phân tách trách nhiệm thành <strong>4 lớp người dùng chính</strong>:</p>
      <div class="table-wrap"><table class="hairline-table">
        <thead>
          <tr><th style="width:28%;">Lớp người dùng</th><th>Vai trò và trách nhiệm chính</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Người quản lý ứng dụng</strong><br><small>(Application Administrator)</small></td>
            <td>Chịu trách nhiệm phát triển, vận hành và bảo trì các chương trình ứng dụng hoặc các chương trình thư viện tương tác với CSDL.</td>
          </tr>
          <tr>
            <td><strong>2. Quản trị viên CSDL (DBA)</strong><br><small>(Database Administrator)</small></td>
            <td>Quản lý các lược đồ khái niệm và lược đồ bên trong của CSDL, giám sát hiệu năng, tổ chức lưu trữ và sao lưu phục hồi.</td>
          </tr>
          <tr>
            <td><strong>3. Nhân viên an toàn</strong><br><small>(Security Officer)</small></td>
            <td>Xác định các quyền truy nhập, tiên đề và chính sách bảo mật thông qua các quy tắc trong ngôn ngữ thích hợp (DDL, DML, DCL).</td>
          </tr>
          <tr>
            <td><strong>4. Kiểm toán viên</strong><br><small>(Auditor)</small></td>
            <td>Chịu trách nhiệm kiểm tra, rà soát các yêu cầu kết nối và các câu hỏi truy nhập (audit logs) nhằm phát hiện kịp thời hành vi xâm phạm quyền.</td>
          </tr>
        </tbody>
      </table></div>
    `
  },
  {
    id: 'tb-c20',
    code: 'Câu 20 · AT21',
    chapter: 'Chương 1',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['AT9 Đề 1 (2.5đ)', 'Trọng tâm AT21'],
    question: 'Mô tả các mô hình (cấu hình) xử lý CSDL (vẽ hình minh họa), lưu ý trong từng mô hình dữ liệu nằm ở đâu và ứng dụng thực tế?',
    memoryHook: '3 thành phần (App, DBMS, DB) · 3 mô hình: Tập trung (1 máy) · Client/Server (App ở Client; DBMS+DB ở Server) · Phân tán (DB ở nhiều máy, cần đồng bộ).',
    answerHtml: `
      <p>Mọi ứng dụng CSDL gồm <strong>3 thành phần</strong>: <em>Thành phần xử lý ứng dụng (App)</em>, <em>Phần mềm HQTCSDL (DBMS)</em> và <em>Bản thân CSDL (DB)</em>. Tùy vị trí đặt 3 thành phần này mà có <strong>3 mô hình xử lý chính</strong>:</p>

      <h5>1. Mô hình CSDL tập trung (Centralized)</h5>
      <ul>
        <li><strong>Vị trí dữ liệu:</strong> cả 3 thành phần (<code>Ứng dụng + DBMS + CSDL</code>) đều nằm trên <strong>cùng một máy tính duy nhất</strong>.</li>
        <li><strong>Ứng dụng thực tế:</strong> hệ thống nhỏ, nội bộ một đơn vị/máy cá nhân (VD ứng dụng chạy trực tiếp trên máy cài Oracle/SQL Server cục bộ).</li>
      </ul>
      <pre><code>[  Một máy duy nhất:   Ứng dụng (App)  ↔  HQTCSDL (DBMS)  ↔  CSDL (DB)  ]</code></pre>

      <h5>2. Mô hình Khách / Chủ (Client / Server)</h5>
      <ul>
        <li><strong>Vị trí dữ liệu:</strong> thành phần <strong>Ứng dụng</strong> nằm trên các <strong>máy trạm (Client)</strong>; còn <strong>HQTCSDL (DBMS) và CSDL</strong> nằm tập trung trên <strong>máy chủ (Server)</strong>, giao tiếp qua mạng bằng câu lệnh SQL.</li>
        <li><strong>Ứng dụng thực tế:</strong> phổ biến nhất hiện nay trong doanh nghiệp, ngân hàng, trường học, hệ thống web.</li>
      </ul>
      <pre><code>[Client 1: Ứng dụng] ─┐
[Client 2: Ứng dụng] ─┼──(Mạng / SQL)──▶ [Máy chủ (Server): HQTCSDL (DBMS) ↔ CSDL (DB)]
[Client n: Ứng dụng] ─┘</code></pre>

      <h5>3. Mô hình CSDL phân tán (Distributed)</h5>
      <ul>
        <li><strong>Vị trí dữ liệu:</strong> <strong>CSDL nằm phân tán trên nhiều máy/trạm khác nhau</strong> (có thể ở nhiều địa điểm địa lý), kết nối qua mạng và phải thực hiện <strong>đồng bộ dữ liệu</strong>. Khi máy chủ/trạm cần dữ liệu ở nơi khác sẽ gửi yêu cầu qua mạng.</li>
        <li><strong>Ứng dụng thực tế:</strong> tập đoàn, ngân hàng hoặc chuỗi siêu thị có nhiều chi nhánh phân tán địa lý nhưng cần khai thác như một CSDL thống nhất.</li>
      </ul>
      <pre><code>[Trạm 1: App / DBMS ↔ CSDL 1] ◀──(Mạng &amp; Đồng bộ)──▶ [Trạm 2: App / DBMS ↔ CSDL 2]
                                          ↕
                            [Trạm 3: App / DBMS ↔ CSDL 3]</code></pre>
    `
  },
  {
    id: 'tb-c26',
    code: 'Câu 26 · AT21',
    chapter: 'Chương 1',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['Trọng tâm AT21'],
    question: 'Trình bày các yêu cầu bảo vệ cơ sở dữ liệu?',
    memoryHook: '7 yêu cầu: (1) Chống truy nhập trái phép, (2) Chống suy diễn, (3) Toàn vẹn (thao tác & ngữ nghĩa), (4) Lưu vết & kiểm tra, (5) Xác thực, (6) Dữ liệu nhạy cảm, (7) Bảo vệ nhiều mức.',
    answerHtml: `
      <p>Hệ thống an toàn CSDL cần đáp ứng <strong>7 yêu cầu bảo vệ cơ bản</strong>:</p>
      <ol>
        <li><strong>Bảo vệ chống truy nhập trái phép:</strong> chỉ trao quyền cho người dùng hợp pháp; kiểm soát truy nhập phải mịn hơn mức tệp (tới bảng, bản ghi, thuộc tính).</li>
        <li><strong>Bảo vệ chống suy diễn:</strong> ngăn chặn khả năng suy ra thông tin bí mật từ tập hợp các thông tin không bí mật (đặc biệt quan trọng trong CSDL thống kê SDB).</li>
        <li><strong>Bảo vệ tính toàn vẹn CSDL:</strong> ngăn sửa đổi dữ liệu trái phép hoặc sai lệch nhờ các ràng buộc, thủ tục sao lưu/phục hồi (dùng file nhật ký) và gồm 2 mặt: <em>toàn vẹn dữ liệu thao tác</em> (giao dịch) và <em>toàn vẹn ngữ nghĩa</em>.</li>
        <li><strong>Khả năng lưu vết và kiểm tra (Auditing):</strong> ghi lại mọi thao tác truy nhập (<code>read/write</code>) vào nhật ký để bảo vệ toàn vẹn vật lý và phân tích chuỗi truy nhập khi điều tra sự cố.</li>
        <li><strong>Xác thực người dùng:</strong> xác định chính xác tính duy nhất (định danh) của người dùng làm cơ sở cấp quyền; chỉ cho truy nhập sau khi xác nhận hợp pháp.</li>
        <li><strong>Quản lý và bảo vệ dữ liệu nhạy cảm:</strong> dữ liệu nhạy cảm không được công khai và chỉ cung cấp cho đúng người dùng có thẩm quyền.</li>
        <li><strong>Bảo vệ nhiều mức (Multi-level):</strong> phân loại dữ liệu theo nhiều mức độ nhạy cảm khác nhau (gán nhãn) và phân quyền truy nhập tương ứng cho từng mức.</li>
      </ol>
    `
  },
  {
    id: 'tb-c12',
    code: 'Câu 12 · AT21',
    chapter: 'Chương 4',
    priority: 'at21',
    starred: false,
    at21: true,
    exams: ['AT12_MB', 'AT9 Đề 3'],
    question: 'Trình bày những vấn đề cần giải quyết và các rủi ro khi mã hóa CSDL?',
    memoryHook: 'Lựa chọn mức mã hóa (File "được ăn cả ngã về không" vs Ứng dụng hỗ trợ RBAC nhưng sửa code) + 4 rủi ro (mất khóa, sinh khóa kém, lỗi thực thi, truy cập gián tiếp).',
    answerHtml: `
      <h5>1. Vấn đề lựa chọn phương pháp mã hóa phù hợp</h5>
      <ul>
        <li><strong>Mã hóa cấp tập tin (mức lưu trữ):</strong> đơn giản, chống truy cập trái phép vào file vật lý nhưng mang tính <em>"được ăn cả, ngã về không"</em> — không bảo vệ riêng lẻ theo bảng/dòng/cột và bất kỳ ai có quyền truy xuất/admin đều đọc được hết dữ liệu nhạy cảm.</li>
        <li><strong>Mã hóa cấp CSDL (bảng/hàng/cột):</strong> bảo vệ chi tiết hơn, trong suốt với ứng dụng nhưng làm suy giảm hiệu năng và phức tạp khi lập chỉ mục (index).</li>
        <li><strong>Mã hóa cấp ứng dụng:</strong> bảo vệ cả dữ liệu truyền tải, phân tách quyền và hỗ trợ RBAC tốt (chặn cả admin DB), nhưng đòi hỏi <strong>thay đổi kiến trúc hoặc viết lại mã nguồn ứng dụng</strong> (khó khăn khi doanh nghiệp có nhiều ứng dụng).</li>
      </ul>

      <h5>2. Bốn rủi ro lớn khi mã hóa CSDL</h5>
      <ol>
        <li><strong>Rủi ro mất khóa:</strong> là rủi ro lớn nhất — mất khóa đồng nghĩa mất vĩnh viễn toàn bộ dữ liệu đã mã hóa bằng khóa đó.</li>
        <li><strong>Sinh khóa không đủ ngẫu nhiên:</strong> làm tăng nguy cơ kẻ tấn công đoán ra khóa.</li>
        <li><strong>Lỗi khi thực thi mã hóa:</strong> tạo ra bản mã "tồi", làm lộ mẫu (<em>pattern</em>) khiến đối phương suy ngược ra bản rõ.</li>
        <li><strong>Truy cập khóa gián tiếp:</strong> kẻ tấn công xâm nhập ứng dụng/dịch vụ đang nắm khóa → cần tách khóa khỏi mã lệnh, xác thực &amp; ủy quyền mỗi lần gọi giải mã và áp dụng kỹ thuật <strong>Honeycombing</strong> (hũ mật).</li>
      </ol>
    `
  },

  // ==========================================================================
  // NHÓM 4: DỰ PHÒNG (ĐỀ CŨ AT9 2015–2016)
  // ==========================================================================
  {
    id: 'tb-c32',
    code: 'Câu 32',
    chapter: 'Dự phòng',
    priority: 'backup',
    starred: false,
    at21: false,
    exams: ['AT9 Đề 2 (2đ)'],
    question: 'IDS là gì? So sánh hệ thống HIDS (máy trạm) và NIDS (mạng), cho ví dụ về từng hệ thống?',
    memoryHook: 'IDS = giám sát & phát hiện xâm nhập · NIDS (Snort, biên mạng, độc lập OS, không đọc gói mã hóa) vs HIDS (OSSEC, trên host, định danh user, đọc được DL mã hóa).',
    answerHtml: `
      <h5>1. Khái niệm IDS</h5>
      <p><strong>IDS (Intrusion Detection System — Hệ thống phát hiện xâm nhập)</strong> là phần mềm hoặc thiết bị phần cứng chuyên dụng tự động giám sát các sự kiện trong hệ thống/mạng và phân tích nhằm phát hiện kịp thời các hành vi xâm nhập hoặc bất thường an ninh.</p>

      <h5>2. Bảng so sánh NIDS và HIDS</h5>
      <div class="table-wrap"><table class="hairline-table">
        <thead>
          <tr><th>Tiêu chí</th><th>NIDS (Network-based IDS — Mạng)</th><th>HIDS (Host-based IDS — Máy trạm)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Vị trí triển khai</strong></td><td>Đặt ở <strong>biên mạng</strong> hoặc các phân đoạn mạng (thường là thiết bị chuyên dụng – Appliance).</td><td>Cài trực tiếp dưới dạng phần mềm/agent trên <strong>từng máy chủ/host quan trọng</strong>.</td></tr>
          <tr><td><strong>Phạm vi giám sát</strong></td><td>Giám sát lưu lượng mạng của cả phân vùng (nhiều host); phân tích giao thức mạng/vận chuyển/ứng dụng.</td><td>Giám sát tệp hệ thống, nhật ký, tiến trình, hành vi cục bộ trên host đó.</td></tr>
          <tr><td><strong>Ưu điểm</strong></td><td>Độc lập hệ điều hành (OS); trong suốt với user &amp; kẻ tấn công; dễ cài đặt, bảo trì tập trung; phát hiện dò quét mạng.</td><td><strong>Xác định rõ người dùng</strong> liên quan tới sự kiện; <strong>phân tích được dữ liệu đã giải mã</strong> (sau TLS/mã hóa mạng).</td></tr>
          <tr><td><strong>Nhược điểm</strong></td><td><strong>Không phân tích được lưu lượng đã mã hóa</strong>; dễ gây cảnh báo giả; có thể ảnh hưởng chất lượng mạng.</td><td>Phụ thuộc vào hệ điều hành của host; <strong>không phát hiện được tấn công dò quét mạng</strong>.</td></tr>
          <tr><td><strong>Ví dụ tiêu biểu</strong></td><td><strong>Snort</strong>, ISS, Juniper IDS, Cisco IPS.</td><td><strong>OSSEC</strong>, Tripwire, BroIDS, ISS.</td></tr>
        </tbody>
      </table></div>
    `
  },
  {
    id: 'tb-c21',
    code: 'Câu 21',
    chapter: 'Dự phòng',
    priority: 'backup',
    starred: false,
    at21: false,
    exams: ['AT9 Đề 1 (2.5đ)'],
    question: 'Địa chỉ rào (Thanh ghi rào) là gì? Vẽ hình mô tả cơ chế và nêu ưu – nhược điểm?',
    memoryHook: 'Ranh giới giữa vùng OS (địa chỉ thấp) và vùng User (≥ FA) · So sánh A ≥ FA → hợp lệ, A < FA → báo lỗi · Nhược: không bảo vệ giữa các user với nhau.',
    answerHtml: `
      <h5>1. Khái niệm &amp; Cơ chế hoạt động</h5>
      <ul>
        <li><strong>Địa chỉ rào (Fence Address – FA):</strong> là địa chỉ vật lý đánh dấu ranh giới giữa vùng nhớ dành cho <strong>Hệ điều hành (vùng nhớ thấp)</strong> và vùng nhớ dành cho <strong>tiến trình người dùng (bắt đầu từ địa chỉ rào trở lên)</strong>.</li>
        <li>Vì kích thước OS có thể thay đổi, giá trị địa chỉ rào được lưu linh hoạt trong <strong>Thanh ghi rào (Fence Register)</strong>.</li>
        <li><strong>Cơ chế kiểm tra:</strong> khi tiến trình truy xuất địa chỉ vật lý <code>A</code>, CPU so sánh với <code>FA</code>: nếu <code>A ≥ FA</code> → hợp lệ (cho truy cập); nếu <code>A &lt; FA</code> → xâm phạm vùng nhớ OS → dừng chương trình và báo lỗi.</li>
      </ul>
      <pre><code>  Địa chỉ 0   ┌─────────────────────────────┐
              │  Vùng nhớ Hệ điều hành (OS) │  ◀── Cấm tiến trình user truy cập (A &lt; FA → Lỗi)
  [Thanh ghi  ├─────────────────────────────┤  ◀── Địa chỉ rào (FA)
   rào = FA]  │   Vùng nhớ tiến trình User  │  ◀── Hợp lệ (A ≥ FA → Cho phép)
              └─────────────────────────────┘</code></pre>

      <h5>2. Ưu và nhược điểm</h5>
      <ul>
        <li><strong>Ưu điểm:</strong> đơn giản, hiệu quả trong việc bảo vệ vùng nhớ của hệ điều hành tránh khỏi sự can thiệp của tiến trình người dùng.</li>
        <li><strong>Nhược điểm:</strong>
          <ul>
            <li>Trong hệ <em>đơn chương</em>: chỉ chạy được 1 tiến trình → lãng phí CPU.</li>
            <li>Trong hệ <em>đa chương</em>: chỉ bảo vệ OS, <strong>không bảo vệ được vùng nhớ giữa người dùng này với người dùng khác</strong>.</li>
          </ul>
        </li>
      </ul>
    `
  },
  {
    id: 'tb-c22',
    code: 'Câu 22',
    chapter: 'Dự phòng',
    priority: 'backup',
    starred: false,
    at21: false,
    exams: ['AT9 Đề 1 (2.5đ)'],
    question: 'Tái định vị là gì? Tái định vị tĩnh và tái định vị động có thể thực hiện ở những thời điểm nào?',
    memoryHook: 'Địa chỉ vật lý = K + Địa chỉ logic · Tĩnh: thời điểm biên dịch (đổi chỗ phải biên dịch lại) & thời điểm nạp (chỉ cần nạp lại) · Động: lúc chạy (cần MMU).',
    answerHtml: `
      <h5>1. Khái niệm Tái định vị (Relocation)</h5>
      <p>Là quá trình chuyển đổi từ <strong>địa chỉ logic (tương đối)</strong> trong chương trình sang <strong>địa chỉ vật lý (tuyệt đối)</strong> trong bộ nhớ chính:</p>
      <pre><code>Địa chỉ vật lý = K + Địa chỉ logic   (với K là địa chỉ bắt đầu / địa chỉ rào của tiến trình)</code></pre>

      <h5>2. Ba thời điểm thực hiện (Tĩnh vs Động)</h5>
      <ul>
        <li><strong>Tái định vị tĩnh (Static Relocation)</strong> — thực hiện trước khi chương trình chạy, tại 2 thời điểm:
          <ol>
            <li><strong>Thời điểm biên dịch (Compile time):</strong> nếu biết trước vị trí thường trú <code>K1</code>, trình biên dịch sinh thẳng mã lệnh mang địa chỉ tuyệt đối (<code>địa chỉ tương đối + K1</code>). <em>Hạn chế:</em> đổi vị trí nạp phải <strong>biên dịch lại</strong>.</li>
            <li><strong>Thời điểm nạp (Load time):</strong> khi biên dịch chưa biết <code>K1</code> → tạo mã đối tượng (<em>object code</em>) với địa chỉ tương đối; lúc nạp vào bộ nhớ mới cộng thêm <code>K1</code>. Đổi vị trí chỉ cần <strong>nạp lại</strong>, không cần biên dịch lại.</li>
          </ol>
        </li>
        <li><strong>Tái định vị động (Dynamic Relocation)</strong> — thực hiện tại <strong>thời điểm chạy / xử lý (Execution time)</strong>:
          <ul>
            <li>Địa chỉ logic chỉ được chuyển sang địa chỉ vật lý ngay lúc thực thi lệnh nhờ phần cứng chuyên dụng (<strong>MMU</strong>) cộng với thanh ghi nền/rào <code>K</code>. Tiến trình có thể di chuyển linh hoạt trong RAM khi đang chạy.</li>
            <li><em>Lưu ý:</em> riêng cơ chế tái định vị chỉ giải quyết ánh xạ địa chỉ, bản thân nó chưa đủ để bảo vệ giới hạn trên của vùng nhớ (cần kết hợp thêm thanh ghi giới hạn).</li>
          </ul>
        </li>
      </ul>
    `
  },
  {
    id: 'tb-c34',
    code: 'Câu 34',
    chapter: 'Dự phòng',
    priority: 'backup',
    starred: false,
    at21: false,
    exams: ['AT9 Đề 2 (2.5đ)'],
    question: 'So sánh 2 cơ chế Phân trang và Phân đoạn (vẽ hình). Thế nào là phân mảnh nội vi, phân mảnh ngoại vi? Cho ví dụ?',
    memoryHook: 'Phân trang: khối bằng nhau, bảng trang, phân mảnh NỘI VI · Phân đoạn: kích thước khác nhau theo logic, bảng phân đoạn (cơ sở + giới hạn), phân mảnh NGOẠI VI.',
    answerHtml: `
      <h5>1. Sơ đồ ánh xạ địa chỉ của Phân trang &amp; Phân đoạn</h5>
      <pre><code>(a) PHÂN TRANG (Paging):
  [Địa chỉ logic: (Số trang p | Độ lệch d)] ─▶ [Bảng trang: p → Khung trang f] ─▶ [Địa chỉ vật lý: (f | d)]

(b) PHÂN ĐOẠN (Segmentation):
  [Địa chỉ logic: (Số đoạn s | Độ lệch d)] ─▶ [Bảng phân đoạn: (Cơ sở b, Giới hạn l)]
     ├─ Nếu d &lt; l ─▶ Địa chỉ vật lý = b + d (Hợp lệ)
     └─ Nếu d ≥ l ─▶ Báo lỗi vượt giới hạn (Trap / Error)</code></pre>

      <h5>2. Bảng so sánh Phân trang và Phân đoạn</h5>
      <div class="table-wrap"><table class="hairline-table">
        <thead>
          <tr><th>Tiêu chí</th><th>Phân trang (Paging)</th><th>Phân đoạn (Segmentation)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Kích thước khối</strong></td><td>Chia thành các <strong>trang / khung trang cố định bằng nhau</strong> (VD 4KB hoặc 64KB).</td><td>Chia thành các <strong>đoạn (segment) kích thước khác nhau</strong> theo đơn vị logic (hàm, mảng, stack…).</td></tr>
          <tr><td><strong>Bảng ánh xạ</strong></td><td><strong>Bảng trang (Page table)</strong> do OS quản lý.</td><td><strong>Bảng phân đoạn (Segment table)</strong> gồm <em>Thanh ghi cơ sở</em> (địa chỉ đầu) và <em>Thanh ghi giới hạn</em> (độ dài).</td></tr>
          <tr><td><strong>Góc nhìn &amp; Chia sẻ</strong></td><td>Không phản ánh cấu trúc logic chương trình; chia sẻ theo trang.</td><td>Phản ánh rõ cấu trúc logic chương trình; chia sẻ linh hoạt từng hàm/thư viện.</td></tr>
          <tr><td><strong>Phân mảnh</strong></td><td>Loại bỏ phân mảnh ngoại vi, nhưng gây <strong>phân mảnh nội vi</strong>.</td><td>Tránh phân mảnh nội vi, nhưng gây <strong>phân mảnh ngoại vi</strong>.</td></tr>
        </tbody>
      </table></div>

      <h5>3. Phân mảnh nội vi và Phân mảnh ngoại vi (kèm Ví dụ)</h5>
      <ul>
        <li><strong>Phân mảnh nội vi (Internal Fragmentation):</strong> xảy ra khi bộ nhớ cấp phát cho tiến trình <em>lớn hơn nhu cầu thực tế</em>, phần dư nằm bên trong khối đã cấp bị lãng phí.<br>
          <em>Ví dụ:</em> tiến trình cần <code>450 KB</code> nhưng hệ thống cấp khối cố định <code>460 KB</code> → lãng phí <code>10 KB</code> nội vi.</li>
        <li><strong>Phân mảnh ngoại vi (External Fragmentation):</strong> xảy ra khi tổng bộ nhớ trống có thể đủ nhưng bị <em>chia cắt thành nhiều mảnh nhỏ rời rạc</em> nằm ngoài các vùng đã cấp, không có mảnh liên tiếp nào đủ lớn để chứa phân đoạn mới.<br>
          <em>Ví dụ:</em> tiến trình cần một phân đoạn <code>25856 KB</code>, nhưng mọi khe trống liên tiếp trong RAM đều nhỏ hơn mức này → không nạp được và gây lãng phí.</li>
      </ul>
    `
  }
];
