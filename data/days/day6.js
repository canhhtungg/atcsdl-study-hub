export const day6 = {
  day: 6,
  title: 'Tổng ôn Bẫy Phòng thi & Chiến thuật 90p',
  shortTitle: 'Bẫy Phòng thi',
  focus: 'Tổng hợp 8 cái bẫy kinh điển dễ mất điểm nhất trên cả 5 chuyên đề trọng tâm và chiến thuật phân bổ 90 phút viết bài tự luận.',
  theory: [
    {
      title: '1. Tám bẫy kinh điển hay mất điểm nhất trong phòng thi',
      html: `
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Chuyên đề</th><th>Lỗi hay mắc phải</th><th>Quy tắc phòng tránh tuyệt đối</th></tr></thead>
          <tbody>
            <tr><td><strong>System R</strong></td><td>Làm theo thứ tự dòng đề bài, bỏ sót <code>t=17 &lt; 25</code> hay <code>t=30 &lt; 33</code></td><td>Luôn kẻ bảng sắp xếp toàn bộ cạnh theo <code>t</code> tăng dần ở Bước 0.</td></tr>
            <tr><td><strong>System R (Không đệ quy)</strong></td><td>Quên trường hợp 3: xóa nhầm cạnh <code>B→C</code> hoặc quên thêm <code>A→C</code></td><td>Khi <code>t_BC &gt; t_AB</code> và có nguồn khác <code>&lt; t_BC</code>: <strong>vừa giữ <code>B→C</code> vừa thêm <code>A→C</code></strong>.</td></tr>
            <tr><td><strong>SDB Tracker Kiểu 1</strong></td><td>Chọn <code>|A| = k</code> khiến <code>|T| = k - 1 &lt; k</code> bị SDB chặn</td><td>Bắt buộc chọn <code>A</code> có <code>|A| ≥ k + 1</code> và kiểm lại mọi truy vấn ∈ <code>[k, N-k]</code>.</td></tr>
            <tr><td><strong>SDB Tracker Kiểu 2</strong></td><td>Gọi trực tiếp <code>SELECT COUNT(*) FROM NhanVien</code></td><td>Truy vấn toàn bảng có lực lượng <code>N &gt; N - k</code> bị cấm; phải tính <code>Q(T) + Q(¬T)</code>.</td></tr>
            <tr><td><strong>Integrity Lock</strong></td><td>Nhầm bộ khóa dùng theo <strong>HÀNG</strong> (<code>k0..k3</code>) thành theo <strong>CỘT</strong> (<code>K1..K4</code>)</td><td>Gạch chân từ "một hàng" hay "một cột" ngay khi đọc đề; tem dùng nhãn <em>dữ liệu</em>.</td></tr>
            <tr><td><strong>Bell-Lapadula</strong></td><td>Chỉ ghi quyền Đọc (<code>R</code>), bỏ quên quyền Ghi (<code>W</code>)</td><td>Luôn tra đủ 3 mức: <code>&gt;</code>→<code>R</code> · <code>=</code>→<code>R, W</code> · <code>&lt;</code>→<code>W</code>.</td></tr>
            <tr><td><strong>Thiết kế & Giấu ô</strong></td><td>Nhét FK trực tiếp cho quan hệ <code>n-n</code>; quên giấu bổ sung</td><td><code>n-n</code> bắt buộc tạo bảng trung gian; mọi hàng/cột đã giấu phải có <strong>≥ 2 ô</strong>.</td></tr>
            <tr><td><strong>Mật mã & IDS</strong></td><td>Nhầm <code>ADMIN</code> vs <code>GRANT OPTION</code>; quên log SQL <em>sạch</em> khi đào tạo IDS</td><td><code>ADMIN</code>=hệ thống, <code>GRANT</code>=đối tượng; Anomaly IDS đào tạo bằng <strong>log SQL sạch</strong>.</td></tr>
          </tbody>
        </table></div>
      `
    },
    {
      title: '2. Chiến thuật phân bổ 90 phút trong phòng thi tự luận',
      html: `
        <ul>
          <li><strong>20 phút — Câu 1 (Lý thuyết):</strong> trình bày gọn theo gạch đầu dòng, ưu tiên kẻ bảng so sánh (MAC vs DAC, DBMS vs OS, Misuse vs Anomaly, 3 chiến lược mã hóa) và vẽ sơ đồ minh họa khi đề hỏi cấu hình / kiến trúc.</li>
          <li><strong>25 phút — Câu 2 (System R):</strong> sắp xếp bảng <code>t</code> ra nháp, vẽ đồ thị rõ mũi tên + nhãn thời gian + dấu ngoặc quyền, giải thích rõ lý do giữ/xóa từng nút.</li>
          <li><strong>35 phút — Câu 3 (Bài tập lớn: Tracker + SQL / Integrity Lock + BLP / Thiết kế / Giấu ô):</strong> kiểm tra lại điều kiện biên (<code>[k, N-k]</code>, hàng hay cột, tổng <code>SUM</code>, khóa ngoại <code>FK</code>).</li>
          <li><strong>10 phút cuối — Rà soát lỗi:</strong> kiểm tra dấu ngoặc công thức SQL, đủ cả <code>R</code> và <code>W</code> trong BLP, đủ <code>≥ 2</code> ô giấu mỗi hàng/cột, không bỏ sót ý phụ <code>a/b/c</code>.</li>
        </ul>
      `
    }
  ],
  flashcards: [
    { id: 'fc-d6-1', front: 'Bẫy #1 của System R khi nhìn bảng đề bài?', back: 'Các dòng trong bảng thường không theo thứ tự thời gian (VD t=17 dưới t=25, t=30 dưới t=33). Phải sắp xếp t tăng dần trước khi giải.' },
    { id: 'fc-d6-2', front: 'Bẫy #2 của SDB Tracker Kiểu 1 với k = 2?', back: 'Chọn điều kiện A chỉ có 2 bản ghi (|A| = k) làm cho T = A ∧ ¬B chỉ còn 1 bản ghi (< k) bị chặn. Phải chọn |A| ≥ k + 1.' },
    { id: 'fc-d6-3', front: 'Bẫy #3 của SDB Tracker Kiểu 2 khi viết SQL?', back: 'Không được viết SELECT COUNT(*) FROM NhanVien không có WHERE để lấy Q(D), vì lực lượng N > N-k bị chặn. Phải tính Q(T) + Q(¬T).' },
    { id: 'fc-d6-4', front: 'Bẫy #4 của bài Integrity Lock?', back: 'Đọc nhầm khóa theo HÀNG (k0..k3) thành khóa theo CỘT (K1..K4), hoặc gắn nhầm nhãn người dùng vào tem thay vì nhãn của ô dữ liệu.' },
    { id: 'fc-d6-5', front: 'Bẫy #5 của bài phân quyền Bell-Lapadula?', back: 'Quên quyền Ghi (W) ở ô có nhãn cao hơn chủ thể (Clear < Class → chỉ W) và quên quyền Ghi (W) ở ô cùng nhãn (Clear = Class → R, W).' },
    { id: 'fc-d6-6', front: 'Bẫy #6 của bài Thiết kế CSDL quan hệ?', back: 'Đặt khóa ngoại trực tiếp cho quan hệ n-n thay vì tách bảng trung gian, hoặc thiếu cột LanThi trong PK của bảng Diem.' },
    { id: 'fc-d6-7', front: 'Bẫy #7 của bài Giấu ô (Cell Suppression)?', back: 'Chỉ giấu các ô nhạy cảm chính mà quên kiểm tra từng hàng/cột để giấu bổ sung cho đạt ≥ 2 ô giấu trên mỗi hàng/cột có giấu.' },
    { id: 'fc-d6-8', front: 'Bẫy #8 của Transaction & Anomaly IDS?', back: 'Transaction chuyển tiền thiếu thao tác ghi bảng journal hoặc ROLLBACK khi lỗi; Anomaly IDS quên nhấn mạnh đầu vào đào tạo là nhật ký SQL sạch.' }
  ],
  quizzes: [
    {
      id: 'q-d6-01',
      question: '[Bẫy System R] Cho B→C (S,I,U; t=13), E→C (S,D; t=20), C→D (S,D; t=25). Nếu E thu hồi ĐỆ QUY (S,D) của C, kết luận SAI thường gặp nhất là gì?',
      options: [
        'Kết luận nhầm D mất cả quyền S vì thấy E là người vừa cấp S cho C',
        'Kết luận D chỉ mất quyền D và giữ quyền S nhờ cạnh B → C tại t=13',
        'Kết luận C vẫn giữ nguyên bộ quyền (S, I, U) nhận từ B tại t=13',
        'Kết luận cạnh E → C bị xóa khỏi đồ thị sau lệnh thu hồi của E'
      ],
      answer: 0,
      explain: 'Lỗi kinh điển là quên nguồn sớm hơn B→C (t=13 < 25) nên xóa oan quyền S của D; thực tế D mất D nhưng vẫn giữ S.'
    },
    {
      id: 'q-d6-02',
      question: '[Bẫy System R] Trong thu hồi KHÔNG ĐỆ QUY A→B (t=18), cạnh B→G (t=20, S) còn thêm nguồn X→B (t=15, S). Xử lý nào dưới đây mới đúng chuẩn?',
      options: [
        'Xóa bỏ hoàn toàn cạnh B → G và chỉ giữ cạnh mới A → G (20, S)',
        'Vừa giữ B → G (20, S) vừa thêm A → G (20, S)',
        'Giữ nguyên cạnh B → G (20, S) và tuyệt đối không thêm A → G',
        'Xóa cả B → G lẫn X → B vì quyền S đã bị A thu hồi khỏi B'
      ],
      answer: 1,
      explain: 'Đây là Trường hợp 3 chuẩn theo Slide Ch2.1 tr.40–41: vừa giữ B→G (từ nguồn X) vừa thêm A→G giữ nguyên nhãn t=20.'
    },
    {
      id: 'q-d6-03',
      question: '[Bẫy System R] Khi gặp cạnh F→H (t=30, S,I) đứng sau dòng L→F (t=33, S,U) trong bảng đề bài, nếu N thu hồi không đệ quy (S,I) của F (t=25) thì F→H chịu tác động ra sao?',
      options: [
        'Giữ nguyên quyền S trên F → H vì L đã cấp S cho F trong bảng',
        'Xóa luôn quyền S và I của H khiến H không còn quyền truy nhập nào',
        'Thay bằng N → H (30, S, I) vì tại t=30 F chưa có từ L',
        'Giữ nguyên cả S và I trên F → H vì 30 lớn hơn thời điểm N cấp 25'
      ],
      answer: 2,
      explain: 'Sắp xếp lại thấy 30 < 33 nên tại t=30, F chỉ có nguồn duy nhất từ N(25) cho cả S lẫn I → thay hoàn toàn thành N→H (30, S, I).'
    },
    {
      id: 'q-d6-04',
      question: '[Bẫy SDB Tracker] Với bảng N=6, k=2, điều kiện tối thiểu của tập A khi tách C = A ∧ B (với |C|=1) trong Tracker Kiểu 1 là gì?',
      options: [
        'Phải chọn |A| = 1 để thu hẹp tối đa số bản ghi kiểm tra',
        'Phải chọn |A| = 2 để khớp đúng bằng ngưỡng k cho trước',
        'Phải chọn |A| = 5 để phủ gần hết bảng cơ sở dữ liệu',
        'Phải chọn |A| ≥ 3 (tức k + 1) để |T| = |A ∧ ¬B| ≥ 2'
      ],
      answer: 3,
      explain: 'Vì |T| = |A| - |C| = |A| - 1, để |T| ≥ k = 2 thì bắt buộc |A| ≥ k + 1 = 3 (và ≤ N - k = 4).'
    },
    {
      id: 'q-d6-05',
      question: '[Bẫy SQL Tracker] Trong bài tấn công Tracker Kiểu 2 (N=7, k=2), câu lệnh nào sau đây BỊ HỆ THỐNG CHẶN nếu gửi trực tiếp?',
      options: [
        'SELECT SUM(Luong) FROM NhanVien;',
        'SELECT SUM(Luong) FROM NhanVien WHERE Tuoi < 30;',
        'SELECT SUM(Luong) FROM NhanVien WHERE Tuoi >= 30;',
        'SELECT COUNT(*) FROM NhanVien WHERE Tuoi >= 30;'
      ],
      answer: 0,
      explain: 'Truy vấn không có WHERE trả trên toàn bảng N = 7 > N - k = 5 nên bị bộ kiểm soát kích cỡ tập truy vấn chặn; phải cộng 2 truy vấn T và ¬T.'
    },
    {
      id: 'q-d6-06',
      question: '[Bẫy Integrity Lock] Bảng 4 hàng × 4 cột cho 4 khóa bí mật k0, k1, k2, k3 dùng cho MỖI HÀNG. Ô ở Hàng 2, Cột 4 (Luong=5500, nhãn S) dùng khóa nào để gắn tem?',
      options: [
        'Dùng khóa k3 (vì nằm ở cột thứ 4)',
        'Dùng khóa k1 (vì nằm ở hàng thứ 2)',
        'Dùng khóa k2 (vì mang nhãn bảo mật S)',
        'Dùng đồng thời cả k1 và k3 lồng nhau'
      ],
      answer: 1,
      explain: 'Đề quy định mỗi khóa cho MỘT HÀNG nên toàn bộ 4 ô của Hàng 2 đều dùng khóa k1: E_k1(5500 + S).'
    },
    {
      id: 'q-d6-07',
      question: '[Bẫy Integrity Lock] Khi người dùng nhãn S truy xuất ô dữ liệu nhãn TS đã gắn tem Integrity Lock, nhãn nào được đưa vào công thức tính tem lúc lưu dữ liệu?',
      options: [
        'Nhãn S của người dùng đang gửi yêu cầu đọc',
        'Nhãn trung bình giữa S và TS do TFE tính',
        'Nhãn TS của chính ô dữ liệu cần bảo vệ',
        'Nhãn U mặc định của HQTCSDL không tin cậy'
      ],
      answer: 2,
      explain: 'Tem luôn được tính từ (Dữ liệu + Nhãn an toàn của ô dữ liệu đó), không phụ thuộc nhãn của người dùng truy xuất sau này.'
    },
    {
      id: 'q-d6-08',
      question: '[Bẫy Bell-Lapadula] Người dùng Minhph (nhãn S) nhìn vào 3 ô có nhãn lần lượt là C, S và TS. Bộ quyền đầy đủ tương ứng là gì?',
      options: [
        'C: R, W  |  S: R, W  |  TS: Không có quyền',
        'C: W  |  S: R, W  |  TS: R',
        'C: R  |  S: R  |  TS: Không có quyền',
        'C: R  |  S: R, W  |  TS: W'
      ],
      answer: 3,
      explain: 'Theo BLP: S > C → chỉ Đọc (R); S = S → Đọc & Ghi (R, W); S < TS → chỉ Ghi (W). Rất nhiều thí sinh bị mất điểm vì quên ghi W ở ô TS!'
    },
    {
      id: 'q-d6-09',
      question: '[Bẫy MAC/DAC] Sinh viên viết: "Cả MAC và DAC đều được sử dụng để xây dựng hệ thống an toàn nhiều mức (MLS)." Nhận định này đúng hay sai?',
      options: [
        'Sai — chỉ có MAC dùng cho hệ thống nhiều mức MLS dựa trên nhãn',
        'Đúng — DAC dùng cho MLS khi bật thêm tùy chọn WITH GRANT OPTION',
        'Sai — chỉ có DAC dùng cho MLS còn MAC chỉ dùng cho một mức nhãn',
        'Đúng — miễn là hệ quản trị CSDL có hỗ trợ ngôn ngữ mở rộng PL/SQL'
      ],
      answer: 0,
      explain: 'Trong 2 chính sách MAC và DAC, chỉ có MAC áp dụng cho hệ thống Multi-level Security (MLS).'
    },
    {
      id: 'q-d6-10',
      question: '[Bẫy Thiết kế CSDL] Một bài giải đặt thẳng MaDuAn vào bảng VatTu và MaVatTu vào bảng DuAn cho quan hệ n-n. Sai lầm này vi phạm quy tắc nào?',
      options: [
        'Vi phạm quy tắc chỉ mục duy nhất của giao dịch',
        'Vi phạm chuẩn hóa: quan hệ n-n phải tách bảng trung gian',
        'Vi phạm quy tắc Bell-Lapadula không được ghi xuống mức thấp',
        'Vi phạm quy tắc giấu bổ sung trên bảng thống kê vĩ mô'
      ],
      answer: 1,
      explain: 'Quan hệ n-n không được nhét FK trực tiếp vào 2 bảng gốc mà bắt buộc phải tách thành bảng trung gian (VD SuDung(MaDA, MaVT)).'
    },
    {
      id: 'q-d6-11',
      question: '[Bẫy Giấu ô] Một bảng thống kê vĩ mô 3×3 sau khi giấu ô nhạy cảm chỉ còn đúng 1 ô bị giấu ở Hàng 1 và 1 ô bị giấu ở Cột 3. Tình huống này tiềm ẩn lỗi gì?',
      options: [
        'Làm tổng toàn bảng thay đổi so với dữ liệu gốc ban đầu',
        'Vi phạm giới hạn kích thước tập truy vấn của Tracker Kiểu 2',
        'Kẻ tấn công lấy tổng hàng/cột trừ ô còn lại ra ô giấu',
        'Khiến hệ quản trị CSDL báo lỗi tràn kiểu dữ liệu khi tính SUM'
      ],
      answer: 2,
      explain: 'Thiếu bước giấu bổ sung (Secondary Suppression): mọi hàng và mọi cột có ô giấu phải có tối thiểu 2 ô bị giấu.'
    },
    {
      id: 'q-d6-12',
      question: '[Bẫy DCL SQL] Lệnh nào dưới đây là CÚ PHÁP SAI do nhầm lẫn giữa ADMIN OPTION và GRANT OPTION?',
      options: [
        'GRANT CREATE TABLE TO userA WITH ADMIN OPTION;',
        'GRANT SELECT, UPDATE ON NhanVien TO userA WITH GRANT OPTION;',
        'REVOKE SELECT ON NhanVien FROM userA CASCADE;',
        'GRANT CREATE TABLE TO userA WITH GRANT OPTION;'
      ],
      answer: 3,
      explain: 'CREATE TABLE là đặc quyền hệ thống nên phải đi kèm WITH ADMIN OPTION, không dùng WITH GRANT OPTION.'
    },
    {
      id: 'q-d6-13',
      question: '[Bẫy Chương 4 Mật mã] Nếu tổ chức muốn mã hóa CSDL mà KHÔNG phải sửa mã nguồn ứng dụng, đồng thời cần phân tách quyền chi tiết theo từng cột, chiến lược nào phù hợp hơn?',
      options: [
        'Mã hóa bên trong DBMS – mức CSDL (bảng, hàng, cột)',
        'Mã hóa bên trong DBMS – mức lưu trữ (toàn bộ tệp/đĩa)',
        'Mã hóa bên ngoài DBMS – mức ứng dụng (Client RAM)',
        'Chỉ mã hóa đường truyền mạng và lưu bản rõ trong bảng'
      ],
      answer: 0,
      explain: 'Mức ứng dụng phải sửa app; mức lưu trữ không phân quyền được theo cột; mức CSDL trong DBMS vừa trong suốt với app vừa chi tiết theo bảng/hàng/cột.'
    },
    {
      id: 'q-d6-14',
      question: '[Bẫy Chương 4 TDE] Điểm khác nhau dễ nhầm giữa TDE và mã hóa mức ứng dụng là gì?',
      options: [
        'TDE yêu cầu sửa toàn bộ câu lệnh SELECT còn mã hóa ứng dụng thì không',
        'TDE trong suốt tầng tệp nhưng không chặn user có quyền đọc',
        'TDE không tốn thêm bất kỳ byte lưu trữ nào còn mã hóa ứng dụng tốn 48 byte',
        'TDE chỉ mã hóa mật khẩu đăng nhập còn mã hóa ứng dụng chỉ mã hóa tệp .LDF'
      ],
      answer: 1,
      explain: 'TDE tự động mã hóa/giải mã trong suốt với app và user có quyền truy cập DB (chống đánh cắp tệp .MDF/.LDF vật lý), tốn thêm ~32–48 byte/hàng.'
    },
    {
      id: 'q-d6-15',
      question: '[Bẫy Chương 5 Gây nhiễu] Một thí sinh vẽ sơ đồ "Gây nhiễu dữ liệu dựa vào truy vấn" có bước tạo thêm một bản [CSDL đã gây nhiễu] lưu trữ riêng. Lỗi sai ở đây là gì?',
      options: [
        'Gây nhiễu theo truy vấn phải tạo ít nhất ba bản CSDL nhiễu song song',
        'Gây nhiễu theo truy vấn chỉ được áp dụng cho thống kê COUNT',
        'Nhầm sang Gây nhiễu cố định — theo truy vấn không tạo CSDL nhiễu mới',
        'Nhầm sang Gây nhiễu đầu ra — chỉ làm tròn sau khi xuất báo cáo'
      ],
      answer: 2,
      explain: 'Chỉ "Gây nhiễu cố định" mới tạo sẵn bản [CSDL đã gây nhiễu]; "Gây nhiễu dựa vào truy vấn" giữ nguyên CSDL gốc và áp hàm f_C trực tiếp mỗi khi có truy vấn.'
    },
    {
      id: 'q-d6-16',
      question: '[Bẫy Chương 6 IDS] Điểm sai trong phát biểu: "Giai đoạn đào tạo của Anomaly Database IDS nạp sẵn CSDL các mẫu tấn công SQL Injection để hệ thống học"?',
      options: [
        'Giai đoạn đào tạo chỉ nạp các câu lệnh DDL mà không dùng DML',
        'Anomaly IDS không có giai đoạn đào tạo mà chỉ có giai đoạn phát hiện',
        'SQL Injection chỉ xảy ra trên hệ điều hành nên không liên quan IDS CSDL',
        'Nhầm với Misuse IDS — đào tạo Anomaly IDS phải dùng nhật ký SQL sạch'
      ],
      answer: 3,
      explain: 'CSDL mẫu tấn công thuộc về Misuse IDS; giai đoạn đào tạo của Anomaly IDS dùng nhật ký SQL sạch (không có tấn công) để xây Normal Profile.'
    },
    {
      id: 'q-d6-17',
      question: '[Bẫy Chương 3 Kiến trúc] So sánh kiến trúc Kernelized và Integrity Lock (cùng thuộc Woods Hole), điểm phân biệt nào là chính xác?',
      options: [
        'Kernelized dựa vào Trusted OS (phân tách/khôi phục); Integrity Lock dùng TFE gắn tem mật mã',
        'Integrity Lock cần Trusted OS bắt buộc; Kernelized chạy trên hệ điều hành bất kỳ',
        'Kernelized nhân bản dữ liệu thấp lên cao; Integrity Lock chia nhỏ khóa chính thành hai bảng',
        'Integrity Lock không cần TFE ở giữa; Kernelized không cần đến HQTCSDL lưu trữ'
      ],
      answer: 0,
      explain: 'Cả hai đều thuộc Woods Hole (có TFE + Untrusted DBMS), nhưng Integrity Lock bảo vệ bằng tem mật mã còn Kernelized dựa vào Trusted OS thực hiện Phân tách & Khôi phục.'
    },
    {
      id: 'q-d6-18',
      question: '[Bẫy Chương 3 Oracle] Thí sinh nhầm vai trò giữa VPD và OLS trong Oracle. Khẳng định nào dưới đây đúng?',
      options: [
        'VPD triển khai kiểm toán mịn theo cột còn OLS triển khai sao lưu dữ liệu',
        'VPD bảo mật mức hàng bằng sửa truy vấn còn OLS triển khai MAC theo nhãn',
        'VPD mã hóa đường truyền mạng còn OLS quản lý mật khẩu đăng nhập OS',
        'Cả VPD và OLS đều là tên gọi khác của cơ chế kiểm toán bắt buộc MSA'
      ],
      answer: 1,
      explain: 'VPD (Virtual Private Database) sửa đổi truy vấn để bảo mật mức hàng; OLS (Oracle Label Security) gắn nhãn an toàn triển khai MAC.'
    },
    {
      id: 'q-d6-19',
      question: '[Bẫy Chương 1 Toàn vẹn] Khi nêu 8 cơ chế toàn vẹn tích hợp trong DBMS, cặp khái niệm nào dễ bị nhầm lẫn giá trị với nhau nhất?',
      options: [
        'PRIMARY KEY và FOREIGN KEY luôn có cùng tên cột',
        'DEFAULT và TRIGGER đều chạy trước khi tạo bảng',
        'NULL bị nhầm là bằng số 0 hoặc chuỗi rỗng ""',
        'CHECK và IDENTITY cùng dùng để đánh số thứ tự tự động'
      ],
      answer: 2,
      explain: 'Slide Ch1 nhấn mạnh lưu ý khi trình bày NOT NULL: giá trị NULL biểu thị chưa xác định, hoàn toàn khác 0 và khác chuỗi rỗng "".'
    },
    {
      id: 'q-d6-20',
      question: '[Bẫy Chương 1 Thuật ngữ] Phát biểu nào hay bị viết nhầm khi phân biệt SQL với PL/SQL và SQL Server?',
      options: [
        'SQL là ngôn ngữ truy vấn chuẩn gồm DDL, DML và DCL',
        'SQL Server là RDBMS thương mại của Microsoft sử dụng T-SQL',
        'PL/SQL là ngôn ngữ mở rộng thủ tục của SQL trên hệ quản trị Oracle',
        'Viết nhầm PL/SQL là một hệ quản trị CSDL ngang hàng với MySQL'
      ],
      answer: 3,
      explain: 'PL/SQL là ngôn ngữ lập trình thủ tục mở rộng của SQL trên Oracle, KHÔNG phải là một phần mềm DBMS như SQL Server hay MySQL.'
    },
    {
      id: 'q-d6-21',
      question: '[Bẫy Chương 3 DBMS vs OS] Trong 6 tiêu chí so sánh DBMS và OS, đâu là cặp đối lập đúng cho tiêu chí "Đối tượng động và tĩnh"?',
      options: [
        'OS quản lý đối tượng tĩnh; DBMS có thêm đối tượng động (View)',
        'OS quản lý đối tượng động như View; DBMS chỉ quản lý các tệp dữ liệu tĩnh trên đĩa',
        'Cả OS và DBMS chỉ bảo vệ đối tượng vật lý tĩnh đã cấp phát trước khi chạy',
        'DBMS không có khái niệm đối tượng động vì mọi bảng đều cố định khi CREATE TABLE'
      ],
      answer: 0,
      explain: 'Một điểm khác biệt quan trọng là DBMS phải bảo vệ cả những đối tượng sinh động lúc thực thi như View hay tập kết quả truy vấn.'
    },
    {
      id: 'q-d6-22',
      question: '[Chiến thuật phòng thi] Trong bài tập lớn SDB không ghi rõ tham số k (như bảng N=5), cách xử lý chuẩn để ăn trọn điểm là gì?',
      options: [
        'Bỏ qua bước kiểm soát kích cỡ và viết thẳng SELECT Luong WHERE ID=5',
        'Giả sử k = 2 (2 ≤ |X| ≤ 3) rồi giải đủ Tracker + SQL',
        'Chọn k = 4 để toàn bộ mọi câu truy vấn đều bị từ chối nhằm bảo mật tuyệt đối',
        'Đổi dữ liệu đề bài thêm 5 nhân viên mới để bảng có đủ 10 bản ghi'
      ],
      answer: 1,
      explain: 'Khi đề SDB N=5 không nêu rõ k, ta chủ động giả sử k = 2 (thỏa 0 ≤ k ≤ N/2 → miền hợp lệ 2 ≤ |X| ≤ 3) rồi thực hiện Tracker + SQL chuẩn.'
    }
  ],
  oral: [
    {
      id: 'or-d6-1',
      question: 'Nêu nhanh 4 lỗi sai kinh điển nhất ở System R và SDB Tracker cần kiểm tra trước khi nộp bài?',
      answer: '<p>(1) System R quên sắp xếp nhãn thời gian <code>t</code> tăng dần; (2) Thu hồi không đệ quy quên TH3 (vừa giữ <code>B→C</code> vừa thêm <code>A→C</code>); (3) Tracker Kiểu 1 chọn <code>|A|=k</code> làm <code>|T| &lt; k</code> bị chặn; (4) Tracker Kiểu 2 viết thẳng <code>SELECT COUNT(*)</code> toàn bảng thay vì <code>Q(T)+Q(¬T)</code>.</p>'
    },
    {
      id: 'or-d6-2',
      question: 'Nêu nhanh 4 lỗi sai kinh điển nhất ở Integrity Lock, BLP, Thiết kế CSDL và Giấu ô?',
      answer: '<p>(1) Integrity Lock nhầm khóa theo HÀNG thành theo CỘT; (2) BLP chỉ ghi quyền Đọc <code>R</code> mà quên quyền Ghi <code>W</code>; (3) Thiết kế CSDL không tách bảng trung gian cho quan hệ <code>n-n</code>; (4) Giấu ô quên bước giấu bổ sung để mỗi hàng/cột đã giấu có <code>≥ 2</code> ô.</p>'
    },
    {
      id: 'or-d6-3',
      question: 'Làm sao phân biệt không bao giờ nhầm giữa: ADMIN vs GRANT OPTION; VPD vs OLS; Gây nhiễu cố định vs Theo truy vấn?',
      answer: '<p><code>ADMIN</code>=hệ thống, <code>GRANT</code>=đối tượng. <code>VPD</code>=sửa đổi truy vấn mức hàng, <code>OLS</code>=nhãn bắt buộc MAC. <em>Cố định</em>=tạo sẵn SDB nhiễu 1 lần, <em>Theo truy vấn</em>=giữ SDB gốc và áp <code>f_C</code> mỗi truy vấn.</p>'
    },
    {
      id: 'or-d6-4',
      question: 'Chiến thuật phân bổ 90 phút cho đề 3 câu (Lý thuyết 3đ – System R 3đ – Bài tập lớn 4đ)?',
      answer: '<p>20 phút Câu 1 (gạch ý + bảng/sơ đồ) → 25 phút Câu 2 (nháp bảng sắp xếp <code>t</code> + vẽ sạch) → 35 phút Câu 3 (kiểm tra biên <code>[k, N-k]</code>, hàng/cột, SQL) → 10 phút dò lại toàn bài.</p>'
    }
  ],
  labs: [
    {
      id: 'lab-d6-1',
      title: 'Tổng kiểm tra — Phát hiện & Sửa 4 lỗi kinh điển phòng thi',
      promptHtml: `
        <p>Một bài làm thi thử mắc <strong>4 lỗi sai kinh điển</strong> sau đây. Hãy chỉ rõ <strong>vì sao sai</strong> và viết lại <strong>cách làm đúng chuẩn</strong> cho từng tình huống:</p>
        <ol>
          <li><strong>Tình huống 1 (SDB, N=6, k=2):</strong> Bảng có 2 người phòng Marketing và 3 người giới tính Nam; mục tiêu <code>C = (Phong='Marketing') ∧ (Tuoi=42) ∧ (GioiTinh='M')</code>. Thí sinh tách <code>A = (Phong='Marketing')</code> rồi dùng Tracker Kiểu 1.</li>
          <li><strong>Tình huống 2 (BLP):</strong> User nhãn <code>S</code> truy nhập bảng có 3 ô nhãn <code>C, S, TS</code>. Thí sinh kết luận: <em>"ô C được R, ô S được R, ô TS không có quyền"</em>.</li>
          <li><strong>Tình huống 3 (Integrity Lock):</strong> Đề cho 4 khóa <code>k0, k1, k2, k3</code> mỗi khóa dùng cho <em>một hàng</em>; thí sinh gắn tem ô <code>Luong=7500 (TS)</code> ở Hàng 4 là <code>E_k3(7500 + S)</code> (nhầm nhãn của user S).</li>
          <li><strong>Tình huống 4 (Anomaly Database IDS):</strong> Thí sinh viết: <em>"Giai đoạn đào tạo nạp các mẫu chữ ký tấn công SQL Injection vào hệ thống"</em>.</li>
        </ol>
      `,
      hints: [
        'TH1: |A|=2 dẫn đến |T| = |A ∧ ¬B| = 1 < k = 2 (bị chặn) → đổi sang A = (GioiTinh="M") có |A|=3 → |T|=2 hợp lệ.',
        'TH2: Thiếu quyền Ghi (W) ở ô S (đúng là R, W) và ở ô TS (đúng là W theo Clear <= Class).',
        'TH3: Tem phải mã hóa nhãn của Ô DỮ LIỆU (TS), tức E_k3(7500 + TS), không dùng nhãn của user.',
        'TH4: Nhầm với Misuse IDS; giai đoạn đào tạo của Anomaly IDS phải dùng nhật ký SQL sạch để xây Hồ sơ hành vi bình thường.'
      ],
      rubric: [
        { id: 'r1', label: 'Sửa đúng TH1: chỉ ra |T| = 1 < 2 bị chặn và đổi sang A = (GioiTinh="M") (|A|=3, |T|=2)', weight: 3, required: true, matchAll: [['< 2', '<2', 'bi chan'], ['gioitinh', 'nam', "'m'"]] },
        { id: 'r2', label: 'Sửa đúng TH2: bổ sung quyền Ghi W → ô C (R), ô S (R, W), ô TS (W)', weight: 3, required: true, matchAll: [['r, w', 'r,w', 'r/w'], ['ts', 'w']] },
        { id: 'r3', label: 'Sửa đúng TH3: sửa thành E_k3(7500 + TS) vì tem gắn nhãn của ô dữ liệu', weight: 2, required: true, matchAll: [['e_k3(7500 + ts)', 'e_k3(7500+ts)', '7500 + ts'], ['nhan du lieu', 'o du lieu', 'du lieu']] },
        { id: 'r4', label: 'Sửa đúng TH4: phân biệt với Misuse và nêu đúng đào tạo Anomaly dùng nhật ký SQL sạch xây Hồ sơ bình thường', weight: 2, required: true, matchAll: [['sach', 'hop le'], ['ho so', 'normal profile'], ['misuse', 'lam dung', 'chu ky']] }
      ],
      sampleAnswer: `1. Sửa Tình huống 1 (SDB Tracker Kiểu 1):
- Lỗi sai: chọn A = (Phong = 'Marketing') chỉ có |A| = 2 nên trình theo dõi T = A AND NOT B có |T| = 1 < 2 bị chặn bởi kiểm soát kích cỡ [2, 4].
- Cách sửa: chọn A = (GioiTinh = 'M') có |A| = 3 (hợp lệ), khi đó T = A AND NOT B có |T| = 2 thuộc [2, 4] hợp lệ để tính Count(C) và Sum(C, Luong).

2. Sửa Tình huống 2 (Bell-Lapadula):
- Lỗi sai: bỏ quên quy tắc *-Property (Not Write Down: Clear <= Class -> W).
- Cách sửa đầy đủ cho user nhãn S: ô C -> R; ô S -> R, W; ô TS -> W.

3. Sửa Tình huống 3 (Integrity Lock):
- Lỗi sai: nhầm nhãn của người dùng (S) vào trong công thức gắn tem.
- Cách sửa: tem phải mã hóa dữ liệu cùng nhãn của chính ô dữ liệu đó (TS) với khóa hàng 4 là k3 -> E_k3(7500 + TS).

4. Sửa Tình huống 4 (Anomaly Database IDS):
- Lỗi sai: nhầm lẫn sang mô hình Phát hiện Lạm dụng (Misuse IDS dùng CSDL mẫu chữ ký tấn công).
- Cách sửa: giai đoạn đào tạo của Anomaly IDS sử dụng nhật ký truy vấn SQL sạch (hợp lệ, không có tấn công) để trích xuất đặc trưng và xây dựng CSDL Hồ sơ hành vi bình thường (Normal Profile).`,
      solutionHtml: `<p><strong>Tổng kết sửa 4 lỗi:</strong> (1) Đổi <code>A=(GioiTinh='M')</code> để <code>|T|=2 ∈ [2,4]</code>; (2) BLP đủ <code>C: R | S: R, W | TS: W</code>; (3) <code>E_k3(7500 + TS)</code>; (4) Đào tạo Anomaly IDS dùng <strong>nhật ký SQL sạch</strong> xây <em>Normal Profile</em>.</p>`
    }
  ],
  checklist: [
    'Đọc kỹ lại bảng 8 bẫy phòng thi và đối chiếu với Sổ lỗi sai cá nhân',
    'Làm bấm giờ 90 phút tối thiểu 2 đề thi mẫu trong Kho đề thi (AT20 Mã 831 và Mã 943)',
    'Đạt trên 85% ở chế độ Trắc nghiệm tổng hợp 132 câu và dọn sạch Hàng đợi Vấn đáp cần ôn',
    'Ôn lướt lại Cheat-sheet 2 mặt ở trang Tra cứu trước khi thi'
  ]
};
