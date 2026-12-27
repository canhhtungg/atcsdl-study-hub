export const day5 = {
  day: 5,
  title: 'Mật mã CSDL, Kiểm toán & Database IDS',
  shortTitle: 'Mật mã & IDS',
  focus: 'Chương 4 Mật mã trong CSDL (lợi ích, nguyên tắc, 3 chiến lược, TDE, quản lý khóa, rủi ro) + Chương 6 Kiểm toán & Database IDS (vẽ 2 sơ đồ chuẩn).',
  theory: [
    {
      title: '1. Chương 4 — Lợi ích, Nguyên tắc, Tác động & 4 câu hỏi mã hóa CSDL',
      html: `
        <ul>
          <li><strong>8 lợi ích:</strong> (1) bí mật cá nhân/tổ chức; (2) đơn giản hiệu quả; (3) bảo vệ dữ liệu giá trị nhất; (4) giảm rủi ro; (5) an toàn hoạt động; (6) duy trì cạnh tranh; (7) bảo vệ dữ liệu thuê ngoài (outsource); (8) tuân thủ pháp lý/quản trị.</li>
          <li><strong>2 nguyên tắc:</strong> dùng <strong>khóa ngẫu nhiên</strong> để mã hóa/giải mã; độ an toàn phụ thuộc <strong>thuật toán, khóa, kích thước khóa và cách triển khai</strong>.</li>
          <li><strong>Tác động:</strong> có thể <strong>giảm mạnh hiệu suất</strong> nếu chiến lược kém (phụ thuộc lượng dữ liệu, thuật toán, độ dài khóa).</li>
          <li><strong>4 câu hỏi trước khi mã hóa:</strong> DBMS hay ứng dụng mã hóa? Ai được giải mã? Tác động hiệu suất ra sao? Có cần mã hóa tất cả dữ liệu không?</li>
        </ul>
      `
    },
    {
      title: '2. Chiến lược mã hóa, TDE, Quản lý khóa & Rủi ro',
      html: `
        <h4>2.1. Ba chiến lược mã hóa CSDL (theo vị trí triển khai)</h4>
        <p class="muted" style="margin:0 0 10px;">Điểm khác nhau cốt lõi giữa 3 chiến lược là <strong>mã hóa/giải mã ở tầng nào</strong> và <strong>khóa bí mật nằm ở RAM máy chủ hay máy khách</strong>:</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead>
            <tr>
              <th style="width:20%;">Chiến lược</th>
              <th style="width:30%;">Cơ chế &amp; Vị trí khóa</th>
              <th style="width:25%;">Ưu điểm</th>
              <th style="width:25%;">Nhược điểm</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Trong DBMS – Mức lưu trữ</strong><br><small class="muted">(Storage-level)</small></td>
              <td>Mã hóa <strong>toàn bộ tệp/thư mục</strong> trên đĩa ở tầng lưu trữ (Storage layer).<br>Khóa (<code>Keys</code>) ở <strong>Server RAM</strong>; dữ liệu lên DBMS engine là bản rõ.</td>
              <td><strong>Trong suốt với ứng dụng</strong> (không cần sửa code app); chống mất trộm ổ đĩa/tệp vật lý.</td>
              <td>Kiểu <strong>"được ăn cả, ngã về không"</strong>: chỉ khóa cả file, <strong>không phân quyền</strong> theo bảng/hàng/cột hay theo user (admin đọc được hết).</td>
            </tr>
            <tr>
              <td><strong>2. Trong DBMS – Mức CSDL</strong><br><small class="muted">(Database-level)</small></td>
              <td>Mã hóa trực tiếp trong <strong>DBMS engine</strong> theo lược đồ ở từng <strong>bảng, hàng hoặc cột</strong>.<br>Cả <code>Data</code> và <code>Keys</code> nằm ở <strong>Server RAM</strong>.</td>
              <td>Bảo vệ <strong>chi tiết</strong> tới từng cột/hàng nhạy cảm; vẫn <strong>trong suốt với ứng dụng</strong>.</td>
              <td><strong>Giảm hiệu suất</strong> truy vấn và gây <strong>phức tạp khi lập chỉ mục (index)</strong> trên cột mã hóa.</td>
            </tr>
            <tr>
              <td><strong>3. Ngoài DBMS – Mức ứng dụng</strong><br><small class="muted">(Application-level)</small></td>
              <td><strong>Ứng dụng tự mã hóa</strong> trước khi gửi xuống DB và tự giải mã khi đọc về.<br>Cả <code>Data</code> và <code>Keys</code> nằm ở <strong>Client RAM</strong> (DBMS chỉ giữ bản mã).</td>
              <td><strong>Bảo vệ cả dữ liệu trên đường truyền</strong>; linh hoạt chọn thuật toán; mở rộng tốt &amp; <strong>hỗ trợ RBAC tốt</strong> (kể cả DBA cũng không thấy bản rõ).</td>
              <td>Bắt buộc <strong>sửa đổi mã nguồn / kiến trúc ứng dụng</strong> khi triển khai.</td>
            </tr>
          </tbody>
        </table></div>

        <pre><code>SO SÁNH NHANH LUỒNG DỮ LIỆU &amp; VỊ TRÍ KHÓA (SLIDE CHƯƠNG 4):
  (a) MỨC LƯU TRỮ              (b) MỨC CSDL                  (c) MỨC ỨNG DỤNG
  [Application]                [Application]                 [Application: Data + Keys + Enc/Dec]
        │ (bản rõ)                   │ (bản rõ)                    │ (bản mã — an toàn đường truyền)
        ▼                            ▼                             ▼
  [DBMS Engine: Data]          [DBMS Engine: Data+Keys+Enc]  [DBMS Engine] (chỉ thấy bản mã)
        │                            │                             │
  [Storage: Keys + Enc/Dec]    [Storage Layer]               [Storage Layer]
        ▼                            ▼                             ▼
  [(Encrypted Data trên đĩa)]  [(Encrypted Data trên đĩa)]   [(Encrypted Data trên đĩa)]</code></pre>

        <h4>2.2. Truy vấn trên dữ liệu đã mã hóa</h4>
        <p class="muted" style="margin:0 0 6px;">Khi dữ liệu đã thành bản mã, các phép so sánh/tính toán SQL thông thường không chạy trực tiếp được nếu không giải mã. Các hướng xử lý gồm:</p>
        <ul>
          <li><strong>Mã hóa đồng cấu riêng tư (<em>Privacy Homomorphism</em>):</strong> cho phép <strong>tính toán trực tiếp trên bản mã</strong> (cộng, nhân…) mà kết quả sau giải mã khớp với tính trên bản rõ.</li>
          <li><strong>Mã hóa bảo toàn thứ tự (<em>Order-Preserving Encryption — OPE</em>):</strong> giữ nguyên quan hệ thứ tự lớn/nhỏ của bản rõ → cho phép so sánh <code>=</code>, <code>&lt;</code>, <code>&gt;</code> và <strong>lập chỉ mục (index)</strong> ngay trên bản mã.</li>
          <li><strong>Mã hóa so sánh nhanh (<em>Fast Comparison</em>):</strong> giải mã từng phần <em>byte-by-byte</em> và dừng ngay tại byte khác biệt đầu tiên để tăng tốc so sánh.</li>
          <li><strong>2 kiến trúc hệ thống:</strong> <strong>Proxy-based</strong> (đặt máy chủ trung gian xử lý mã/giải truy vấn: <code>CryptDB</code>, <code>Monomi</code>, <code>ZeroDB</code>, <code>CipherCloud</code>) vs <strong>Proxy-less</strong> (không dùng proxy; metadata đặt ở client hoặc cloud).</li>
        </ul>

        <h4>2.3. Mã hóa dữ liệu trong suốt (TDE — Transparent Data Encryption)</h4>
        <ul>
          <li><strong>Cơ chế:</strong> tự động mã hóa dữ liệu nhạy cảm (số thẻ tín dụng, CCCD…) khi ghi xuống đĩa và tự động giải mã cho người dùng/ứng dụng có quyền — <strong>không cần sửa code ứng dụng</strong>.</li>
          <li><strong>Hạn chế:</strong> tốn thêm trung bình <strong>32–48 byte/hàng</strong> cho mỗi cột được mã hóa; chỉ ảnh hưởng hiệu năng khi truy vấn tác động tới cột mã hóa.</li>
          <li><strong>Ví dụ trên SQL Server:</strong> dùng <strong>AES</strong> hoặc <strong>3DES</strong> để mã hóa đồng thời tệp dữ liệu <code>.MDF</code> và tệp nhật ký giao dịch <code>.LDF</code> theo <strong>4 bước phân cấp</strong>:
            <ol style="margin-top:6px;">
              <li>Tạo khóa chủ CSDL <strong><code>DMK</code></strong> (<em>Database Master Key</em>).</li>
              <li>Tạo <strong>Chứng chỉ (Certificate)</strong> được bảo vệ bằng <code>DMK</code>.</li>
              <li>Tạo khóa mã hóa CSDL <strong><code>DEK</code></strong> (<em>Database Encryption Key</em>) được bảo vệ bằng Chứng chỉ.</li>
              <li><strong>Bật thực hiện mã hóa</strong> trên CSDL.</li>
            </ol>
          </li>
        </ul>

        <h4>2.4. Bảo vệ Bí mật – Toàn vẹn, Quản lý khóa &amp; 4 Rủi ro</h4>
        <ul>
          <li><strong>Bảo vệ bí mật &amp; toàn vẹn:</strong>
            <em>Bí mật</em> phải chặn cả <strong>truy cập trực tiếp</strong> (đánh cắp khóa) lẫn <strong>truy cập gián tiếp</strong> (xâm nhập ứng dụng/dịch vụ cầm khóa, đặc biệt kiểm soát quyền quản trị viên/DBA).
            <em>Toàn vẹn</em> dùng mã hóa đối xứng hoặc <strong>mã xác thực thông báo (<code>MAC</code>)</strong> để phát hiện sửa đổi trái phép.
          </li>
          <li><strong>Quản lý khóa:</strong> cần xác định rõ <em>nơi lưu khóa</em>, <em>ai được truy cập</em>, <em>số lượng khóa</em>, <em>giới hạn user ủy quyền</em> và <em>tần suất đổi khóa</em>. Phân biệt 2 cơ chế trao đổi khóa:
            <ul>
              <li><strong>Phân phối khóa (<em>Key distribution</em>):</strong> <strong>1 bên</strong> chọn khóa bí mật rồi truyền cho các bên khác qua <strong>kênh an toàn</strong>.</li>
              <li><strong>Thỏa thuận khóa (<em>Key agreement</em>):</strong> <strong>2 hay nhiều bên</strong> cùng liên kết thiết lập khóa bí mật qua <strong>kênh công khai</strong>.</li>
            </ul>
          </li>
          <li><strong>4 rủi ro chính khi mã hóa CSDL:</strong>
            <ol style="margin-top:6px;">
              <li><strong>Mất khóa:</strong> mất vĩnh viễn toàn bộ dữ liệu đã mã hóa bằng khóa đó.</li>
              <li><strong>Khóa kém ngẫu nhiên:</strong> cơ chế sinh khóa yếu khiến kẻ tấn công dễ đoán ra khóa.</li>
              <li><strong>Lỗi thực thi mã hóa:</strong> làm lộ quy luật/mẫu (<em>pattern</em>) trong bản mã → suy ra được dữ liệu thật.</li>
              <li><strong>Truy cập khóa gián tiếp:</strong> lợi dụng app/dịch vụ cầm khóa → phòng bằng cách <strong>tách khóa khỏi mã nguồn</strong>, <strong>xác thực &amp; ủy quyền mỗi lần gọi giải mã</strong> và dùng kỹ thuật <strong>Honeycombing</strong> (hũ mật bẫy kẻ tấn công).</li>
            </ol>
          </li>
        </ul>

        <div class="callout info">
          <strong>Mẹo nhớ nhanh cho phòng thi:</strong>
          <strong>Không sửa app (trong suốt)</strong> → Mức lưu trữ, Mức CSDL, TDE.
          <strong>An toàn cả đường truyền &amp; chặn được DBA</strong> → Mức ứng dụng (nhưng phải sửa app).
          <strong>4 bước TDE SQL Server</strong> → <code>DMK → Chứng chỉ → DEK → Mã hóa</code> (mã hóa <code>.MDF</code> + <code>.LDF</code>, tốn thêm <code>32–48 byte/hàng</code>).
        </div>
      `
    },
    {
      title: '3. Chương 6 — Kiểm toán CSDL & Database IDS',
      html: `
        <ul>
          <li><strong>Kiểm toán CSDL (trả lời Ai? Từ đâu? Làm gì? Lúc nào?):</strong> đánh giá tính sẵn sàng/an toàn/chính xác, theo dõi hành động chi tiết, thu thập bằng chứng và buộc chịu trách nhiệm giải trình (<em>accountability</em>).</li>
          <li><strong>5 cơ chế kiểm toán cơ bản:</strong> (1) <em>Mandatory</em> (luôn bật); (2) <em>Standard</em> (<code>AUDIT_TRAIL</code>: câu lệnh, đặc quyền, đối tượng); (3) <em>Value-based</em> (ghi giá trị cũ/mới bằng trigger); (4) <em>FGA</em> (<code>DBMS_FGA.ADD_POLICY</code> theo điều kiện nội dung); (5) <em>DBA auditing</em> (<code>SYSDBA</code>). Oracle: MSA / Standard / FGA. SQL Server: Server Audit + Server/Database Audit Specification.</li>
        </ul>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Tiêu chí</th><th>Phát hiện Lạm dụng (Misuse)</th><th>Phát hiện Bất thường (Anomaly)</th></tr></thead>
          <tbody>
            <tr><td>Nguyên lý</td><td>Đối chiếu với CSDL mẫu chữ ký tấn công đã biết</td><td>Xây dựng Hồ sơ hành vi bình thường (Normal Profile)</td></tr>
            <tr><td>Ưu điểm</td><td>Nhanh, chính xác, ít cảnh báo giả, chỉ rõ lỗ hổng</td><td>Phát hiện được tấn công mới (zero-day / nội bộ)</td></tr>
            <tr><td>Nhược điểm</td><td>Không phát hiện tấn công mới; phải cập nhật mẫu</td><td>Tỷ lệ cảnh báo giả (false positive) cao, tốn huấn luyện</td></tr>
          </tbody>
        </table></div>
        <pre><code>HÌNH 1 — KIẾN TRÚC DATABASE IDS KẾT HỢP (Lạm dụng + Bất thường):
[User/App] ─(SQL/Log)─▶ [DBMS] ─▶ [Thu thập & Trích đặc trưng]
                                     ↙                      ↘
               [Phát hiện Lạm dụng ↔ CSDL Mẫu]    [Phát hiện Bất thường ↔ Hồ sơ bình thường]
                                     ↘                      ↙
                                  [Bộ tổng hợp & Ra quyết định: Cho phép / Cảnh báo / Chặn]

HÌNH 2 — HAI GIAI ĐOẠN CỦA ANOMALY DATABASE IDS:
(1) ĐÀO TẠO:   [Log SQL sạch] ─▶ [Trích đặc trưng (Role, Lệnh, Bảng/Cột, Giờ)] ─▶ [Học/Thống kê] ─▶ [Hồ sơ bình thường]
(2) PHÁT HIỆN: [SQL mới]      ─▶ [Trích đặc trưng] ─▶ [So sánh Hồ sơ bình thường] ─▶ (Lệch > ngưỡng → Cảnh báo/Chặn)</code></pre>
        <p><strong>Dự phòng:</strong> <em>NIDS</em> (Snort — biên mạng, không đọc gói mã hóa) vs <em>HIDS</em> (OSSEC — trên host, xác định user, đọc được dữ liệu đã giải mã). <em>Bảo vệ bộ nhớ OS:</em> Thanh ghi rào · Tái định vị <code>Vật lý = Logic + K</code> · Phân trang (phân mảnh nội vi) vs Phân đoạn (<code>cơ sở + giới hạn</code>, phân mảnh ngoại vi).</p>
      `
    }
  ],
  flashcards: [
    { id: 'fc-d5-1', front: '2 nguyên tắc cốt lõi của mã hóa dữ liệu trong CSDL?', back: '1. Dùng khóa ngẫu nhiên để mã hóa/giải mã. 2. Độ an toàn phụ thuộc thuật toán, khóa, kích thước khóa và cách thực thi thuật toán.' },
    { id: 'fc-d5-2', front: 'So sánh 3 chiến lược mã hóa CSDL theo vị trí triển khai?', back: 'Mức lưu trữ (trong suốt, được ăn cả ngã về không); Mức CSDL (bảng/hàng/cột, khó lập index); Mức ứng dụng (bảo vệ cả truyền dẫn, tốt RBAC nhưng phải sửa app).' },
    { id: 'fc-d5-3', front: '4 bước thiết lập TDE trong SQL Server và tệp nào được mã hóa?', back: 'Tạo DMK → Tạo Chứng chỉ bảo vệ bởi DMK → Tạo DEK bảo vệ bởi Chứng chỉ → Mã hóa cả tệp .MDF và .LDF bằng AES hoặc 3DES.' },
    { id: 'fc-d5-4', front: 'Phân biệt Phân phối khóa (Key distribution) và Thỏa thuận khóa (Key agreement)?', back: 'Phân phối khóa: 1 bên chọn khóa rồi gửi cho bên khác qua kênh an toàn. Thỏa thuận khóa: 2 hay nhiều bên cùng thiết lập khóa bí mật qua kênh công khai.' },
    { id: 'fc-d5-5', front: '4 rủi ro chính khi mã hóa CSDL và cách phòng truy cập khóa gián tiếp?', back: 'Mất khóa; khóa kém ngẫu nhiên; lỗi thực thi lộ mẫu; truy cập khóa gián tiếp (phòng bằng xác thực mỗi lời gọi giải mã và kỹ thuật Honeycombing).' },
    { id: 'fc-d5-6', front: '5 cơ chế kiểm toán cơ bản trong CSDL?', back: 'Mandatory auditing, Standard auditing (AUDIT_TRAIL), Value-based auditing (trigger), Fine-Grained Auditing (FGA), và DBA auditing.' },
    { id: 'fc-d5-7', front: 'So sánh Misuse Database IDS và Anomaly Database IDS?', back: 'Misuse so chữ ký đã biết (nhanh, ít báo giả nhưng sót zero-day). Anomaly so Normal Profile (bắt được zero-day/nội bộ nhưng cảnh báo giả cao).' },
    { id: 'fc-d5-8', front: '2 giai đoạn của Anomaly Database IDS hoạt động ra sao?', back: 'Đào tạo: lấy log SQL sạch trích đặc trưng xây Hồ sơ hành vi bình thường. Phát hiện: trích đặc trưng SQL mới so với hồ sơ, vượt ngưỡng thì cảnh báo/chặn.' }
  ],
  quizzes: [
    {
      id: 'q-d5-01',
      question: 'Nhược điểm đặc trưng của chiến lược mã hóa "Bên trong DBMS – mức lưu trữ (file/disk)" là gì?',
      options: [
        'Kiểu "được ăn cả ngã về không", không phân quyền theo hàng/cột',
        'Đòi hỏi phải viết lại toàn bộ mã nguồn của mọi ứng dụng kết nối',
        'Không thể chạy cùng với cơ chế xác thực tài khoản của hệ điều hành',
        'Làm mất hoàn toàn khả năng sao lưu các tệp cơ sở dữ liệu ra ngoài'
      ],
      answer: 0,
      explain: 'Mã hóa mức lưu trữ trong suốt với ứng dụng nhưng không phân tách được quyền theo bảng/hàng/cột (ai có quyền đọc tệp/admin đều thấy hết).'
    },
    {
      id: 'q-d5-02',
      question: 'Ưu điểm nổi bật của chiến lược mã hóa "Bên ngoài DBMS – mức ứng dụng" so với mã hóa trong DBMS là gì?',
      options: [
        'Không cần thay đổi bất kỳ dòng mã nào của ứng dụng hiện có',
        'Bảo vệ cả đường truyền, linh hoạt thuật toán và tốt RBAC',
        'Tự động tăng tốc độ lập chỉ mục B-Tree lên gấp đôi trên máy chủ DB',
        'Không cần quản lý khóa bí mật ở phía máy khách hay tầng ứng dụng'
      ],
      answer: 1,
      explain: 'Mã hóa mức ứng dụng bảo vệ dữ liệu ngay từ client (cả trên đường truyền), linh hoạt thuật toán và hỗ trợ RBAC tốt nhưng phải sửa ứng dụng.'
    },
    {
      id: 'q-d5-03',
      question: 'Hạn chế chính của chiến lược mã hóa "Bên trong DBMS – mức CSDL (bảng, hàng, cột)" là gì?',
      options: [
        'Không thể bảo vệ được dữ liệu ở mức chi tiết từng cột nhạy cảm',
        'Bắt buộc phải chuyển toàn bộ truy vấn sang định dạng bảng vĩ mô',
        'Làm giảm hiệu suất xử lý và gây phức tạp khi lập chỉ mục (index)',
        'Không tương thích với các hệ quản trị thương mại như Oracle hay SQL Server'
      ],
      answer: 2,
      explain: 'Mã hóa mức bảng/hàng/cột trong DBMS chi tiết hơn mức lưu trữ nhưng làm giảm hiệu suất và phức tạp việc lập chỉ mục.'
    },
    {
      id: 'q-d5-04',
      question: 'Loại thuật toán mã hóa nào cho phép so sánh trực tiếp (<, >, =) và xây dựng chỉ mục ngay trên dữ liệu đã mã hóa?',
      options: [
        'Mã hóa đồng cấu riêng tư (Privacy Homomorphism)',
        'Mã hóa so sánh nhanh từng byte (Fast comparison)',
        'Mã hóa hũ mật ngẫu nhiên (Honeycombing Cipher)',
        'Mã hóa bảo toàn thứ tự (OPE)'
      ],
      answer: 3,
      explain: 'Order-Preserving Encryption giữ nguyên quan hệ thứ tự giữa bản rõ và bản mã, cho phép so sánh và lập chỉ mục trên bản mã.'
    },
    {
      id: 'q-d5-05',
      question: 'Trong SQL Server, 4 bước thiết lập Mã hóa dữ liệu trong suốt (TDE) theo đúng thứ tự là gì?',
      options: [
        'Tạo DMK → Tạo Chứng chỉ → Tạo DEK → Thực hiện mã hóa',
        'Tạo DEK → Tạo DMK → Tạo Chứng chỉ → Thực hiện mã hóa',
        'Tạo Chứng chỉ → Tạo DEK → Tạo DMK → Thực hiện mã hóa',
        'Tạo DMK → Tạo DEK → Tạo Chứng chỉ → Thực hiện mã hóa'
      ],
      answer: 0,
      explain: '4 bước TDE chuẩn trong SQL Server: Tạo DMK (Database Master Key) → Tạo Chứng chỉ được bảo vệ bởi DMK → Tạo DEK bảo vệ bởi Chứng chỉ → Bật mã hóa.'
    },
    {
      id: 'q-d5-06',
      question: 'Trong SQL Server, cơ chế TDE sử dụng thuật toán AES hoặc 3DES để mã hóa hai loại tệp nào?',
      options: [
        'Tệp cấu hình .INI và tệp thực thi .EXE',
        'Tệp dữ liệu .MDF và tệp nhật ký .LDF',
        'Tệp khung nhìn .VIEW và tệp chỉ mục .IDX',
        'Tệp chứng chỉ .CER và tệp khóa .KEY'
      ],
      answer: 1,
      explain: 'TDE trong SQL Server mã hóa tự động cả tệp dữ liệu (.MDF) lẫn tệp nhật ký giao dịch (.LDF).'
    },
    {
      id: 'q-d5-07',
      question: 'Chi phí lưu trữ bổ sung xấp xỉ của TDE trên mỗi hàng cho một cột dữ liệu được mã hóa là bao nhiêu?',
      options: [
        'Khoảng 2 đến 4 byte mỗi hàng',
        'Khoảng 8 đến 12 byte mỗi hàng',
        'Khoảng 32 đến 48 byte mỗi hàng',
        'Khoảng 512 đến 1024 byte mỗi hàng'
      ],
      answer: 2,
      explain: 'Theo Slide Chương 4, hạn chế lưu trữ của TDE là phát sinh thêm khoảng 32–48 byte cho mỗi hàng dữ liệu ở cột mã hóa.'
    },
    {
      id: 'q-d5-08',
      question: 'Kỹ thuật "Honeycombing" (hũ mật) được đề cập trong Chương 4 dùng để giảm thiểu rủi ro nào khi mã hóa CSDL?',
      options: [
        'Rủi ro mất khóa khi ổ đĩa máy chủ bị hỏng vật lý',
        'Rủi ro suy giảm hiệu năng khi lập chỉ mục trên cột mã',
        'Rủi ro lỗi cú pháp SQL khi chuyển đổi sang TDE',
        'Rủi ro truy cập khóa gián tiếp qua app cầm khóa'
      ],
      answer: 3,
      explain: 'Để chống truy cập khóa gián tiếp qua ứng dụng/dịch vụ cầm khóa, ta kết hợp xác thực mỗi lần giải mã và kỹ thuật Honeycombing.'
    },
    {
      id: 'q-d5-09',
      question: 'Sự khác biệt giữa "Phân phối khóa" (Key distribution) và "Thỏa thuận khóa" (Key agreement) là gì?',
      options: [
        'Phân phối khóa truyền qua kênh an toàn; thỏa thuận khóa lập qua kênh công khai',
        'Phân phối khóa chỉ dùng cho mã hóa bất đối xứng; thỏa thuận khóa chỉ dùng cho TDE trên SQL Server',
        'Phân phối khóa không cần kênh truyền an toàn; thỏa thuận khóa bắt buộc phải trao khóa trực tiếp bằng tay',
        'Phân phối khóa chỉ thay đổi khóa một lần duy nhất; thỏa thuận khóa thay đổi khóa sau mỗi câu lệnh SELECT'
      ],
      answer: 0,
      explain: 'Key distribution: một nhóm chọn khóa bí mật và truyền sang nhóm khác qua kênh an toàn; Key agreement: hai hay nhiều bên cùng liên kết thiết lập khóa qua kênh công khai.'
    },
    {
      id: 'q-d5-10',
      question: 'Kiến trúc truy vấn trên dữ liệu mã hóa nào đại diện cho hướng "Proxy-based"?',
      options: [
        'MySQL, PostgreSQL và MS Access',
        'CryptDB, Monomi, ZeroDB',
        'Bell-Lapadula, Biba và SeaView',
        'Snort, OSSEC và Integrity Lock'
      ],
      answer: 1,
      explain: 'Các hệ thống truy vấn trên bản mã theo kiến trúc Proxy-based tiêu biểu gồm CryptDB, Monomi, ZeroDB và sản phẩm thương mại CipherCloud.'
    },
    {
      id: 'q-d5-11',
      question: 'Theo Slide Chương 4, độ bảo mật của dữ liệu đã mã hóa phụ thuộc vào 4 yếu tố nào?',
      options: [
        'Hệ điều hành, tốc độ mạng, dung lượng RAM và số lượng bảng',
        'Số lượng người dùng, mô hình E-R, tần suất sao lưu và tên cột',
        'Thuật toán, khóa, kích thước khóa và cách thực thi',
        'Số lần kiểm toán, phiên bản SQL, kích thước trang và khóa ngoại'
      ],
      answer: 2,
      explain: 'Nguyên tắc 2 của mã hóa: tính bảo mật phụ thuộc vào thuật toán mã hóa, khóa, kích thước khóa và cách triển khai (thực thi) thuật toán.'
    },
    {
      id: 'q-d5-12',
      question: 'Trong 5 cơ chế kiểm toán cơ bản của CSDL, cơ chế nào ghi lại cả giá trị CŨ và giá trị MỚI của dữ liệu bị thay đổi (thường cài đặt bằng Trigger)?',
      options: [
        'Kiểm toán bắt buộc (Mandatory auditing)',
        'Kiểm toán chuẩn (Standard auditing)',
        'Kiểm toán quản trị viên (DBA auditing)',
        'Kiểm toán theo giá trị (Value-based)'
      ],
      answer: 3,
      explain: 'Value-based auditing theo dõi và lưu lại chi tiết giá trị trước và sau khi thay đổi dữ liệu, thường triển khai thông qua Trigger.'
    },
    {
      id: 'q-d5-13',
      question: 'Cơ chế kiểm toán mịn FGA trong Oracle thường được cấu hình thông qua gói thủ tục nào?',
      options: [
        'DBMS_FGA.ADD_POLICY',
        'AUDIT_TRAIL.ENABLE_ALL',
        'DBMS_OBFUSCATION.ADD_KEY',
        'SERVER_AUDIT.CREATE_SPEC'
      ],
      answer: 0,
      explain: 'FGA (Fine-Grained Auditing) kiểm toán chi tiết theo điều kiện Boolean trên bảng/cột và cấu hình bằng DBMS_FGA.ADD_POLICY.'
    },
    {
      id: 'q-d5-14',
      question: 'Cơ chế kiểm toán nào trong Oracle luôn mặc định hoạt động để ghi lại các sự kiện hệ thống cốt lõi và không thể tắt?',
      options: [
        'Value-based Auditing',
        'Mandatory Auditing (MSA)',
        'Fine-Grained Auditing (FGA)',
        'Database Audit Specification'
      ],
      answer: 1,
      explain: 'Mandatory Auditing (MSA) mặc định luôn bật để ghi lại các hoạt động hệ thống thiết yếu bất kể Standard auditing có bật hay không.'
    },
    {
      id: 'q-d5-15',
      question: 'Trong SQL Server, 3 thành phần chính cấu thành hệ thống kiểm toán ở 2 mức Instance và Database là gì?',
      options: [
        'DMK, Chứng chỉ và DEK',
        'VPD, OLS và OAS',
        'Server Audit, Server & Database Audit Specification',
        'Mandatory Audit, Trigger Audit và Network Packet Audit'
      ],
      answer: 2,
      explain: 'SQL Server Audit gồm đối tượng Server Audit (định nghĩa đích Target) đi kèm Server Audit Specification (mức Instance) và Database Audit Specification (mức Database).'
    },
    {
      id: 'q-d5-16',
      question: 'Ưu điểm vượt trội của mô hình Database IDS dựa trên BẤT THƯỜNG (Anomaly-based) so với LẠM DỤNG (Misuse-based) là gì?',
      options: [
        'Tỷ lệ cảnh báo giả luôn bằng 0 và không cần giai đoạn huấn luyện',
        'Chỉ rõ chính xác mã lỗi CVE của từng lỗ hổng đã biết trước đó',
        'Không cần trích xuất đặc trưng câu lệnh SQL trước khi phân tích',
        'Phát hiện tấn công mới (zero-day) và nội bộ chưa có mẫu'
      ],
      answer: 3,
      explain: 'Anomaly IDS so sánh với hồ sơ hành vi bình thường nên phát hiện được cả tấn công mới (zero-day) hoặc truy vấn bất thường từ người dùng nội bộ.'
    },
    {
      id: 'q-d5-17',
      question: 'Nhược điểm cố hữu của mô hình Database IDS dựa trên LẠM DỤNG (Misuse / Signature-based) là gì?',
      options: [
        'Không phát hiện được các tấn công mới chưa có trong CSDL mẫu chữ ký',
        'Phát sinh rất nhiều cảnh báo giả ngay cả với các truy vấn bình thường',
        'Không thể phát hiện được các chuỗi chữ ký SQL Injection kinh điển',
        'Yêu cầu phải thu thập nhật ký sạch nhiều tháng để huấn luyện hồ sơ'
      ],
      answer: 0,
      explain: 'Misuse IDS phát hiện nhanh và chính xác các tấn công đã biết nhưng bất lực trước tấn công mới chưa có chữ ký và phải cập nhật mẫu liên tục.'
    },
    {
      id: 'q-d5-18',
      question: 'Trong giai đoạn ĐÀO TẠO (Training) của Anomaly Database IDS, đầu vào bắt buộc phải có đặc điểm gì?',
      options: [
        'Tập hợp càng nhiều mẫu tấn công SQL Injection càng tốt',
        'Nhật ký truy vấn SQL sạch (hợp lệ, không chứa tấn công)',
        'Danh sách toàn bộ khóa bí mật mã hóa của máy chủ CSDL',
        'Các bản ghi đã bị xóa trong quá trình thu hồi quyền System R'
      ],
      answer: 1,
      explain: 'Giai đoạn đào tạo phải dùng nhật ký truy vấn SQL sạch (không có tấn công) để xây dựng chuẩn xác Hồ sơ hành vi bình thường (Normal Profile).'
    },
    {
      id: 'q-d5-19',
      question: 'Trong kiến trúc Database IDS kết hợp cả 2 mô hình (Lạm dụng & Bất thường), sau khi lấy truy vấn/nhật ký từ DBMS, khối xử lý đầu tiên làm nhiệm vụ gì?',
      options: [
        'Tự động thực thi lệnh ROLLBACK hủy toàn bộ giao dịch hiện tại',
        'Mã hóa toàn bộ câu lệnh SQL bằng khóa công khai của kiểm toán viên',
        'Thu thập và trích xuất đặc trưng câu truy vấn SQL',
        'Chuyển đổi câu truy vấn SQL sang mô hình thực thể liên kết E-R'
      ],
      answer: 2,
      explain: 'Bộ thu thập & trích xuất đặc trưng chuyển câu truy vấn SQL/log thành các đặc trưng đầu vào cấp song song cho 2 nhánh Lạm dụng và Bất thường.'
    },
    {
      id: 'q-d5-20',
      question: 'Điểm khác nhau giữa NIDS (như Snort) và HIDS (như OSSEC) là gì?',
      options: [
        'NIDS đọc được dữ liệu đã mã hóa còn HIDS không đọc được dữ liệu mã hóa',
        'HIDS đặt tại biên mạng còn NIDS cài trực tiếp trên từng máy trạm',
        'NIDS xác định chính xác tài khoản người dùng còn HIDS không xác định được',
        'NIDS ở biên mạng khó đọc mã hóa; HIDS trên host biết user'
      ],
      answer: 3,
      explain: 'NIDS giám sát lưu lượng ở biên mạng (độc lập OS nhưng khó phân tích gói mã hóa); HIDS chạy trên host (xác định được user và dữ liệu sau giải mã).'
    },
    {
      id: 'q-d5-21',
      question: 'Trong các cơ chế bảo vệ bộ nhớ hệ điều hành, cơ chế "Phân trang" (Paging) và "Phân đoạn" (Segmentation) gặp loại phân mảnh nào tương ứng?',
      options: [
        'Phân trang gây phân mảnh nội vi; Phân đoạn gây phân mảnh ngoại vi',
        'Phân trang gây phân mảnh ngoại vi; Phân đoạn gây phân mảnh nội vi',
        'Cả phân trang và phân đoạn đều chỉ gây phân mảnh ngoại vi',
        'Cả phân trang và phân đoạn đều loại bỏ hoàn toàn mọi phân mảnh'
      ],
      answer: 0,
      explain: 'Phân trang chia khối cố định bằng nhau → phân mảnh nội vi; Phân đoạn chia theo đoạn logic kích thước khác nhau (cơ sở + giới hạn) → phân mảnh ngoại vi.'
    },
    {
      id: 'q-d5-22',
      question: 'Trong cơ chế bảo vệ bộ nhớ bằng thanh ghi tái định vị (Relocation), địa chỉ vật lý được tính từ địa chỉ logic và giá trị K theo công thức nào?',
      options: [
        'Vật lý = Logic - K',
        'Vật lý = Logic + K',
        'Vật lý = Logic × K',
        'Vật lý = Logic mod K'
      ],
      answer: 1,
      explain: 'Thanh ghi tái định vị cộng thêm độ dời K vào địa chỉ logic: Địa chỉ vật lý = Địa chỉ logic + K.'
    }
  ],
  oral: [
    {
      id: 'or-d5-1',
      question: 'Nêu lợi ích, 2 nguyên tắc và tác động của mã hóa dữ liệu đối với một tổ chức/doanh nghiệp?',
      answer: '<p><strong>8 lợi ích:</strong> bí mật, đơn giản hiệu quả, bảo vệ dữ liệu giá trị nhất, giảm rủi ro, an toàn hoạt động, duy trì cạnh tranh, bảo vệ dữ liệu outsource, tuân thủ quy định. <strong>2 nguyên tắc:</strong> khóa ngẫu nhiên; an toàn phụ thuộc thuật toán, khóa, độ dài khóa và cách thực thi. <strong>Tác động:</strong> có thể giảm mạnh hiệu suất tùy lượng dữ liệu, thuật toán và độ dài khóa.</p>'
    },
    {
      id: 'or-d5-2',
      question: 'Trình bày 3 chiến lược mã hóa CSDL theo vị trí triển khai và cơ chế TDE trong SQL Server?',
      answer: '<p><strong>3 chiến lược:</strong> (1) Trong DBMS – mức lưu trữ (trong suốt, không phân quyền hàng/cột); (2) Trong DBMS – mức CSDL (bảng/hàng/cột, giảm hiệu suất & khó index); (3) Ngoài DBMS – mức ứng dụng (bảo vệ cả truyền dẫn, tốt RBAC nhưng phải sửa app). <strong>TDE SQL Server:</strong> mã hóa <code>.MDF</code> &amp; <code>.LDF</code> (AES/3DES) qua 4 bước: <code>DMK → Chứng chỉ → DEK → Mã hóa</code>.</p>'
    },
    {
      id: 'or-d5-3',
      question: 'Trình bày các vấn đề quản lý khóa, Phân phối khóa vs Thỏa thuận khóa và 4 rủi ro khi mã hóa?',
      answer: '<p><strong>Quản lý khóa:</strong> nơi lưu, quyền truy cập, số lượng, tần suất đổi khóa, bảo vệ khóa; <em>Phân phối khóa</em> (1 bên tạo gửi qua kênh an toàn) vs <em>Thỏa thuận khóa</em> (nhiều bên cùng thiết lập qua kênh công khai). <strong>4 rủi ro:</strong> mất khóa, khóa kém ngẫu nhiên, lỗi thực thi lộ mẫu, truy cập khóa gián tiếp (phòng bằng <em>Honeycombing</em>).</p>'
    },
    {
      id: 'or-d5-4',
      question: 'Nêu vai trò và 5 cơ chế kiểm toán cơ bản cho CSDL?',
      answer: '<p><strong>Vai trò:</strong> đánh giá sẵn sàng/an toàn/chính xác, theo dõi hành động chi tiết, thu thập bằng chứng và buộc chịu trách nhiệm giải trình (<em>Ai? Từ đâu? Làm gì? Lúc nào?</em>). <strong>5 cơ chế:</strong> Mandatory, Standard (<code>AUDIT_TRAIL</code>), Value-based (trigger), FGA (<code>DBMS_FGA.ADD_POLICY</code>), DBA auditing.</p>'
    },
    {
      id: 'or-d5-5',
      question: 'So sánh Misuse vs Anomaly Database IDS và giải thích 2 giai đoạn của Anomaly Database IDS?',
      answer: '<p><strong>Misuse:</strong> so chữ ký đã biết (nhanh, ít báo giả nhưng không bắt được tấn công mới). <strong>Anomaly:</strong> so Normal Profile (bắt được zero-day/nội bộ nhưng báo giả cao). <strong>2 giai đoạn Anomaly:</strong> (1) <em>Đào tạo</em> từ log SQL sạch → trích đặc trưng → xây Hồ sơ bình thường; (2) <em>Phát hiện</em> lấy SQL mới → trích đặc trưng → so hồ sơ, vượt ngưỡng thì cảnh báo/chặn.</p>'
    }
  ],
  labs: [
    {
      id: 'lab-d5-1',
      title: 'Chương 4 — Mật mã trong CSDL (Lợi ích, Nguyên tắc & 3 Chiến lược)',
      promptHtml: `
        <p><strong>Yêu cầu tự luận (dạng câu lý thuyết trọng tâm 3 điểm):</strong></p>
        <ol>
          <li>Nêu các <strong>lợi ích</strong>, <strong>2 nguyên tắc</strong> và <strong>tác động</strong> của việc mã hóa dữ liệu đối với tổ chức, doanh nghiệp.</li>
          <li>Trình bày <strong>3 chiến lược mã hóa CSDL</strong> (trong DBMS mức lưu trữ, trong DBMS mức CSDL, ngoài DBMS mức ứng dụng) kèm ưu/nhược điểm và nêu khái quát cơ chế <strong>TDE</strong>.</li>
        </ol>
      `,
      hints: [
        'Nhớ đủ 2 nguyên tắc: khóa ngẫu nhiên + an toàn phụ thuộc (thuật toán, khóa, kích thước khóa, cách thực thi).',
        '3 chiến lược: Storage-level ("được ăn cả ngã về không"), Database-level (bảng/hàng/cột, khó index), Application-level (bảo vệ truyền dẫn, tốt RBAC nhưng sửa app).',
        'TDE: mã hóa trong suốt; SQL Server mã .MDF/.LDF qua 4 bước DMK → Chứng chỉ → DEK → Mã hóa.'
      ],
      rubric: [
        { id: 'r1', label: 'Nêu được lợi ích cốt lõi (bí mật, dữ liệu giá trị nhất, giảm rủi ro, outsource, tuân thủ)', weight: 2, required: true, matchAll: [['bi mat'], ['rui ro', 'outsource', 'tuan thu', 'canh tranh']] },
        { id: 'r2', label: 'Nêu đúng 2 nguyên tắc (khóa ngẫu nhiên; thuật toán/khóa/kích thước/triển khai) và tác động hiệu suất', weight: 3, required: true, matchAll: [['ngau nhien'], ['thuat toan', 'kich thuoc', 'do dai khoa'], ['hieu suat', 'hieu nang']] },
        { id: 'r3', label: 'Trình bày đủ 3 chiến lược: mức lưu trữ, mức CSDL và mức ứng dụng kèm ưu/nhược', weight: 3, required: true, matchAll: [['luu tru', 'storage'], ['muc csdl', 'database-level', 'hang', 'cot'], ['ung dung', 'application']] },
        { id: 'r4', label: 'Mô tả đúng TDE (trong suốt, .MDF/.LDF hoặc 4 bước DMK -> Chứng chỉ -> DEK)', weight: 2, required: true, matchAll: [['tde', 'trong suot'], ['dmk', 'dek', 'mdf', 'aes']] }
      ],
      sampleAnswer: `1. Lợi ích, Nguyên tắc và Tác động của mã hóa dữ liệu:
- Lợi ích: đảm bảo bí mật cá nhân/tổ chức; đơn giản hiệu quả; bảo vệ dữ liệu giá trị nhất; giảm rủi ro an toàn; bảo đảm an toàn hoạt động; duy trì tính cạnh tranh; bảo vệ dữ liệu thuê ngoài (outsource); tuân thủ quy định pháp lý.
- 2 nguyên tắc:
  + Dùng các khóa ngẫu nhiên để mã hóa và khóa tương ứng để giải mã.
  + Độ an toàn phụ thuộc vào thuật toán mã hóa, khóa, kích thước khóa và cách triển khai thuật toán.
- Tác động: ảnh hưởng đáng kể đến hiệu suất hệ thống nếu chiến lược mã hóa không hợp lý (phụ thuộc lượng dữ liệu, thuật toán và độ dài khóa).

2. Các chiến lược mã hóa CSDL & TDE:
- Bên trong DBMS – mức lưu trữ (Storage-level): mã hóa toàn bộ tệp/đĩa, trong suốt với ứng dụng nhưng kiểu "được ăn cả ngã về không", không phân quyền được theo bảng/hàng/cột.
- Bên trong DBMS – mức CSDL (Database-level): mã hóa theo bảng, hàng, cột; bảo vệ chi tiết và trong suốt với app nhưng giảm hiệu suất và phức tạp khi lập chỉ mục (index).
- Bên ngoài DBMS – mức ứng dụng (Application-level): ứng dụng tự mã hóa trước khi gửi xuống DB, bảo vệ cả truyền dẫn, linh hoạt thuật toán và hỗ trợ RBAC tốt, nhưng phải sửa đổi mã nguồn ứng dụng.
- Mã hóa dữ liệu trong suốt (TDE): tự động mã hóa/giải mã trong suốt với ứng dụng (tốn thêm ~32-48 byte/hàng). Trong SQL Server, TDE mã hóa tệp .MDF và .LDF bằng AES/3DES qua 4 bước: tạo DMK -> tạo Chứng chỉ -> tạo DEK -> thực hiện mã hóa.`,
      solutionHtml: `<p><strong>Đáp án chuẩn:</strong> Đủ 3 phần Lợi ích – 2 Nguyên tắc – Tác động hiệu suất; phân tích 3 chiến lược mã hóa (Lưu trữ / CSDL / Ứng dụng) và quy trình TDE (<code>DMK → Chứng chỉ → DEK → Mã hóa</code>).</p>`
    },
    {
      id: 'lab-d5-2',
      title: 'Chương 6 — Database IDS (Misuse vs Anomaly & 2 giai đoạn)',
      promptHtml: `
        <p><strong>Yêu cầu tự luận:</strong></p>
        <ol>
          <li>So sánh mô hình phát hiện xâm nhập CSDL dựa trên <strong>Lạm dụng (Misuse)</strong> và dựa trên <strong>Bất thường (Anomaly)</strong> (nguyên lý, ưu điểm, nhược điểm, ví dụ).</li>
          <li>Mô tả luồng hoạt động của <strong>kiến trúc Database IDS kết hợp</strong> và giải thích rõ <strong>2 giai đoạn (Đào tạo &amp; Phát hiện)</strong> của Anomaly Database IDS.</li>
        </ol>
      `,
      hints: [
        'Misuse so CSDL mẫu chữ ký đã biết (nhanh, ít báo giả, không bắt zero-day). Anomaly xây Normal Profile (bắt được zero-day/nội bộ, báo giả cao).',
        'Kiến trúc kết hợp: SQL/Log → Thu thập & Trích đặc trưng → chạy song song 2 nhánh Lạm dụng & Bất thường → Bộ tổng hợp ra quyết định (Cho phép / Cảnh báo / Chặn).',
        '2 giai đoạn Anomaly: (1) Đào tạo từ log SQL sạch → trích đặc trưng (role, lệnh, bảng/cột, thời gian) → lưu Hồ sơ bình thường; (2) Phát hiện đối chiếu SQL mới với hồ sơ, vượt ngưỡng → cảnh báo/chặn.'
      ],
      rubric: [
        { id: 'r1', label: 'So sánh đúng Misuse (mẫu chữ ký, ít báo giả, sót tấn công mới) và Anomaly (hồ sơ bình thường, bắt zero-day, báo giả cao)', weight: 3, required: true, matchAll: [['lam dung', 'misuse', 'chu ky'], ['bat thuong', 'anomaly', 'ho so'], ['zero-day', 'tan cong moi', 'canh bao gia', 'false positive']] },
        { id: 'r2', label: 'Mô tả đúng kiến trúc kết hợp (Thu thập & Trích đặc trưng -> song song 2 mô hình -> Ra quyết định)', weight: 3, required: true, matchAll: [['trich', 'dac trung'], ['ket hop', 'song song', 'tong hop', 'ra quyet dinh']] },
        { id: 'r3', label: 'Giải thích rõ giai đoạn Đào tạo (dùng nhật ký SQL sạch xây dựng Hồ sơ hành vi bình thường)', weight: 2, required: true, matchAll: [['dao tao', 'training'], ['sach', 'hop le'], ['ho so', 'normal profile']] },
        { id: 'r4', label: 'Giải thích rõ giai đoạn Phát hiện (so sánh SQL mới với hồ sơ, vượt ngưỡng -> cảnh báo/chặn)', weight: 2, required: true, matchAll: [['phat hien', 'detection'], ['nguong', 'so sanh', 'doi chieu'], ['canh bao', 'chan']] }
      ],
      sampleAnswer: `1. So sánh Misuse IDS và Anomaly IDS trong CSDL:
- Phát hiện Lạm dụng (Misuse / Signature-based): đối chiếu truy vấn với CSDL mẫu chữ ký tấn công đã biết (VD chuỗi SQL Injection ' OR '1'='1). Ưu điểm: nhanh, chính xác, tỷ lệ cảnh báo giả thấp. Nhược điểm: không phát hiện được tấn công mới (zero-day), phải cập nhật mẫu liên tục.
- Phát hiện Bất thường (Anomaly-based): xây dựng Hồ sơ hành vi bình thường (Normal Profile) và cảnh báo truy vấn sai lệch (VD user chỉ SELECT giờ hành chính bỗng DROP/DELETE lúc 2h sáng). Ưu điểm: phát hiện được tấn công mới (zero-day) và nội bộ. Nhược điểm: tỷ lệ cảnh báo giả (false positive) cao, tốn chi phí huấn luyện.

2. Kiến trúc Database IDS kết hợp:
Truy vấn SQL / Nhật ký từ DBMS -> Bộ thu thập & Trích xuất đặc trưng -> chuyển song song sang 2 nhánh: [Mô hình Lạm dụng <-> CSDL Mẫu chữ ký] và [Mô hình Bất thường <-> CSDL Hồ sơ hành vi bình thường] -> Bộ tổng hợp & Ra quyết định (Cho phép / Ghi log hoặc Cảnh báo DBA / Chặn phiên).

3. Hai giai đoạn của Anomaly Database IDS:
- Giai đoạn 1 — Đào tạo (Training): thu thập nhật ký truy vấn SQL sạch (hợp lệ, không có tấn công) của từng user/role, trích xuất đặc trưng (vai trò, loại lệnh SQL, bảng/cột, tần suất, khung giờ) và huấn luyện để lưu vào CSDL Hồ sơ hành vi bình thường (Normal Profile).
- Giai đoạn 2 — Phát hiện (Detection): trích xuất đặc trưng của mỗi câu truy vấn SQL mới rồi so sánh với Hồ sơ hành vi bình thường tương ứng; nếu độ lệch vượt ngưỡng cho phép thì gắn cờ bất thường để cảnh báo hoặc chặn kịp thời.`,
      solutionHtml: `
        <p><strong>Sơ đồ mẫu 1 — Kiến trúc Database IDS kết hợp (Lạm dụng + Bất thường):</strong></p>
        <svg viewBox="0 0 580 185" style="width:100%;height:auto;display:block;margin:6px 0 12px;background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:10px;" xmlns="http://www.w3.org/2000/svg">
          <defs><marker id="ids-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="var(--text-primary)"/></marker></defs>
          <rect x="14" y="16" width="120" height="36" rx="8" fill="var(--bg-surface-2)" stroke="var(--text-primary)" stroke-width="1.3"/><text x="74" y="38" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text-primary)">User / DBMS Log</text>
          <line x1="134" y1="34" x2="180" y2="34" stroke="var(--text-primary)" stroke-width="1.4" marker-end="url(#ids-a)"/>
          <rect x="184" y="16" width="212" height="36" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/><text x="290" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">Thu thập &amp; Trích xuất đặc trưng</text>
          <line x1="230" y1="52" x2="155" y2="82" stroke="var(--text-primary)" stroke-width="1.4" marker-end="url(#ids-a)"/>
          <line x1="350" y1="52" x2="425" y2="82" stroke="var(--text-primary)" stroke-width="1.4" marker-end="url(#ids-a)"/>
          <rect x="30" y="84" width="235" height="38" rx="8" fill="var(--bg-surface-2)" stroke="var(--text-primary)" stroke-width="1.3"/><text x="147" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text-primary)">Phát hiện Lạm dụng (Misuse)</text><text x="147" y="114" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">↔ CSDL Mẫu chữ ký tấn công</text>
          <rect x="315" y="84" width="235" height="38" rx="8" fill="var(--bg-surface-2)" stroke="var(--text-primary)" stroke-width="1.3"/><text x="432" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text-primary)">Phát hiện Bất thường (Anomaly)</text><text x="432" y="114" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">↔ CSDL Hồ sơ hành vi bình thường</text>
          <line x1="155" y1="122" x2="245" y2="144" stroke="var(--text-primary)" stroke-width="1.4" marker-end="url(#ids-a)"/>
          <line x1="425" y1="122" x2="335" y2="144" stroke="var(--text-primary)" stroke-width="1.4" marker-end="url(#ids-a)"/>
          <rect x="170" y="144" width="240" height="32" rx="8" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.4"/><text x="290" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="var(--success)">Tổng hợp &amp; Ra quyết định (Cho phép / Cảnh báo / Chặn)</text>
        </svg>
        <p><strong>Sơ đồ mẫu 2 — Hai giai đoạn của Anomaly Database IDS (Đào tạo &amp; Phát hiện):</strong></p>
        <svg viewBox="0 0 580 118" style="width:100%;height:auto;display:block;margin:6px 0 10px;background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:10px;" xmlns="http://www.w3.org/2000/svg">
          <defs><marker id="ids-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="var(--text-primary)"/></marker></defs>
          <text x="14" y="20" font-size="10.5" font-weight="700" fill="var(--accent)">(1) ĐÀO TẠO:</text>
          <rect x="100" y="7" width="115" height="28" rx="6" fill="var(--bg-surface-2)" stroke="var(--text-primary)" stroke-width="1.2"/><text x="157" y="25" text-anchor="middle" font-size="10" fill="var(--text-primary)">Log SQL sạch</text>
          <line x1="215" y1="21" x2="245" y2="21" stroke="var(--text-primary)" stroke-width="1.3" marker-end="url(#ids-b)"/>
          <rect x="248" y="7" width="128" height="28" rx="6" fill="var(--bg-surface-2)" stroke="var(--text-primary)" stroke-width="1.2"/><text x="312" y="25" text-anchor="middle" font-size="10" fill="var(--text-primary)">Trích đặc trưng &amp; Học</text>
          <line x1="376" y1="21" x2="406" y2="21" stroke="var(--text-primary)" stroke-width="1.3" marker-end="url(#ids-b)"/>
          <rect x="409" y="7" width="156" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4"/><text x="487" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">CSDL Hồ sơ bình thường</text>

          <text x="14" y="84" font-size="10.5" font-weight="700" fill="var(--success)">(2) PHÁT HIỆN:</text>
          <rect x="100" y="70" width="115" height="28" rx="6" fill="var(--bg-surface-2)" stroke="var(--text-primary)" stroke-width="1.2"/><text x="157" y="88" text-anchor="middle" font-size="10" fill="var(--text-primary)">Truy vấn SQL mới</text>
          <line x1="215" y1="84" x2="245" y2="84" stroke="var(--text-primary)" stroke-width="1.3" marker-end="url(#ids-b)"/>
          <rect x="248" y="70" width="128" height="28" rx="6" fill="var(--bg-surface-2)" stroke="var(--text-primary)" stroke-width="1.2"/><text x="312" y="88" text-anchor="middle" font-size="10" fill="var(--text-primary)">Trích đặc trưng &amp; So</text>
          <line x1="487" y1="35" x2="312" y2="68" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#ids-b)"/>
          <line x1="376" y1="84" x2="406" y2="84" stroke="var(--text-primary)" stroke-width="1.3" marker-end="url(#ids-b)"/>
          <rect x="409" y="70" width="156" height="28" rx="6" fill="var(--warning-soft)" stroke="var(--warning)" stroke-width="1.4"/><text x="487" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="var(--warning)">Lệch &gt; ngưỡng → Cảnh báo</text>
        </svg>
        <p><strong>Đáp án chuẩn:</strong> So sánh đủ Misuse vs Anomaly, trình bày kiến trúc kết hợp 2 nhánh song song và giải thích chuẩn 2 giai đoạn Đào tạo (log SQL sạch → Normal Profile) &amp; Phát hiện (đối chiếu ngưỡng → cảnh báo/chặn).</p>
      `
    }
  ],
  checklist: [
    'Thuộc 8 lợi ích, 2 nguyên tắc, tác động hiệu suất và 4 câu hỏi trước khi mã hóa CSDL',
    'So sánh gọn 3 chiến lược mã hóa (Lưu trữ / CSDL / Ứng dụng) và 4 bước TDE SQL Server',
    'Thuộc 5 cơ chế kiểm toán (Mandatory, Standard, Value-based, FGA, DBA)',
    'Vẽ lại trôi chảy 2 sơ đồ Database IDS (kiến trúc kết hợp + 2 giai đoạn Đào tạo/Phát hiện)'
  ]
};
