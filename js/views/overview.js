import { DAYS, getAllQuizzes, getAllOral, getAllLabs } from '../../data/days/index.js';
import { EXAM_FREQUENCY } from '../../data/exams.js';
import { getState, resetAllProgress } from '../storage.js';

const PRACTICE_CARDS = [
  { href: '#/practice/systemr', tag: 'Câu 2 · Kéo thả SVG', title: 'Vẽ sơ đồ System R', desc: 'Kéo thả nút tròn, nối mũi tên gắn nhãn t & quyền (S,I,U,D), chấm tự động và sinh hình đáp án.' },
  { href: '#/practice/er-sql', tag: 'Câu 3 · Kéo thả & SQL', title: 'Vẽ E-R, Lược đồ & SQL', desc: 'Kéo thả thực thể, gạch chân PK, nối bản số (1-1, 1-n, n-n), kiểm tra SQL CREATE TABLE & tự luận an toàn.' },
  { href: '#/practice/sdb', tag: 'Câu 3 · SDB & SQL', title: 'SDB Tracker & Check SQL', desc: 'Kiểm chứng miền [k, N-k], tránh bẫy |T| < k và chấm chuỗi lệnh SQL COUNT / SUM ngay bên cạnh.' },
  { href: '#/practice/blp-il', tag: 'Câu 3 · Ma trận & Tem', title: 'BLP & Integrity Lock', desc: 'Chọn quyền R / W / R,W trên từng ô, nhập tem E_k theo Hàng hoặc Cột và chấm xanh/đỏ trực tiếp.' },
  { href: '#/practice/cell-tx', tag: 'Bảng tương tác & SQL', title: 'Giấu ô & Giao dịch', desc: 'Bấm trực tiếp trên bảng TONGLUONG chọn Giấu chính / Giấu bổ sung và luyện viết SQL Transaction.' },
  { href: '#/practice/essay', tag: 'Câu 1 · Tự luận mở', title: 'Tự luận mở (Ch4, Ch6)', desc: 'Khung luyện tự luận Split-pane kéo dãn chấm rubric cho Mật mã Ch4, Database IDS Ch6 và Bẫy phòng thi.' }
];

export function renderOverview(container) {
  const state = getState();
  const allQuizzes = getAllQuizzes();
  const allOral = getAllOral();
  const allLabs = getAllLabs();

  const quizCorrect = allQuizzes.filter((q) => state.quizAnswers[q.id] === q.answer).length;
  const quizAnswered = allQuizzes.filter((q) => state.quizAnswers[q.id] !== undefined).length;
  const labsPassed = allLabs.filter((l) => state.labResults[l.id]?.passed).length;
  const oralSolid = allOral.filter((o) => state.oralStatus[o.id] === 'solid').length;
  const oralReview = allOral.filter((o) => state.oralStatus[o.id] === 'review');

  const totalChecklist = DAYS.reduce((sum, d) => sum + d.checklist.length, 0);
  const doneChecklist = DAYS.reduce(
    (sum, d) => sum + d.checklist.filter((_, idx) => Boolean(state.checklists[`d${d.day}-${idx}`])).length,
    0
  );

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-row">
        <div>
          <h1 class="page-title">An toàn Cơ sở dữ liệu</h1>
          <p class="page-subtitle">Lộ trình lý thuyết 6 ngày · 6 phòng thực hành vẽ sơ đồ &amp; SQL chuyên biệt · 132 câu trắc nghiệm · 9 đề thi đầy đủ</p>
        </div>
        <button type="button" class="btn-ghost-sm" id="btn-reset-all" title="Đặt lại toàn bộ tiến độ học tập">Đặt lại tiến độ</button>
      </div>
    </div>

    <div class="stats-strip" aria-label="Tổng quan tiến độ">
      <div class="stat-cell">
        <div class="stat-label">Trắc nghiệm đúng</div>
        <div class="stat-value">${quizCorrect}/${allQuizzes.length}</div>
        <div class="stat-sub">Đã làm ${quizAnswered} câu</div>
      </div>
      <div class="stat-cell">
        <div class="stat-label">Luyện lý thuyết vững</div>
        <div class="stat-value">${oralSolid}/${allOral.length}</div>
        <div class="stat-sub">${oralReview.length} câu cần ôn lại</div>
      </div>
      <div class="stat-cell">
        <div class="stat-label">Bài tự luận đạt</div>
        <div class="stat-value">${labsPassed}/${allLabs.length}</div>
        <div class="stat-sub">6 phòng thực hành chuyên biệt</div>
      </div>
      <div class="stat-cell">
        <div class="stat-label">Checklist hoàn thành</div>
        <div class="stat-value">${doneChecklist}/${totalChecklist}</div>
        <div class="stat-sub">${Math.round((doneChecklist / Math.max(1, totalChecklist)) * 100)}% tổng mục tiêu</div>
      </div>
    </div>

    <div class="section-heading">
      <span>Phòng Thực hành chuyên biệt theo dạng bài</span>
      <a href="#/practice/systemr" class="btn-secondary-sm">Vẽ System R ngay</a>
    </div>

    <div class="days-grid" style="margin-bottom:28px;">
      ${PRACTICE_CARDS.map((p) => `
        <a href="${p.href}" class="day-card" style="color:inherit;">
          <div class="day-card-top">
            <div>
              <div class="day-kicker">${p.tag}</div>
              <h2 class="day-card-title">${p.title}</h2>
            </div>
            <span class="pill accent">Mở →</span>
          </div>
          <p class="day-card-focus">${p.desc}</p>
        </a>
      `).join('')}
    </div>

    <div class="section-heading">
      <span>Lộ trình Lý thuyết &amp; Trắc nghiệm 6 ngày</span>
    </div>

    <div class="days-grid">
      ${DAYS.map((d) => {
        const dQuizDone = d.quizzes.filter((q) => state.quizAnswers[q.id] === q.answer).length;
        const dOralSolid = d.oral.filter((o) => state.oralStatus[o.id] === 'solid').length;
        const dCheck = d.checklist.filter((_, idx) => Boolean(state.checklists[`d${d.day}-${idx}`])).length;
        const totalUnits = d.quizzes.length + d.oral.length + d.checklist.length;
        const doneUnits = dQuizDone + dOralSolid + dCheck;
        const pct = Math.round((doneUnits / Math.max(1, totalUnits)) * 100);

        return `
          <article class="day-card">
            <div class="day-card-top">
              <div>
                <div class="day-kicker">Ngày ${d.day}</div>
                <a href="#/day/${d.day}/theory"><h2 class="day-card-title">${d.title}</h2></a>
              </div>
              <span class="pill ${pct === 100 ? 'success' : 'accent'}">${pct}%</span>
            </div>
            <p class="day-card-focus">${d.focus}</p>
            <div class="progress-track">
              <div class="progress-fill ${pct === 100 ? 'is-complete' : ''}" style="width:${pct}%"></div>
            </div>
            <div class="day-card-shortcuts">
              <a class="shortcut-link" href="#/day/${d.day}/theory">
                <span>Lý thuyết</span>
                <small>${d.theory.length} mục</small>
              </a>
              <a class="shortcut-link" href="#/day/${d.day}/quiz">
                <span>Trắc nghiệm</span>
                <small>${dQuizDone}/${d.quizzes.length}</small>
              </a>
              <a class="shortcut-link" href="#/day/${d.day}/oral">
                <span>Luyện LT</span>
                <small>${dOralSolid}/${d.oral.length}</small>
              </a>
              <a class="shortcut-link" href="#/day/${d.day}/checklist">
                <span>Checklist</span>
                <small>${dCheck}/${d.checklist.length}</small>
              </a>
            </div>
          </article>
        `;
      }).join('')}
    </div>

    <div class="section-heading">
      <span>Tần suất dạng bài trong kho 9 đề thi</span>
      <a href="#/exams" class="btn-secondary-sm">Vào kho đề thi</a>
    </div>

    <div class="card">
      <div class="table-wrap" style="margin:0;">
        <table class="hairline-table">
          <thead>
            <tr>
              <th>Chuyên đề trọng tâm</th>
              <th class="center">Tần suất</th>
              <th class="center">Điểm số</th>
              <th class="center">Ưu tiên</th>
              <th class="center">Lối tắt</th>
            </tr>
          </thead>
          <tbody>
            ${EXAM_FREQUENCY.map((row) => `
              <tr>
                <td><strong>${row.topic}</strong></td>
                <td class="center">${row.count}</td>
                <td class="center">${row.score}</td>
                <td class="center"><span class="pill ${row.priority.includes('Cao') || row.priority.includes('Trọng tâm') ? 'accent' : ''}">${row.priority}</span></td>
                <td class="center">
                  <a href="#/day/${row.day}/theory">Ngày ${row.day}</a> · <a href="${row.practice}">Thực hành</a>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="section-heading">
      <span>Hàng đợi Luyện lý thuyết cần ôn (${oralReview.length})</span>
      <a href="#/review" class="btn-secondary-sm">Mở trang ôn tập</a>
    </div>

    <div class="card">
      ${oralReview.length === 0
        ? `<div class="empty-state" style="padding:18px 10px;">Chưa có câu luyện lý thuyết nào đánh dấu <strong>Cần ôn lại</strong>. Hãy mở tab Luyện lý thuyết ở từng ngày để tự kiểm tra.</div>`
        : `<ul style="margin:0;padding-left:18px;">
            ${oralReview.slice(0, 6).map((item) => `
              <li style="margin-bottom:8px;">
                <a href="#/day/${item.day}/oral"><strong>[Ngày ${item.day}]</strong> ${item.question}</a>
              </li>
            `).join('')}
          </ul>`
      }
    </div>
  `;

  container.querySelector('#btn-reset-all')?.addEventListener('click', () => {
    if (window.confirm('Đặt lại toàn bộ kết quả trắc nghiệm, bài tự luận, luyện lý thuyết và checklist?')) {
      resetAllProgress();
      renderOverview(container);
    }
  });
}
