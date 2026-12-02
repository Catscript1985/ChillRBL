import './style.css';

const sampleScript = `{
  "action": "check_session",
  "request_id": "demo-session-001"
}

// ChillRBL only accepts signed, allowlisted shop actions.
// It does not execute arbitrary code from a URL.`;

const icons = {
  mark: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M10 7h14.5A7.5 7.5 0 0 1 32 14.5v11A7.5 7.5 0 0 1 24.5 33H13a5 5 0 0 1-5-5V12a5 5 0 0 1 2-5Z" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M8 14.5c5.3 1.2 8.6 4.7 11 8.8M8 10c6.1.6 11.6 3 16.3 7.2" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.8 12h16.4M12 3.5c2.3 2.3 3.5 5.1 3.5 8.5S14.3 18.2 12 20.5C9.7 18.2 8.5 15.4 8.5 12S9.7 5.8 12 3.5Z"/></svg>`,
  file: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h7l4 4v13h-11v-17Z"/><path d="M13.5 3.5v4h4M9 12h6M9 15.5h6"/></svg>`,
  spark: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></svg>`,
  play: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7V5Z"/></svg>`,
  save: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h11l3 3V20.5H5V3.5Z"/><path d="M8 3.5v6h8v-6M8.5 20.5v-5h7v5"/></svg>`,
  clear: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="7" width="11" height="13" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 19 6v5.5c0 4.2-2.5 7.5-7 9-4.5-1.5-7-4.8-7-9V6l7-2.5Z"/><path d="m8.8 12 2.1 2.1 4.6-4.6"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/></svg>`
};

document.querySelector('#root').innerHTML = `
  <main class="app-shell">
    <div class="ambient ambient-one"></div>
    <div class="ambient ambient-two"></div>

    <header class="topbar">
      <div class="brand-lockup">
        <div class="brand-mark">${icons.mark}</div>
        <div>
          <div class="wordmark">Chill<span>RBL</span></div>
          <div class="brand-caption">SAFE LOADER LAB</div>
        </div>
      </div>
      <div class="topbar-center">
        <span class="live-dot"></span>
        <span>OFFLINE WORKSPACE</span>
      </div>
      <div class="topbar-actions">
        <span class="topbar-chip"><span class="chip-dot"></span> Chỉ xem nội dung</span>
        <button class="avatar-button" aria-label="Tài khoản">C</button>
      </div>
    </header>

    <div class="workspace">
      <aside class="sidebar">
        <div class="sidebar-top">
          <div class="side-label">TOOLKIT</div>
          <nav class="side-nav" aria-label="Điều hướng công cụ">
            <button class="nav-item active" data-section="editor" title="Script workspace">
              <span class="nav-icon">${icons.file}</span><span class="nav-text">Editor</span>
            </button>
            <button class="nav-item" data-section="scanner" title="URL scanner">
              <span class="nav-icon">${icons.globe}</span><span class="nav-text">Scanner</span>
            </button>
            <button class="nav-item" data-section="saved" title="Saved snapshots">
              <span class="nav-icon">${icons.save}</span><span class="nav-text">Saved</span>
            </button>
          </nav>
        </div>
        <div class="sidebar-bottom">
          <div class="safe-seal">${icons.shield}<span>LOCAL<br/>ONLY</span></div>
          <button class="mini-help" aria-label="Trợ giúp">?</button>
        </div>
      </aside>

      <section class="content-area">
        <div class="content-heading">
          <div>
            <div class="eyebrow"><span class="eyebrow-line"></span><span id="section-label">SCRIPT WORKSPACE</span></div>
            <h1>Inspect. Understand. <em>Stay safe.</em></h1>
            <p class="subtitle">Phân tích cấu trúc loader bằng mô phỏng cục bộ — không thực thi mã bên ngoài.</p>
          </div>
          <div class="heading-status"><span class="status-pulse"></span><span id="mode-label">SAFE MODE</span></div>
        </div>

        <div class="source-bar panel-glass">
          <div class="source-field">
            <label for="source-url">SOURCE URL <span>OPTIONAL</span></label>
            <div class="url-input-wrap"><span class="url-prefix">↗</span><input id="source-url" type="url" placeholder="https://example.com/loader.lua" autocomplete="off" /></div>
          </div>
          <div class="source-select">
            <label for="loader-type">LOADER PATTERN</label>
            <div class="select-wrap"><select id="loader-type"><option>Auto detect</option><option>Global environment</option><option>Direct loader</option><option>Query parameters</option><option>Nested loader</option><option>Custom pattern</option></select>${icons.chevron}</div>
          </div>
          <div class="depth-control">
            <label>FOLLOW DEPTH</label>
            <div class="depth-value"><strong>0</strong><span>/ 10</span></div>
          </div>
        </div>

        <div class="editor-card panel-glass">
          <div class="editor-toolbar">
            <div class="editor-title"><span class="file-dot"></span><span>untitled-loader.lua</span><span class="dirty-dot" id="dirty-dot"></span></div>
            <div class="editor-tools"><span id="line-count">1–1</span><button class="icon-button" id="copy-button" title="Sao chép">${icons.copy}</button></div>
          </div>
          <div class="editor-body">
            <div class="line-numbers" id="line-numbers">1</div>
            <textarea id="script-input" spellcheck="false" aria-label="Nội dung loader">${sampleScript}</textarea>
          </div>
          <div class="editor-footer"><span><kbd>LOCAL</kbd> content buffer</span><span id="char-count">0 chars</span></div>
        </div>

        <div class="action-row">
          <button class="action-button execute-button" id="execute-button"><span class="action-icon">${icons.play}</span><span>EXECUTE</span><small>SIMULATE</small></button>
          <button class="action-button save-button" id="save-button"><span class="action-icon">${icons.save}</span><span>SAVE</span><small>LOCAL DRAFT</small></button>
          <button class="action-button clear-button" id="clear-button"><span class="action-icon">${icons.clear}</span><span>CLEAR</span><small>RESET BUFFER</small></button>
        </div>

        <section class="activity-card panel-glass" aria-live="polite">
          <div class="activity-head"><div><div class="eyebrow compact"><span class="eyebrow-line"></span>ACTIVITY LOG</div><h2 id="activity-title">Ready for inspection</h2></div><div class="response-time">${icons.clock}<span id="response-time">-- ms</span></div></div>
          <div class="log-list" id="log-list"><div class="log-entry neutral"><span class="log-marker"></span><span id="first-log">Workspace initialized. No network request was made.</span><time>now</time></div></div>
          <div class="safety-note">${icons.shield}<span><strong>Safety rail:</strong> ChillRBL chỉ đọc và phân tích văn bản trong bộ nhớ cục bộ. Nút EXECUTE không chạy script.</span></div>
        </section>
      </section>
    </div>
    <footer class="footer-bar"><span>CHILLRBL <b>·</b> SAFE LOADER LAB</span><span>BUILD 01 <i></i> NO EXTERNAL EXECUTION</span></footer>
    <div class="toast" id="toast" role="status"></div>
  </main>
`;

const scriptInput = document.querySelector('#script-input');
const lineNumbers = document.querySelector('#line-numbers');
const lineCount = document.querySelector('#line-count');
const charCount = document.querySelector('#char-count');
const dirtyDot = document.querySelector('#dirty-dot');
const toast = document.querySelector('#toast');
const logList = document.querySelector('#log-list');
const activityTitle = document.querySelector('#activity-title');
const responseTime = document.querySelector('#response-time');
const sectionLabel = document.querySelector('#section-label');
const modeLabel = document.querySelector('#mode-label');
let toastTimer;

function refreshEditorStats() {
  const value = scriptInput.value;
  const lines = value ? value.split('\n') : [''];
  lineNumbers.textContent = lines.map((_, index) => index + 1).join('\n');
  lineCount.textContent = `${lines.length} line${lines.length === 1 ? '' : 's'}`;
  charCount.textContent = `${value.length} chars`;
  dirtyDot.classList.toggle('visible', value !== sampleScript && value.length > 0);
}

function showToast(message, kind = 'normal') {
  toast.textContent = message;
  toast.className = `toast show ${kind}`;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.className = 'toast', 2400);
}

function logMessage(message, kind = 'neutral') {
  const entry = document.createElement('div');
  entry.className = `log-entry ${kind}`;
  entry.innerHTML = `<span class="log-marker"></span><span>${message}</span><time>now</time>`;
  logList.prepend(entry);
}

function updateActivity(title, ms = '--') {
  activityTitle.textContent = title;
  responseTime.textContent = `${ms} ms`;
}

scriptInput.addEventListener('input', refreshEditorStats);
scriptInput.addEventListener('scroll', () => { lineNumbers.scrollTop = scriptInput.scrollTop; });

for (const button of document.querySelectorAll('.nav-item')) {
  button.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const section = button.dataset.section;
    const copy = {
      editor: ['SCRIPT WORKSPACE', 'SAFE MODE', 'Editor ready — local text only.'],
      scanner: ['URL SCANNER', 'NO-FOLLOW MODE', 'Scanner preview selected — automatic follow is disabled.'],
      saved: ['LOCAL SNAPSHOTS', 'LOCAL MODE', 'Saved drafts stay on this device.']
    }[section];
    sectionLabel.textContent = copy[0];
    modeLabel.textContent = copy[1];
    updateActivity(copy[2]);
    logMessage(copy[2], 'neutral');
  });
}

document.querySelector('#copy-button').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(scriptInput.value);
    showToast('Đã sao chép nội dung vào clipboard.', 'success');
  } catch {
    showToast('Clipboard không khả dụng trong preview.', 'warning');
  }
});

document.querySelector('#save-button').addEventListener('click', () => {
  localStorage.setItem('chillrbl-draft', scriptInput.value);
  dirtyDot.classList.remove('visible');
  logMessage('Local draft saved. Không có dữ liệu nào được gửi đi.', 'success');
  updateActivity('Draft saved locally', 12);
  showToast('Đã lưu bản nháp cục bộ.', 'success');
});

document.querySelector('#clear-button').addEventListener('click', () => {
  scriptInput.value = '';
  refreshEditorStats();
  logMessage('Buffer cleared. Sẵn sàng cho nội dung mới.', 'warning');
  updateActivity('Buffer cleared', 4);
  showToast('Đã xóa vùng nội dung.', 'warning');
  scriptInput.focus();
});

document.querySelector('#execute-button').addEventListener('click', () => {
  const code = scriptInput.value.trim();
  const started = performance.now();
  const allowedActions = {
    check_session: 'Kiểm tra phiên đăng nhập shop',
    refresh_session: 'Làm mới phiên đăng nhập đã xác thực',
    open_admin: 'Mở trang quản trị shop đã được cấp quyền',
    sync_orders: 'Đồng bộ đơn hàng theo quyền được cấp'
  };
  let payload;
  try { payload = JSON.parse(code); } catch { payload = null; }
  const executeButton = document.querySelector('#execute-button');
  executeButton.classList.add('busy');
  executeButton.querySelector('span:not(.action-icon)').textContent = 'VERIFYING';
  updateActivity('Verifying signed shop action…');
  logMessage('Action verification started — arbitrary code is blocked.', 'warning');
  window.setTimeout(() => {
    const elapsed = Math.max(8, Math.round(performance.now() - started));
    const actionName = payload?.action;
    if (actionName && allowedActions[actionName]) {
      logMessage(`Allowed action: ${allowedActions[actionName]}.`, 'success');
      logMessage('Demo completed locally. Production actions require server signature.', 'success');
      updateActivity('Action accepted — signed server required', elapsed);
      showToast('Action hợp lệ đã được kiểm tra.', 'success');
    } else {
      logMessage('Rejected: JSON/action không nằm trong allowlist.', 'warning');
      logMessage('Không có mã nào được thực thi và không có URL nào được tải.', 'warning');
      updateActivity('Action rejected — safe by default', elapsed);
      showToast('Action không hợp lệ đã bị chặn.', 'warning');
    }
    executeButton.classList.remove('busy');
    executeButton.querySelector('span:not(.action-icon)').textContent = 'EXECUTE';
  }, 620);
});

const savedDraft = localStorage.getItem('chillrbl-draft');
if (savedDraft) {
  scriptInput.value = savedDraft;
  document.querySelector('#first-log').textContent = 'Local draft restored. Chỉ action được allowlist mới được chấp nhận.';
}
refreshEditorStats();
