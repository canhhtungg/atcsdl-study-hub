export const day3 = {
  day: 3,
  title: 'Bell-Lapadula, Integrity Lock & DBMS',
  shortTitle: 'BLP & Integrity Lock',
  focus: 'Mô hình vs Chính sách, MAC vs DAC, MLS & Bell-Lapadula, Kiến trúc Integrity Lock (khóa hàng vs cột), DBMS vs OS, Woods Hole, 3 cơ chế an toàn, SQLi và Oracle.',
  theory: [
    {
      title: '1. Mô hình vs Chính sách, MAC vs DAC & MLS',
      html: `
        <ul>
          <li><strong>Mô hình an toàn (Security Model):</strong> mức khái niệm, xây dựng <em>đầu tiên</em>, tập trung vào Chủ thể & Đối tượng (Tùy ý: ACM, Take-Grant; Bắt buộc: Bell-Lapadula, Biba, SeaView, Dion).</li>
          <li><strong>Chính sách an toàn (Security Policy):</strong> quy tắc quản lý về CIA, xây dựng <em>từ</em> mô hình an toàn.</li>
          <li><strong>MLS (Multi-level Security):</strong> gắn nhãn mức bảo mật <code>U &lt; C &lt; S &lt; TS</code>. Trong MAC và DAC, <strong>chỉ MAC</strong> dùng cho MLS. <strong>Đa thể hiện (Polyinstantiation):</strong> cho phép nhiều bản ghi cùng PK khác nhãn để tránh kênh ngầm.</li>
        </ul>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Tiêu chí</th><th>MAC (Bắt buộc)</th><th>DAC (Tùy ý)</th></tr></thead>
          <tbody>
            <tr><td>Căn cứ</td><td>Nhãn an toàn (<code>U &lt; C &lt; S &lt; TS</code>)</td><td>Định danh & quyền sở hữu (ACM)</td></tr>
            <tr><td>Trao / thu hồi</td><td>Chỉ nhân viên an toàn trung tâm</td><td>Chủ sở hữu / user có <code>GRANT/ADMIN OPTION</code></td></tr>
            <tr><td>Hệ thống MLS</td><td><strong>Có</strong> (Bell-Lapadula)</td><td>Không</td></tr>
            <tr><td>Ví dụ DBMS</td><td>Oracle (OLS), DB2, Sybase Secure</td><td>MySQL, SQL Server, MS Access, Oracle</td></tr>
          </tbody>
        </table></div>
      `
    },
    {
      title: '2. Mô hình Bell-Lapadula (BLP — Bảo vệ tính Bí mật)',
      html: `
        <ul>
          <li><strong>Simple Security (<code>Not Read Up</code>):</strong> Đọc (<code>R</code>) khi <code>Clear(S) ≥ Class(O)</code>.</li>
          <li><strong><code>*</code>-Property (<code>Not Write Down</code>):</strong> Ghi (<code>W</code>) khi <code>Clear(S) ≤ Class(O)</code>.</li>
          <li><strong>Nhược điểm:</strong> mô hình tĩnh, chỉ bảo vệ <em>bí mật</em> (chưa xử lý toàn vẹn như Biba), chưa rõ cách tạo/xóa chủ thể hoặc đổi nhãn động.</li>
        </ul>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Quan hệ nhãn</th><th class="center">Quyền của chủ thể S lên đối tượng O</th></tr></thead>
          <tbody>
            <tr><td><code>Clear(S) &gt; Class(O)</code></td><td class="center"><strong>Chỉ Đọc (<code>R</code>)</strong></td></tr>
            <tr><td><code>Clear(S) = Class(O)</code></td><td class="center"><strong>Đọc &amp; Ghi (<code>R, W</code>)</strong></td></tr>
            <tr><td><code>Clear(S) &lt; Class(O)</code></td><td class="center"><strong>Chỉ Ghi (<code>W</code>)</strong></td></tr>
          </tbody>
        </table></div>
      `
    },
    {
      title: '3. Kiến trúc Integrity Lock (Khóa toàn vẹn)',
      html: `
        <p>Đề xuất bởi <code>[AF83]</code>, áp dụng trong <strong>TRUDATA</strong> và mẫu thử <strong>Mitre</strong>.</p>
        <pre><code>[User mức cao]  ↔ [Giao diện không tin cậy] ↘
                                             ↔ [Bộ lọc tin cậy (TFE)]
[User mức thấp] ↔ [Giao diện không tin cậy] ↗    └─ Mật mã: Gắn tem | Kiểm tra tem (giữ khóa K)
                                                    ↓ Lưu trữ         ↑ Phản hồi
                                             [DBMS không tin cậy] ↔ [CSDL: Dữ liệu + Nhãn + Tem]</code></pre>
        <ul>
          <li><strong>Gắn tem:</strong> <code>Tem = E_K(Dữ liệu + Nhãn an toàn của dữ liệu)</code> (hoặc mã hóa <code>Checksum</code>). <strong>Chỉ TFE biết khóa bí mật <code>K</code>.</strong></li>
          <li><strong>Kiểm tra toàn vẹn:</strong> Khi truy xuất, TFE giải mã/tính lại tem từ <code>(Dữ liệu, Nhãn)</code> nhận được và đối chiếu; sai lệch → phát hiện sửa đổi/tráo tem → từ chối.</li>
        </ul>
        <div class="callout warn">
          <strong>Bẫy phòng thi cực lớn:</strong> Đọc kỹ đề yêu cầu mỗi khóa dùng cho <strong>1 CỘT</strong> (<code>K1..K4</code>) hay <strong>1 HÀNG</strong> (<code>k0..k3</code>), và khi phân quyền BLP phải ghi đủ cả <strong>Đọc (<code>R</code>)</strong> lẫn <strong>Ghi (<code>W</code>)</strong>.
        </div>
      `
    },
    {
      title: '4. DBMS vs OS, Kiến trúc an toàn, 3 cơ chế, SQLi & Oracle',
      html: `
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Tiêu chí</th><th>Hệ điều hành (OS)</th><th>Hệ quản trị CSDL (DBMS)</th></tr></thead>
          <tbody>
            <tr><td>1. Độ chi tiết</td><td>Thô: tệp, thư mục, thiết bị</td><td>Mịn: bảng, hàng, cột/field, ô</td></tr>
            <tr><td>2. Tương quan ngữ nghĩa</td><td>Không có</td><td>Theo Data, Time, Context, History</td></tr>
            <tr><td>3. Siêu dữ liệu</td><td>Không có</td><td>Có Metadata mô tả lược đồ</td></tr>
            <tr><td>4. Loại đối tượng</td><td>Vật lý (file, memory, process)</td><td>Logic (table, view, index, row)</td></tr>
            <tr><td>5. Chế độ truy nhập</td><td><code>Read, Write, Execute</code></td><td>Thống kê, quản trị, <code>SELECT/INSERT/UPDATE/DELETE</code></td></tr>
            <tr><td>6. Động / Tĩnh</td><td>Tĩnh, ứng thực thể thật</td><td>Gồm cả đối tượng động (<code>View</code>, kết quả query)</td></tr>
          </tbody>
        </table></div>
        <ul>
          <li><strong>Trusted Subject vs Woods Hole:</strong> <em>Trusted Subject</em> dùng Trusted DBMS trên Trusted OS (Oracle, Sybase). <em>Woods Hole</em> dùng Untrusted DBMS + TFE làm TCB với 3 nhánh: <strong>Integrity Lock</strong> (tem mật mã), <strong>Kernelized</strong> (Trusted OS; <em>Phân tách</em> & <em>Khôi phục</em>), <strong>Replicated</strong> (nhân bản DB thấp sang cao, đắt, mẫu thử NRL).</li>
          <li><strong>3 cơ chế chung trong DBMS:</strong> <em>Xác thực</em> (3 mức: OS, DBMS, bên thứ 3) · <em>Ủy quyền</em> · <em>Kiểm toán</em> (2 giai đoạn: ghi nhật ký & báo cáo).</li>
          <li><strong>SQL Injection:</strong> chèn mã SQL qua input chưa lọc (<code>' OR '1'='1</code>, <code>admin' --</code>) → phòng bằng Prepared Statement, lọc ký tự, đặc quyền tối thiểu, mã hóa, ẩn lỗi DB.</li>
          <li><strong>5 cơ chế Oracle:</strong> <code>VPD</code> (mức hàng / sửa đổi truy vấn) · <code>OLS</code> (nhãn MAC) · <code>FGA</code> (kiểm toán mịn) · <code>OAS</code> (mã hóa/xác thực) · <code>OSB</code> (sao lưu bảo mật).</li>
          <li><strong>4 lớp người dùng:</strong> Quản lý ứng dụng, DBA, Nhân viên an toàn, Kiểm toán viên. <strong>7 yêu cầu bảo vệ:</strong> chống truy nhập trái phép, chống suy diễn, toàn vẹn, lưu vết kiểm tra, xác thực, quản lý dữ liệu nhạy cảm, bảo vệ nhiều mức.</li>
        </ul>
      `
    }
  ],
  flashcards: [
    { id: 'fc-d3-1', front: '2 quy tắc của Bell-Lapadula và bảng tra nhanh R / W?', back: 'Not Read Up (Clear ≥ Class → R); Not Write Down (Clear ≤ Class → W). Tra nhanh: > → R; = → R, W; < → W.' },
    { id: 'fc-d3-2', front: 'Đa thể hiện (Polyinstantiation) trong MLS dùng để làm gì?', back: 'Cho phép tồn tại nhiều bản ghi cùng khóa chính ở các nhãn khác nhau nhằm ngăn kênh ngầm (covert channel) và che giấu dữ liệu mức cao.' },
    { id: 'fc-d3-3', front: 'Công thức gắn tem của Integrity Lock và ai giữ khóa bí mật?', back: 'Tem = E_K(Dữ liệu + Nhãn an toàn của dữ liệu). Chỉ Bộ lọc tin cậy (TFE) nắm giữ khóa bí mật K.' },
    { id: 'fc-d3-4', front: '3 biến thể của kiến trúc Woods Hole?', back: 'Integrity Lock (tem mật mã — TRUDATA/Mitre), Kernelized (Trusted OS — phân tách/khôi phục), Replicated (nhân bản DB — đắt, NRL).' },
    { id: 'fc-d3-5', front: '6 điểm khác biệt giữa DBMS và OS?', back: 'Độ chi tiết (mịn vs thô), Tương quan ngữ nghĩa, Metadata, Đối tượng logic vs vật lý, Đa chế độ truy nhập, Đối tượng động (View) vs tĩnh.' },
    { id: 'fc-d3-6', front: '3 cơ chế an toàn chung trong DBMS và phân cấp con?', back: 'Xác thực (3 mức: OS, DBMS, bên thứ 3), Ủy quyền, và Kiểm toán (2 giai đoạn: ghi nhật ký & báo cáo).' },
    { id: 'fc-d3-7', front: '5 cơ chế bảo mật trong Oracle?', back: 'VPD (mức hàng), OLS (nhãn MAC), FGA (kiểm toán mịn), OAS (mã hóa/xác thực mạnh), OSB (sao lưu bảo mật).' },
    { id: 'fc-d3-8', front: 'Cách phòng chống tấn công SQL Injection hiệu quả nhất?', back: 'Dùng Parameterized Query / Prepared Statement, lọc ký tự đặc biệt, nguyên tắc đặc quyền tối thiểu, mã hóa và ẩn thông báo lỗi chi tiết DB.' }
  ],
  quizzes: [
    {
      id: 'q-d3-01',
      question: 'Theo mô hình Bell-Lapadula, chủ thể có nhãn S (Secret) được quyền gì trên một ô dữ liệu có nhãn TS (Top Secret)?',
      options: [
        'Chỉ được quyền Ghi (W)',
        'Chỉ được quyền Đọc (R)',
        'Được cả quyền Đọc và Ghi (R, W)',
        'Không được quyền Đọc lẫn quyền Ghi'
      ],
      answer: 0,
      explain: 'Vì Clear(S) = S < Class(O) = TS, chủ thể không được đọc lên (Not Read Up) nhưng được ghi lên (Clear ≤ Class) → chỉ có quyền W.'
    },
    {
      id: 'q-d3-02',
      question: 'Mục tiêu bảo vệ chính của mô hình Bell-Lapadula là thuộc tính an toàn nào?',
      options: [
        'Tính toàn vẹn dữ liệu (Integrity)',
        'Tính bí mật (Confidentiality)',
        'Tính sẵn sàng hệ thống (Availability)',
        'Tính chống chối bỏ (Non-repudiation)'
      ],
      answer: 1,
      explain: 'Bell-Lapadula kiểm soát luồng thông tin nhằm bảo vệ tính bí mật (mô hình Biba mới tập trung vào tính toàn vẹn).'
    },
    {
      id: 'q-d3-03',
      question: 'Giữa chính sách MAC và DAC, nhận định nào sau đây là chính xác?',
      options: [
        'Cả MAC và DAC đều được dùng ngang nhau trong hệ thống MLS',
        'Trong MAC, chủ sở hữu bảng có thể tùy ý cấp quyền GRANT OPTION',
        'Chỉ MAC dùng cho hệ thống nhiều mức MLS dựa trên nhãn',
        'DAC ngăn chặn hoàn toàn kênh ngầm và tấn công Trojan Horse'
      ],
      answer: 2,
      explain: 'Hệ thống nhiều mức (MLS) sử dụng nhãn an toàn nên chỉ dùng chính sách MAC; người dùng không tự thay đổi nhãn.'
    },
    {
      id: 'q-d3-04',
      question: 'Kỹ thuật "Đa thể hiện" (Polyinstantiation) trong CSDL đa mức nhằm giải quyết vấn đề nào?',
      options: [
        'Tăng tốc độ lập chỉ mục trên các bảng đã mã hóa cột',
        'Sao lưu đồng thời bản ghi sang nhiều máy chủ vật lý',
        'Giảm dung lượng lưu trữ khi bảng có nhiều cột trùng lặp',
        'Ngăn kênh ngầm nhờ nhiều bản ghi cùng PK khác nhãn'
      ],
      answer: 3,
      explain: 'Polyinstantiation cho phép nhiều bản ghi cùng khóa chính ở các mức nhãn khác nhau để che giấu sự tồn tại bản ghi mức cao với user mức thấp.'
    },
    {
      id: 'q-d3-05',
      question: 'Trong kiến trúc Integrity Lock, thành phần nào nắm giữ độc quyền khóa bí mật K để gắn và kiểm tra tem?',
      options: [
        'Bộ lọc tin cậy (TFE — Trusted Front End)',
        'Hệ quản trị CSDL không tin cậy (Untrusted DBMS)',
        'Giao diện người dùng không tin cậy (Untrusted Front End)',
        'Cơ sở dữ liệu lưu trữ vật lý trên đĩa'
      ],
      answer: 0,
      explain: 'Chỉ TFE mới biết khóa bí mật K; cả người dùng lẫn Untrusted DBMS đều không biết K nên không thể giả mạo tem hợp lệ.'
    },
    {
      id: 'q-d3-06',
      question: 'Một bảng nhân sự 4 hàng × 4 cột dùng Integrity Lock với 4 khóa k0, k1, k2, k3 (mỗi khóa cho một HÀNG). Ô Luong = 7500 (nhãn TS) ở hàng 4 được gắn tem nào?',
      options: [
        'E_k4(7500 + TS)',
        'E_k3(7500 + TS)',
        'E_k3(7500 + S)',
        'E_k0(7500 + TS)'
      ],
      answer: 1,
      explain: '4 khóa k0..k3 dùng theo hàng nên hàng 4 dùng khóa k3; tem mã hóa (Dữ liệu + Nhãn của dữ liệu) → E_k3(7500 + TS).'
    },
    {
      id: 'q-d3-07',
      question: 'Lợi ích bổ sung của việc dùng nhiều khóa riêng biệt (theo từng hàng hoặc từng cột) trong Integrity Lock so với dùng chung 1 khóa duy nhất là gì?',
      options: [
        'Giúp Untrusted DBMS có thể tự giải mã và lập chỉ mục nhanh hơn',
        'Cho phép người dùng mức thấp đọc trực tiếp các ô có nhãn cao hơn',
        'Chống tráo đổi cặp dữ liệu và tem giữa các hàng/cột khác nhau',
        'Loại bỏ hoàn toàn nhu cầu kiểm tra tem mỗi khi đọc dữ liệu ra'
      ],
      answer: 2,
      explain: 'Dùng khóa riêng theo hàng hoặc cột ngăn chặn việc kẻ tấn công tráo nguyên bộ (Dữ liệu + Nhãn + Tem) từ hàng/cột này sang hàng/cột khác.'
    },
    {
      id: 'q-d3-08',
      question: 'Kiến trúc Integrity Lock được ứng dụng trong DBMS thương mại và mẫu thử nào sau đây?',
      options: [
        'MySQL và mẫu thử PostgreSQL Secure',
        'SQL Server và mẫu thử NRL Replicated',
        'MS Access và mẫu thử SeaView Kernel',
        'TRUDATA và mẫu thử Mitre'
      ],
      answer: 3,
      explain: 'Integrity Lock (AF83) được triển khai trong DBMS thương mại TRUDATA và hệ thống mẫu thử Mitre.'
    },
    {
      id: 'q-d3-09',
      question: 'Trong 3 biến thể của kiến trúc Woods Hole, biến thể nào hoạt động dựa trên 2 quá trình "Phân tách" và "Khôi phục" trên Trusted OS?',
      options: [
        'Kiến trúc Nhân hóa (Kernelized)',
        'Kiến trúc Khóa toàn vẹn (Integrity Lock)',
        'Kiến trúc Lặp / Phân tán (Replicated)',
        'Kiến trúc Chủ thể tin cậy (Trusted Subject)'
      ],
      answer: 0,
      explain: 'Kiến trúc Kernelized giao kiểm soát bắt buộc cho Trusted OS qua 2 quá trình Phân tách quan hệ đa mức thành đơn mức và Khôi phục khi truy vấn.'
    },
    {
      id: 'q-d3-10',
      question: 'Nhược điểm lớn khiến kiến trúc Replicated (Woods Hole) chỉ dừng ở mẫu thử NRL mà ít thương mại hóa là gì?',
      options: [
        'Không hỗ trợ bất kỳ mức nhãn an toàn nào ngoài mức Public',
        'Chi phí rất đắt và đồng bộ an toàn giữa các DB phức tạp',
        'Buộc người dùng mức cao không thể đọc được dữ liệu mức thấp',
        'Không thể chạy trên hệ điều hành đã có sẵn cơ chế kiểm toán'
      ],
      answer: 1,
      explain: 'Kiến trúc Replicated nhân bản dữ liệu mức thấp sang DB mức cao nên chi phí rất đắt và đồng bộ hóa an toàn phức tạp.'
    },
    {
      id: 'q-d3-11',
      question: 'Sự khác biệt giữa "Mô hình an toàn" và "Chính sách an toàn" là gì?',
      options: [
        'Chính sách an toàn xây dựng trước rồi mới suy ra mô hình an toàn',
        'Mô hình an toàn phụ thuộc chặt vào từng hãng DBMS cụ thể',
        'Mô hình xây trước (Subject/Object), chính sách xây từ mô hình',
        'Chính sách an toàn chỉ áp dụng cho hệ điều hành còn mô hình chỉ cho CSDL'
      ],
      answer: 2,
      explain: 'Mô hình an toàn là mức khái niệm độc lập phần mềm (Subject/Object) được xây dựng đầu tiên; chính sách an toàn (CIA) được xây dựng từ mô hình.'
    },
    {
      id: 'q-d3-12',
      question: 'Đâu là một trong 6 điểm khác biệt cốt lõi giữa bảo mật DBMS và bảo mật Hệ điều hành (OS)?',
      options: [
        'OS quản lý độ chi tiết mịn tới từng ô còn DBMS chỉ bảo vệ theo tệp',
        'OS có siêu dữ liệu phức tạp hơn còn DBMS không dùng siêu dữ liệu',
        'DBMS chỉ hỗ trợ ba quyền vật lý Read, Write và Execute như OS',
        'DBMS quản lý đối tượng logic, động (View) và ngữ nghĩa'
      ],
      answer: 3,
      explain: 'DBMS bảo vệ mịn tới hàng/cột/ô, có tương quan ngữ nghĩa (Data/Time/Context/History), có metadata, quản lý đối tượng logic và đối tượng động (View).'
    },
    {
      id: 'q-d3-13',
      question: 'Trong 3 cơ chế an toàn chung của DBMS, cơ chế "Xác thực" (Authentication) gồm 3 mức nào?',
      options: [
        'Mức hệ điều hành (OS), mức DBMS và hỗ trợ bên thứ ba',
        'Mức bảng, mức hàng và mức ô dữ liệu',
        'Mức người dùng cuối, mức lập trình viên và mức kiểm toán viên',
        'Mức mạng LAN, mức tường lửa và mức mã hóa đĩa'
      ],
      answer: 0,
      explain: 'Xác thực trong DBMS gồm 3 mức: mức hệ điều hành (OS), mức cơ sở dữ liệu (DBMS) và hỗ trợ của bên thứ ba.'
    },
    {
      id: 'q-d3-14',
      question: 'Cơ chế Kiểm toán (Auditing) chung trong DBMS gồm 2 giai đoạn nào?',
      options: [
        'Giai đoạn mã hóa dữ liệu và giai đoạn giải mã truy vấn',
        'Ghi nhật ký truy nhập và phân tích báo cáo xâm phạm',
        'Giai đoạn phân tách bảng và giai đoạn khôi phục khung nhìn',
        'Giai đoạn tạo tài khoản và giai đoạn thu hồi đặc quyền'
      ],
      answer: 1,
      explain: 'Kiểm toán trong DBMS gồm 2 giai đoạn: ghi nhật ký (mọi câu hỏi và phản hồi, kể cả bị từ chối) và báo cáo (phân tích phát hiện xâm phạm).'
    },
    {
      id: 'q-d3-15',
      question: 'Trong Oracle, cơ chế nào triển khai kiểm soát truy nhập mức hàng dựa trên sửa đổi truy vấn trong suốt với người dùng?',
      options: [
        'Oracle Label Security (OLS)',
        'Oracle Secure Backup (OSB)',
        'Virtual Private Database (VPD)',
        'Oracle Advanced Security (OAS)'
      ],
      answer: 2,
      explain: 'VPD cung cấp bảo mật mức hàng (row-level security) bằng kỹ thuật sửa đổi truy vấn trong suốt; OLS triển khai MAC theo nhãn.'
    },
    {
      id: 'q-d3-16',
      question: 'Trong Oracle, cơ chế bảo mật nào dùng để triển khai chính sách kiểm soát truy nhập bắt buộc (MAC) theo nhãn bản ghi?',
      options: [
        'Fine-Grained Auditing (FGA)',
        'Virtual Private Database (VPD)',
        'Oracle Secure Backup (OSB)',
        'Oracle Label Security (OLS)'
      ],
      answer: 3,
      explain: 'OLS (Oracle Label Security) gắn nhãn an toàn cho từng hàng/bản ghi để triển khai chính sách MAC.'
    },
    {
      id: 'q-d3-17',
      question: 'Nguyên nhân trực tiếp dẫn đến lỗ hổng SQL Injection trong ứng dụng kết nối CSDL là gì?',
      options: [
        'Ứng dụng ghép trực tiếp dữ liệu đầu vào chưa lọc vào chuỗi SQL',
        'CSDL sử dụng cơ chế kiểm soát truy nhập tùy ý thay vì bắt buộc',
        'Máy chủ CSDL chưa bật mã hóa đĩa ở tầng lưu trữ vật lý',
        'Người dùng không được cấp tùy chọn WITH GRANT OPTION khi truy vấn'
      ],
      answer: 0,
      explain: 'SQL Injection xảy ra khi tầng ứng dụng không kiểm tra/lọc dữ liệu đầu vào và nối chuỗi trực tiếp vào câu truy vấn SQL.'
    },
    {
      id: 'q-d3-18',
      question: 'Biện pháp lập trình nào giúp chặn tận gốc tấn công SQL Injection hiệu quả nhất?',
      options: [
        'Đổi tên toàn bộ bảng dữ liệu thành chuỗi ngẫu nhiên khó đoán',
        'Dùng Prepared Statement tách mã lệnh và dữ liệu tham số',
        'Tăng độ dài tối đa của mật khẩu đăng nhập lên trên 20 ký tự',
        'Chuyển toàn bộ câu lệnh SELECT sang dạng bảng tổng hợp vĩ mô'
      ],
      answer: 1,
      explain: 'Prepared Statement / Parameterized Query tách biệt cấu trúc lệnh SQL và dữ liệu tham số, khiến chuỗi độc hại không thể thay đổi logic SQL.'
    },
    {
      id: 'q-d3-19',
      question: 'Bốn lớp người dùng chính của một hệ thống an toàn CSDL gồm những vai trò nào?',
      options: [
        'Lập trình viên, Khách hàng, Quản trị mạng và Nhân viên kinh doanh',
        'Người tạo bảng, Người xem báo cáo, Khách vãng lai và Nhà cung cấp',
        'Người quản lý ứng dụng, DBA, Nhân viên an toàn và Kiểm toán viên',
        'Quản trị hệ điều hành, Chuyên gia mật mã, Người dùng cuối và TFE'
      ],
      answer: 2,
      explain: '4 lớp người dùng chính trong ATCSDL: Người quản lý ứng dụng, Quản trị CSDL (DBA), Nhân viên an toàn và Kiểm toán viên.'
    },
    {
      id: 'q-d3-20',
      question: 'Trong mô hình Bell-Lapadula, chủ thể Lớp trưởng (nhãn TS) có quyền gì trên cột Diem (nhãn S) và cột SoLanKyLuat (nhãn TS)?',
      options: [
        'Đều có quyền Đọc và Ghi (R, W) trên cả hai cột',
        'Chỉ Ghi (W) trên cột Diem và Đọc, Ghi (R, W) trên SoLanKyLuat',
        'Chỉ Đọc (R) trên cả hai cột Diem và SoLanKyLuat',
        'Chỉ Đọc (R) trên cột Diem và Đọc, Ghi (R, W) trên SoLanKyLuat'
      ],
      answer: 3,
      explain: 'TS > S nên Lớp trưởng chỉ Đọc (R) trên Diem; TS = TS nên Lớp trưởng được Đọc & Ghi (R, W) trên SoLanKyLuat.'
    },
    {
      id: 'q-d3-21',
      question: 'Điểm khác biệt kiến trúc cơ bản giữa "Trusted Subject" và "Woods Hole" là gì?',
      options: [
        'Trusted Subject dùng Trusted DBMS/OS; Woods Hole dùng TFE',
        'Trusted Subject không hỗ trợ bảo vệ đa mức còn Woods Hole hỗ trợ bảo vệ đa mức',
        'Woods Hole bắt buộc phải chạy trên Trusted OS còn Trusted Subject chạy trên OS bất kỳ',
        'Trusted Subject dùng mật mã gắn tem còn Woods Hole chỉ dùng khóa toàn vẹn phần cứng'
      ],
      answer: 0,
      explain: 'Trusted Subject giả thiết Trusted DBMS chạy trên Trusted OS; Woods Hole dùng Untrusted DBMS kết hợp bộ lọc tin cậy TFE làm TCB.'
    },
    {
      id: 'q-d3-22',
      question: 'Trong bảng dữ liệu đã gắn tem Integrity Lock, nếu kẻ tấn công sửa giá trị Luong từ 5000 thành 9000 trong DB thì TFE phát hiện bằng cách nào?',
      options: [
        'TFE so sánh trực tiếp giá trị Luong mới với giới hạn trần 7000',
        'TFE kiểm tra tem bằng khóa K thấy lệch cặp (DL, Nhãn)',
        'Untrusted DBMS tự gửi cảnh báo khi thấy lệnh UPDATE cột Luong',
        'TFE kiểm tra nhật ký mạng để đối chiếu địa chỉ IP người sửa'
      ],
      answer: 1,
      explain: 'Khi truy xuất, TFE dùng khóa bí mật K kiểm tra tem ứng với (Dữ liệu, Nhãn); vì kẻ tấn công không có K nên tem không khớp và bị từ chối.'
    }
  ],
  oral: [
    {
      id: 'or-d3-1',
      question: 'So sánh MAC và DAC trong CSDL? Chính sách nào dùng cho hệ thống Multi-level Security?',
      answer: '<p><strong>MAC:</strong> căn cứ nhãn an toàn (<code>U&lt;C&lt;S&lt;TS</code>), chỉ nhân viên an toàn trao/thu hồi, dùng cho MLS (Oracle OLS, DB2, Sybase Secure). <strong>DAC:</strong> căn cứ định danh & quyền sở hữu (ACM), chủ sở hữu tự trao/thu hồi qua <code>GRANT/REVOKE</code>, không dùng cho MLS (MySQL, SQL Server, Access, Oracle).</p>'
    },
    {
      id: 'or-d3-2',
      question: 'Trình bày 2 quy tắc và bảng tra quyền nhanh của mô hình Bell-Lapadula?',
      answer: '<p>Bảo vệ tính <strong>bí mật</strong>: (1) <em>Simple Security (Not Read Up)</em>: Đọc khi <code>Clear(S) ≥ Class(O)</code>; (2) <em>*-Property (Not Write Down)</em>: Ghi khi <code>Clear(S) ≤ Class(O)</code>. Tra nhanh: <code>&gt;</code> → <code>R</code> · <code>=</code> → <code>R, W</code> · <code>&lt;</code> → <code>W</code>.</p>'
    },
    {
      id: 'or-d3-3',
      question: 'Mô tả hoạt động của TFE trong Integrity Lock và giải thích tại sao đảm bảo được tính toàn vẹn?',
      answer: '<p>TFE đứng giữa giao diện người dùng và Untrusted DBMS, độc quyền giữ khóa bí mật <code>K</code>. Khi lưu: tạo <code>Tem = E_K(DL + Nhãn)</code>. Khi truy xuất: TFE dùng <code>K</code> giải mã/tính lại tem đối chiếu với <code>(DL, Nhãn)</code> nhận từ DBMS; nếu dữ liệu hoặc nhãn bị sửa/tráo sẽ sai khớp và bị từ chối.</p>'
    },
    {
      id: 'or-d3-4',
      question: 'Nêu 6 điểm khác biệt giữa bảo mật DBMS và bảo mật Hệ điều hành (OS)?',
      answer: '<p>(1) Độ chi tiết (hàng/cột/ô vs file/thư mục); (2) Tương quan ngữ nghĩa (Data/Time/Context/History); (3) Siêu dữ liệu (Metadata); (4) Đối tượng logic vs vật lý; (5) Đa chế độ truy nhập (<code>SELECT/INSERT...</code> vs <code>R/W/X</code>); (6) Đối tượng động (<code>View</code>, kết quả query) vs tĩnh.</p>'
    },
    {
      id: 'or-d3-5',
      question: 'Phân biệt kiến trúc Trusted Subject và 3 nhánh kiến trúc Woods Hole?',
      answer: '<p><strong>Trusted Subject:</strong> Trusted DBMS chạy trên Trusted OS tự bảo vệ đa mức (Oracle, Sybase). <strong>Woods Hole:</strong> Untrusted DBMS + TFE làm TCB gồm 3 nhánh: <em>Integrity Lock</em> (tem mật mã, TRUDATA/Mitre), <em>Kernelized</em> (Trusted OS phân tách/khôi phục), <em>Replicated</em> (nhân bản DB thấp sang cao, đắt, NRL).</p>'
    }
  ],
  labs: [
    {
      id: 'lab-d3-1',
      title: 'Phân quyền Bell-Lapadula trên bảng SinhVien',
      promptHtml: `
        <p>Cho bảng <code>SinhVien</code> gồm 5 cột gắn nhãn: <code>MaSV (C)</code>, <code>Hoten (C)</code>, <code>Diem (S)</code>, <code>SoLanKyLuat (TS)</code>, <code>ChucVu (C)</code>.</p>
        <p>Có 3 lớp người dùng: <code>Lớp trưởng (TS)</code>, <code>Lớp phó (S)</code>, <code>Sinh viên (C)</code> (với thứ tự nhãn <code>C &lt; S &lt; TS</code>).</p>
        <p><strong>Yêu cầu tự luận:</strong></p>
        <ol>
          <li>Nêu 2 quy tắc của mô hình Bell-Lapadula.</li>
          <li>Lập bảng phân quyền đầy đủ (<code>R</code>, <code>W</code>, <code>R, W</code>) cho từng lớp người dùng trên cả 5 cột và giải thích ngắn gọn.</li>
        </ol>
      `,
      hints: [
        'Nhắc đủ Simple Security (Not Read Up: Clear >= Class) và *-Property (Not Write Down: Clear <= Class).',
        'Lớp trưởng (TS): R ở các cột C, S; R, W ở SoLanKyLuat (TS).',
        'Lớp phó (S): R ở các cột C; R, W ở Diem (S); W ở SoLanKyLuat (TS). Sinh viên (C): R, W ở các cột C; W ở Diem (S) và SoLanKyLuat (TS).'
      ],
      rubric: [
        { id: 'r1', label: 'Nêu đúng 2 quy tắc BLP: Not Read Up (Clear >= Class) và Not Write Down (Clear <= Class)', weight: 2, required: true, matchAll: [['not read up', 'clear(s) >= class(o)', 'clear >= class', 'khong doc len'], ['not write down', 'clear(s) <= class(o)', 'clear <= class', 'khong ghi xuong']] },
        { id: 'r2', label: 'Phân quyền đúng cho Lớp trưởng (TS): R trên MaSV, Hoten, Diem, ChucVu; R,W trên SoLanKyLuat', weight: 3, required: true, matchAll: [['lop truong'], ['r, w', 'r,w', 'r/w', 'doc va ghi'], ['solankyluat']] },
        { id: 'r3', label: 'Phân quyền đúng cho Lớp phó (S): R trên các cột C; R,W trên Diem; W trên SoLanKyLuat', weight: 3, required: true, matchAll: [['lop pho'], ['diem'], ['w']] },
        { id: 'r4', label: 'Phân quyền đúng cho Sinh viên (C): R,W trên các cột C; W trên Diem và SoLanKyLuat', weight: 2, required: true, matchAll: [['sinh vien'], ['w']] }
      ],
      sampleAnswer: `1. Hai quy tắc của mô hình Bell-Lapadula (bảo vệ tính bí mật):
- Simple Security (Not Read Up): Chủ thể S được Đọc (R) đối tượng O khi Clear(S) >= Class(O).
- *-Property (Not Write Down): Chủ thể S được Ghi (W) đối tượng O khi Clear(S) <= Class(O).

2. Ma trận phân quyền 3 lớp người dùng x 5 cột:
- Lớp trưởng (TS): MaSV: R | Hoten: R | Diem: R | SoLanKyLuat: R, W | ChucVu: R.
  (Giải thích: TS > C, S nên chỉ đọc; TS = TS ở SoLanKyLuat nên đọc và ghi.)
- Lớp phó (S): MaSV: R | Hoten: R | Diem: R, W | SoLanKyLuat: W | ChucVu: R.
  (Giải thích: S > C chỉ đọc; S = S ở Diem nên đọc và ghi; S < TS ở SoLanKyLuat nên chỉ ghi.)
- Sinh viên (C): MaSV: R, W | Hoten: R, W | Diem: W | SoLanKyLuat: W | ChucVu: R, W.
  (Giải thích: C = C nên đọc và ghi; C < S, TS nên chỉ ghi lên Diem và SoLanKyLuat.)`,
      solutionHtml: `<p><strong>Tra nhanh:</strong> Lớp trưởng (TS): <code>R, R, R, R/W, R</code> · Lớp phó (S): <code>R, R, R/W, W, R</code> · Sinh viên (C): <code>R/W, R/W, W, W, R/W</code>.</p>`
    },
    {
      id: 'lab-d3-2',
      title: 'Integrity Lock — Gắn tem theo HÀNG (k0..k3) & BLP',
      promptHtml: `
        <p>Cho bảng CSDL đa mức sau và 4 khóa bí mật <code>k0, k1, k2, k3</code>, <strong>mỗi khóa dùng cho một HÀNG</strong>:</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>HoTen (Nhãn)</th><th>NamSinh (Nhãn)</th><th>ChucVu (Nhãn)</th><th>Luong (Nhãn)</th></tr></thead>
          <tbody>
            <tr><td>Nguyễn Mạnh Hưng (C)</td><td>1989 (C)</td><td>Trợ lý (C)</td><td>5000 (S)</td></tr>
            <tr><td>Hoàng Thu Huyền (S)</td><td>1995 (C)</td><td>Trợ lý (C)</td><td>5500 (S)</td></tr>
            <tr><td>Nguyễn Lan Phương (TS)</td><td>1975 (S)</td><td>Trưởng ban (TS)</td><td>9000 (TS)</td></tr>
            <tr><td>Vũ Minh Toàn (S)</td><td>1983 (C)</td><td>Phó ban (TS)</td><td>7500 (TS)</td></tr>
          </tbody>
        </table></div>
        <p><strong>Yêu cầu tự luận:</strong></p>
        <ol>
          <li>Giải thích ngắn gọn hoạt động của TFE và gắn tem cho bảng trên bằng 4 khóa <code>k0..k3</code> (mỗi khóa 1 hàng).</li>
          <li>Xác định đầy đủ quyền (<code>R</code>, <code>W</code>, <code>R, W</code>) của người dùng <code>Minhph</code> nhãn <code>S</code> vào từng ô.</li>
          <li>Mô tả cơ chế kiểm tra tính toàn vẹn khi truy xuất dữ liệu sau khi gắn tem.</li>
        </ol>
      `,
      hints: [
        'Hàng 1 dùng k0, Hàng 2 dùng k1, Hàng 3 dùng k2, Hàng 4 dùng k3. Công thức: E_k(Dữ liệu + Nhãn).',
        'Minhph có nhãn S → mọi ô C được R; mọi ô S được R, W; mọi ô TS được W.',
        'Tính toàn vẹn: chỉ TFE biết khóa k0..k3; khi đọc, TFE giải mã/tính lại tem đối chiếu với (DL, Nhãn), sai lệch sẽ từ chối và ngăn tráo tem giữa các hàng.'
      ],
      rubric: [
        { id: 'r1', label: 'Giải thích vai trò TFE giữ độc quyền khóa bí mật, gắn tem khi lưu và kiểm tra tem khi đọc', weight: 2, required: true, matchAll: [['tfe'], ['khoa bi mat', 'giu khoa', 'mat ma']] },
        { id: 'r2', label: 'Gắn đúng tem theo HÀNG dùng đủ 4 khóa k0 (H1), k1 (H2), k2 (H3), k3 (H4)', weight: 3, required: true, matchAll: [['e_k0', 'ek0'], ['e_k1', 'ek1'], ['e_k2', 'ek2'], ['e_k3', 'ek3']] },
        { id: 'r3', label: 'Xác định đúng quyền của Minhph (nhãn S): C -> R, S -> R,W, TS -> W', weight: 3, required: true, matchAll: [['minhph'], ['r, w', 'r,w', 'r/w'], ['ts', 'w']] },
        { id: 'r4', label: 'Giải thích kiểm tra tính toàn vẹn: đối chiếu tem, phát hiện sửa/tráo và từ chối', weight: 2, required: true, matchAll: [['toan ven'], ['khong khop', 'sai lech', 'doi chieu', 'kiem tra tem'], ['tu choi', 'phat hien']] }
      ],
      sampleAnswer: `1. Hoạt động TFE và gắn tem theo HÀNG (k0, k1, k2, k3):
TFE (Bộ lọc tin cậy) đứng giữa giao diện người dùng và Untrusted DBMS, nắm giữ độc quyền bộ khóa bí mật k0..k3. Khi lưu, TFE tạo tem E_ki(Dữ liệu + Nhãn); khi đọc, TFE kiểm tra tem và lọc quyền theo BLP.
- Hàng 1 (khóa k0): E_k0(Nguyễn Mạnh Hưng + C) | E_k0(1989 + C) | E_k0(Trợ lý + C) | E_k0(5000 + S)
- Hàng 2 (khóa k1): E_k1(Hoàng Thu Huyền + S) | E_k1(1995 + C) | E_k1(Trợ lý + C) | E_k1(5500 + S)
- Hàng 3 (khóa k2): E_k2(Nguyễn Lan Phương + TS) | E_k2(1975 + S) | E_k2(Trưởng ban + TS) | E_k2(9000 + TS)
- Hàng 4 (khóa k3): E_k3(Vũ Minh Toàn + S) | E_k3(1983 + C) | E_k3(Phó ban + TS) | E_k3(7500 + TS)

2. Quyền của người dùng Minhph (nhãn S) theo BLP (ô C -> R; ô S -> R, W; ô TS -> W):
- Hàng 1: HoTen(R), NamSinh(R), ChucVu(R), Luong(R, W)
- Hàng 2: HoTen(R, W), NamSinh(R), ChucVu(R), Luong(R, W)
- Hàng 3: HoTen(W), NamSinh(R, W), ChucVu(W), Luong(W)
- Hàng 4: HoTen(R, W), NamSinh(R), ChucVu(W), Luong(W)

3. Kiểm tra tính toàn vẹn khi truy xuất:
Vì chỉ TFE biết các khóa k0..k3, khi Untrusted DBMS phản hồi bộ (Dữ liệu, Nhãn, Tem), TFE giải mã/tính lại tem để đối chiếu. Nếu dữ liệu hoặc nhãn bị sửa đổi trái phép hoặc tráo đổi giữa các hàng, tem sẽ không khớp -> TFE phát hiện vi phạm toàn vẹn và từ chối truy xuất.`,
      solutionHtml: `<p><strong>Đáp án chuẩn:</strong> Gắn tem theo hàng <code>k0..k3</code>; quyền <code>Minhph (S)</code>: H1 <code>(R,R,R,R/W)</code>, H2 <code>(R/W,R,R,R/W)</code>, H3 <code>(W,R/W,W,W)</code>, H4 <code>(R/W,R,W,W)</code>; giải thích TFE kiểm tra tem đối chiếu bằng khóa bí mật.</p>`
    },
    {
      id: 'lab-d3-3',
      title: 'So sánh DBMS vs OS & Phòng chống SQL Injection',
      promptHtml: `
        <p><strong>Yêu cầu tự luận:</strong></p>
        <ol>
          <li>Trình bày <strong>6 điểm khác biệt</strong> giữa bảo mật Hệ quản trị CSDL (DBMS) và Hệ điều hành (OS).</li>
          <li>Giải thích ý tưởng tấn công <strong>SQL Injection</strong> (kèm 1 ví dụ chuỗi tiêm mã) và nêu ít nhất 4 biện pháp phòng tránh.</li>
        </ol>
      `,
      hints: [
        '6 điểm: độ chi tiết, tương quan ngữ nghĩa, metadata, đối tượng logic/vật lý, đa chế độ truy nhập, đối tượng động/tĩnh.',
        'Ví dụ SQLi: SELECT * FROM Users WHERE user = "$u" AND pass = "$p" với đầu vào admin\' -- hoặc \' OR \'1\'=\'1.',
        'Phòng tránh: Prepared Statement / Parameterized Query, lọc input, đặc quyền tối thiểu, mã hóa trường nhạy cảm, ẩn lỗi DB.'
      ],
      rubric: [
        { id: 'r1', label: 'Nêu được độ chi tiết mịn (hàng/cột/ô vs file) và tương quan ngữ nghĩa', weight: 2, required: true, matchAll: [['do chi tiet', 'hang', 'cot'], ['ngu nghia', 'metadata', 'sieu du lieu']] },
        { id: 'r2', label: 'Nêu được đối tượng logic vs vật lý, đa chế độ truy nhập và đối tượng động (View)', weight: 3, required: true, matchAll: [['logic', 'vat ly'], ['view', 'dong', 'tinh']] },
        { id: 'r3', label: 'Giải thích đúng SQL Injection kèm ví dụ chuỗi tiêm mã SQL', weight: 2, required: true, matchAll: [['sql injection', 'chen ma', 'tiem'], ["'1'='1", '1=1', "admin'", '--']] },
        { id: 'r4', label: 'Nêu được Prepared Statement / Parameterized Query và các biện pháp lọc/đặc quyền tối thiểu', weight: 3, required: true, matchAll: [['prepared statement', 'parameterized'], ['loc', 'dac quyen toi thieu', 'an loi', 'ma hoa']] }
      ],
      sampleAnswer: `1. Sáu điểm khác biệt giữa bảo mật DBMS và OS:
- Độ chi tiết: OS quản lý thô (file, thư mục); DBMS bảo vệ mịn tới bảng, hàng, cột, ô.
- Tương quan ngữ nghĩa: OS không có; DBMS có tương quan dữ liệu theo Data, Time, Context, History.
- Siêu dữ liệu (Metadata): OS không có; DBMS có metadata mô tả cấu trúc table, view, field.
- Đối tượng logic vs vật lý: OS quản lý đối tượng vật lý (file, memory, process); DBMS quản lý đối tượng logic (table, view, index).
- Chế độ truy nhập: OS chỉ có Read/Write/Execute; DBMS có nhiều kiểu dữ liệu và chế độ SELECT, INSERT, UPDATE, DELETE, thống kê.
- Đối tượng động vs tĩnh: OS quản lý đối tượng tĩnh; DBMS quản lý cả đối tượng tạo động như View và kết quả truy vấn.

2. Tấn công SQL Injection và phòng tránh:
- Ý tưởng: lợi dụng ứng dụng không lọc dữ liệu đầu vào để chèn mã SQL độc hại thay đổi logic truy vấn. Ví dụ nhập user = admin' -- hoặc ' OR '1'='1 khiến mệnh đề WHERE luôn đúng và vượt đăng nhập.
- Phòng tránh: dùng Prepared Statement / Parameterized Query; kiểm tra và lọc ký tự đặc biệt; áp dụng nguyên tắc đặc quyền tối thiểu cho tài khoản DB; mã hóa dữ liệu nhạy cảm; tắt thông báo lỗi chi tiết của DBMS.`,
      solutionHtml: `<p><strong>Đáp án chuẩn:</strong> Nêu đủ 6 tiêu chí DBMS vs OS, ví dụ tiêm mã <code>' OR '1'='1</code> hoặc <code>admin' --</code> và nhấn mạnh <code>Prepared Statement</code> + đặc quyền tối thiểu + lọc input + ẩn lỗi DB.</p>`
    }
  ],
  checklist: [
    'Thuộc bảng so sánh MAC vs DAC và biết rõ chỉ MAC dùng cho hệ thống MLS',
    'Thuộc lòng bảng tra quyền nhanh Bell-Lapadula (> → R, = → R/W, < → W)',
    'Vẽ lại được sơ đồ kiến trúc Integrity Lock (TFE) và kiểm tra kỹ đề dùng khóa theo HÀNG hay theo CỘT',
    'Nắm đủ 6 điểm khác biệt DBMS vs OS, 3 nhánh Woods Hole, 3 cơ chế chung, SQLi và 5 cơ chế Oracle'
  ]
};
