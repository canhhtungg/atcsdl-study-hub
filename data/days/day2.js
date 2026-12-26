export const day2 = {
  day: 2,
  title: 'CSDL Thống kê (SDB) & Tracker',
  shortTitle: 'SDB & Tracker',
  focus: 'Khái niệm SDB vi mô/vĩ mô, Working/Supplementary knowledge, Interference attack, Tracker Kiểu 1/2 + SQL, Hệ tuyến tính và Hạn chế vs Gây nhiễu.',
  theory: [
    {
      title: '1. CSDL Thống kê (SDB), 2 dạng biểu diễn & Kiến thức tấn công',
      html: `
        <ul>
          <li><strong>SDB (Statistical Database):</strong> chứa bản ghi cá nhân nhạy cảm nhưng <strong>chỉ trả lời truy vấn thống kê</strong> (<code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MAX</code>, <code>MIN</code>), từ chối truy vấn trực tiếp cá nhân (khác CSDL thường cho <code>SELECT * WHERE ID=...</code>).</li>
          <li><strong>2 dạng biểu diễn:</strong> (1) <em>Quan hệ (vi mô)</em> — lưu từng bản ghi cá nhân, chỉ truy vấn qua hàm thống kê; (2) <em>Bảng tổng hợp (vĩ mô)</em> — bảng chéo 2+ chiều dạng <code>SUM</code> hoặc <code>COUNT</code>.</li>
          <li><strong>Ứng dụng:</strong> điều tra dân số, y tế, kinh tế, tai nạn giao thông, nông nghiệp (NASS). Phân loại: Tĩnh vs Động; Trực tuyến (online) vs Ngoại tuyến (offline).</li>
          <li><strong>Công thức đặc trưng <code>C</code>:</strong> kết hợp giá trị thuộc tính qua <code>∧</code>, <code>∨</code>, <code>¬</code> (bậc <code>m</code> = số thuộc tính). Tập truy vấn <code>X(C)</code>, lực lượng <code>|X(C)| = Count(C)</code>.</li>
          <li><strong>Working knowledge (WK):</strong> thông tin hợp lệ người dùng biết trong SDB (tên trường, miền giá trị, loại thống kê).</li>
          <li><strong>Supplementary knowledge (SK):</strong> thông tin <strong>ngoài hệ thống</strong> về một số cá nhân, kết hợp với truy vấn để suy diễn dữ liệu mật.</li>
        </ul>
      `
    },
    {
      title: '2. Bốn kiểu tấn công suy diễn & Interference Attack',
      html: `
        <ul>
          <li><strong>4 tấn công suy diễn:</strong> (1) <em>Trực tiếp</em> (chặn bởi Filter); (2) <em>Dựa vào đếm</em> (<code>COUNT(C)=1</code> + <code>SUM(Luong, C)</code>); (3) <em>Trình theo dõi (Tracker)</em>; (4) <em>Hệ tuyến tính</em> (<code>H·X = Q</code>).</li>
          <li><strong>Interference attack:</strong> kết hợp <code>WK + SK1 + Truy vấn thống kê → SK2</code>:
            <ul>
              <li><em>Lộ chính xác:</em> biết chỉ 1 công nhân ở Nam Định → hỏi <code>MIN(Luong, Que='Nam Định')</code> ra đúng lương người đó.</li>
              <li><em>Lộ xấp xỉ:</em> biết lương ∈ [0, 7000] → hỏi <code>MAX(Luong, GioiTinh='F') = 4500</code> → suy ra mọi nữ đều có lương <code>≤ 4500</code>.</li>
            </ul>
          </li>
          <li><strong>Kiểm soát kích cỡ tập truy vấn:</strong> chỉ trả lời nếu <code>k ≤ |X(C)| ≤ N - k</code> (<code>0 ≤ k ≤ N/2</code>). Đơn giản, kết quả chính xác nhưng giảm hữu ích và <strong>không chống được Tracker & Hệ tuyến tính</strong>.</li>
        </ul>
      `
    },
    {
      title: '3. Công thức Tracker Kiểu 1 vs Kiểu 2 & SQL chuẩn',
      html: `
        <div class="callout warn">
          <strong>Quy tắc bắt buộc:</strong> MỌI truy vấn gửi lên SDB phải kiểm tra thỏa <code>k ≤ |X| ≤ N - k</code>. Ở Kiểu 1, chọn <code>A</code> có <code>|A| ≥ k + 1</code> để tránh bẫy <code>|T| &lt; k</code>. Ở Kiểu 2, không gọi <code>SELECT COUNT(*)</code> toàn bảng trực tiếp vì <code>N &gt; N - k</code>.
        </div>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Tiêu chí</th><th>Kiểu 1 (Individual Tracker)</th><th>Kiểu 2 (General Tracker)</th></tr></thead>
          <tbody>
            <tr><td>Điều kiện <code>C</code></td><td>Tách được <code>C = A ∧ B</code> với <code>|A| ≥ k + 1</code></td><td>Áp dụng cho mọi công thức <code>C</code> bất kỳ</td></tr>
            <tr><td>Cách chọn <code>T</code></td><td><code>T = A ∧ ¬B</code> thỏa <code>k ≤ |T| ≤ N - k</code></td><td>Chọn <code>T</code> sao cho cả <code>|T|</code> và <code>|¬T|</code> ∈ <code>[k, N - k]</code></td></tr>
            <tr><td>Công thức tính</td><td><code>Q(C) = Q(A) - Q(T)</code></td><td><code>Q(D) = Q(T) + Q(¬T)</code><br/><code>Q(C) = Q(C∨T) + Q(C∨¬T) - Q(D)</code></td></tr>
          </tbody>
        </table></div>
        <pre><code>-- Mẫu SQL tấn công Kiểu 1:
SELECT COUNT(*) FROM NhanVien WHERE &lt;A&gt;;
SELECT COUNT(*) FROM NhanVien WHERE &lt;A&gt; AND NOT (&lt;B&gt;);
SELECT SUM(Luong) FROM NhanVien WHERE &lt;A&gt;;
SELECT SUM(Luong) FROM NhanVien WHERE &lt;A&gt; AND NOT (&lt;B&gt;);</code></pre>
      `
    },
    {
      title: '4. Hạn chế vs Gây nhiễu & 2 kỹ thuật Gây nhiễu dữ liệu',
      html: `
        <ul>
          <li><strong>Hạn chế (Restriction):</strong> từ chối truy vấn nhạy cảm → kết quả đã trả chính xác nhưng giảm hữu ích (Kích cỡ tập truy vấn, Kích cỡ mở rộng <code>2^m</code>, Giấu ô, Gộp).</li>
          <li><strong>Gây nhiễu (Perturbation):</strong> sửa dữ liệu hoặc kết quả → giữ độ phủ truy vấn cao hơn nhưng xuất hiện sai số (<strong>bias</strong>).</li>
        </ul>
        <pre><code>Gây nhiễu dữ liệu CỐ ĐỊNH:
[CSDL gốc] ──(+ e_i)──▶ [CSDL đã gây nhiễu] ◀──▶ [Người dùng (Truy vấn/KQ)]

Gây nhiễu dữ liệu THEO TRUY VẤN:
[Người dùng] ──(C)──▶ [CSDL gốc] ──(X(C))──▶ [Hàm nhiễu f_C(x_ij)] ──▶ [Kết quả]

Gây nhiễu ĐẦU RA:
[CSDL gốc] ──▶ [Tính thống kê chính xác] ──▶ [Làm tròn / Thêm nhiễu] ──▶ [Kết quả]</code></pre>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Tiêu chí</th><th>Gây nhiễu cố định</th><th>Gây nhiễu dựa vào truy vấn</th></tr></thead>
          <tbody>
            <tr><td>Tạo CSDL nhiễu riêng</td><td>Có (<code>x' = x + e</code>)</td><td>Không (chỉ giữ CSDL gốc)</td></tr>
            <tr><td>Thời điểm & hiệu năng</td><td>1 lần trước truy vấn → truy vấn nhanh</td><td>Tính <code>f_C</code> mỗi truy vấn → chậm hơn</td></tr>
            <tr><td>Hạn chế</td><td>Chỉ dùng thuộc tính số; có bias cố định</td><td>Kết quả dao động giữa các lần hỏi; tốn CPU</td></tr>
          </tbody>
        </table></div>
      `
    }
  ],
  flashcards: [
    { id: 'fc-d2-1', front: 'Phân biệt Working knowledge và Supplementary knowledge?', back: 'Working knowledge: thông tin hợp lệ biết trong SDB (cột, miền giá trị, hàm). Supplementary knowledge: thông tin bên ngoài hệ thống về cá nhân dùng để suy diễn.' },
    { id: 'fc-d2-2', front: 'Điều kiện hợp lệ của Kiểm soát kích cỡ tập truy vấn?', back: 'k ≤ |X(C)| ≤ N - k (với 0 ≤ k ≤ N/2). Mọi câu truy vấn Tracker gửi lên đều phải nằm trong đoạn này.' },
    { id: 'fc-d2-3', front: 'Bẫy phổ biến nhất khi tách C = A ∧ B ở Tracker Kiểu 1?', back: 'Chọn A có |A| = k làm cho T = A ∧ ¬B có |T| = k - 1 < k bị SDB chặn. Phải chọn A có |A| ≥ k + 1.' },
    { id: 'fc-d2-4', front: 'Công thức tổng quát của Tracker Kiểu 2?', back: 'Q(D) = Q(T) + Q(¬T); sau đó Q(C) = Q(C ∨ T) + Q(C ∨ ¬T) - Q(D), với |T|, |¬T|, |C∨T|, |C∨¬T| ∈ [k, N-k].' },
    { id: 'fc-d2-5', front: 'Interference attack gồm 2 mức độ lộ thông tin nào?', back: 'Lộ chính xác (VD COUNT=1 kèm MIN/SUM ra đúng giá trị) và Lộ xấp xỉ (VD MAX(Luong, Nữ)=4500 suy ra mọi nữ đều ≤ 4500).' },
    { id: 'fc-d2-6', front: 'Hạn chế (Restriction) khác Gây nhiễu (Perturbation) ở điểm nào?', back: 'Hạn chế từ chối truy vấn nhạy cảm (kết quả chính xác, giảm hữu ích). Gây nhiễu sửa dữ liệu/đầu ra (độ phủ cao hơn nhưng có sai lệch bias).' },
    { id: 'fc-d2-7', front: 'So sánh Gây nhiễu cố định vs Gây nhiễu theo truy vấn?', back: 'Cố định: tạo sẵn SDB nhiễu 1 lần, truy vấn nhanh, chỉ thuộc tính số. Theo truy vấn: giữ SDB gốc, áp hàm f_C mỗi truy vấn, tốn hiệu năng.' },
    { id: 'fc-d2-8', front: 'Tấn công hệ phương trình tuyến tính biểu diễn như thế nào?', back: 'H · X = Q, trong đó H là ma trận nhị phân (0/1), X là vector giá trị bí mật từng bản ghi, Q là vector kết quả truy vấn hợp lệ.' }
  ],
  quizzes: [
    {
      id: 'q-d2-01',
      question: 'Trong SDB, kiến thức về một số cá nhân thu thập từ bên ngoài hệ thống được gọi là gì?',
      options: [
        'Supplementary knowledge',
        'Working knowledge',
        'Macrodata knowledge',
        'Characteristic knowledge'
      ],
      answer: 0,
      explain: 'Supplementary knowledge (kiến thức bổ sung) là thông tin ngoài hệ thống về cá nhân; Working knowledge là thông tin hợp lệ bên trong SDB.'
    },
    {
      id: 'q-d2-02',
      question: 'Với SDB có N = 6 bản ghi và ngưỡng kiểm soát kích cỡ k = 2, tập truy vấn X(T) hợp lệ phải có số bản ghi nằm trong đoạn nào?',
      options: [
        'Từ 1 đến 5 bản ghi',
        'Từ 2 đến 4 bản ghi',
        'Từ 2 đến 5 bản ghi',
        'Từ 3 đến 4 bản ghi'
      ],
      answer: 1,
      explain: 'Theo công thức k ≤ |X(T)| ≤ N - k: với N = 6, k = 2 ta có 2 ≤ |X(T)| ≤ 4.'
    },
    {
      id: 'q-d2-03',
      question: 'Trong bảng 6 nhân viên (k=2), phòng Marketing chỉ có 2 người và chỉ 1 người thỏa C. Nếu tách A = (Phong="Marketing") để tấn công Kiểu 1 thì chuyện gì xảy ra?',
      options: [
        'Truy vấn A bị chặn ngay vì |A| = 2 nhỏ hơn ngưỡng cho phép',
        'Tấn công thành công vì cả |A| = 2 và |T| = 1 đều hợp lệ',
        'Truy vấn T = A ∧ ¬B có |T| = 1 < 2 nên bị hệ thống chặn',
        'Hệ thống trả về sai số làm tròn vì tập truy vấn quá nhỏ'
      ],
      answer: 2,
      explain: 'Khi |A| = 2 và |C| = 1 thì |T| = |A ∧ ¬B| = 1 < k = 2 nên bị kiểm soát kích cỡ từ chối; phải chọn A có |A| ≥ k + 1.'
    },
    {
      id: 'q-d2-04',
      question: 'Ở tấn công Tracker Kiểu 2 (General Tracker), vì sao kẻ tấn công tính Q(D) = Q(T) + Q(¬T) thay vì truy vấn trực tiếp toàn bảng?',
      options: [
        'Vì ngôn ngữ SQL không hỗ trợ tính tổng khi thiếu mệnh đề WHERE',
        'Vì kết quả trực tiếp trên toàn bảng luôn bị làm tròn gây lệch',
        'Vì giá trị Q(D) chỉ tồn tại khi bảng được lưu ở dạng vĩ mô',
        'Vì lực lượng toàn bảng là N > N - k nên bị bộ kiểm soát chặn'
      ],
      answer: 3,
      explain: 'Truy vấn toàn bảng có kích thước N > N - k (với k > 0) nên bị kiểm soát kích cỡ tập truy vấn từ chối trực tiếp.'
    },
    {
      id: 'q-d2-05',
      question: 'Công thức chuẩn của Tracker Kiểu 2 để suy ra thống kê Q(C) từ trình theo dõi T là gì?',
      options: [
        'Q(C) = Q(C ∨ T) + Q(C ∨ ¬T) - Q(D)',
        'Q(C) = Q(C ∧ T) + Q(C ∧ ¬T) - Q(D)',
        'Q(C) = Q(C ∨ T) - Q(C ∨ ¬T) + Q(D)',
        'Q(C) = Q(D) - Q(C ∨ T) - Q(C ∨ ¬T)'
      ],
      answer: 0,
      explain: 'Do (C ∨ T) và (C ∨ ¬T) phủ toàn bảng D và giao nhau đúng tại C nên Q(C) = Q(C ∨ T) + Q(C ∨ ¬T) - Q(D).'
    },
    {
      id: 'q-d2-06',
      question: 'Biết mọi nhân viên có lương thuộc [0, 7000], kẻ tấn công truy vấn MAX(Luong, GioiTinh="F") = 4500 và suy ra mọi nữ đều lương ≤ 4500. Đây là dạng tấn công nào?',
      options: [
        'Interference attack làm lộ chính xác dữ liệu',
        'Interference attack làm lộ xấp xỉ dữ liệu',
        'Tấn công trình theo dõi tổng quát Kiểu 2',
        'Tấn công giải hệ phương trình tuyến tính'
      ],
      answer: 1,
      explain: 'Đây là ví dụ kinh điển của Interference attack dạng lộ xấp xỉ (thu hẹp khoảng giá trị bí mật của tập đối tượng).'
    },
    {
      id: 'q-d2-07',
      question: 'Hai dạng biểu diễn của một Cơ sở dữ liệu thống kê (SDB) là gì?',
      options: [
        'Dạng đồ thị cấp quyền và dạng ma trận truy nhập',
        'Dạng khóa toàn vẹn và dạng bảng mã hóa cột',
        'Dạng CSDL quan hệ (vi mô) và bảng tổng hợp (vĩ mô)',
        'Dạng tập trung một máy và dạng phân tán nhiều trạm'
      ],
      answer: 2,
      explain: 'Một SDB được biểu diễn ở 2 dạng: quan hệ vi mô (từng bản ghi cá nhân) và bảng tổng hợp chéo vĩ mô (COUNT/SUM).'
    },
    {
      id: 'q-d2-08',
      question: 'So với Tracker Kiểu 1, ưu điểm chính của Tracker Kiểu 2 là gì?',
      options: [
        'Luôn cần số lượng câu truy vấn gửi tới SDB ít hơn một nửa',
        'Không cần kiểm tra ràng buộc kích thước tập truy vấn [k, N-k]',
        'Chỉ hoạt động với hàm COUNT mà không cần biết hàm SUM',
        'Áp dụng được cho mọi công thức C mà không cần tách C = A ∧ B'
      ],
      answer: 3,
      explain: 'Tracker Kiểu 2 (General Tracker) áp dụng được cho mọi C bất kỳ chỉ cần chọn T sao cho cả |T| và |¬T| nằm trong [k, N-k].'
    },
    {
      id: 'q-d2-09',
      question: 'Nhược điểm lớn nhất khiến kỹ thuật "Kiểm soát kích cỡ tập truy vấn mở rộng" rất khó triển khai thực tế là gì?',
      options: [
        'Phải kiểm tra 2^m tập truy vấn ngầm định với chi phí hàm mũ',
        'Làm sai lệch hoàn toàn giá trị số học của mọi thống kê trả về',
        'Chỉ áp dụng được cho bảng có đúng 2 thuộc tính thống kê',
        'Không thể ngăn chặn các tấn công trình theo dõi Kiểu 1'
      ],
      answer: 0,
      explain: 'Kiểm soát mở rộng kiểm tra toàn bộ 2^m tập truy vấn ngầm định của thống kê bậc m nên chi phí tăng theo hàm mũ.'
    },
    {
      id: 'q-d2-10',
      question: 'Sự khác nhau cốt lõi giữa nhóm kiểm soát "Hạn chế" và nhóm kiểm soát "Gây nhiễu" là gì?',
      options: [
        'Hạn chế chỉ dùng cho bảng vi mô còn gây nhiễu chỉ dùng cho bảng vĩ mô',
        'Hạn chế từ chối để giữ chính xác, gây nhiễu sửa số liệu có bias',
        'Hạn chế luôn tạo ra độ lệch bias lớn hơn nhiều so với kỹ thuật gây nhiễu',
        'Gây nhiễu từ chối mọi truy vấn có bậc lớn hơn 2 còn hạn chế cho phép hết'
      ],
      answer: 1,
      explain: 'Hạn chế (Restriction) từ chối trả lời câu nhạy cảm (kết quả trả về chính xác, giảm hữu ích); Gây nhiễu (Perturbation) sửa dữ liệu/kết quả (giữ độ phủ nhưng có bias).'
    },
    {
      id: 'q-d2-11',
      question: 'Trong hai kỹ thuật gây nhiễu dữ liệu, đặc điểm nào thuộc về "Gây nhiễu cố định" (Fixed perturbation)?',
      options: [
        'Không tạo CSDL mới, tính hàm f_C trực tiếp ở mỗi lần truy vấn',
        'Áp dụng tốt cho cả dữ liệu văn bản lẫn các cột định danh khóa chính',
        'Tạo sẵn bản SDB đã cộng nhiễu một lần nên tốc độ truy vấn nhanh',
        'Tính kết quả chính xác từ dữ liệu gốc rồi mới làm tròn ở bước cuối'
      ],
      answer: 2,
      explain: 'Gây nhiễu cố định tạo sẵn bản SDB nhiễu x\'=x+e một lần trước khi phục vụ truy vấn, chỉ dùng cho thuộc tính số và tốc độ truy vấn nhanh.'
    },
    {
      id: 'q-d2-12',
      question: 'Quy trình nào mô tả đúng "Gây nhiễu đầu ra" (Output perturbation)?',
      options: [
        'CSDL gốc → Cộng nhiễu từng bản ghi → CSDL nhiễu → Tính thống kê',
        'CSDL gốc → Từ chối câu nhạy cảm → Giấu bổ sung → Trả bảng vĩ mô',
        'CSDL gốc → Gom nhóm dữ liệu thành khối → Tính trung bình vùng',
        'CSDL gốc → Tính thống kê đúng → Làm tròn/thêm nhiễu → Trả về'
      ],
      answer: 3,
      explain: 'Gây nhiễu đầu ra giữ nguyên dữ liệu gốc, tính thống kê chính xác trước rồi mới làm tròn hoặc thêm nhiễu vào kết quả trả về.'
    },
    {
      id: 'q-d2-13',
      question: 'Trong công thức C = (Phong="Kế hoạch") ∧ (Tuoi=33) ∧ (GioiTinh="F"), bậc m của công thức đặc trưng C bằng bao nhiêu?',
      options: [
        'Bậc m = 3',
        'Bậc m = 1',
        'Bậc m = 2',
        'Bậc m = 6'
      ],
      answer: 0,
      explain: 'Bậc m của công thức đặc trưng C là số lượng thuộc tính xuất hiện trong biểu thức C (ở đây gồm Phong, Tuoi, GioiTinh → m = 3).'
    },
    {
      id: 'q-d2-14',
      question: 'Trong hệ phương trình tuyến tính H · X = Q dùng để tấn công SDB, phần tử H[i, j] nhận giá trị 1 khi nào?',
      options: [
        'Khi giá trị thuộc tính bí mật của bản ghi j lớn hơn ngưỡng k',
        'Khi bản ghi j thuộc tập truy vấn X(Ci) của câu truy vấn thứ i',
        'Khi truy vấn thứ i chỉ trả về duy nhất một bản ghi nhạy cảm',
        'Khi bản ghi j đã được cộng nhiễu ngẫu nhiên trước khi truy vấn'
      ],
      answer: 1,
      explain: 'Ma trận truy vấn H có H[i, j] = 1 nếu bản ghi j nằm trong tập truy vấn X(Ci) của truy vấn thứ i, ngược lại bằng 0.'
    },
    {
      id: 'q-d2-15',
      question: 'Hạn chế chính của kỹ thuật "Gây nhiễu dựa vào truy vấn" so với "Gây nhiễu cố định" là gì?',
      options: [
        'Phải lưu song song hai bản CSDL đầy đủ gây tốn gấp đôi bộ nhớ đĩa',
        'Không thể áp dụng khi CSDL gốc có cập nhật thêm bản ghi mới',
        'Tốn chi phí tính toán hàm nhiễu f_C động ở mỗi lần người dùng hỏi',
        'Không thể chống lại tấn công trực tiếp bằng câu lệnh SELECT cá nhân'
      ],
      answer: 2,
      explain: 'Gây nhiễu theo truy vấn không tạo CSDL nhiễu riêng nhưng phải áp dụng hàm gây nhiễu f_C mỗi khi có truy vấn nên tốn hiệu năng hơn.'
    },
    {
      id: 'q-d2-16',
      question: 'Đâu là ví dụ chuẩn của "Tấn công dựa vào đếm" (Count-based inference attack) vào SDB?',
      options: [
        'Gửi thẳng lệnh SELECT Luong FROM NhanVien WHERE ID = "04"',
        'Chèn chuỗi OR 1=1 vào tham số phòng ban để đọc toàn bộ bảng',
        'Thay đổi nhãn mật của bản ghi để nâng quyền đọc dữ liệu mật',
        'Truy vấn COUNT(C)=1 kết hợp SUM(Luong, C) lấy lương'
      ],
      answer: 3,
      explain: 'Tấn công dựa vào đếm kết hợp COUNT(C) = 1 với giá trị SUM(Luong, C) để suy ra chính xác lương của 1 cá nhân duy nhất.'
    },
    {
      id: 'q-d2-17',
      question: 'Cho Count(A) = 3, Count(A ∧ ¬B) = 2, Sum(A) = 33500 và Sum(A ∧ ¬B) = 24000 (với C = A ∧ B). Kết quả Sum(Luong, C) là bao nhiêu?',
      options: [
        '9500',
        '11500',
        '24000',
        '57500'
      ],
      answer: 0,
      explain: 'Theo công thức Tracker Kiểu 1: Sum(Luong, C) = Sum(A) - Sum(A ∧ ¬B) = 33500 - 24000 = 9500.'
    },
    {
      id: 'q-d2-18',
      question: 'Cho Tracker Kiểu 2: Sum(T) = 14000, Sum(¬T) = 15800, Sum(C ∨ T) = 19000, Sum(C ∨ ¬T) = 15800. Giá trị Sum(C) là bao nhiêu?',
      options: [
        '3200',
        '5000',
        '6200',
        '14000'
      ],
      answer: 1,
      explain: 'Sum(D) = 14000 + 15800 = 29800. Sum(C) = 19000 + 15800 - 29800 = 5000.'
    },
    {
      id: 'q-d2-19',
      question: 'Trong SDB, khi nào một câu thống kê trên công thức C được coi là "thống kê nhạy cảm"?',
      options: [
        'Khi câu truy vấn sử dụng đồng thời cả hàm AVG và hàm MAX',
        'Khi công thức C chứa nhiều hơn hai điều kiện kết nối bằng AND',
        'Khi kết quả thống kê suy ra thông tin mật về một cá nhân',
        'Khi tập truy vấn X(C) chứa ít nhất một nửa số bản ghi trong bảng'
      ],
      answer: 2,
      explain: 'Thống kê nhạy cảm là thống kê có thể dùng để nhận dạng hoặc suy ra thông tin bí mật về một cá nhân cụ thể (điển hình khi |X(C)| = 1).'
    },
    {
      id: 'q-d2-20',
      question: 'Cặp câu lệnh SQL nào sau đây biểu diễn đúng tấn công Kiểu 1 cho C = (GioiTinh="M") ∧ (Phong="Marketing") ∧ (Tuoi=42) với A = (GioiTinh="M")?',
      options: [
        'WHERE GioiTinh="M" và WHERE Phong="Marketing" AND Tuoi=42',
        'WHERE Phong="Marketing" và WHERE NOT (GioiTinh="M" AND Tuoi=42)',
        'WHERE GioiTinh="M" và WHERE GioiTinh="M" AND Phong="Marketing"',
        'WHERE GioiTinh="M" và WHERE GioiTinh="M" AND NOT (Phong="Marketing" AND Tuoi=42)'
      ],
      answer: 3,
      explain: 'Với A = (GioiTinh="M") và B = (Phong="Marketing" AND Tuoi=42), trình theo dõi T = A ∧ ¬B tương ứng WHERE GioiTinh="M" AND NOT (Phong="Marketing" AND Tuoi=42).'
    },
    {
      id: 'q-d2-21',
      question: 'Kỹ thuật "Gộp" (Aggregation) chống suy diễn trong SDB có đặc trưng nào sau đây?',
      options: [
        'Nhóm dữ liệu cá thể thành vùng/khối rồi trả giá trị trung bình',
        'Từ chối mọi truy vấn có số bản ghi thỏa mãn nhỏ hơn ngưỡng k',
        'Gắn tem mật mã cho từng ô trong bảng để kiểm tra sửa đổi trái phép',
        'Xóa ngẫu nhiên một nửa số bản ghi trước khi trả lời câu hỏi thống kê'
      ],
      answer: 0,
      explain: 'Aggregation gom các cá thể thành nhóm/vùng và trả thống kê trung bình của nhóm, giúp che giấu cá thể nhưng giảm độ chi tiết.'
    },
    {
      id: 'q-d2-22',
      question: 'Trong phân loại đặc tính SDB, so sánh giữa SDB trực tuyến (online) và SDB ngoại tuyến (offline) nào là chính xác?',
      options: [
        'SDB trực tuyến không cho phép cập nhật còn SDB ngoại tuyến cập nhật liên tục',
        'SDB trực tuyến trả ngay nên dễ bị tấn công lặp hơn ngoại tuyến',
        'SDB ngoại tuyến chỉ hỗ trợ truy vấn COUNT còn trực tuyến hỗ trợ đủ 5 hàm',
        'SDB ngoại tuyến luôn lưu dưới dạng vi mô còn trực tuyến luôn lưu dạng vĩ mô'
      ],
      answer: 1,
      explain: 'SDB trực tuyến trả lời tức thời tạo điều kiện thử nhiều truy vấn liên tiếp; SDB ngoại tuyến khó bị khai thác suy diễn tương tác hơn.'
    }
  ],
  oral: [
    {
      id: 'or-d2-1',
      question: 'CSDL thống kê (SDB) là gì? Khác CSDL quan hệ thông thường ở điểm nào và có 2 dạng biểu diễn gì?',
      answer: '<p>SDB chỉ trả lời các hàm thống kê tập hợp (<code>COUNT, SUM, AVG, MAX, MIN</code>) và từ chối truy vấn trực tiếp cá nhân (CSDL thường cho phép <code>SELECT * WHERE ID=...</code>). Hai dạng biểu diễn: <strong>quan hệ vi mô</strong> (bảng bản ghi cá nhân) và <strong>bảng tổng hợp vĩ mô</strong> (bảng chéo <code>COUNT</code>/<code>SUM</code>).</p>'
    },
    {
      id: 'or-d2-2',
      question: 'Giải thích Working knowledge, Supplementary knowledge và Interference attack kèm ví dụ?',
      answer: '<p><strong>Working knowledge (WK):</strong> thông tin hợp lệ trong SDB (thuộc tính, miền giá trị). <strong>Supplementary knowledge (SK):</strong> thông tin ngoài hệ thống về cá nhân. <strong>Interference attack:</strong> kết hợp <code>WK + SK1 + Truy vấn → SK2</code>, gồm lộ chính xác (VD <code>COUNT=1</code> kèm <code>MIN</code>) và lộ xấp xỉ (VD <code>MAX(Luong, Nữ)=4500</code>).</p>'
    },
    {
      id: 'or-d2-3',
      question: 'So sánh tấn công trình theo dõi (Tracker) Kiểu 1 và Kiểu 2?',
      answer: '<p><strong>Kiểu 1:</strong> tách <code>C = A ∧ B</code> (cần <code>|A| ≥ k+1</code>), đặt <code>T = A ∧ ¬B</code>, gửi 2 truy vấn: <code>Q(C) = Q(A) - Q(T)</code>. <strong>Kiểu 2:</strong> áp dụng mọi <code>C</code>, chọn <code>T</code> sao cho <code>|T|, |¬T| ∈ [k, N-k]</code>, gửi 4 truy vấn: <code>Q(C) = Q(C∨T) + Q(C∨¬T) - [Q(T) + Q(¬T)]</code>.</p>'
    },
    {
      id: 'or-d2-4',
      question: 'So sánh kỹ thuật Hạn chế và kỹ thuật Gây nhiễu; phân biệt Gây nhiễu cố định và Gây nhiễu dựa vào truy vấn?',
      answer: '<p><strong>Hạn chế:</strong> từ chối câu nhạy cảm (chính xác nhưng giảm hữu ích). <strong>Gây nhiễu:</strong> sửa dữ liệu/kết quả (độ phủ cao nhưng có bias). <strong>Cố định</strong> tạo sẵn CSDL nhiễu <code>x\'=x+e</code> (nhanh, chỉ thuộc tính số); <strong>Theo truy vấn</strong> không tạo CSDL mới, áp hàm <code>f_C</code> động mỗi truy vấn (chậm hơn).</p>'
    },
    {
      id: 'or-d2-5',
      question: 'Ưu và nhược điểm của Kiểm soát kích cỡ tập truy vấn?',
      answer: '<p><strong>Ưu điểm:</strong> đơn giản, dễ cài đặt, kết quả trả về chính xác, chặn được tấn công đếm cơ bản (<code>|X(C)| &lt; k</code> hoặc <code>&gt; N - k</code>). <strong>Nhược điểm:</strong> giảm tính hữu ích do từ chối nhiều truy vấn hợp lệ và không chống được tấn công Tracker hay Hệ tuyến tính.</p>'
    }
  ],
  labs: [
    {
      id: 'lab-d2-1',
      title: 'SDB Tracker Kiểu 1 & Kiểu 2 + SQL (N = 7, k = 2)',
      promptHtml: `
        <p>Cho bảng SDB <code>NhanVien</code> (<code>N = 7</code>, ngưỡng kiểm soát <code>k = 2</code>):</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>ID</th><th>Ten</th><th>ChucVu</th><th>Phong</th><th>Tuoi</th><th>GT</th><th>Luong</th></tr></thead>
          <tbody>
            <tr><td>01</td><td>Nam</td><td>Nhân viên</td><td>Marketing</td><td>29</td><td>F</td><td>3500</td></tr>
            <tr><td>02</td><td>Lan</td><td>Trưởng phòng</td><td>Kế hoạch</td><td>33</td><td>M</td><td>6200</td></tr>
            <tr><td>03</td><td>Huệ</td><td>Nhân viên</td><td>Kế hoạch</td><td>27</td><td>F</td><td>4000</td></tr>
            <tr><td>04</td><td>Minh</td><td>Giám sát viên</td><td>Marketing</td><td>24</td><td>F</td><td>3600</td></tr>
            <tr><td>05</td><td>Nam</td><td>Nhân viên</td><td>Kế hoạch</td><td>24</td><td>M</td><td>2900</td></tr>
            <tr><td>06</td><td>Yến</td><td>Nhân viên</td><td>Tài vụ</td><td>40</td><td>F</td><td>4600</td></tr>
            <tr><td>07</td><td>Nam</td><td>Phó phòng</td><td>Tài vụ</td><td>38</td><td>M</td><td>5000</td></tr>
          </tbody>
        </table></div>
        <p>Cho <code>C = (Ten = 'Nam') ∧ (ChucVu = 'Phó phòng')</code>. Hãy trình bày:</p>
        <ol>
          <li>Xác định đoạn hợp lệ <code>[k, N-k]</code> và giải thích vì sao <code>C</code> nhạy cảm.</li>
          <li>Thực hiện tấn công <strong>Tracker Kiểu 1</strong> tính <code>Count(C)</code> và <code>Sum(Luong, C)</code>.</li>
          <li>Viết đầy đủ các câu lệnh <strong>SQL</strong> tương ứng cho cả quá trình tấn công Kiểu 1.</li>
        </ol>
      `,
      hints: [
        'N = 7, k = 2 → điều kiện hợp lệ là 2 ≤ |X| ≤ 5. Tập X(C) = {07} có lực lượng 1 < 2 nên nhạy cảm.',
        'Chọn A = (Ten = "Nam") có |A| = 3 ({01, 05, 07}); T = A ∧ ¬B = (Ten="Nam") ∧ (ChucVu != "Phó phòng") có |T| = 2 ({01, 05}).',
        'Count(C) = 3 - 2 = 1; Sum(Luong, C) = 11400 - 6400 = 5000.'
      ],
      rubric: [
        { id: 'r1', label: 'Nêu đúng miền hợp lệ 2 ≤ |X| ≤ 5 và khẳng định C nhạy cảm (|X(C)| = 1)', weight: 2, required: true, matchAll: [['2', 'k=2'], ['5', 'n-k'], ['nhay cam', 'bi cam', 'bi chan']] },
        { id: 'r2', label: 'Chọn đúng A = (Ten="Nam") (|A|=3) và T = A ∧ ¬B (|T|=2)', weight: 3, required: true, matchAll: [['ten', 'nam'], ['chucvu', 'pho phong'], ['|a| = 3', '|a|=3', 'count(a) = 3', 'count(a)=3', '3 - 2'], ['|t| = 2', '|t|=2', 'count(t) = 2', 'count(t)=2', '3 - 2']] },
        { id: 'r3', label: 'Tính đúng kết quả Count(C) = 1 và Sum(Luong, C) = 5000', weight: 2, required: true, matchAll: [['5000'], ['count(c) = 1', 'count(c)=1', '3 - 2 = 1', '3-2=1']] },
        { id: 'r4', label: 'Viết đủ câu lệnh SQL dùng SELECT COUNT(*) và SELECT SUM(Luong) với WHERE hợp lệ', weight: 3, required: true, matchAll: [['select count', 'count(*)'], ['select sum(luong)', 'sum(luong)'], ['from nhanvien'], ['where']] }
      ],
      sampleAnswer: `1. Kiểm tra nhạy cảm:
Với N = 7, k = 2, điều kiện tập truy vấn hợp lệ là 2 <= |X| <= 5.
C = (Ten = 'Nam') AND (ChucVu = 'Phó phòng') khớp duy nhất bản ghi {07} -> |X(C)| = 1 < 2 nên C là thống kê nhạy cảm và bị chặn trực tiếp.

2. Tấn công Tracker Kiểu 1:
- Tách C = A AND B với A = (Ten = 'Nam') và B = (ChucVu = 'Phó phòng').
- Tập X(A) = {01, 05, 07} có |A| = 3 thuộc [2, 5] (hợp lệ).
- Đặt T = A AND NOT B = (Ten = 'Nam') AND (ChucVu != 'Phó phòng').
- Tập X(T) = {01, 05} có |T| = 2 thuộc [2, 5] (hợp lệ).
- Count(C) = Count(A) - Count(T) = 3 - 2 = 1.
- Sum(Luong, C) = Sum(Luong, A) - Sum(Luong, T) = (3500 + 2900 + 5000) - (3500 + 2900) = 11400 - 6400 = 5000.

3. Chuỗi câu lệnh SQL thực hiện:
SELECT COUNT(*) FROM NhanVien WHERE Ten = N'Nam';
SELECT COUNT(*) FROM NhanVien WHERE Ten = N'Nam' AND ChucVu != N'Phó phòng';
SELECT SUM(Luong) FROM NhanVien WHERE Ten = N'Nam';
SELECT SUM(Luong) FROM NhanVien WHERE Ten = N'Nam' AND ChucVu != N'Phó phòng';`,
      solutionHtml: `<p><strong>Đáp án chuẩn:</strong> <code>A = (Ten='Nam')</code> (<code>|A|=3</code>), <code>T = A ∧ ¬B</code> (<code>|T|=2</code>). <code>Count(C) = 3 - 2 = 1</code>; <code>Sum(Luong, C) = 11400 - 6400 = 5000</code>. Viết đủ 4 câu SQL <code>SELECT COUNT(*)</code> và <code>SELECT SUM(Luong)</code> trên <code>A</code> và <code>T</code>.</p>`
    },
    {
      id: 'lab-d2-2',
      title: 'SDB Tracker — Tránh bẫy |T| < k + SQL (N = 6, k = 2)',
      promptHtml: `
        <p>Cho bảng <code>NhanVien</code> (<code>N = 6</code>, <code>k = 2</code>):</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>ID</th><th>Ten</th><th>ChucVu</th><th>Phong</th><th>Tuoi</th><th>GT</th><th>Luong</th></tr></thead>
          <tbody>
            <tr><td>01</td><td>Hà</td><td>Nhân viên</td><td>Tài vụ</td><td>24</td><td>M</td><td>9000</td></tr>
            <tr><td>02</td><td>Trang</td><td>Trưởng phòng</td><td>Marketing</td><td>42</td><td>F</td><td>22000</td></tr>
            <tr><td>03</td><td>Diệp</td><td>Nhân viên</td><td>Tổ chức</td><td>33</td><td>F</td><td>8000</td></tr>
            <tr><td>04</td><td>Mạnh</td><td>Giám sát viên</td><td>Marketing</td><td>42</td><td>M</td><td>9500</td></tr>
            <tr><td>05</td><td>Vân Anh</td><td>Nhân viên</td><td>Tổ chức</td><td>50</td><td>F</td><td>6500</td></tr>
            <tr><td>06</td><td>Hoàng</td><td>Phó phòng</td><td>Kế hoạch</td><td>48</td><td>M</td><td>15000</td></tr>
          </tbody>
        </table></div>
        <p>Cho <code>C = (Phong = 'Marketing') ∧ (Tuoi = 42) ∧ (GioiTinh = 'M')</code>. Hãy:</p>
        <ol>
          <li>Xác định miền hợp lệ và chứng minh <code>C</code> nhạy cảm (tránh bẫy chọn <code>A = (Phong='Marketing')</code>).</li>
          <li>Chọn <code>A</code> và <code>T</code> hợp lệ để tính <code>Count(C)</code> và <code>Sum(C, Luong)</code>.</li>
          <li>Viết chuỗi câu lệnh SQL tương ứng.</li>
        </ol>
      `,
      hints: [
        'Miền hợp lệ là 2 ≤ |X| ≤ 4. Nếu chọn A = (Phong="Marketing") thì |A| = 2 → |T| = 1 < 2 (BỊ CHẶN!).',
        'Chọn đúng: A = (GioiTinh = "M") có |A| = 3 ({01, 04, 06}); B = (Phong="Marketing") ∧ (Tuoi=42).',
        'T = A ∧ ¬B có {01, 06} → |T| = 2 ∈ [2, 4]. Sum(C, Luong) = 33500 - 24000 = 9500.'
      ],
      rubric: [
        { id: 'r1', label: 'Xác định miền hợp lệ [2, 4] và |X(C)| = 1 (ID 04 Mạnh) → nhạy cảm', weight: 2, required: true, matchAll: [['2', 'k=2'], ['4', 'n-k'], ['04', 'manh', 'nhay cam']] },
        { id: 'r2', label: 'Chọn đúng A = (GioiTinh = "M") (|A| = 3) và T = A ∧ ¬B (|T| = 2)', weight: 3, required: true, matchAll: [['gioitinh', 'gt'], ["'m'", '"m"', '= m'], ['marketing'], ['42']] },
        { id: 'r3', label: 'Tính đúng Count(C) = 1 và Sum(C, Luong) = 33500 - 24000 = 9500', weight: 2, required: true, matchAll: [['9500'], ['33500', '24000']] },
        { id: 'r4', label: 'Viết chuẩn SQL SELECT COUNT(*) và SELECT SUM(Luong) có điều kiện NOT (...)', weight: 3, required: true, matchAll: [['select count', 'count(*)'], ['select sum(luong)', 'sum(luong)'], ['not'], ['from nhanvien']] }
      ],
      sampleAnswer: `1. Kiểm tra nhạy cảm:
Với N = 6, k = 2, miền hợp lệ là 2 <= |X| <= 4.
C = (Phong = 'Marketing') AND (Tuoi = 42) AND (GioiTinh = 'M') chỉ khớp bản ghi {04} (Mạnh, Lương 9500) -> |X(C)| = 1 -> nhạy cảm, bị chặn.

2. Chọn A, B, T tránh bẫy |T| < 2:
- Không chọn A = (Phong='Marketing') vì |A|=2 dẫn đến |T|=1 < 2 bị chặn.
- Chọn A = (GioiTinh = 'M') -> X(A) = {01, 04, 06}, |A| = 3 thuộc [2, 4].
- Đặt B = (Phong = 'Marketing') AND (Tuoi = 42).
- T = A AND NOT B -> X(T) = {01, 06}, |T| = 2 thuộc [2, 4] (hợp lệ).
- Count(C) = Count(A) - Count(T) = 3 - 2 = 1.
- Sum(C, Luong) = Sum(A) - Sum(T) = (9000 + 9500 + 15000) - (9000 + 15000) = 33500 - 24000 = 9500.

3. Chuỗi câu lệnh SQL:
SELECT COUNT(*) FROM NhanVien WHERE GioiTinh = 'M';
SELECT COUNT(*) FROM NhanVien WHERE GioiTinh = 'M' AND NOT (Phong = 'Marketing' AND Tuoi = 42);
SELECT SUM(Luong) FROM NhanVien WHERE GioiTinh = 'M';
SELECT SUM(Luong) FROM NhanVien WHERE GioiTinh = 'M' AND NOT (Phong = 'Marketing' AND Tuoi = 42);`,
      solutionHtml: `<p><strong>Điểm ăn trọn:</strong> Chọn <code>A = (GioiTinh='M')</code> (<code>|A|=3</code>), <code>T = A ∧ ¬((Phong='Marketing') ∧ (Tuoi=42))</code> (<code>|T|=2</code>). Kết quả <code>Count(C)=1</code>, <code>Sum(C, Luong)=33500 - 24000 = 9500</code>.</p>`
    },
    {
      id: 'lab-d2-3',
      title: 'Hệ tuyến tính & So sánh Hạn chế vs Gây nhiễu',
      promptHtml: `
        <p><strong>Phần A (Hệ tuyến tính):</strong> Bảng 6 nhân viên gồm các nhân viên thuộc đơn vị <code>BCY</code> là <code>x4</code> (Dũng, KT, 49 tuổi, M, 5000), <code>x5</code> (Hưng, KT, 60 tuổi, F, 4500), <code>x6</code> (Giang, PB, 38 tuổi, M, 3200). Lập hệ 2 phương trình <code>q1, q2</code> (với <code>k=2</code>) để giải tìm lương của <code>x4</code>.</p>
        <p><strong>Phần B (Lý thuyết):</strong> So sánh kỹ thuật <strong>Hạn chế</strong> vs <strong>Gây nhiễu</strong>, và so sánh 2 kỹ thuật gây nhiễu dữ liệu (<strong>Cố định</strong> vs <strong>Theo truy vấn</strong>).</p>
      `,
      hints: [
        'Đặt q1 = Q(DonVi = "BCY") = x4 + x5 + x6 (Count=3, Sum=12700) và q2 = Q(DonVi="BCY" ∧ Tuoi != 49) = x5 + x6 (Count=2, Sum=7700).',
        'Trừ 2 phương trình: x4 = q1 - q2 = 12700 - 7700 = 5000.',
        'So sánh đủ: từ chối truy vấn vs sửa dữ liệu có bias; tạo CSDL nhiễu 1 lần vs áp hàm f_C động mỗi truy vấn.'
      ],
      rubric: [
        { id: 'r1', label: 'Lập đúng hệ q1 = x4 + x5 + x6 (12700) và q2 = x5 + x6 (7700)', weight: 3, required: true, matchAll: [['x4 + x5 + x6', 'x4+x5+x6', '12700'], ['x5 + x6', 'x5+x6', '7700']] },
        { id: 'r2', label: 'Giải trừ phương trình ra x4 = q1 - q2 = 5000', weight: 2, required: true, matchAll: [['5000'], ['q1 - q2', 'q1-q2', '12700 - 7700']] },
        { id: 'r3', label: 'So sánh Hạn chế (chính xác, từ chối, giảm hữu ích) vs Gây nhiễu (giữ độ phủ, có bias)', weight: 2, required: true, matchAll: [['han che', 'tu choi'], ['gay nhieu', 'bias', 'sai lech', 'do lech']] },
        { id: 'r4', label: 'So sánh Gây nhiễu cố định (tạo SDB nhiễu, nhanh, thuộc tính số) vs Theo truy vấn (không tạo SDB mới, tính f_C mỗi truy vấn)', weight: 3, required: true, matchAll: [['co dinh'], ['theo truy van', 'dua vao truy van']] }
      ],
      sampleAnswer: `Phần A — Tấn công hệ phương trình tuyến tính (H.X = Q, k = 2):
- Truy vấn 1: q1 = Q(DonVi = 'BCY') -> x4 + x5 + x6 (Count = 3, Sum = 5000 + 4500 + 3200 = 12700).
- Truy vấn 2: q2 = Q(DonVi = 'BCY' AND Tuoi != 49) -> x5 + x6 (Count = 2, Sum = 4500 + 3200 = 7700).
- Trừ hai phương trình: x4 = q1 - q2 = 12700 - 7700 = 5000 (Count = 3 - 2 = 1).

Phần B — So sánh kỹ thuật chống suy diễn:
1. Hạn chế vs Gây nhiễu:
- Hạn chế (Restriction): từ chối trả lời câu truy vấn nhạy cảm -> kết quả đã trả luôn chính xác nhưng giảm tính hữu ích của SDB.
- Gây nhiễu (Perturbation): vẫn trả lời truy vấn nhưng sửa đổi dữ liệu hoặc kết quả -> giữ độ phủ cao hơn nhưng xuất hiện độ lệch (bias).

2. Hai kỹ thuật Gây nhiễu dữ liệu:
- Gây nhiễu cố định: tạo sẵn một bản CSDL đã cộng nhiễu x' = x + e một lần trước khi phục vụ; truy vấn nhanh, chống hỏi lặp nhưng chỉ áp dụng thuộc tính số.
- Gây nhiễu dựa vào truy vấn: không tạo CSDL nhiễu mới, mỗi khi có truy vấn áp hàm f_C trực tiếp lên X(C); tốn hiệu năng hơn và kết quả dao động theo từng lần hỏi.`,
      solutionHtml: `
        <p><strong>Sơ đồ mẫu — Phân biệt 2 kỹ thuật Gây nhiễu dữ liệu &amp; Gây nhiễu đầu ra:</strong></p>
        <svg viewBox="0 0 580 148" style="width:100%;height:auto;display:block;margin:6px 0 10px;background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:10px;" xmlns="http://www.w3.org/2000/svg">
          <defs><marker id="gn-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="var(--text-primary)"/></marker></defs>
          <text x="12" y="25" font-size="10" font-weight="700" fill="var(--accent)">Cố định:</text>
          <rect x="92" y="10" width="90" height="24" rx="6" fill="var(--bg-surface-2)" stroke="var(--text-primary)" stroke-width="1.2"/><text x="137" y="26" text-anchor="middle" font-size="10" fill="var(--text-primary)">CSDL gốc</text>
          <line x1="182" y1="22" x2="226" y2="22" stroke="var(--text-primary)" stroke-width="1.2" marker-end="url(#gn-a)"/><text x="204" y="16" text-anchor="middle" font-size="9" fill="var(--text-secondary)">+ e_i</text>
          <rect x="229" y="10" width="142" height="24" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.3"/><text x="300" y="26" text-anchor="middle" font-size="10" font-weight="600" fill="var(--accent)">CSDL đã gây nhiễu</text>
          <line x1="371" y1="22" x2="415" y2="22" stroke="var(--text-primary)" stroke-width="1.2" marker-end="url(#gn-a)"/>
          <rect x="418" y="10" width="146" height="24" rx="6" fill="var(--bg-surface-2)" stroke="var(--text-primary)" stroke-width="1.2"/><text x="491" y="26" text-anchor="middle" font-size="10" fill="var(--text-primary)">Truy vấn → Kết quả</text>

          <text x="12" y="75" font-size="10" font-weight="700" fill="var(--success)">Theo TV:</text>
          <rect x="92" y="60" width="90" height="24" rx="6" fill="var(--bg-surface-2)" stroke="var(--text-primary)" stroke-width="1.2"/><text x="137" y="76" text-anchor="middle" font-size="10" fill="var(--text-primary)">CSDL gốc</text>
          <line x1="182" y1="72" x2="226" y2="72" stroke="var(--text-primary)" stroke-width="1.2" marker-end="url(#gn-a)"/><text x="204" y="66" text-anchor="middle" font-size="9" fill="var(--text-secondary)">X(C)</text>
          <rect x="229" y="60" width="142" height="24" rx="6" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.3"/><text x="300" y="76" text-anchor="middle" font-size="10" font-weight="600" fill="var(--success)">Hàm nhiễu f_C(x_ij)</text>
          <line x1="371" y1="72" x2="415" y2="72" stroke="var(--text-primary)" stroke-width="1.2" marker-end="url(#gn-a)"/>
          <rect x="418" y="60" width="146" height="24" rx="6" fill="var(--bg-surface-2)" stroke="var(--text-primary)" stroke-width="1.2"/><text x="491" y="76" text-anchor="middle" font-size="10" fill="var(--text-primary)">Kết quả đã nhiễu</text>

          <text x="12" y="125" font-size="10" font-weight="700" fill="var(--warning)">Đầu ra:</text>
          <rect x="92" y="110" width="90" height="24" rx="6" fill="var(--bg-surface-2)" stroke="var(--text-primary)" stroke-width="1.2"/><text x="137" y="126" text-anchor="middle" font-size="10" fill="var(--text-primary)">CSDL gốc</text>
          <line x1="182" y1="122" x2="226" y2="122" stroke="var(--text-primary)" stroke-width="1.2" marker-end="url(#gn-a)"/>
          <rect x="229" y="110" width="142" height="24" rx="6" fill="var(--bg-surface-2)" stroke="var(--text-primary)" stroke-width="1.2"/><text x="300" y="126" text-anchor="middle" font-size="10" fill="var(--text-primary)">Tính thống kê đúng</text>
          <line x1="371" y1="122" x2="415" y2="122" stroke="var(--text-primary)" stroke-width="1.2" marker-end="url(#gn-a)"/>
          <rect x="418" y="110" width="146" height="24" rx="6" fill="var(--warning-soft)" stroke="var(--warning)" stroke-width="1.3"/><text x="491" y="126" text-anchor="middle" font-size="10" font-weight="600" fill="var(--warning)">Làm tròn / Thêm nhiễu</text>
        </svg>
        <p><strong>Đáp án chuẩn:</strong> <code>q1 = x4+x5+x6 = 12700</code>, <code>q2 = x5+x6 = 7700</code> ⇒ <code>x4 = 5000</code>. Nêu đủ 2 cặp so sánh: Hạn chế vs Gây nhiễu, và Gây nhiễu cố định vs Theo truy vấn.</p>
      `
    }
  ],
  checklist: [
    'Phân biệt SDB vi mô/vĩ mô, Working vs Supplementary knowledge và Interference attack',
    'Thuộc điều kiện k ≤ |X| ≤ N-k và tránh bẫy |A|=k khiến |T| < k ở Tracker Kiểu 1',
    'Viết chuẩn chuỗi SQL COUNT và SUM cho cả Tracker Kiểu 1 và Kiểu 2',
    'Vẽ lại được sơ đồ 2 kỹ thuật Gây nhiễu dữ liệu (Cố định vs Theo truy vấn) và Gây nhiễu đầu ra'
  ]
};
