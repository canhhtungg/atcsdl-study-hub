export const day1 = {
  day: 1,
  title: 'System R, Tổng quan & DAC',
  shortTitle: 'System R & DAC',
  focus: 'Đồ thị cấp/thu hồi quyền theo nhãn thời gian, tổng quan ATCSDL, 6 thuật ngữ, SQL cơ bản và mô hình DAC/RBAC.',
  theory: [
    {
      title: '1. Tổng quan bảo vệ CSDL & Hiểm họa',
      html: `
        <ul>
          <li><strong>4 lý do bảo vệ CSDL:</strong> chứa dữ liệu nhạy cảm; tấn công trực tiếp DB lời hơn nghe lén mạng; thường mã hóa đường truyền nhưng lưu bản rõ; sự cố gây thiệt hại uy tín và pháp lý.</li>
          <li><strong>Hiểm họa ngẫu nhiên:</strong> thiên tai, lỗi phần cứng/phần mềm, sai sót vô ý của con người.</li>
          <li><strong>Hiểm họa có chủ ý:</strong> lạm quyền/vượt quyền của người dùng hợp pháp; kẻ tấn công trong/ngoài đánh cắp, phá hoại, leo thang đặc quyền, SQL Injection, suy diễn.</li>
        </ul>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Thuật ngữ</th><th>Định nghĩa ngắn gọn</th></tr></thead>
          <tbody>
            <tr><td><code>Database</code></td><td>Tập hợp dữ liệu có tổ chức, liên quan logic, lưu trữ lâu dài phục vụ nhiều ứng dụng.</td></tr>
            <tr><td><code>DBMS</code></td><td>Phần mềm định nghĩa, tạo lập, quản trị, bảo vệ và khai thác CSDL.</td></tr>
            <tr><td><code>SQL</code></td><td>Ngôn ngữ truy vấn chuẩn (<code>DDL</code>, <code>DML</code>, <code>DCL</code>) cho CSDL quan hệ.</td></tr>
            <tr><td><code>PL/SQL</code></td><td>Ngôn ngữ thủ tục mở rộng của SQL trên Oracle (biến, vòng lặp, trigger, procedure).</td></tr>
            <tr><td><code>SQL Server</code></td><td>Hệ quản trị CSDL quan hệ thương mại của Microsoft (dùng T-SQL).</td></tr>
            <tr><td><code>MySQL</code></td><td>Hệ quản trị CSDL quan hệ mã nguồn mở phổ biến cho ứng dụng web.</td></tr>
          </tbody>
        </table></div>
        <p><strong>Phân nhóm SQL:</strong> <code>DDL</code> (<code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>) · <code>DML</code> (<code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>) · <code>DCL</code> (<code>GRANT</code>, <code>REVOKE</code>).</p>
      `
    },
    {
      title: '2. Ba cấu hình xử lý CSDL',
      html: `
        <ul>
          <li><strong>Tập trung (Centralized):</strong> Ứng dụng + DBMS + CSDL nằm trên cùng 1 máy.</li>
          <li><strong>Khách / Chủ (Client/Server):</strong> Ứng dụng ở máy trạm (Client); DBMS + CSDL tập trung trên máy chủ (Server), giao tiếp SQL qua mạng.</li>
          <li><strong>Phân tán (Distributed):</strong> CSDL nằm phân tán trên nhiều trạm địa lý khác nhau, kết nối mạng và đồng bộ như 1 CSDL thống nhất.</li>
        </ul>
        <pre><code>Tập trung:     [ Máy duy nhất: App ↔ DBMS ↔ DB ]
Client/Server: [ Client 1..n: App ] ──(Mạng/SQL)──▶ [ Server: DBMS ↔ DB ]
Phân tán:      [ Trạm 1: App/DBMS ↔ DB1 ] ◀──(Đồng bộ)──▶ [ Trạm 2: App/DBMS ↔ DB2 ]</code></pre>
      `
    },
    {
      title: '3. Phân quyền System R, ADMIN vs GRANT OPTION',
      html: `
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Tiêu chí</th><th><code>ADMIN OPTION</code></th><th><code>GRANT OPTION</code></th></tr></thead>
          <tbody>
            <tr><td>Loại đặc quyền</td><td>Đặc quyền <strong>hệ thống</strong> (<code>CREATE TABLE</code>, <code>CREATE VIEW</code>...)</td><td>Đặc quyền <strong>đối tượng</strong> (<code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>...)</td></tr>
            <tr><td>Ví dụ SQL</td><td><code>GRANT CREATE TABLE TO uA WITH ADMIN OPTION;</code></td><td><code>GRANT SELECT, UPDATE ON NV TO uA WITH GRANT OPTION;</code></td></tr>
          </tbody>
        </table></div>
        <pre><code>GRANT privileges ON object TO users | PUBLIC [WITH GRANT OPTION];
REVOKE privileges ON object FROM users {CASCADE};</code></pre>
        <div class="callout warn">
          <strong>Quy tắc vàng System R:</strong> Bắt buộc <strong>sắp xếp lại toàn bộ cạnh theo nhãn thời gian <code>t</code> tăng dần</strong> trước khi thu hồi.
        </div>
        <ul>
          <li><strong>Thu hồi Đệ quy (<code>CASCADE</code>):</strong> Xóa <code>A → B (P)</code>. Xét cạnh ra <code>B → C (P, t_BC)</code>: nếu <code>B</code> <em>không</em> có nguồn <code>X → B</code> nào với <code>t_XB &lt; t_BC</code> → xóa dây chuyền xuống con của <code>C</code>; nếu có <code>t_XB &lt; t_BC</code> → giữ lại.</li>
          <li><strong>Thu hồi Không đệ quy (3 trường hợp chuẩn):</strong> Xóa <code>A → B (P, t_AB)</code>, xét từng cạnh ra <code>B → C (P, t_BC)</code>:
            <ol>
              <li><code>t_BC &lt; t_AB</code>: giữ nguyên <code>B → C</code>, không thêm <code>A → C</code>.</li>
              <li><code>t_BC &gt; t_AB</code>, không có nguồn khác <code>&lt; t_BC</code>: <strong>thay</strong> <code>B → C</code> bằng <code>A → C (P, t_BC)</code>.</li>
              <li><code>t_BC &gt; t_AB</code>, <strong>có thêm</strong> nguồn khác <code>X → B (&lt; t_BC)</code>: <strong>vừa giữ <code>B → C</code> vừa thêm <code>A → C (P, t_BC)</code></strong>.</li>
            </ol>
          </li>
        </ul>
      `
    },
    {
      title: '4. Chủ thể/Đối tượng, DAC phụ thuộc dữ liệu & RBAC',
      html: `
        <ul>
          <li><strong>Chủ thể (Subject):</strong> thực thể chủ động yêu cầu truy nhập (user, tiến trình, ứng dụng). <strong>Đối tượng (Object):</strong> thực thể bị động cần bảo vệ (file, bảng, khung nhìn, hàng, cột, ô).</li>
          <li><strong>DAC phụ thuộc dữ liệu:</strong> (1) <em>Khung nhìn (View)</em> — cấp quyền trên bảng ảo; (2) <em>Sửa đổi truy vấn (Query modification)</em> — DBMS tự chèn điều kiện vào <code>WHERE</code> (nền tảng của Oracle VPD).</li>
          <li><strong>RBAC:</strong> gán quyền vào vai trò (role) thay vì gán trực tiếp user. Quan hệ 4 mô hình: <code>RBAC0</code> (nền tảng) → <code>RBAC1</code> (+ phân cấp) | <code>RBAC2</code> (+ ràng buộc) → <code>RBAC3</code> (tổng hợp).</li>
        </ul>
      `
    }
  ],
  flashcards: [
    { id: 'fc-d1-1', front: '4 lý do cốt lõi phải bảo vệ CSDL?', back: 'Dữ liệu nhạy cảm; tấn công trực tiếp DB lời hơn nghe lén mạng; thường lưu bản rõ dù mã hóa truyền; thiệt hại uy tín & pháp lý.' },
    { id: 'fc-d1-2', front: 'Phân biệt ADMIN OPTION và GRANT OPTION?', back: 'ADMIN OPTION lan truyền đặc quyền HỆ THỐNG (CREATE TABLE...); GRANT OPTION lan truyền đặc quyền ĐỐI TƯỢNG (SELECT, UPDATE...).' },
    { id: 'fc-d1-3', front: 'Điều kiện để giữ cạnh B→C (t_BC) khi thu hồi ĐỆ QUY A→B?', back: 'B phải có nguồn khác X→B cấp cùng quyền đó tại thời điểm t_XB < t_BC.' },
    { id: 'fc-d1-4', front: '3 trường hợp của thu hồi KHÔNG ĐỆ QUY A→B (t_AB) xét B→C (t_BC)?', back: 'TH1 (t_BC < t_AB): giữ B→C. TH2 (t_BC > t_AB, không nguồn khác < t_BC): thay thành A→C. TH3 (có nguồn khác < t_BC): vừa giữ B→C vừa thêm A→C.' },
    { id: 'fc-d1-5', front: 'Phân biệt SQL, PL/SQL, SQL Server và MySQL?', back: 'SQL: ngôn ngữ chuẩn; PL/SQL: mở rộng thủ tục của Oracle; SQL Server: RDBMS của Microsoft (T-SQL); MySQL: RDBMS mã nguồn mở.' },
    { id: 'fc-d1-6', front: 'Hai phương pháp kiểm soát truy nhập phụ thuộc dữ liệu?', back: 'Dựa trên khung nhìn (View-based) và Sửa đổi truy vấn (Query modification — chèn điều kiện vào WHERE).' },
    { id: 'fc-d1-7', front: 'Cấu trúc 4 mức mô hình RBAC0 → RBAC3?', back: 'RBAC0 (nền tảng), RBAC1 (+ phân cấp vai trò), RBAC2 (+ ràng buộc độc lập RBAC1), RBAC3 (hợp nhất cả 3).' },
    { id: 'fc-d1-8', front: 'Vị trí dữ liệu trong 3 cấu hình xử lý CSDL?', back: 'Tập trung: 1 máy; Client/Server: App ở Client, DBMS+DB ở Server; Phân tán: DB trải nhiều trạm có đồng bộ.' }
  ],
  quizzes: [
    {
      id: 'q-d1-01',
      question: 'Trong System R, điều kiện để quyền P trên cạnh B → C (nhãn t_BC) KHÔNG bị xóa khi A thu hồi đệ quy quyền P của B là gì?',
      options: [
        'B vẫn còn nguồn X → B mang quyền P với t_XB < t_BC',
        'B nhận lại quyền P từ bất kỳ nguồn X → B nào có t_XB > t_BC',
        'C đã chuyển tiếp quyền P sang một người dùng D khác trước đó',
        'A đã cấp quyền P cho B kèm tùy chọn WITH ADMIN OPTION trước đó'
      ],
      answer: 0,
      explain: 'Khi thu hồi đệ quy (CASCADE), cạnh B → C tại t_BC chỉ được giữ lại nếu tại thời điểm đó B đã sở hữu nguồn hợp lệ khác t_XB < t_BC.'
    },
    {
      id: 'q-d1-02',
      question: 'Sự khác biệt chính xác giữa WITH ADMIN OPTION và WITH GRANT OPTION là gì?',
      options: [
        'ADMIN OPTION chỉ dùng trong MAC còn GRANT OPTION dùng trong DAC',
        'ADMIN OPTION cho đặc quyền hệ thống còn GRANT OPTION cho đối tượng',
        'ADMIN OPTION cho phép thu hồi đệ quy còn GRANT OPTION không cho phép',
        'ADMIN OPTION áp dụng cho View còn GRANT OPTION chỉ áp dụng cho Table'
      ],
      answer: 1,
      explain: 'WITH ADMIN OPTION lan truyền đặc quyền hệ thống (như CREATE TABLE); WITH GRANT OPTION lan truyền đặc quyền đối tượng (SELECT, INSERT, UPDATE, DELETE).'
    },
    {
      id: 'q-d1-03',
      question: 'Khi A thu hồi KHÔNG ĐỆ QUY quyền P của B (nhãn t_AB), nếu có cạnh B → C (t_BC > t_AB) và B còn nguồn khác X → B (t_XB < t_BC) thì xử lý thế nào?',
      options: [
        'Xóa cạnh B → C và không thêm cạnh mới nào từ A sang C',
        'Giữ nguyên cạnh B → C và bỏ qua việc thêm cạnh từ A sang C',
        'Vừa giữ cạnh B → C vừa thêm cạnh A → C cùng nhãn t_BC',
        'Thay thế cạnh B → C bằng cạnh A → C có nhãn thời gian t_AB'
      ],
      answer: 2,
      explain: 'Theo trường hợp 3 của thu hồi không đệ quy trong System R: vừa giữ cạnh B → C (nhờ nguồn X < t_BC) vừa thêm cạnh A → C giữ nguyên nhãn t_BC.'
    },
    {
      id: 'q-d1-04',
      question: 'Khi A thu hồi KHÔNG ĐỆ QUY quyền P của B (t_AB = 18), cạnh B → D có nhãn t_BD = 16 (t_BD < t_AB) sẽ biến đổi ra sao?',
      options: [
        'Xóa cạnh B → D và thêm cạnh mới A → D với nhãn 16',
        'Xóa đệ quy cả cạnh B → D lẫn các cạnh đi ra từ D',
        'Đổi nhãn cạnh B → D thành 18 rồi giữ nguyên hai đầu mút',
        'Giữ nguyên cạnh B → D và không thêm cạnh mới A → D'
      ],
      answer: 3,
      explain: 'Vì t_BD = 16 < t_AB = 18, B đã cấp cho D trước khi nhận từ A nên quyền trên B → D không bắt nguồn từ A; giữ nguyên B → D.'
    },
    {
      id: 'q-d1-05',
      question: 'Nếu trong câu lệnh GRANT ban đầu không có WITH GRANT OPTION thì câu lệnh REVOKE ... CASCADE sẽ có hành vi nào?',
      options: [
        'Hệ thống báo lỗi khi thực thi lệnh thu hồi',
        'Hệ thống tự động chuyển sang thu hồi không đệ quy',
        'Hệ thống chỉ thu hồi quyền SELECT và giữ quyền khác',
        'Hệ thống âm thầm bỏ qua lệnh mà không thay đổi gì'
      ],
      answer: 0,
      explain: 'Trong System R, nếu câu lệnh GRANT không kèm WITH GRANT OPTION thì REVOKE ... CASCADE sẽ báo lỗi.'
    },
    {
      id: 'q-d1-06',
      question: 'Nhóm lệnh nào thuộc ngôn ngữ điều khiển dữ liệu (DCL) trong SQL?',
      options: [
        'CREATE, ALTER và DROP',
        'GRANT và REVOKE',
        'SELECT, INSERT và UPDATE',
        'COMMIT và ROLLBACK'
      ],
      answer: 1,
      explain: 'SQL chia 3 nhóm cơ bản: DDL (CREATE/ALTER/DROP), DML (SELECT/INSERT/UPDATE/DELETE) và DCL (GRANT/REVOKE).'
    },
    {
      id: 'q-d1-07',
      question: 'Phát biểu nào phân biệt đúng PL/SQL với SQL Server?',
      options: [
        'PL/SQL là RDBMS mã nguồn mở còn SQL Server là ngôn ngữ thủ tục',
        'PL/SQL là ngôn ngữ của Microsoft còn SQL Server thuộc hãng Oracle',
        'PL/SQL là ngôn ngữ thủ tục trên Oracle còn SQL Server là RDBMS Microsoft',
        'PL/SQL chỉ hỗ trợ lệnh DDL còn SQL Server chỉ hỗ trợ lệnh DML'
      ],
      answer: 2,
      explain: 'PL/SQL là ngôn ngữ thủ tục mở rộng SQL của Oracle; SQL Server là hệ quản trị CSDL quan hệ thương mại của Microsoft (dùng T-SQL).'
    },
    {
      id: 'q-d1-08',
      question: 'Trong cấu hình xử lý CSDL Client/Server, thành phần DBMS và bản thân CSDL được đặt ở đâu?',
      options: [
        'Ứng dụng và DBMS đặt ở Client, chỉ tệp CSDL nằm ở Server',
        'DBMS nằm phân tán đều ở mọi Client, còn ứng dụng đặt ở Server',
        'Ứng dụng, DBMS và CSDL đều cài trọn vẹn trên từng máy trạm',
        'Ứng dụng chạy trên máy Client, còn DBMS và CSDL đặt trên Server'
      ],
      answer: 3,
      explain: 'Ở mô hình Client/Server, ứng dụng chạy tại máy trạm Client còn HQTCSDL (DBMS) và CSDL nằm tập trung trên máy chủ Server.'
    },
    {
      id: 'q-d1-09',
      question: 'Tình huống nào dưới đây thuộc nhóm hiểm họa NGẪU NHIÊN đối với CSDL?',
      options: [
        'Lỗi phần mềm DBMS hoặc hỏng ổ đĩa do mất điện đột ngột',
        'Nhân viên hợp pháp cố tình xuất lậu bảng lương để bán ra ngoài',
        'Kẻ tấn công chèn chuỗi SQL độc hại vào ô đăng nhập ứng dụng',
        'Người dùng kết hợp nhiều truy vấn thống kê để suy diễn dữ liệu'
      ],
      answer: 0,
      explain: 'Hiểm họa ngẫu nhiên gồm thiên tai, lỗi phần cứng/phần mềm và sai sót vô ý của con người; các hành vi cố ý thuộc nhóm có chủ ý.'
    },
    {
      id: 'q-d1-10',
      question: 'Vì sao tấn công trực tiếp vào CSDL thường hấp dẫn kẻ tấn công hơn nghe lén đường truyền?',
      options: [
        'Đường truyền mạng luôn chặn hoàn toàn mọi gói tin truy vấn SQL',
        'Dữ liệu thường mã hóa khi truyền nhưng lại lưu bản rõ trong CSDL',
        'CSDL không bao giờ có cơ chế xác thực hay kiểm soát tài khoản',
        'Nghe lén mạng bắt buộc phải cài phần mềm độc hại lên máy chủ'
      ],
      answer: 1,
      explain: 'Một trong 4 lý do bảo vệ CSDL là dữ liệu hay được mã hóa trên đường truyền nhưng lại lưu bản rõ trong DB, đồng thời tập trung khối lượng lớn thông tin nhạy cảm.'
    },
    {
      id: 'q-d1-11',
      question: 'Trong ma trận truy nhập (ACM), danh sách quyền đọc theo từng CỘT (gắn với đối tượng) được gọi là gì?',
      options: [
        'Danh sách năng lực (Capability List)',
        'Nhãn an toàn đa mức (Security Label)',
        'Danh sách kiểm soát truy nhập (ACL)',
        'Khung nhìn dữ liệu (Virtual View)'
      ],
      answer: 2,
      explain: 'Trong ma trận truy nhập ACM: đọc theo hàng (theo chủ thể) là Capabilities; đọc theo cột (theo đối tượng) là ACL (Access Control List).'
    },
    {
      id: 'q-d1-12',
      question: 'Cơ chế kiểm soát truy nhập bằng "Sửa đổi truy vấn" (Query modification) hoạt động theo nguyên tắc nào?',
      options: [
        'Tạo bản sao riêng của bảng gốc cho từng tài khoản người dùng',
        'Mã hóa toàn bộ cột nhạy cảm rồi yêu cầu người dùng nhập khóa',
        'Từ chối mọi câu lệnh SELECT nếu không gọi thông qua thủ tục',
        'Tự động bổ sung điều kiện lọc vào mệnh đề WHERE của truy vấn'
      ],
      answer: 3,
      explain: 'Query modification tự động chèn thêm biểu thức điều kiện vào mệnh đề WHERE khớp với quyền người dùng trước khi thực thi.'
    },
    {
      id: 'q-d1-13',
      question: 'Trong họ mô hình RBAC, mô hình nào bổ sung thành phần "ràng buộc" (constraints) trực tiếp lên nền tảng RBAC0?',
      options: [
        'Mô hình RBAC2',
        'Mô hình RBAC1',
        'Mô hình RBAC0',
        'Mô hình DAC-R'
      ],
      answer: 0,
      explain: 'RBAC1 bổ sung phân cấp vai trò lên RBAC0; RBAC2 bổ sung các ràng buộc lên RBAC0 (độc lập với RBAC1); RBAC3 hợp nhất cả 3.'
    },
    {
      id: 'q-d1-14',
      question: 'Cho chuỗi cấp quyền: B→C (S,I,U; t=13), E→C (S,D; t=20), C→D (S,D; t=25), D→H (S,D; t=30). Khi E thu hồi ĐỆ QUY (S, D) của C thì D còn quyền gì?',
      options: [
        'D mất sạch cả hai quyền S và D',
        'D chỉ còn quyền S, bị mất quyền D',
        'D chỉ còn quyền D, bị mất quyền S',
        'D vẫn giữ nguyên cả hai quyền S và D'
      ],
      answer: 1,
      explain: 'C đã nhận S từ B ở t=13 < 25 nên quyền S trên C→D (t=25) và D→H (t=30) được giữ lại; quyền D chỉ đến từ E(20) nên bị thu hồi dây chuyền.'
    },
    {
      id: 'q-d1-15',
      question: 'Trong bài toán System R: B→F (S,I; t=25), F→H (S,I; t=30), C→F (S,U; t=33), F→G (S,I,U; t=35). Khi B thu hồi ĐỆ QUY (S, I) của F thì H và G còn quyền gì?',
      options: [
        'H còn quyền S từ F(30); G còn quyền S và U từ F(35)',
        'H còn quyền I từ F(30); G chỉ còn quyền U từ F(35)',
        'H mất hết quyền; G còn quyền S và U từ F(35)',
        'Cả H và G đều mất toàn bộ quyền do F bị thu hồi'
      ],
      answer: 2,
      explain: 'Vì 30 < 33 nên tại t=30, F chưa nhận S từ C → H mất hết quyền. Tại t=35 > 33, F đã có S và U từ C → G mất I nhưng còn (S, U).'
    },
    {
      id: 'q-d1-16',
      question: 'Trong bài toán System R: M→N (S,I,D; t=11), M→L (S,I,U; t=13), N→F (S,I; t=25), F→H (S,I; t=30), L→F (S,U; t=33). Nếu N thu hồi KHÔNG ĐỆ QUY (S, I) của F thì cạnh tới H thay đổi thế nào?',
      options: [
        'Xóa cạnh F → H khiến H mất cả hai quyền S và I',
        'Giữ nguyên cạnh F → H (30, S) và thêm N → H (30, I)',
        'Giữ nguyên F → H (30, S, I) do L đã cấp S cho F',
        'Thay cạnh F → H (30, S, I) bằng N → H (30, S, I)'
      ],
      answer: 3,
      explain: 'Tại t=30, F chưa nhận quyền S từ L (vì L→F xảy ra tại t=33 > 30), nên cả S và I trên F→H đều có nguồn duy nhất từ N(25) → thay bằng N→H (30, S, I).'
    },
    {
      id: 'q-d1-17',
      question: 'Khi x thực hiện lệnh REVOKE quyền của y nhưng trước đó x chưa từng gán quyền cho y thì System R xử lý ra sao?',
      options: [
        'Lệnh thu hồi bị bỏ qua và đồ thị không thay đổi',
        'Hệ thống thu hồi toàn bộ quyền y nhận từ người khác',
        'Hệ thống tự động xóa tài khoản y khỏi bảng quyền',
        'Hệ thống chuyển quyền của y về lại cho chủ sở hữu'
      ],
      answer: 0,
      explain: 'Theo quy tắc System R, nếu x thu hồi quyền của y mà x chưa từng gán quyền đó cho y thì lệnh bị bỏ qua.'
    },
    {
      id: 'q-d1-18',
      question: 'Để một người dùng tạo được khung nhìn (VIEW) từ bảng cơ sở trong hệ thống DAC, người dùng cần tối thiểu những quyền nào?',
      options: [
        'Chỉ cần quyền CREATE VIEW, không cần quyền trên bảng cơ sở',
        'Quyền CREATE VIEW và ít nhất quyền SELECT trên bảng cơ sở',
        'Quyền quản trị DBA và toàn bộ quyền DDL trên bảng cơ sở',
        'Quyền UPDATE cùng quyền DELETE trên mọi cột của bảng gốc'
      ],
      answer: 1,
      explain: 'Để tạo View, user cần quyền CREATE VIEW và tối thiểu quyền SELECT trên bảng cơ sở; quyền trên View không vượt quá quyền trên bảng gốc.'
    },
    {
      id: 'q-d1-19',
      question: 'Ưu điểm nổi bật của mô hình RBAC khi triển khai cho tổ chức có hàng nghìn người dùng và đối tượng là gì?',
      options: [
        'Loại bỏ hoàn toàn nhu cầu xác thực mật khẩu khi đăng nhập DB',
        'Tự động mã hóa toàn bộ dữ liệu bảng thành bản mã không đọc được',
        'Giảm độ phức tạp quản trị nhờ gán quyền qua vai trò trung gian',
        'Thay thế hoàn toàn cơ chế sao lưu và phục hồi giao dịch CSDL'
      ],
      answer: 2,
      explain: 'RBAC tách rời người dùng và quyền hạn thông qua vai trò (role), giúp quản trị đơn giản hơn nhiều khi nhân sự thay đổi vị trí.'
    },
    {
      id: 'q-d1-20',
      question: 'Trong bảng cấp quyền System R, thao tác bắt buộc phải làm đầu tiên để tránh sai sót khi thu hồi quyền là gì?',
      options: [
        'Gộp tất cả các cạnh không có WITH GRANT OPTION thành một nút',
        'Xóa ngay tất cả các nút lá không có cạnh đi ra khỏi đồ thị',
        'Đổi mọi nhãn thời gian về cùng một giá trị xuất phát bằng 0',
        'Sắp xếp lại toàn bộ các cạnh cấp quyền theo nhãn thời gian tăng dần'
      ],
      answer: 3,
      explain: 'Đề thi thường cố tình đảo thứ tự các dòng trong bảng; phải sắp xếp theo nhãn thời gian t tăng dần trước khi xét thu hồi.'
    },
    {
      id: 'q-d1-21',
      question: 'Nhóm mô hình nào dưới đây đều thuộc mô hình kiểm soát truy nhập TÙY Ý (Discretionary)?',
      options: [
        'Ma trận truy nhập (ACM), Take-Grant, Action-Entity',
        'Bell-Lapadula, Biba, SeaView và Dion',
        'Bell-Lapadula, Ma trận truy nhập và Oracle OLS',
        'Integrity Lock, Kernelized và Replicated'
      ],
      answer: 0,
      explain: 'Các mô hình tùy ý gồm ACM, Take-Grant, Action-Entity; còn Bell-Lapadula, Biba, SeaView, Dion là mô hình bắt buộc.'
    },
    {
      id: 'q-d1-22',
      question: 'Cho B→C (S,U,D; t=15), C→D (S,D; t=16), E→C (S,I,U; t=18), C→G (S,I; t=20). Khi B thu hồi KHÔNG ĐỆ QUY (S,U,D) của C, kết quả ở G là gì?',
      options: [
        'G chỉ còn quyền I từ C(20), bị mất hoàn toàn quyền S',
        'G giữ (S,I) từ C(20) và nhận thêm cạnh B → G (20, S)',
        'G mất cạnh C → G (20, S) và chỉ nhận B → G (20, S)',
        'G mất sạch cả hai quyền S và I do B là chủ sở hữu bảng'
      ],
      answer: 1,
      explain: 'Tại t=20, C có thêm nguồn E→C (t=18 < 20) cấp quyền S → theo TH3 thu hồi không đệ quy, vừa giữ C→G (20, S) vừa thêm B→G (20, S); quyền I giữ nguyên từ C(20).'
    }
  ],
  oral: [
    {
      id: 'or-d1-1',
      question: 'Tại sao phải bảo vệ CSDL và có những nhóm hiểm họa nào?',
      answer: '<ul><li><strong>4 lý do:</strong> dữ liệu nhạy cảm; tấn công DB lời hơn nghe lén mạng; thường lưu bản rõ dù mã hóa truyền; ảnh hưởng uy tín và pháp lý.</li><li><strong>2 nhóm hiểm họa:</strong> <em>Ngẫu nhiên</em> (thiên tai, lỗi HW/SW, sai sót vô ý) và <em>Có chủ ý</em> (lạm quyền hợp pháp, tấn công trong/ngoài, leo thang đặc quyền, SQLi, suy diễn).</li></ul>'
    },
    {
      id: 'or-d1-2',
      question: 'Phân biệt 6 khái niệm: Database, DBMS, SQL, PL/SQL, SQL Server, MySQL?',
      answer: '<p><strong>Database:</strong> tập dữ liệu tổ chức lâu dài. <strong>DBMS:</strong> phần mềm quản trị & bảo vệ CSDL. <strong>SQL:</strong> ngôn ngữ truy vấn chuẩn (DDL/DML/DCL). <strong>PL/SQL:</strong> mở rộng thủ tục của Oracle. <strong>SQL Server:</strong> RDBMS thương mại của Microsoft (T-SQL). <strong>MySQL:</strong> RDBMS mã nguồn mở phổ biến.</p>'
    },
    {
      id: 'or-d1-3',
      question: 'Trình bày 3 cấu hình xử lý CSDL và vị trí đặt dữ liệu ở mỗi mô hình?',
      answer: '<p><strong>Tập trung:</strong> App + DBMS + DB trên 1 máy. <strong>Client/Server:</strong> App ở máy trạm Client, DBMS + DB đặt tập trung ở máy chủ Server. <strong>Phân tán:</strong> DB phân tán trên nhiều trạm địa lý kết nối mạng, đồng bộ thành một CSDL thống nhất.</p>'
    },
    {
      id: 'or-d1-4',
      question: 'So sánh thu hồi quyền đệ quy và thu hồi quyền không đệ quy trong System R?',
      answer: '<p><strong>Đệ quy (CASCADE):</strong> xóa A→B và xóa dây chuyền các cạnh ra B→C nếu B không có nguồn khác có nhãn <code>&lt; t_BC</code>. <strong>Không đệ quy:</strong> không cắt quyền của người nhận sau B; với B→C (<code>t_BC &gt; t_AB</code>) thì thay bằng A→C (nếu không có nguồn khác), hoặc vừa giữ B→C vừa thêm A→C (nếu có nguồn khác <code>&lt; t_BC</code>); nếu <code>t_BC &lt; t_AB</code> thì giữ nguyên B→C.</p>'
    },
    {
      id: 'or-d1-5',
      question: 'Phân biệt ADMIN OPTION và GRANT OPTION kèm câu lệnh SQL minh họa?',
      answer: '<p><code>ADMIN OPTION</code> lan truyền đặc quyền <strong>hệ thống</strong> (<code>GRANT CREATE TABLE TO userA WITH ADMIN OPTION;</code>). <code>GRANT OPTION</code> lan truyền đặc quyền <strong>đối tượng</strong> (<code>GRANT SELECT, UPDATE ON NhanVien TO userA WITH GRANT OPTION;</code>).</p>'
    }
  ],
  labs: [
    {
      id: 'lab-d1-1',
      title: 'System R — Thu hồi Đệ quy (CASCADE)',
      promptHtml: `
        <p>Cho bảng dãy lệnh gán quyền trong mô hình System R:</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Người dùng</th><th>Câu lệnh</th><th class="center">t</th></tr></thead>
          <tbody>
            <tr><td>B</td><td>Grant S, I, D to A with grant option</td><td class="center">12</td></tr>
            <tr><td>B</td><td>Grant S, I, U to C with grant option</td><td class="center">13</td></tr>
            <tr><td>A</td><td>Grant S, I, D to E with grant option</td><td class="center">14</td></tr>
            <tr><td>E</td><td>Grant S, D to C with grant option</td><td class="center">20</td></tr>
            <tr><td>C</td><td>Grant S, D to D with grant option</td><td class="center">25</td></tr>
            <tr><td>C</td><td>Grant I to G with grant option</td><td class="center">17</td></tr>
            <tr><td>D</td><td>Grant S, D to H with grant option</td><td class="center">30</td></tr>
            <tr><td>H</td><td>Grant S, D to G without grant option</td><td class="center">33</td></tr>
          </tbody>
        </table></div>
        <p><strong>Yêu cầu tự luận:</strong></p>
        <ol>
          <li>Sắp xếp lại danh sách các cạnh theo nhãn thời gian <code>t</code> tăng dần.</li>
          <li>Trình bày kết quả sau khi <strong>E thu hồi đệ quy (CASCADE) của C cả hai quyền Select (S) và Delete (D)</strong>: giải thích rõ quyền nào bị mất, quyền nào được giữ lại và liệt kê quyền cuối cùng của các nút <code>C, D, H, G</code>.</li>
        </ol>
      `,
      hints: [
        'Chú ý dòng C → G (t=17) đứng dưới C → D (t=25) trong đề — cần sắp xếp đúng thứ tự 12, 13, 14, 17, 20, 25, 30, 33.',
        'Kiểm tra xem C có nhận quyền S từ nguồn nào khác trước thời điểm t=25 không (xem cạnh B → C tại t=13).',
        'Quyền D chỉ đến từ E(20) nên bị xóa dây chuyền toàn bộ ở C, D, H, G; còn quyền S được bảo toàn nhờ B → C (t=13 < 25).'
      ],
      rubric: [
        { id: 'r1', label: 'Sắp xếp thứ tự thời gian tăng dần (nhận diện t=17 đứng trước t=20, 25)', weight: 2, required: true, matchAll: [['12', 't=12'], ['13', 't=13'], ['17', 't=17'], ['20', 't=20'], ['25', 't=25'], ['30', 't=30'], ['33', 't=33']] },
        { id: 'r2', label: 'Xóa cạnh E → C (S, D) và chỉ ra quyền D bị thu hồi dây chuyền ở C, D, H, G', weight: 3, required: true, matchAll: [['e->c', 'e -> c', 'e den c', 'e toi c'], ['quyen d', 'mat d', 'xoa d', 'thu hoi d', 'd bi thu hoi', 'd bi xoa']] },
        { id: 'r3', label: 'Giải thích đúng quyền S được giữ lại vì C đã nhận S từ B ở t=13 < 25', weight: 3, required: true, matchAll: [['13 < 25', '13<25', 't=13', 'b->c', 'b -> c'], ['giu', 'con s', 'bao toan']] },
        { id: 'r4', label: 'Nêu đầy đủ quyền cuối cùng của C (S,I,U), D (S), H (S), G (I từ C và S từ H)', weight: 2, required: true, matchAll: [['c:', 'nut c', 'c con'], ['d:', 'nut d', 'd con'], ['h:', 'nut h', 'h con'], ['g:', 'nut g', 'g con']] }
      ],
      sampleAnswer: `1. Sắp xếp các cạnh theo thứ tự thời gian t tăng dần:
- t=12: B -> A (S, I, D) [WGO]
- t=13: B -> C (S, I, U) [WGO]
- t=14: A -> E (S, I, D) [WGO]
- t=17: C -> G (I) [WGO]
- t=20: E -> C (S, D) [WGO]
- t=25: C -> D (S, D) [WGO]
- t=30: D -> H (S, D) [WGO]
- t=33: H -> G (S, D) [without GO]

2. Sau khi E thu hồi đệ quy (CASCADE) quyền (S, D) của C:
- Xóa cạnh E -> C (S, D, t=20).
- Với quyền D: C chỉ nhận D từ E(20), không có nguồn nào khác nên quyền D bị thu hồi dây chuyền hoàn toàn ở C, D, H, G (xóa D trên C -> D, D -> H, H -> G).
- Với quyền S: C đã nhận S từ B qua cạnh B -> C ở t=13 < 25. Do có nguồn độc lập sớm hơn t=25 nên quyền S trên C -> D (25), D -> H (30), H -> G (33) đều được giữ lại.

3. Kết quả quyền cuối cùng:
- C: còn (S, I, U) từ B(13).
- D: còn (S) từ C(25).
- H: còn (S) từ D(30).
- G: còn (I) từ C(17) và (S) từ H(33).
- A giữ (S, I, D) từ B(12); E giữ (S, I, D) từ A(14).`,
      solutionHtml: `<p><strong>Cốt lõi:</strong> Xóa <code>E → C (20, S, D)</code>. Quyền <code>D</code> mất hoàn toàn ở <code>C, D, H, G</code>. Quyền <code>S</code> vẫn giữ trên <code>C → D (25)</code>, <code>D → H (30)</code>, <code>H → G (33)</code> nhờ nguồn <code>B → C (13 &lt; 25)</code>. Cuối cùng: <code>C(S,I,U)</code>, <code>D(S)</code>, <code>H(S)</code>, <code>G(I từ C17; S từ H33)</code>.</p>`
    },
    {
      id: 'lab-d1-2',
      title: 'System R — Thu hồi Không đệ quy (Đủ 3 TH)',
      promptHtml: `
        <p>Cho bảng gán quyền System R:</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Người dùng</th><th>Câu lệnh</th><th class="center">t</th></tr></thead>
          <tbody>
            <tr><td>B</td><td>Grant S, I, U to A with grant option</td><td class="center">10</td></tr>
            <tr><td>B</td><td>Grant S, U, D to C with grant option</td><td class="center">15</td></tr>
            <tr><td>A</td><td>Grant S, I, U to E with grant option</td><td class="center">12</td></tr>
            <tr><td>E</td><td>Grant S, I, U to C with grant option</td><td class="center">18</td></tr>
            <tr><td>C</td><td>Grant S, D to D with grant option</td><td class="center">16</td></tr>
            <tr><td>C</td><td>Grant S, I to G with grant option</td><td class="center">20</td></tr>
            <tr><td>D</td><td>Grant S to H without grant option</td><td class="center">21</td></tr>
          </tbody>
        </table></div>
        <p><strong>Yêu cầu tự luận:</strong> Trình bày biến đổi đồ thị và giải thích khi <strong>E thu hồi không đệ quy của C cả 3 quyền Select (S), Insert (I), Update (U)</strong> (áp dụng đủ 3 trường hợp chuẩn Slide Ch2.1).</p>
      `,
      hints: [
        'Xóa cạnh E → C (18, S, I, U). C vẫn còn (S, U, D) từ B(15).',
        'Xét C → D (16, S, D): vì 16 < 18 (TH1) nên giữ nguyên C → D và D → H.',
        'Xét C → G (20, S, I): với I chỉ có nguồn E(18) → thay thành E → G (20, I) [TH2]; với S có thêm nguồn B(15 < 20) → vừa giữ C → G (20, S) vừa thêm E → G (20, S) [TH3].'
      ],
      rubric: [
        { id: 'r1', label: 'Xóa cạnh E → C (18, S, I, U) và xác định C còn (S, U, D) từ B(15)', weight: 2, required: true, matchAll: [['e->c', 'e -> c'], ['b->c', 'b(15)', 'tu b']] },
        { id: 'r2', label: 'Xử lý đúng TH1: C → D (16) có 16 < 18 nên giữ nguyên C → D và D → H', weight: 2, required: true, matchAll: [['16 < 18', '16<18'], ['giu nguyen', 'giu c->d', 'giu c -> d']] },
        { id: 'r3', label: 'Xử lý đúng TH2 cho quyền I: bỏ I trên C → G, thêm E → G (20, I)', weight: 3, required: true, matchAll: [['e->g', 'e -> g'], ['20', 't=20'], ['quyen i', '(s, i)', '(i)', 's, i']] },
        { id: 'r4', label: 'Xử lý đúng TH3 cho quyền S: vừa giữ C → G (20, S) vừa thêm E → G (20, S)', weight: 3, required: true, matchAll: [['c->g', 'c -> g'], ['e->g', 'e -> g'], ['vua giu', 'giu', 'them']] }
      ],
      sampleAnswer: `1. Thứ tự thời gian tăng dần:
B -> A (10, SIU), A -> E (12, SIU), B -> C (15, SUD), C -> D (16, SD), E -> C (18, SIU), C -> G (20, SI), D -> H (21, S).

2. Khi E thu hồi không đệ quy (S, I, U) của C:
- Xóa cạnh E -> C (18, S, I, U). Nút C còn quyền (S, U, D) từ B(15).
- Xét cạnh C -> D (16, S, D): vì 16 < 18 (TH1: cấp trước khi E cấp cho C) nên giữ nguyên C -> D (16, S, D) và D -> H (21, S), không thêm cạnh từ E.
- Xét cạnh C -> G (20, S, I):
  + Quyền I: vì 20 > 18 và C chỉ nhận I từ E(18) (TH2) nên bỏ I trên C -> G, thay bằng E -> G (20, I).
  + Quyền S: vì 20 > 18 và C có thêm nguồn khác B -> C (15 < 20) (TH3) nên vừa giữ C -> G (20, S) vừa thêm E -> G (20, S).

3. Kết quả cuối:
- C còn (S, U, D) từ B(15); D giữ (S, D) từ C(16); H giữ (S) từ D(21).
- G nhận (S) từ C(20) và nhận (S, I) từ E(20).`,
      solutionHtml: `<p><strong>Kết quả chuẩn (Slide Ch2.1 tr.41):</strong> <code>C</code> còn <code>(S,U,D)</code> từ <code>B(15)</code>; <code>C→D(16,SD)</code> và <code>D→H(21,S)</code> giữ nguyên do <code>16 &lt; 18</code>; <code>G</code> vừa giữ <code>C→G(20,S)</code> vừa thêm <code>E→G(20,S,I)</code>.</p>`
    },
    {
      id: 'lab-d1-3',
      title: 'System R — Nhãn thời gian đảo (Thu hồi Không đệ quy)',
      promptHtml: `
        <p>Cho bảng gán quyền System R (lưu ý thứ tự thời gian bị đảo ở dòng <code>F → H</code>):</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Người dùng</th><th>Câu lệnh</th><th class="center">t</th></tr></thead>
          <tbody>
            <tr><td>M</td><td>Grant S, I, D to N with grant option</td><td class="center">11</td></tr>
            <tr><td>M</td><td>Grant S, I, U to L with grant option</td><td class="center">13</td></tr>
            <tr><td>N</td><td>Grant I, U to G with grant option</td><td class="center">16</td></tr>
            <tr><td>N</td><td>Grant S, I to F with grant option</td><td class="center">25</td></tr>
            <tr><td>G</td><td>Grant I to E without grant option</td><td class="center">20</td></tr>
            <tr><td>L</td><td>Grant S, U to F with grant option</td><td class="center">33</td></tr>
            <tr><td>F</td><td>Grant I, U to P with grant option</td><td class="center">36</td></tr>
            <tr><td>F</td><td>Grant S, I to H without grant option</td><td class="center">30</td></tr>
            <tr><td>F</td><td>Grant U to G without grant option</td><td class="center">41</td></tr>
            <tr><td>P</td><td>Grant I to K without grant option</td><td class="center">39</td></tr>
          </tbody>
        </table></div>
        <p><strong>Yêu cầu tự luận:</strong> Thực hiện <strong>N thu hồi không đệ quy của F hai quyền Select (S) và Insert (I)</strong>. Nêu rõ thay đổi tại từng nút <code>F, H, P, K, G</code>.</p>
      `,
      hints: [
        'Sắp xếp t tăng dần: 11, 13, 16, 20, 25, 30, 33, 36, 39, 41.',
        'Tại t=30 (F → H), F chưa nhận S từ L (t=33) nên cả S và I của H đều chuyển nguồn sang N → H (30, S, I).',
        'Tại t=36 (F → P): chỉ quyền I chuyển thành N → P (36, I), còn quyền U giữ nguyên F → P (36, U). Nút K vẫn giữ quyền I từ P(39).'
      ],
      rubric: [
        { id: 'r1', label: 'Xóa cạnh N → F (25, S, I); F còn (S, U) từ L(33)', weight: 2, required: true, matchAll: [['n->f', 'n -> f'], ['l(33)', 'l->f', 'l -> f']] },
        { id: 'r2', label: 'Xử lý đúng nút H: vì 30 < 33 nên thay bằng N → H (30, S, I)', weight: 3, required: true, matchAll: [['30 < 33', '30<33'], ['n->h', 'n -> h']] },
        { id: 'r3', label: 'Xử lý đúng nút P: tách thành N → P (36, I) và giữ F → P (36, U)', weight: 3, required: true, matchAll: [['n->p', 'n -> p'], ['f->p', 'f -> p']] },
        { id: 'r4', label: 'Xác nhận K giữ I từ P(39) và G giữ U từ F(41)', weight: 2, required: true, matchAll: [['p->k', 'p -> k', 'k giu', 'k van'], ['f->g', 'f -> g', 'g giu', 'g van']] }
      ],
      sampleAnswer: `1. Sắp xếp thời gian tăng dần:
11: M->N(SID), 13: M->L(SIU), 16: N->G(IU), 20: G->E(I), 25: N->F(SI), 30: F->H(SI), 33: L->F(SU), 36: F->P(IU), 39: P->K(I), 41: F->G(U).

2. Khi N thu hồi không đệ quy (S, I) của F:
- Xóa cạnh N -> F (25, S, I).
- Nút F: mất I, chỉ còn (S, U) từ L -> F (t=33).
- Nút H: cạnh F -> H (30, S, I) xảy ra tại 30 < 33 (trước khi F nhận S từ L) nên N thay F: thay bằng N -> H (30, S, I) [without GO]. H vẫn giữ đủ (S, I).
- Nút P: cạnh F -> P (36, I, U) tách thành:
  + Quyền I chỉ đến từ N(25) -> thêm N -> P (36, I) [WGO].
  + Quyền U đến từ L(33) không bị thu hồi -> giữ F -> P (36, U) [WGO].
- Nút K: giữ nguyên P -> K (39, I) vì P vẫn còn I [WGO] từ N(36).
- Nút G: giữ nguyên F -> G (41, U) từ L(33), N -> G (16) và G -> E (20).`,
      solutionHtml: `<p><strong>Kết quả chuẩn:</strong> Xóa <code>N→F(25,SI)</code>; <code>F</code> còn <code>(S,U)</code> từ <code>L(33)</code>; thay <code>F→H</code> thành <code>N→H(30,SI)</code> vì <code>30 &lt; 33</code>; tách <code>F→P</code> thành <code>N→P(36,I)</code> + giữ <code>F→P(36,U)</code>; <code>K</code> và <code>G</code> giữ nguyên quyền.</p>`
    }
  ],
  checklist: [
    'Phân biệt trọn vẹn 6 thuật ngữ: Database, DBMS, SQL, PL/SQL, SQL Server, MySQL',
    'Vẽ lại được 3 cấu hình xử lý CSDL (Tập trung, Client/Server, Phân tán) và sơ đồ RBAC0–3',
    'Phân biệt rành mạch ADMIN OPTION vs GRANT OPTION kèm cú pháp SQL',
    'Thành thạo quy trình sắp xếp timestamp và cả thu hồi đệ quy lẫn 3 trường hợp không đệ quy trong System R'
  ]
};
