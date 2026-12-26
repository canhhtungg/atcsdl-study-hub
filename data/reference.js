export const CHEATSHEET_SECTIONS = [
  {
    title: 'Ch1 & Ch2.1 — Tổng quan, SQL & System R',
    html: `
      <ul>
        <li><strong>4 lý do bảo vệ:</strong> nhạy cảm · tấn công DB lời hơn nghe lén · lưu bản rõ · uy tín/pháp lý.</li>
        <li><strong>SQL:</strong> <code>DDL</code> (CREATE/ALTER/DROP) · <code>DML</code> (SELECT/INSERT/UPDATE/DELETE) · <code>DCL</code> (GRANT/REVOKE).</li>
        <li><strong>Option:</strong> <code>ADMIN OPTION</code> = hệ thống · <code>GRANT OPTION</code> = đối tượng.</li>
        <li><strong>System R:</strong> Luôn sắp xếp <code>t</code> tăng dần. <em>Đệ quy:</em> giữ <code>B→C</code> nếu có <code>X→B</code> với <code>t_XB &lt; t_BC</code>. <em>Không đệ quy:</em> <code>t_BC &lt; t_AB</code> giữ <code>B→C</code>; <code>t_BC &gt; t_AB</code> không nguồn khác thì thay bằng <code>A→C</code>; có thêm nguồn khác <code>&lt; t_BC</code> thì <strong>vừa giữ <code>B→C</code> vừa thêm <code>A→C</code></strong>.</li>
      </ul>
    `
  },
  {
    title: 'Ch2.2 & Ch3 — MAC/DAC, BLP, Integrity Lock & DBMS',
    html: `
      <ul>
        <li><strong>MAC vs DAC:</strong> MAC dùng nhãn (<code>U&lt;C&lt;S&lt;TS</code>) cho MLS (Oracle OLS, DB2); DAC dùng chủ sở hữu/ACM (MySQL, SQL Server).</li>
        <li><strong>BLP (Bí mật):</strong> <code>Clear &gt; Class</code> → <strong><code>R</code></strong> · <code>=</code> → <strong><code>R, W</code></strong> · <code>&lt;</code> → <strong><code>W</code></strong>.</li>
        <li><strong>Integrity Lock:</strong> <code>Tem = E_K(DL + Nhãn DL)</code>, chỉ TFE biết <code>K</code>. Đọc kỹ đề khóa theo <strong>HÀNG</strong> hay <strong>CỘT</strong>!</li>
        <li><strong>Woods Hole:</strong> Integrity Lock · Kernelized (Phân tách/Khôi phục) · Replicated (đắt, NRL).</li>
        <li><strong>Oracle (5):</strong> <code>VPD</code> (mức hàng) · <code>OLS</code> (MAC) · <code>FGA</code> (kiểm toán mịn) · <code>OAS</code> (mã hóa) · <code>OSB</code> (sao lưu).</li>
      </ul>
    `
  },
  {
    title: 'Ch4 — Mật mã trong CSDL',
    html: `
      <ul>
        <li><strong>2 nguyên tắc:</strong> khóa ngẫu nhiên · an toàn phụ thuộc <em>thuật toán, khóa, kích thước khóa, cách thực thi</em>.</li>
        <li><strong>3 chiến lược:</strong> Trong DBMS – Lưu trữ (không phân quyền hàng/cột) · Trong DBMS – CSDL (khó index) · Ngoài DBMS – Ứng dụng (tốt RBAC, bảo vệ truyền, phải sửa app).</li>
        <li><strong>TDE (SQL Server):</strong> mã <code>.MDF</code> &amp; <code>.LDF</code> (AES/3DES): <code>DMK → Chứng chỉ → DEK → Mã hóa</code> (+32–48 byte/hàng).</li>
        <li><strong>4 rủi ro:</strong> mất khóa · khóa kém ngẫu nhiên · lỗi thực thi lộ mẫu · truy cập khóa gián tiếp (<em>Honeycombing</em>).</li>
      </ul>
    `
  },
  {
    title: 'Ch5 & Ch6 — SDB, Giấu ô, Kiểm toán & Database IDS',
    html: `
      <ul>
        <li><strong>SDB Tracker:</strong> mọi truy vấn thỏa <code>k ≤ |X| ≤ N-k</code>. Kiểu 1: <code>|A| ≥ k+1</code>, <code>T=A∧¬B</code>, <code>Q(C)=Q(A)-Q(T)</code>. Kiểu 2: <code>Q(C)=Q(C∨T)+Q(C∨¬T)-[Q(T)+Q(¬T)]</code>.</li>
        <li><strong>Giấu ô:</strong> <code>Count ≤ 1</code> · Sum <code>đáp ứng n, trội k%</code> · <strong>Giấu bổ sung:</strong> mỗi hàng/cột đã giấu có <code>≥ 2</code> ô.</li>
        <li><strong>5 cơ chế kiểm toán:</strong> Mandatory · Standard (<code>AUDIT_TRAIL</code>) · Value-based · FGA (<code>DBMS_FGA.ADD_POLICY</code>) · DBA.</li>
        <li><strong>Database IDS:</strong> <em>Misuse</em> (mẫu chữ ký, ít báo giả, sót zero-day) vs <em>Anomaly</em> (Normal Profile, bắt zero-day, báo giả cao). Đào tạo Anomaly dùng <strong>log SQL sạch</strong>.</li>
      </ul>
    `
  }
];

export const DEFAULT_ERROR_LOGS = [
  {
    id: 'err-1',
    topic: 'Ngày 1 · System R',
    mistake: 'Quên sắp xếp nhãn thời gian t tăng dần (VD t=30 đứng sau t=36).',
    fix: 'Luôn kẻ bảng sắp xếp toàn bộ cạnh theo t tăng dần trước khi xóa cạnh.',
    resolved: false
  },
  {
    id: 'err-2',
    topic: 'Ngày 2 · SDB Tracker',
    mistake: 'Chọn A = (Phong="Marketing") có |A| = 2 làm |T| = 1 < 2 bị chặn.',
    fix: 'Luôn chọn |A| ≥ k + 1 và kiểm tra mọi truy vấn thuộc [k, N - k].',
    resolved: false
  },
  {
    id: 'err-3',
    topic: 'Ngày 3 · BLP & Integrity Lock',
    mistake: 'Chỉ ghi quyền Đọc R, bỏ quên quyền Ghi W ở ô ngang/cao hơn.',
    fix: 'Tra đủ 3 mức BLP: > → R, = → R/W, < → W; đọc kỹ đề khóa Hàng hay Cột.',
    resolved: false
  }
];
