// Sổ tay trưởng thôn số – ứng dụng cài trên máy (Electron).
// Dữ liệu lưu trong tệp DuLieu\data.json tại thư mục dữ liệu của ứng dụng,
// tự sao lưu mỗi ngày vào DuLieu\SaoLuu (giữ 60 bản gần nhất).
const { app, BrowserWindow, Menu, ipcMain, dialog, shell } = require('electron');
const fs = require('fs');
const path = require('path');

const APP_NAME = 'Sổ tay trưởng thôn số';
app.setName(APP_NAME);
app.setPath('userData', path.join(app.getPath('appData'), 'SoTayTruongThonSo'));

const DATA_DIR = path.join(app.getPath('userData'), 'DuLieu');
const DATA_FILE = path.join(DATA_DIR, 'data.json');
const PREV_FILE = path.join(DATA_DIR, 'data.prev.json');
const BACKUP_DIR = path.join(DATA_DIR, 'SaoLuu');
const IMG_DIR = path.join(DATA_DIR, 'Anh');      // ảnh đại diện, ảnh căn cước
const KEEP_BACKUPS = 60;

let win = null;
let store = {};          // { khóa localStorage: giá trị }
let dirty = false;
let timer = null;
let gen = 1;             // số lượt dữ liệu: tăng khi khôi phục, để bỏ qua lệnh ghi của trang còn giữ dữ liệu cũ
let loadFailed = false;  // không đọc được tệp → không ghi đè, tránh mất dữ liệu

// ---------- Lưu trữ ----------
function readJson(file) {
  const o = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!o || typeof o !== 'object' || Array.isArray(o)) throw new Error('Sai cấu trúc');
  return o;
}

function loadStore() {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
  if (!fs.existsSync(DATA_FILE)) {
    if (fs.existsSync(PREV_FILE)) { try { store = readJson(PREV_FILE); } catch (e) { store = {}; } }
    return;
  }
  try {
    store = readJson(DATA_FILE);
  } catch (e) {
    try {
      store = readJson(PREV_FILE);
      const bad = path.join(DATA_DIR, 'data.loi-' + stamp(true) + '.json');
      fs.copyFileSync(DATA_FILE, bad);
      dialog.showMessageBoxSync({ type: 'warning', title: APP_NAME,
        message: 'Tệp dữ liệu bị lỗi, ứng dụng đã dùng bản lưu liền trước.',
        detail: 'Tệp lỗi được giữ lại tại:\n' + bad });
    } catch (e2) {
      loadFailed = true;
      dialog.showMessageBoxSync({ type: 'error', title: APP_NAME,
        message: 'Không đọc được tệp dữ liệu. Ứng dụng sẽ KHÔNG ghi đè để tránh mất dữ liệu.',
        detail: 'Tệp: ' + DATA_FILE + '\nVào Cài đặt, sao lưu → Lấy lại bản máy tự lưu hằng ngày, hoặc liên hệ tác giả.' });
    }
  }
}

function stamp(withTime) {
  const d = new Date(), p = (n) => String(n).padStart(2, '0');
  const s = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  return withTime ? s + '_' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()) : s;
}

function writeNow() {
  if (!dirty || loadFailed) return;
  const json = JSON.stringify(store);
  const tmp = DATA_FILE + '.tmp';
  const fd = fs.openSync(tmp, 'w');
  try { fs.writeSync(fd, json, null, 'utf8'); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
  if (fs.existsSync(DATA_FILE)) fs.copyFileSync(DATA_FILE, PREV_FILE);
  fs.renameSync(tmp, DATA_FILE);
  dirty = false;
  dailyBackup();
}

function flush() {
  clearTimeout(timer); timer = null;
  try { writeNow(); } catch (e) {
    dialog.showErrorBox(APP_NAME, 'Không ghi được dữ liệu ra ổ đĩa:\n' + e.message);
  }
}

function schedule() {
  dirty = true;
  clearTimeout(timer);
  timer = setTimeout(flush, 400);
}

function dailyBackup() {
  if (!fs.existsSync(DATA_FILE)) return;
  const f = path.join(BACKUP_DIR, 'data_' + stamp() + '.json');
  if (fs.existsSync(f)) return;
  fs.copyFileSync(DATA_FILE, f);
  const list = fs.readdirSync(BACKUP_DIR).filter((n) => /^data_.*\.json$/.test(n)).sort();
  list.slice(0, Math.max(0, list.length - KEEP_BACKUPS)).forEach((n) => fs.unlinkSync(path.join(BACKUP_DIR, n)));
}

ipcMain.on('snk:loadAll', (e) => { e.returnValue = { gen, data: store }; });
ipcMain.on('snk:info', (e) => { e.returnValue = { dataDir: DATA_DIR, version: app.getVersion(), loadFailed }; });
ipcMain.on('snk:set', (e, g, k, v) => { if (g === gen && store[k] !== v) { store[k] = v; schedule(); } });
ipcMain.on('snk:remove', (e, g, k) => { if (g === gen && k in store) { delete store[k]; schedule(); } });
ipcMain.on('snk:clear', (e, g) => { if (g === gen && Object.keys(store).length) { store = {}; schedule(); } });
ipcMain.on('snk:sync', (e, g, obj) => {
  if (g !== gen || !obj || typeof obj !== 'object') return;
  const a = JSON.stringify(store), b = JSON.stringify(obj);
  if (a !== b) { store = obj; schedule(); }
});

// ---------- Ảnh ----------
// Khóa <mã người>.<av|t|s> → tệp DuLieu\Anh\<khóa>.jpg
const IMG_KEY = /^[A-Za-z0-9_-]{1,80}\.(av|t|s)$/;
const IMG_HEAD = 'data:image/jpeg;base64,';
function imgFile(key) {
  if (typeof key !== 'string' || !IMG_KEY.test(key)) throw new Error('Khóa ảnh không hợp lệ');
  return path.join(IMG_DIR, key + '.jpg');
}
ipcMain.handle('snk:imgKeys', () => !fs.existsSync(IMG_DIR) ? [] :
  fs.readdirSync(IMG_DIR).filter((n) => n.endsWith('.jpg')).map((n) => n.slice(0, -4)).filter((k) => IMG_KEY.test(k)));
ipcMain.handle('snk:imgGet', (e, key) => {
  const f = imgFile(key);
  return fs.existsSync(f) ? IMG_HEAD + fs.readFileSync(f).toString('base64') : null;
});
ipcMain.handle('snk:imgSet', (e, key, v) => {
  const f = imgFile(key);
  if (typeof v !== 'string' || !v.startsWith(IMG_HEAD)) throw new Error('Ảnh không hợp lệ');
  fs.mkdirSync(IMG_DIR, { recursive: true });
  fs.writeFileSync(f + '.tmp', Buffer.from(v.slice(IMG_HEAD.length), 'base64'));
  fs.renameSync(f + '.tmp', f);
});
ipcMain.handle('snk:imgDel', (e, key) => { fs.rmSync(imgFile(key), { force: true }); });

// ---------- Giữ một bản trước khi trang lấy lại sổ từ tệp sao lưu ----------
function giuBanCu() {
  flush();
  if (fs.existsSync(DATA_FILE)) fs.copyFileSync(DATA_FILE, path.join(BACKUP_DIR, 'truoc-khoi-phuc_' + stamp(true) + '.json'));
}
ipcMain.handle('snk:snap', () => { giuBanCu(); loadFailed = false; });

// ---------- Lưu trang in thành tệp PDF ----------
ipcMain.handle('snk:pdf', async (e, html, ngang, ten) => {
  if (typeof html !== 'string') throw new Error('Nội dung in không hợp lệ');
  const r = await dialog.showSaveDialog(win, {
    title: 'Lưu thành tệp PDF', defaultPath: path.join(app.getPath('documents'), String(ten || 'SoTay') + '.pdf'),
    filters: [{ name: 'Tệp PDF', extensions: ['pdf'] }]
  });
  if (r.canceled || !r.filePath) return false;
  const tam = path.join(DATA_DIR, 'in-tam.html');
  const w = new BrowserWindow({ show: false, webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, javascript: false } });
  try {
    fs.writeFileSync(tam, html, 'utf8');
    await w.loadFile(tam);
    fs.writeFileSync(r.filePath, await w.webContents.printToPDF({ pageSize: 'A4', landscape: !!ngang, printBackground: true, preferCSSPageSize: true }));
  } finally { w.destroy(); fs.rmSync(tam, { force: true }); }
  return true;
});

// ---------- Menu ----------
async function restore() {
  const r = await dialog.showOpenDialog(win, {
    title: 'Khôi phục dữ liệu từ bản sao lưu',
    defaultPath: BACKUP_DIR,
    filters: [{ name: 'Tệp dữ liệu', extensions: ['json'] }],
    properties: ['openFile']
  });
  if (r.canceled || !r.filePaths.length) return;
  let data;
  try { data = readJson(r.filePaths[0]); } catch (e) {
    dialog.showErrorBox(APP_NAME, 'Tệp không đúng định dạng dữ liệu của ứng dụng.'); return;
  }
  const ok = dialog.showMessageBoxSync(win, {
    type: 'warning', buttons: ['Khôi phục', 'Hủy'], defaultId: 1, cancelId: 1, title: APP_NAME,
    message: 'Thay toàn bộ dữ liệu hiện tại bằng bản sao lưu đã chọn?',
    detail: 'Dữ liệu hiện tại được tự lưu một bản tại thư mục SaoLuu trước khi thay.'
  });
  if (ok !== 0) return;
  giuBanCu();
  gen++;                                         // trang cũ gửi dữ liệu cũ khi tải lại: không nhận nữa
  if (!('so-thon-v5' in data) && store['so-thon-v5']) data['so-thon-v5'] = store['so-thon-v5'];   // tệp của Sổ nhân khẩu thôn không có sổ việc thôn
  store = data; loadFailed = false; dirty = true; flush();
  win.webContents.reloadIgnoringCache();
}
ipcMain.handle('snk:restore', () => restore());

function buildMenu() {
  const tpl = [
    { label: 'Tệp', submenu: [
      { label: 'Lấy lại bản máy tự lưu hằng ngày…', click: restore },
      { label: 'Mở thư mục dữ liệu', click: () => { flush(); shell.openPath(DATA_DIR); } },
      { type: 'separator' },
      { label: 'Thoát', accelerator: 'Alt+F4', role: 'quit' }
    ] },
    { label: 'Chỉnh sửa', submenu: [
      { label: 'Hoàn tác', role: 'undo' }, { label: 'Làm lại', role: 'redo' }, { type: 'separator' },
      { label: 'Cắt', role: 'cut' }, { label: 'Sao chép', role: 'copy' }, { label: 'Dán', role: 'paste' },
      { label: 'Chọn tất cả', role: 'selectAll' }
    ] },
    { label: 'Xem', submenu: [
      { label: 'Tải lại', accelerator: 'F5', click: () => { flush(); win && win.webContents.reload(); } },
      { type: 'separator' },
      { label: 'Phóng to chữ', role: 'zoomIn', accelerator: 'CmdOrCtrl+=' },
      { label: 'Thu nhỏ chữ', role: 'zoomOut' },
      { label: 'Cỡ gốc', role: 'resetZoom' },
      { type: 'separator' },
      { label: 'Toàn màn hình', role: 'togglefullscreen' },
      { label: 'Công cụ kiểm tra (cho người sửa mã)', role: 'toggleDevTools', accelerator: 'F12' }
    ] },
    { label: 'Trợ giúp', submenu: [
      { label: 'Giới thiệu', click: () => dialog.showMessageBox(win, {
        type: 'info', title: APP_NAME, message: APP_NAME + ' – phiên bản ' + app.getVersion(),
        detail: 'Tác giả: Giàng Văn Tịch – chuyên viên Ban Xây dựng Đảng, Đảng ủy xã Y Tý, tỉnh Lào Cai.\n' +
                'ĐT, Zalo: 0866 047 286\n© 2026 Giàng Văn Tịch.\n\nThư mục dữ liệu:\n' + DATA_DIR }) }
    ] }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(tpl));
}

// ---------- Cửa sổ ----------
function createWindow() {
  // Cỡ chữ tự theo bề rộng màn hình; người dùng đổi thêm được ở Cài đặt. Thanh menu ẩn, bấm Alt để hiện
  win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 360, minHeight: 500, show: false, autoHideMenuBar: true,
    title: APP_NAME,
    icon: path.join(__dirname, 'build', 'icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false
    }
  });
  win.once('ready-to-show', () => { win.maximize(); win.show(); });

  // Liên kết ra Internet mở bằng trình duyệt; cửa sổ in (about:blank) mở trong ứng dụng
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:|^mailto:|^tel:/i.test(url)) { shell.openExternal(url); return { action: 'deny' }; }
    return { action: 'allow', overrideBrowserWindowOptions: {
      autoHideMenuBar: true, webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false } } };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file:')) { e.preventDefault(); if (/^https?:/i.test(url)) shell.openExternal(url); }
  });

  // Tải tệp Excel: hỏi nơi lưu, mặc định thư mục Tài liệu
  win.webContents.session.on('will-download', (e, item) => {
    item.setSaveDialogOptions({ defaultPath: path.join(app.getPath('documents'), item.getFilename()) });
  });

  // Trước khi đóng: lấy bản đối chiếu cuối cùng từ trang rồi ghi xuống ổ đĩa
  let closing = false;
  win.on('close', (e) => {
    if (closing) return;
    e.preventDefault(); closing = true;
    win.webContents.executeJavaScript('window.__snkSnap && window.__snkSnap(); true', true)
      .catch(() => {})
      .finally(() => setTimeout(() => { flush(); win.destroy(); }, 150));
  });

  win.loadFile(path.join(__dirname, 'app', 'index.html'));
}

if (!app.requestSingleInstanceLock()) {
  app.quit();                                    // chỉ cho chạy một cửa sổ, tránh hai nơi cùng ghi dữ liệu
} else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(() => {
    loadStore();
    buildMenu();
    createWindow();
    try { dailyBackup(); } catch (e) {}
  });
  app.on('before-quit', flush);
  app.on('window-all-closed', () => { flush(); app.quit(); });
}
