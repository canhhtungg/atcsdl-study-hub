export const day4 = {
  day: 4,
  title: 'Thiết kế CSDL, Giấu ô & Giao dịch',
  shortTitle: 'Thiết kế & Giấu ô',
  focus: 'Mô hình E-R → Lược đồ quan hệ (sửa lỗi n-n), 6 ý thiết kế an toàn, Kỹ thuật Giấu ô (Count, Sum n-k%, giấu bổ sung), 8 cơ chế toàn vẹn và 5 bước Giao dịch.',
  theory: [
    {
      title: '1. Thiết kế CSDL an toàn: E-R → Lược đồ → SQL',
      html: `
        <ul>
          <li><strong>5 bước vẽ E-R:</strong> (1) Tập thực thể (chữ nhật) → (2) Thuộc tính (elip) → (3) Khóa chính (gạch chân) → (4) Mối quan hệ (hình thoi) → (5) Bản số (<code>1-1</code>, <code>1-n</code>, <code>n-n</code>).</li>
          <li><strong>Chuyển E-R sang Lược đồ quan hệ:</strong>
            <ul>
              <li><code>1 - 1</code>: chuyển PK bên này sang làm FK + <code>UNIQUE</code> bên kia.</li>
              <li><code>1 - n</code>: chuyển PK bên <code>1</code> sang làm FK bên <code>n</code>.</li>
              <li><code>n - n</code>: <strong>bắt buộc tạo bảng trung gian</strong> có PK là tổ hợp 2 PK (thêm thuộc tính quan hệ như <code>Diem</code>, <code>LanThi</code>, <code>SoLuong</code>).</li>
            </ul>
          </li>
          <li><strong>5 bước thiết kế CSDL an toàn:</strong> Phân tích sơ bộ → Yêu cầu & chính sách an toàn (CIA, rủi ro, MAC/DAC) → Thiết kế khái niệm (E-R) → Thiết kế logic (lược đồ chuẩn) → Thiết kế vật lý (SQL, phân quyền, mã hóa, backup).</li>
          <li><strong>Khung 6 ý "Thiết kế an toàn cho CSDL trên":</strong> (1) Xác định bảng/cột nhạy cảm (CIA); (2) Chọn DBMS mạnh (Oracle, SQL Server); (3) Kiểm soát truy nhập (DAC/RBAC/MAC, đặc quyền tối thiểu); (4) Ràng buộc toàn vẹn (PK, FK, CHECK, TRIGGER); (5) Mã hóa lưu trữ & truyền dẫn (TDE/cột) + quản lý khóa; (6) Kiểm toán/nhật ký (Audit) + Sao lưu & phục hồi (Backup/Recovery).</li>
        </ul>
      `
    },
    {
      title: '2. Kỹ thuật Giấu ô (Cell Suppression)',
      html: `
        <ol>
          <li><strong>Thống kê <code>Count</code>:</strong> giấu mọi ô có <code>|X(C)| ≤ 1</code> (tức <code>Count = 0</code> hoặc <code>1</code>).</li>
          <li><strong>Thống kê <code>Sum</code> — Quy tắc "đáp ứng <code>n</code>, trội <code>k%</code>":</strong> ô nhạy cảm khi tổng <code>n</code> bản ghi lớn nhất chiếm <code>≥ k%</code> tổng giá trị ô đó: <code>d = a_j1 + ... + a_jn ≥ (k/100) · q(C)</code> (<code>n, k</code> do DBA giữ bí mật).</li>
          <li><strong>Giấu bổ sung (Secondary Suppression):</strong> sau khi giấu các ô nhạy cảm chính, kiểm tra từng hàng & từng cột; nếu hàng/cột chỉ có <strong>đúng 1 ô bị giấu</strong> thì có thể suy ngược bằng cách lấy <code>Tổng hàng/cột − các ô còn lại</code> → phải giấu bổ sung sao cho <strong>mọi hàng và mọi cột có ô bị giấu đều có ≥ 2 ô bị giấu</strong>.</li>
        </ol>
      `
    },
    {
      title: '3. Tám cơ chế Toàn vẹn & 5 giai đoạn Giao dịch',
      html: `
        <ul>
          <li><strong>8 cơ chế toàn vẹn tích hợp trong DBMS:</strong> (1) Kiểu dữ liệu (Data Type); (2) <code>NOT NULL</code> (<code>NULL ≠ 0</code> và <code>≠ ""</code>); (3) <code>DEFAULT</code>; (4) <code>IDENTITY</code>; (5) Ràng buộc <code>Constraints</code> (<code>PK, FK, UNIQUE, CHECK</code> — toàn vẹn ngữ nghĩa); (6) Luật <code>Rules</code>; (7) <code>Trigger</code>; (8) Chỉ mục <code>Indexes</code> (đặc biệt <code>UNIQUE INDEX</code>).</li>
          <li><strong>Giao dịch (Transaction — nguyên tắc <em>all or nothing</em>):</strong>
            <ol>
              <li>Bắt đầu (<code>START TRANSACTION</code> / <code>BEGIN</code>).</li>
              <li>Thực thi các lệnh DML (trừ <code>account_A</code>, cộng <code>account_B</code>, ghi <code>journal</code>).</li>
              <li>Kiểm tra lỗi & tính hợp lệ.</li>
              <li>Thành công → <code>COMMIT</code> (ghi vĩnh viễn).</li>
              <li>Thất bại → <code>ROLLBACK</code> (hủy toàn bộ, khôi phục trạng thái trước giao dịch).</li>
            </ol>
          </li>
        </ul>
        <pre><code>START TRANSACTION;
UPDATE account_A SET balance = balance - 500 WHERE account = 3209;
UPDATE account_B SET balance = balance + 500 WHERE account = 3208;
INSERT INTO journal VALUES (journal_seq.NEXTVAL, '1B', 3209, 3208, 500);
COMMIT WORK;</code></pre>
      `
    }
  ],
  flashcards: [
    { id: 'fc-d4-1', front: 'Quy tắc chuyển quan hệ 1-1, 1-n và n-n từ E-R sang Lược đồ?', back: '1-1: FK 1 bên + UNIQUE; 1-n: PK bên 1 sang làm FK bên n; n-n: BẮT BUỘC tạo bảng trung gian có PK kép (thêm thuộc tính quan hệ nếu có).' },
    { id: 'fc-d4-2', front: '6 ý chuẩn trả lời câu "Thiết kế an toàn cho CSDL trên"?', back: '1. Xác định dữ liệu nhạy cảm (CIA); 2. Chọn DBMS mạnh; 3. Phân quyền DAC/RBAC/MAC; 4. Ràng buộc toàn vẹn; 5. Mã hóa lưu trữ/truyền; 6. Kiểm toán + Sao lưu/Phục hồi.' },
    { id: 'fc-d4-3', front: 'Quy tắc "đáp ứng n, trội k%" trong kỹ thuật Giấu ô?', back: 'Ô Sum là nhạy cảm nếu tổng n bản ghi lớn nhất thỏa d = a_j1 + ... + a_jn ≥ (k/100) · q(C).' },
    { id: 'fc-d4-4', front: 'Nguyên tắc cốt lõi của Giấu bổ sung (Secondary Suppression)?', back: 'Mọi hàng và mọi cột có ô bị giấu phải chứa ít nhất 2 ô bị giấu để chặn kẻ tấn công lấy tổng hàng/cột trừ các ô còn lại.' },
    { id: 'fc-d4-5', front: '8 cơ chế toàn vẹn tích hợp sẵn trong DBMS?', back: 'Data Type, NOT NULL, DEFAULT, IDENTITY, Constraints (PK/FK/UNIQUE/CHECK), Rules, Triggers, và Indexes.' },
    { id: 'fc-d4-6', front: '5 giai đoạn hoàn tất một Giao dịch (Transaction)?', back: '1. START/BEGIN → 2. Thực thi các lệnh DML → 3. Kiểm tra lỗi → 4. Thành công thì COMMIT → 5. Lỗi thì ROLLBACK (all or nothing).' },
    { id: 'fc-d4-7', front: 'Tại sao bảng Diem quản lý thi lại lần 1, 2, 3 cần khóa chính (MaSV, MaMon, LanThi)?', back: 'Vì một sinh viên có thể thi một môn nhiều lần; nếu chỉ đặt PK (MaSV, MaMon) sẽ không lưu được nhiều lần thi khác nhau.' },
    { id: 'fc-d4-8', front: 'Điểm khác nhau giữa CHECK Constraint và Rule trong DBMS?', back: 'CHECK gắn trực tiếp vào bảng/cột cụ thể; Rule là đối tượng độc lập có thể tái sử dụng gắn cho nhiều cột khác nhau.' }
  ],
  quizzes: [
    {
      id: 'q-d4-01',
      question: 'Khi chuyển mối quan hệ nhiều - nhiều (n - n) từ mô hình E-R sang lược đồ quan hệ chuẩn, thao tác bắt buộc là gì?',
      options: [
        'Tạo thêm bảng trung gian có khóa chính gồm tổ hợp hai khóa chính',
        'Đưa khóa chính của hai thực thể chéo sang làm khóa ngoại trực tiếp',
        'Gộp toàn bộ thuộc tính của hai thực thể vào chung một bảng lớn',
        'Chỉ giữ lại khóa ngoại ở bảng nào có ít thuộc tính mô tả hơn'
      ],
      answer: 0,
      explain: 'Quan hệ n-n bắt buộc phải tách thành bảng trung gian (ví dụ ThamGia(MaPX, MaDA), Diem(MaSV, MaMon, LanThi)).'
    },
    {
      id: 'q-d4-02',
      question: 'Trong bài toán quản lý điểm sinh viên (có thi lại lần 1, 2, 3), khóa chính chuẩn nhất cho bảng Diem là gì?',
      options: [
        '(MaSV, MaMon)',
        '(MaSV, MaMon, LanThi)',
        '(MaSV, DiemThi)',
        '(MaMon, LanThi)'
      ],
      answer: 1,
      explain: 'Bổ sung LanThi vào khóa chính kép (MaSV, MaMon, LanThi) để phân biệt điểm của cùng một sinh viên ở nhiều lần thi cùng môn.'
    },
    {
      id: 'q-d4-03',
      question: 'Trong quan hệ 1 - n giữa Khoa (bên 1) và Nganh (bên n), khóa ngoại MaKhoa phải đặt ở bảng nào?',
      options: [
        'Đặt MaNganh làm khóa ngoại trong bảng Khoa',
        'Tạo thêm bảng trung gian Khoa_Nganh để nối hai bảng',
        'Đặt MaKhoa làm khóa ngoại trong bảng Nganh',
        'Không cần đặt khóa ngoại nếu cả hai bảng đều có tên riêng'
      ],
      answer: 2,
      explain: 'Với quan hệ 1 - n, ta chuyển khóa chính của bên 1 (MaKhoa) sang làm khóa ngoại ở bên n (bảng Nganh).'
    },
    {
      id: 'q-d4-04',
      question: 'Trong quan hệ 1 - 1 giữa SinhVien và HoSoLyLich, ràng buộc nào đi kèm khóa ngoại MaSV trong HoSoLyLich để bảo đảm tính 1 - 1?',
      options: [
        'Ràng buộc DEFAULT kết hợp IDENTITY',
        'Ràng buộc CHECK kiểm tra độ dài chuỗi',
        'Ràng buộc CASCADE khi chạy lệnh SELECT',
        'Ràng buộc UNIQUE trên cột MaSV'
      ],
      answer: 3,
      explain: 'Thêm UNIQUE trên cột khóa ngoại MaSV đảm bảo mỗi sinh viên chỉ gắn với tối đa một bản ghi hồ sơ lý lịch.'
    },
    {
      id: 'q-d4-05',
      question: 'Trong 5 bước thiết kế CSDL an toàn, bước "Xác định yêu cầu và chính sách an toàn" đứng ở vị trí nào?',
      options: [
        'Bước 2 — sau phân tích sơ bộ, trước thiết kế E-R',
        'Bước 5 — sau khi đã hoàn thành cài đặt vật lý các bảng SQL',
        'Bước 4 — nằm giữa thiết kế khái niệm E-R và thiết kế vật lý',
        'Bước 1 — thực hiện trước cả khi khảo sát phạm vi ứng dụng'
      ],
      answer: 0,
      explain: '5 bước: (1) Phân tích sơ bộ → (2) Yêu cầu & chính sách an toàn → (3) Thiết kế khái niệm (E-R) → (4) Thiết kế logic → (5) Thiết kế vật lý.'
    },
    {
      id: 'q-d4-06',
      question: 'Theo quy tắc giấu ô cho thống kê Count, các ô nào bị xem là ô nhạy cảm chính cần giấu?',
      options: [
        'Mọi ô có Count chia hết cho 2',
        'Mọi ô có Count ≤ 1 (0 hoặc 1)',
        'Mọi ô có Count lớn hơn hoặc bằng 3',
        'Chỉ các ô nằm ở cột tổng ngoài cùng'
      ],
      answer: 1,
      explain: 'Trong kỹ thuật giấu ô cho bảng vĩ mô, các ô có |X(C)| ≤ 1 (tức Count = 0 hoặc Count = 1) thuộc diện nhạy cảm chính.'
    },
    {
      id: 'q-d4-07',
      question: 'Một ô Sum có 2 nhân viên lương 1000 và 6500 (tổng ô = 7500). Với quy tắc "đáp ứng n = 1, trội k = 90%", ô này có bị giấu chính không?',
      options: [
        'Bị giấu vì giá trị 6500 lớn hơn trung bình 3750',
        'Bị giấu vì số lượng nhân viên trong ô chỉ bằng 2',
        'Không bị giấu vì tỷ lệ 6500 / 7500 = 86.7% < 90%',
        'Bị giấu vì hiệu hai mức lương lớn hơn 5000'
      ],
      answer: 2,
      explain: 'Với n=1, bản ghi lớn nhất là 6500 chiếm 6500/7500 = 86.7% < 90% nên KHÔNG vi phạm ngưỡng k=90% (nếu đổi k=80% thì sẽ bị giấu!).'
    },
    {
      id: 'q-d4-08',
      question: 'Trong bảng 3×3 TONGLUONG, các ô nhạy cảm chính là (1,2), (2,2) và (2,3). Cần giấu bổ sung ô nào để không thể suy ngược từ tổng hàng/cột?',
      options: [
        'Giấu bổ sung ô (3,1) để cân đối đường chéo chính',
        'Giấu bổ sung ô (2,1) để hàng 2 có cả ba ô bị giấu',
        'Không cần giấu thêm vì đã có đủ ba ô bị giấu trên bảng',
        'Giấu bổ sung ô (1,3) là giao của Hàng 1 và Cột 3'
      ],
      answer: 3,
      explain: 'Hàng 1 mới có 1 ô giấu là (1,2) và Cột 3 mới có 1 ô giấu là (2,3) → giấu bổ sung giao điểm (1,3) giúp mọi hàng/cột đã giấu đều có ≥ 2 ô giấu.'
    },
    {
      id: 'q-d4-09',
      question: 'Vì sao phải thực hiện "Giấu bổ sung" (Secondary Suppression) sau khi đã giấu các ô nhạy cảm chính?',
      options: [
        'Chặn lấy tổng hàng/cột trừ các ô còn lại suy ra ô giấu',
        'Để làm tăng tốc độ tính toán tổng cộng ở hàng cuối cùng của bảng',
        'Để chuyển đổi bảng tổng hợp vĩ mô về lại bảng quan hệ vi mô ban đầu',
        'Để giảm số lượng ô cần kiểm tra theo quy tắc đáp ứng n trội k%'
      ],
      answer: 0,
      explain: 'Nếu một hàng hoặc cột chỉ có đúng 1 ô bị giấu, kẻ tấn công chỉ cần lấy Tổng hàng/cột trừ các ô hiển thị là tìm ra chính xác giá trị ô đó.'
    },
    {
      id: 'q-d4-10',
      question: 'Nếu đổi ngưỡng của ô lương (1000 + 6500 = 7500) sang n = 1, k = 80%, kết luận nào đúng?',
      options: [
        'Ô vẫn an toàn vì số lượng bản ghi bằng 2 lớn hơn 1',
        'Ô trở thành nhạy cảm chính vì 6500 / 7500 = 86.7% ≥ 80%',
        'Ô chỉ bị giấu nếu tổng hàng chứa nó vượt quá 50000',
        'Ô không áp dụng được quy tắc vì n = 1 chỉ dành cho Count'
      ],
      answer: 1,
      explain: 'd = 6500 ≥ 0.80 × 7500 = 6000 (86.7% ≥ 80%) → ô vi phạm quy tắc đáp ứng n=1 trội k=80% và bị giấu chính.'
    },
    {
      id: 'q-d4-11',
      question: 'Cơ chế toàn vẹn nào trong DBMS được xếp vào nhóm đảm bảo "toàn vẹn ngữ nghĩa" trực tiếp trên cột/bảng?',
      options: [
        'Bộ đệm ghi nhật ký (Journal Sequence)',
        'Nhãn bảo mật bắt buộc (Security Label)',
        'Ràng buộc Constraints (PK, FK, UNIQUE, CHECK)',
        'Kỹ thuật gây nhiễu cố định (Fixed Perturbation)'
      ],
      answer: 2,
      explain: 'Constraints (PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK) là cơ chế cốt lõi đảm bảo tính toàn vẹn ngữ nghĩa của dữ liệu.'
    },
    {
      id: 'q-d4-12',
      question: 'Phát biểu nào đúng về giá trị NULL khi sử dụng cơ chế ràng buộc NOT NULL trong DBMS?',
      options: [
        'Giá trị NULL hoàn toàn tương đương với số 0 trong cột kiểu số',
        'Giá trị NULL hoàn toàn tương đương với chuỗi rỗng "" trong cột văn bản',
        'Cột có ràng buộc NOT NULL tự động trở thành khóa chính của bảng',
        'Giá trị NULL biểu thị chưa có giá trị, khác với số 0 và chuỗi rỗng ""'
      ],
      answer: 3,
      explain: 'NULL nghĩa là không xác định/chưa có giá trị; NULL khác số 0 và khác chuỗi rỗng "".'
    },
    {
      id: 'q-d4-13',
      question: 'Trong 8 cơ chế đảm bảo tính toàn vẹn tích hợp sẵn trong DBMS (theo Slide Chương 1), thành phần thứ 8 thường dễ bị quên ngoài Data Type, NOT NULL, DEFAULT, IDENTITY, Constraints, Rules, Triggers là gì?',
      options: [
        'Các chỉ mục (Indexes)',
        'Khung nhìn ảo (Views)',
        'Gói sao lưu (Backups)',
        'Bộ lọc tin cậy (TFE)'
      ],
      answer: 0,
      explain: 'Slide Ch1 liệt kê đủ 8 cơ chế: Data Type, NOT NULL, DEFAULT, IDENTITY, Constraints, Rules, Triggers và Indexes (như UNIQUE INDEX).'
    },
    {
      id: 'q-d4-14',
      question: 'Trigger trong DBMS khác với ràng buộc CHECK ở điểm đặc trưng nào?',
      options: [
        'Trigger chỉ chạy khi người dùng thực thi lệnh SELECT đọc bảng',
        'Trigger là thủ tục tự chạy khi INSERT/UPDATE/DELETE',
        'Trigger chỉ kiểm tra kiểu dữ liệu cơ bản như số nguyên hay chuỗi',
        'Trigger không thể truy cập vào các bảng khác bên ngoài bảng hiện tại'
      ],
      answer: 1,
      explain: 'Trigger là thủ tục đặc biệt tự động thực thi khi xảy ra các sự kiện DML (INSERT, UPDATE, DELETE), xử lý được quy tắc nghiệp vụ phức tạp.'
    },
    {
      id: 'q-d4-15',
      question: 'Nguyên tắc "all or nothing" của một Giao dịch (Transaction) trong DBMS có ý nghĩa gì?',
      options: [
        'Hoặc mọi người dùng cùng truy cập bảng hoặc khóa toàn bộ hệ thống',
        'Hoặc mã hóa toàn bộ CSDL hoặc lưu tất cả các cột dưới dạng bản rõ',
        'Hoặc mọi lệnh thành công COMMIT hoặc lỗi ROLLBACK hết',
        'Hoặc giữ lại tất cả bản sao lưu hoặc xóa sạch toàn bộ nhật ký cũ'
      ],
      answer: 2,
      explain: 'Transaction là một đơn vị công việc nguyên tử: thành công toàn bộ thì COMMIT, thất bại bất kỳ bước nào thì ROLLBACK về trạng thái ban đầu.'
    },
    {
      id: 'q-d4-16',
      question: 'Trong giao dịch chuyển 500 từ account_A sang account_B, nếu bước trừ tiền A thành công nhưng bước cộng tiền B gặp lỗi thì DBMS phải thực hiện lệnh nào?',
      options: [
        'COMMIT WORK để lưu phần đã trừ và báo người dùng tự cộng lại',
        'REVOKE quyền UPDATE của tài khoản vừa thực hiện giao dịch',
        'ALTER TABLE để tạm thời bỏ ràng buộc kiểm tra số dư tài khoản',
        'ROLLBACK để hủy trừ tiền A và khôi phục trạng thái cũ'
      ],
      answer: 3,
      explain: 'Khi bất kỳ thao tác nào trong giao dịch lỗi, DBMS thực hiện ROLLBACK để hoàn tác toàn bộ thay đổi đã thực hiện trước đó.'
    },
    {
      id: 'q-d4-17',
      question: 'Theo ví dụ chuẩn Oracle trong Slide Chương 1 về giao dịch chuyển tiền 500, ngoài 2 lệnh UPDATE tài khoản A và B, thao tác thứ 3 trong giao dịch là gì?',
      options: [
        'Ghi nhật ký giao dịch vào bảng journal (INSERT INTO journal)',
        'Xóa tài khoản có số dư thấp hơn khỏi bảng khách hàng',
        'Gọi lệnh GRANT SELECT cho kiểm toán viên xem trực tiếp tài khoản',
        'Tạo mới một bảng tạm chứa số dư của mọi khách hàng trong ngân hàng'
      ],
      answer: 0,
      explain: 'Giao dịch mẫu gồm 3 thao tác DML: giảm balance account_A, tăng balance account_B và INSERT vào bảng journal rồi COMMIT WORK.'
    },
    {
      id: 'q-d4-18',
      question: 'Ràng buộc CHECK nào trong câu lệnh CREATE TABLE Diem đảm bảo điểm thi nằm trong thang [0, 10]?',
      options: [
        'CHECK (DiemThi > 0 OR DiemThi < 10)',
        'CHECK (DiemThi BETWEEN 0 AND 10)',
        'CHECK (DiemThi IN (0, 10))',
        'CHECK (DiemThi != NULL)'
      ],
      answer: 1,
      explain: 'CHECK (DiemThi BETWEEN 0 AND 10) giới hạn điểm hợp lệ trong đoạn đóng từ 0 đến 10.'
    },
    {
      id: 'q-d4-19',
      question: 'Khi thiết kế CSDL cho công ty ABC (nhiều Phân xưởng ↔ nhiều Dự án; nhiều Dự án ↔ nhiều Vật tư), cần tạo thêm bao nhiêu bảng trung gian?',
      options: [
        'Không cần bảng trung gian nào',
        '1 bảng trung gian nối cả ba thực thể',
        '2 bảng trung gian: ThamGia và SuDung',
        '4 bảng trung gian cho từng cặp thực thể trong công ty'
      ],
      answer: 2,
      explain: 'Có 2 mối quan hệ n-n độc lập (PhanXuong ↔ DuAn và DuAn ↔ VatTu) nên phải tách đúng 2 bảng trung gian ThamGia và SuDung.'
    },
    {
      id: 'q-d4-20',
      question: 'Trong quy tắc giấu ô Sum "đáp ứng n, trội k%", ai là người quy định và giữ bí mật hai tham số n và k?',
      options: [
        'Người dùng cuối tự chọn khi gửi câu truy vấn thống kê',
        'Lập trình viên ứng dụng công khai trên giao diện báo cáo',
        'Hệ điều hành tự sinh ngẫu nhiên sau mỗi lần khởi động lại',
        'Quản trị viên CSDL (DBA) quy định và giữ bí mật'
      ],
      answer: 3,
      explain: 'Hai tham số n và k do DBA quy định và giữ bí mật nhằm ngăn kẻ tấn công lợi dụng ngưỡng để suy diễn thêm.'
    },
    {
      id: 'q-d4-21',
      question: 'Nhược điểm chính của kỹ thuật Giấu ô (Cell Suppression) trên bảng thống kê vĩ mô là gì?',
      options: [
        'Mất thông tin hữu ích ở ô nhạy cảm và ô giấu bổ sung',
        'Làm sai lệch giá trị của các ô không bị giấu do cộng thêm nhiễu',
        'Chỉ áp dụng được cho CSDL quan hệ vi mô có dưới 10 bản ghi',
        'Không thể ngăn chặn suy diễn kết hợp giữa tổng hàng và tổng cột'
      ],
      answer: 0,
      explain: 'Giấu ô giữ nguyên độ chính xác của các ô hiển thị nhưng làm mất thông tin ở các ô nhạy cảm chính lẫn các ô phải giấu bổ sung.'
    },
    {
      id: 'q-d4-22',
      question: 'Trong quy trình 5 bước thiết kế CSDL an toàn, bước "Thiết kế vật lý" bao gồm công việc nào sau đây?',
      options: [
        'Vẽ sơ đồ thực thể liên kết E-R và xác định bản số quan hệ',
        'Cài đặt SQL trên DBMS, cấu hình phân quyền, mã hóa và sao lưu',
        'Khảo sát sơ bộ phạm vi chi phí và mục tiêu kinh doanh tổ chức',
        'Chuyển đổi các mối quan hệ n-n thành lược đồ quan hệ chuẩn hóa'
      ],
      answer: 1,
      explain: 'Thiết kế vật lý (Bước 5) là bước cài đặt thực tế trên DBMS: viết SQL DDL, thiết lập quyền truy nhập, mã hóa, audit và backup.'
    }
  ],
  oral: [
    {
      id: 'or-d4-1',
      question: 'Nêu quy tắc chuyển mô hình E-R sang lược đồ quan hệ (1-1, 1-n, n-n) và 6 ý thiết kế CSDL an toàn?',
      answer: '<p><code>1-1</code>: FK + <code>UNIQUE</code>; <code>1-n</code>: PK bên 1 → FK bên n; <code>n-n</code>: tạo bảng trung gian có PK kép. <strong>6 ý an toàn:</strong> (1) xác định dữ liệu nhạy cảm (CIA); (2) chọn DBMS mạnh; (3) phân quyền DAC/RBAC/MAC; (4) ràng buộc toàn vẹn; (5) mã hóa lưu trữ/truyền; (6) kiểm toán + sao lưu/phục hồi.</p>'
    },
    {
      id: 'or-d4-2',
      question: 'Giải thích quy tắc giấu ô cho Count, quy tắc "đáp ứng n, trội k%" cho Sum và vai trò của Giấu bổ sung?',
      answer: '<p><strong>Count:</strong> giấu ô có <code>|X(C)| ≤ 1</code>. <strong>Sum:</strong> giấu ô khi tổng <code>n</code> bản ghi lớn nhất <code>≥ (k/100)·q(C)</code>. <strong>Giấu bổ sung:</strong> đảm bảo mọi hàng & cột đã có ô giấu đều phải có <strong>≥ 2 ô bị giấu</strong> để không suy ngược được từ tổng hàng/cột.</p>'
    },
    {
      id: 'or-d4-3',
      question: 'Kể tên và giải thích ngắn gọn 8 cơ chế đảm bảo tính toàn vẹn tích hợp sẵn trong DBMS?',
      answer: '<p>(1) Data Type; (2) <code>NOT NULL</code> (<code>NULL ≠ 0, ≠ ""</code>); (3) <code>DEFAULT</code>; (4) <code>IDENTITY</code>; (5) <code>Constraints</code> (PK, FK, UNIQUE, CHECK); (6) <code>Rules</code>; (7) <code>Triggers</code>; (8) <code>Indexes</code> (UNIQUE INDEX).</p>'
    },
    {
      id: 'or-d4-4',
      question: 'Trình bày 5 giai đoạn hoàn tất một Giao dịch (Transaction) và ví dụ chuyển tiền 500?',
      answer: '<p>1. <code>START/BEGIN</code> → 2. Thực thi các lệnh DML (trừ <code>account_A</code> 500, cộng <code>account_B</code> 500, ghi <code>journal</code>) → 3. Kiểm tra lỗi → 4. Thành công → <code>COMMIT</code> → 5. Lỗi → <code>ROLLBACK</code> (nguyên tắc <em>all or nothing</em>).</p>'
    }
  ],
  labs: [
    {
      id: 'lab-d4-1',
      title: 'Thiết kế Lược đồ, SQL DDL & Giải pháp An toàn CSDL',
      promptHtml: `
        <p>Hệ thống quản lý đào tạo: nhiều <code>Khoa</code> → nhiều <code>Nganh</code> → nhiều <code>Lop</code>; mỗi <code>SinhVien</code> thuộc 1 <code>Lop</code>, có 1 <code>HoSoLyLich</code>; mỗi <code>SinhVien</code> học nhiều <code>MonHoc</code>, có <code>Diem</code> và có thể thi lại nhiều lần (<code>LanThi</code> 1, 2, 3).</p>
        <p><strong>Yêu cầu tự luận:</strong></p>
        <ol>
          <li>Viết các <strong>lược đồ quan hệ chuẩn</strong> (chỉ rõ PK, FK; xử lý đúng quan hệ <code>1-1</code> và <code>n-n</code>).</li>
          <li>Viết lệnh SQL <code>CREATE TABLE</code> cho 3 bảng <code>SinhVien</code>, <code>MonHoc</code>, <code>Diem</code> (đủ <code>PRIMARY KEY</code>, <code>FOREIGN KEY</code>, <code>CHECK</code>).</li>
          <li>Nêu <strong>6 biện pháp thiết kế an toàn</strong> cho CSDL trên.</li>
        </ol>
      `,
      hints: [
        '7 lược đồ: Khoa, Nganh(FK MaKhoa), Lop(FK MaNganh), SinhVien(FK MaLop), HoSoLyLich(FK+UNIQUE MaSV), MonHoc, Diem(PK kép: MaSV, MaMon, LanThi).',
        'Trong CREATE TABLE Diem: PRIMARY KEY (MaSV, MaMon, LanThi), REFERENCES SinhVien(MaSV), REFERENCES MonHoc(MaMon), CHECK (DiemThi BETWEEN 0 AND 10).',
        '6 ý an toàn: CIA bảng nhạy cảm (Diem, HoSoLyLich), DBMS mạnh, DAC/RBAC/MAC, toàn vẹn, mã hóa, Audit + Backup.'
      ],
      rubric: [
        { id: 'r1', label: 'Viết đủ lược đồ quan hệ chuẩn gồm bảng trung gian Diem có LanThi và HoSoLyLich 1-1', weight: 3, required: true, matchAll: [['khoa', 'nganh', 'lop'], ['hosolylich', 'lylich'], ['lanthi']] },
        { id: 'r2', label: 'SQL CREATE TABLE đầy đủ cho SinhVien, MonHoc và Diem có PRIMARY KEY, REFERENCES/FOREIGN KEY', weight: 4, required: true, matchAll: [['create table sinhvien'], ['create table monhoc'], ['create table diem'], ['primary key'], ['references', 'foreign key']] },
        { id: 'r3', label: 'Có ràng buộc CHECK toàn vẹn dữ liệu (điểm 0..10 hoặc số trình > 0)', weight: 1, required: true, matchAll: [['check']] },
        { id: 'r4', label: 'Trình bày đủ các trụ cột thiết kế an toàn (phân quyền, mã hóa, kiểm toán/audit, sao lưu/backup)', weight: 2, required: true, matchAll: [['phan quyen', 'dac', 'rbac', 'mac'], ['ma hoa', 'tde'], ['kiem toan', 'audit', 'log'], ['sao luu', 'backup']] }
      ],
      sampleAnswer: `1. Các lược đồ quan hệ chuẩn:
- Khoa(MaKhoa, TenKhoa)
- Nganh(MaNganh, TenNganh, MaKhoa) [FK: MaKhoa]
- Lop(MaLop, TenLop, SiSo, MaNganh) [FK: MaNganh]
- SinhVien(MaSV, HoTen, NgaySinh, GioiTinh, DiaChi, MaLop) [FK: MaLop]
- HoSoLyLich(SoLyLich, NgayVaoDoan, NgayVaoDang, QuaTrinhHocTap, MaSV) [FK + UNIQUE: MaSV, quan hệ 1-1]
- MonHoc(MaMon, TenMon, SoTrinh)
- Diem(MaSV, MaMon, LanThi, DiemThi) [PK kép: (MaSV, MaMon, LanThi) xử lý quan hệ n-n và nhiều lần thi]

2. Câu lệnh SQL tạo 3 bảng:
CREATE TABLE SinhVien (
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
);

3. Sáu giải pháp thiết kế an toàn cho CSDL:
- Xác định bảng nhạy cảm cần bảo vệ ưu tiên (Diem, HoSoLyLich) theo 3 tiêu chí CIA.
- Lựa chọn DBMS có cơ chế bảo mật mạnh (Oracle, SQL Server).
- Áp dụng kiểm soát truy nhập (DAC/RBAC/MAC theo nguyên tắc đặc quyền tối thiểu).
- Thiết lập chặt chẽ các ràng buộc toàn vẹn (PK, FK, NOT NULL, CHECK, TRIGGER).
- Mã hóa dữ liệu nhạy cảm khi lưu trữ và truyền dẫn (TDE/mã hóa cột) kèm quản lý khóa an toàn.
- Bật kiểm toán/lưu vết (Audit & Log) và thiết lập sao lưu, phục hồi định kỳ (Backup/Recovery).`,
      solutionHtml: `<p><strong>Trọng tâm ăn điểm:</strong> Bảng <code>HoSoLyLich</code> có <code>FK + UNIQUE (MaSV)</code>; bảng <code>Diem</code> có PK 3 cột <code>(MaSV, MaMon, LanThi)</code>; SQL đủ <code>PRIMARY KEY</code>, <code>REFERENCES</code>, <code>CHECK</code>; trình bày đủ 6 ý thiết kế an toàn.</p>`
    },
    {
      id: 'lab-d4-2',
      title: 'Kỹ thuật Giấu ô — Bảng TONGLUONG (n = 1, k = 90%)',
      promptHtml: `
        <p>Cho bảng tổng hợp <code>TONGLUONG</code> (giá trị trong ngoặc là <code>Count</code> và thành phần lương từng nhân viên):</p>
        <div class="table-wrap"><table class="hairline-table">
          <thead><tr><th>Tuổi \ Phòng</th><th class="center">Kế hoạch (C1)</th><th class="center">Marketing (C2)</th><th class="center">Tài vụ (C3)</th><th class="center">Tổng</th></tr></thead>
          <tbody>
            <tr><td><code>&lt; 27</code> (H1)</td><td class="center">4500 (2: 1500+3000)</td><td class="center">3600 (1)</td><td class="center">3700 (2: 2000+1700)</td><td class="center">11800</td></tr>
            <tr><td><code>27-30</code> (H2)</td><td class="center">9000 (2: 4000+5000)</td><td class="center">3500 (1)</td><td class="center">0 (0)</td><td class="center">12500</td></tr>
            <tr><td><code>&gt; 30</code> (H3)</td><td class="center">7000 (2: 2500+4500)</td><td class="center">11200 (2: 6200+5000)</td><td class="center">7500 (2: 1000+6500)</td><td class="center">27200</td></tr>
            <tr><td><strong>Tổng</strong></td><td class="center"><strong>20500</strong></td><td class="center"><strong>18300</strong></td><td class="center"><strong>12700</strong></td><td class="center"><strong>51500</strong></td></tr>
          </tbody>
        </table></div>
        <p><strong>Yêu cầu tự luận:</strong> Áp dụng quy tắc <code>Count ≤ 1</code>, quy tắc Sum <code>đáp ứng n = 1, trội k = 90%</code> và <strong>Giấu bổ sung</strong> để tìm tất cả các ô cần giấu, giải thích rõ ràng.</p>
      `,
      hints: [
        'Theo Count ≤ 1: 3 ô nhạy cảm chính là (1,2) [3600(1)], (2,2) [3500(1)] và (2,3) [0(0)].',
        'Kiểm tra n=1, k=90% trên các ô Count=2: ô lớn nhất là (3,3) có 6500/7500 = 86.7% < 90% → không có thêm ô vi phạm.',
        'Hàng 1 chỉ có 1 ô giấu (1,2); Cột 3 chỉ có 1 ô giấu (2,3) → giấu bổ sung ô (1,3) để mọi hàng/cột đã giấu có ≥ 2 ô.'
      ],
      rubric: [
        { id: 'r1', label: 'Xác định đủ 3 ô nhạy cảm chính theo Count ≤ 1: (1,2), (2,2) và (2,3)', weight: 3, required: true, matchAll: [['(1,2)', '(1, 2)', '3600'], ['(2,2)', '(2, 2)', '3500'], ['(2,3)', '(2, 3)', '0 (0)', 'count = 0', 'count=0']] },
        { id: 'r2', label: 'Kiểm tra tỷ lệ n=1, k=90% cho các ô Count=2 (đặc biệt 6500/7500 = 86.7% < 90%)', weight: 3, required: true, matchAll: [['86.7', '86,7', '6500/7500'], ['90%', '< 90']] },
        { id: 'r3', label: 'Xác định đúng ô giấu bổ sung (1,3) [3700] và giải thích quy tắc ≥ 2 ô giấu mỗi hàng/cột', weight: 4, required: true, matchAll: [['giu bo sung', 'giau bo sung', 'bo sung'], ['(1,3)', '(1, 3)', '3700'], ['>= 2', 'it nhat 2', '2 o']] }
      ],
      sampleAnswer: `1. Tìm ô nhạy cảm chính theo Count <= 1:
- Ô (1,2) [<27 x Marketing]: 3600 (Count = 1) -> Giấu chính.
- Ô (2,2) [27-30 x Marketing]: 3500 (Count = 1) -> Giấu chính.
- Ô (2,3) [27-30 x Tài vụ]: 0 (Count = 0) -> Giấu chính.

2. Kiểm tra quy tắc Sum (n = 1, k = 90%) trên các ô còn lại (Count = 2):
- (1,1): 3000/4500 = 66.7% < 90%
- (1,3): 2000/3700 = 54.1% < 90%
- (2,1): 5000/9000 = 55.6% < 90%
- (3,1): 4500/7000 = 64.3% < 90%
- (3,2): 6200/11200 = 55.4% < 90%
- (3,3): 6500/7500 = 86.7% < 90%
-> Không có ô nào vi phạm ngưỡng k = 90%.

3. Giấu bổ sung (đảm bảo mọi hàng và cột có ô giấu phải có >= 2 ô bị giấu):
- Hiện tại Hàng 1 chỉ có 1 ô bị giấu là (1,2) và Cột 3 chỉ có 1 ô bị giấu là (2,3) nên dễ bị suy ngược từ tổng hàng 11800 hoặc tổng cột 12700.
- Cần giấu bổ sung ô giao (1,3) [3700].
- Sau khi giấu bổ sung (1,3): Hàng 1 có 2 ô giấu (1,2), (1,3); Hàng 2 có 2 ô giấu (2,2), (2,3); Cột 2 có 2 ô giấu; Cột 3 có 2 ô giấu -> An toàn.`,
      solutionHtml: `<p><strong>Kết quả chuẩn:</strong> 3 ô giấu chính <code>(1,2)</code>, <code>(2,2)</code>, <code>(2,3)</code>; kiểm tra <code>n=1, k=90%</code> không thêm ô nào (cao nhất <code>86.7%</code> ở <code>(3,3)</code>); <strong>giấu bổ sung ô <code>(1,3)</code></strong>.</p>`
    },
    {
      id: 'lab-d4-3',
      title: 'Toàn vẹn dữ liệu & Giao dịch chuyển tiền 500',
      promptHtml: `
        <p><strong>Yêu cầu tự luận:</strong></p>
        <ol>
          <li>Liệt kê và giải thích ngắn gọn ít nhất <strong>6/8 cơ chế toàn vẹn</strong> tích hợp sẵn trong DBMS.</li>
          <li>Trình bày <strong>5 giai đoạn hoàn tất giao dịch</strong> và viết đoạn SQL mô tả giao dịch chuyển <code>500</code> từ <code>account_A</code> sang <code>account_B</code> (kèm ghi nhật ký <code>journal</code>, <code>COMMIT</code> / <code>ROLLBACK</code>).</li>
        </ol>
      `,
      hints: [
        '8 cơ chế: Data Type, NOT NULL, DEFAULT, IDENTITY, Constraints (PK/FK/UNIQUE/CHECK), Rules, Triggers, Indexes.',
        '5 giai đoạn: START/BEGIN → Thực thi DML → Kiểm tra lỗi → COMMIT (thành công) / ROLLBACK (lỗi).',
        'SQL gồm START TRANSACTION; UPDATE account_A ... - 500; UPDATE account_B ... + 500; INSERT INTO journal ...; COMMIT WORK (hoặc ROLLBACK nếu lỗi).'
      ],
      rubric: [
        { id: 'r1', label: 'Nêu được các cơ chế toàn vẹn cốt lõi (Data Type, NOT NULL, Constraints, Trigger, Indexes/Rules)', weight: 3, required: true, matchAll: [['not null'], ['constraint', 'rang buoc', 'primary key', 'check'], ['trigger'], ['index', 'rule', 'default', 'identity']] },
        { id: 'r2', label: 'Trình bày đúng 5 giai đoạn và nguyên tắc all or nothing (COMMIT / ROLLBACK)', weight: 3, required: true, matchAll: [['all or nothing', 'toan bo', 'hoac tat ca'], ['commit'], ['rollback']] },
        { id: 'r3', label: 'Viết chuẩn SQL trừ account_A 500, cộng account_B 500 và ghi bảng journal', weight: 4, required: true, matchAll: [['update'], ['500'], ['journal'], ['start transaction', 'begin']] }
      ],
      sampleAnswer: `1. Tám cơ chế đảm bảo tính toàn vẹn tích hợp sẵn trong DBMS:
- Kiểu dữ liệu (Data Type): chặn nhập sai kiểu.
- NOT NULL: bắt buộc có giá trị (NULL khác 0 và khác chuỗi rỗng).
- DEFAULT: gán giá trị mặc định khi không nhập.
- IDENTITY: tự sinh mã định danh duy nhất.
- Constraints (PK, FK, UNIQUE, CHECK): đảm bảo toàn vẹn ngữ nghĩa và tham chiếu.
- Rules: đối tượng độc lập kiểm tra điều kiện gắn được cho nhiều cột.
- Triggers: thủ tục tự động chạy khi INSERT/UPDATE/DELETE.
- Indexes (đặc biệt UNIQUE INDEX): hỗ trợ duy trì tính duy nhất.

2. Năm giai đoạn hoàn tất giao dịch (nguyên tắc all or nothing):
- B1: Bắt đầu giao dịch (START TRANSACTION / BEGIN).
- B2: Thực thi chuỗi câu lệnh DML.
- B3: Kiểm tra lỗi và tính hợp lệ dữ liệu.
- B4: Nếu mọi lệnh thành công -> COMMIT ghi vĩnh viễn.
- B5: Nếu có bất kỳ lỗi nào -> ROLLBACK hủy toàn bộ thay đổi.

3. Câu lệnh SQL chuyển 500 từ account_A sang account_B:
START TRANSACTION;
UPDATE account_A SET balance = balance - 500 WHERE account = 3209;
UPDATE account_B SET balance = balance + 500 WHERE account = 3208;
INSERT INTO journal VALUES (journal_seq.NEXTVAL, '1B', 3209, 3208, 500);
-- Nếu không có lỗi -> COMMIT WORK; nếu phát sinh lỗi -> ROLLBACK;
COMMIT WORK;`,
      solutionHtml: `<p><strong>Đáp án chuẩn:</strong> Đủ các cơ chế toàn vẹn (đừng quên <code>Indexes</code>), 5 bước giao dịch <em>all or nothing</em> và đoạn SQL có đủ <code>UPDATE account_A</code>, <code>UPDATE account_B</code>, <code>INSERT INTO journal</code>, <code>COMMIT/ROLLBACK</code>.</p>`
    }
  ],
  checklist: [
    'Chuyển chính xác quan hệ 1-1, 1-n và n-n (tách bảng trung gian) sang lược đồ quan hệ',
    'Viết chuẩn câu lệnh SQL CREATE TABLE kèm PK kép, FK và CHECK',
    'Thành thạo giấu ô Count ≤ 1, Sum đáp ứng n trội k% và quy tắc giấu bổ sung ≥ 2 ô',
    'Thuộc đủ 8 cơ chế toàn vẹn và viết được SQL giao dịch chuyển tiền 500 kèm journal'
  ]
};
