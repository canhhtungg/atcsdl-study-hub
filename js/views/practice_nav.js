export const PRACTICE_TABS = [
  { key: 'systemr', href: '#/practice/systemr', label: 'Vẽ sơ đồ System R' },
  { key: 'er-sql', href: '#/practice/er-sql', label: 'Vẽ E-R, Lược đồ & SQL' },
  { key: 'sdb', href: '#/practice/sdb', label: 'SDB Tracker & SQL' },
  { key: 'blp-il', href: '#/practice/blp-il', label: 'BLP & Integrity Lock' },
  { key: 'cell-tx', href: '#/practice/cell-tx', label: 'Giấu ô & Giao dịch' },
  { key: 'essay', href: '#/practice/essay', label: 'Tự luận mở (Ch4, Ch6)' }
];

export function practiceTabsBarHtml(activeKey) {
  return `
    <nav class="practice-tabs-bar" aria-label="Các dạng bài thực hành">
      ${PRACTICE_TABS.map((t) => `
        <a class="practice-tab-link ${t.key === activeKey ? 'active' : ''}" href="${t.href}">${t.label}</a>
      `).join('')}
    </nav>
  `;
}
