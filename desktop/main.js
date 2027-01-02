// Sổ tay cán bộ thôn (tên cũ: Sổ nhân khẩu thôn) – ứng dụng cài trên máy (Electron).
// Dữ liệu lưu trong tệp DuLieu\data.json tại thư mục dữ liệu của ứng dụng,
// tự sao lưu mỗi ngày vào DuLieu\SaoLuu (giữ 60 bản gần nhất).
const { app, BrowserWindow, Menu, ipcMain, dialog, shell, screen, session } = require('electron');
const fs = require('fs');
const path = require('path');
const { hien } = require('./phienban');

const APP_NAME = 'Sổ tay cán bộ thôn';
app.setName(APP_NAME);
// Ứng dụng chạy hoàn toàn trên máy: không để trình duyệt nhúng tự tải thành phần phụ ở nền (tốn mạng, chậm lúc mở)
app.commandLine.appendSwitch('disable-component-update');
app.commandLine.appendSwitch('disable-background-networking');
// Thư mục dữ liệu, tệp chạy giữ tên cũ để máy đang dùng nâng cấp không mất dữ liệu
app.setPath('userData', path.join(app.getPath('appData'), 'SoNhanKhauThon'));

const DATA_DIR = path.join(app.getPath('userData'), 'DuLieu');
const DATA_FILE = path.join(DATA_DIR, 'data.json');
const PREV_FILE = path.join(DATA_DIR, 'data.prev.json');
const BACKUP_DIR = path.join(DATA_DIR, 'SaoLuu');
const IMG_DIR = path.join(DATA_DIR, 'Anh');      // ảnh đại diện, ảnh căn cước
const KEEP_BACKUPS = 60;
const TC_KEY = 'thu-chi-v1';                      // sổ thu, chi của thôn: lưu riêng, tệp của Sổ tay trưởng thôn số không có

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
        detail: 'Tệp: ' + DATA_FILE + '\nDùng Tệp → Khôi phục từ bản sao lưu, hoặc liên hệ tác giả.' });
    }
  }
}

function stamp(withTime) {
  const d = new Date(), p = (n) => String(n).padStart(2, '0');
  const s = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  return withTime ? s + '_' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()) : s;
}

// Hai cách ghi, mỗi cách một tệp tạm riêng; chỉ thay data.json khi tệp tạm đã nằm chắc trên ổ đĩa:
//  ghiNen – dùng khi đang làm việc: chờ ổ đĩa ở nền, cửa sổ không bị khựng;
//  flush  – ghi ngay và chờ xong: khi đóng, tải lại, sao lưu, khôi phục.
let luot = 0;            // lượt ghi: flush chen vào thì bản đang ghi nền (cũ hơn) bị bỏ
let dangGhi = false;
function thayTep(tmp) {
  if (fs.existsSync(DATA_FILE)) fs.copyFileSync(DATA_FILE, PREV_FILE);
  fs.renameSync(tmp, DATA_FILE);
}

async function ghiNen() {
  if (dangGhi || !dirty || loadFailed) return;
  const my = ++luot, tmp = DATA_FILE + '.tmp';
  let fh = null;
  dangGhi = true; dirty = false;
  try {
    fh = await fs.promises.open(tmp, 'w');
    await fh.writeFile(JSON.stringify(store), 'utf8');
    await fh.sync();
    await fh.close(); fh = null;
    if (my !== luot) { fs.rmSync(tmp, { force: true }); return; }
    thayTep(tmp);
    dailyBackup();
  } catch (e) {
    console.error(e);
    if (fh) await fh.close().catch(() => {});
    if (my === luot) { dirty = true; flush(); }      // ghi lại theo cách chờ xong; vẫn lỗi thì báo cho người dùng
  } finally {
    dangGhi = false;
    if (dirty && !timer) schedule();                 // có thay đổi trong lúc đang ghi
  }
}

function writeNow() {
  if ((!dirty && !dangGhi) || loadFailed) return;
  luot++;
  const tmp = DATA_FILE + '.tmp2';
  const fd = fs.openSync(tmp, 'w');
  try { fs.writeSync(fd, JSON.stringify(store), null, 'utf8'); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
  thayTep(tmp);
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
  timer = setTimeout(() => { timer = null; ghiNen(); }, 400);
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
ipcMain.on('snk:info', (e) => { e.returnValue = { dataDir: DATA_DIR, version: hien(app.getVersion()) }; });
ipcMain.on('snk:set', (e, g, k, v) => { if (g === gen && store[k] !== v) { store[k] = v; schedule(); } });
ipcMain.on('snk:remove', (e, g, k) => { if (g === gen && k in store) { delete store[k]; schedule(); } });
ipcMain.on('snk:clear', (e, g) => { if (g === gen && Object.keys(store).length) { store = {}; schedule(); } });
ipcMain.on('snk:sync', (e, g, obj) => {
  if (g !== gen || !obj || typeof obj !== 'object') return;
  const k = Object.keys(obj);
  if (k.length !== Object.keys(store).length || k.some((x) => store[x] !== obj[x])) { store = obj; schedule(); }
});

// ---------- Ảnh ----------
// Khóa ảnh: <mã người>.<av|t|s>. Tên tệp trong DuLieu\Anh để người dùng dễ tìm:
//   <mã hộ> - Hộ <chủ hộ> - <họ tên> - <loại ảnh> [<mã người>].jpg
// Ứng dụng nhận ra ảnh nhờ loại ảnh và mã người ở cuối tên. Bản trước 4.9.0 đặt tên <mã người>.<av|t|s>.jpg: vẫn đọc được, tự đổi sang tên mới.
const IMG_KEY = /^[A-Za-z0-9_-]{1,80}\.(av|t|s)$/;
const IMG_HEAD = 'data:image/jpeg;base64,';
const IMG_LOAI = { av: 'Ảnh đại diện', t: 'CCCD mặt trước', s: 'CCCD mặt sau' };
const IMG_TEN = /(Ảnh đại diện|CCCD mặt trước|CCCD mặt sau) \[([A-Za-z0-9_-]{1,80})\]\.jpg$/;
let imgIdx = null;       // Map: khóa ảnh → tên tệp đang có
function imgScan() {
  imgIdx = new Map();
  if (!fs.existsSync(IMG_DIR)) return imgIdx;
  const luc = (n) => fs.statSync(path.join(IMG_DIR, n)).mtimeMs;
  for (const n of fs.readdirSync(IMG_DIR)) {
    if (!n.endsWith('.jpg')) continue;
    const m = IMG_TEN.exec(n.normalize('NFC'));
    const key = m ? m[2] + '.' + Object.keys(IMG_LOAI).find((k) => IMG_LOAI[k] === m[1]) : n.slice(0, -4);
    if (IMG_KEY.test(key) && (!imgIdx.has(key) || luc(n) > luc(imgIdx.get(key)))) imgIdx.set(key, n);   // trùng thì lấy tệp mới hơn
  }
  return imgIdx;
}
function imgFind(key) {
  if (typeof key !== 'string' || !IMG_KEY.test(key)) throw new Error('Khóa ảnh không hợp lệ');
  let n = (imgIdx || imgScan()).get(key);
  if (n && !fs.existsSync(path.join(IMG_DIR, n))) n = imgScan().get(key);
  return n || null;
}
const imgChu = (v, dai) => Array.from(String(v || '').normalize('NFC').replace(/[<>:"\/\\|?*\[\]\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g, ' ')
  .replace(/\s+/g, ' ').trim()).slice(0, dai).join('').trim();
function imgName(key, t) {
  if (!t) return key + '.jpg';
  const i = key.lastIndexOf('.'), chu = imgChu(t.chu, 40);
  return [imgChu(t.ho, 30), chu && 'Hộ ' + chu, imgChu(t.ten, 40), IMG_LOAI[key.slice(i + 1)]].filter(Boolean).join(' - ') + ' [' + key.slice(0, i) + '].jpg';
}
ipcMain.handle('snk:imgKeys', () => [...imgScan().keys()]);
ipcMain.handle('snk:imgGet', async (e, key) => {
  const n = imgFind(key);
  return n ? IMG_HEAD + (await fs.promises.readFile(path.join(IMG_DIR, n))).toString('base64') : null;
});
ipcMain.handle('snk:imgSet', (e, key, v, t) => {
  const cu = imgFind(key);
  if (typeof v !== 'string' || !v.startsWith(IMG_HEAD)) throw new Error('Ảnh không hợp lệ');
  fs.mkdirSync(IMG_DIR, { recursive: true });
  const moi = t ? imgName(key, t) : cu || imgName(key), f = path.join(IMG_DIR, moi);
  fs.writeFileSync(f + '.tmp', Buffer.from(v.slice(IMG_HEAD.length), 'base64'));
  fs.renameSync(f + '.tmp', f);
  if (cu && cu.toLowerCase() !== moi.toLowerCase()) fs.rmSync(path.join(IMG_DIR, cu), { force: true });
  imgIdx.set(key, moi);
});
ipcMain.handle('snk:imgDel', (e, key) => {
  const n = imgFind(key);
  if (n) fs.rmSync(path.join(IMG_DIR, n), { force: true });
  imgIdx.delete(key);
});
// Đặt lại tên tệp theo sổ hiện tại (đổi họ tên, chủ hộ, mã hộ; ảnh của bản cũ). T: { mã người: { ho, chu, ten } }.
// Ảnh của người không còn trong sổ giữ nguyên tên. Tệp đang mở ở chương trình khác thì để lần sau.
ipcMain.handle('snk:imgNames', (e, T) => {
  let n = 0;
  for (const [key, cu] of imgScan()) {
    const id = key.slice(0, key.lastIndexOf('.'));
    if (!T || !Object.prototype.hasOwnProperty.call(T, id)) continue;
    const moi = imgName(key, T[id]);
    if (moi === cu || (moi.toLowerCase() !== cu.toLowerCase() && fs.existsSync(path.join(IMG_DIR, moi)))) continue;
    try { fs.renameSync(path.join(IMG_DIR, cu), path.join(IMG_DIR, moi)); imgIdx.set(key, moi); n++; } catch (err) { console.error(err); }
  }
  return n;
});

// ---------- Menu ----------
async function backupNow() {
  flush();
  const r = await dialog.showSaveDialog(win, {
    title: 'Sao lưu dữ liệu',
    defaultPath: path.join(app.getPath('documents'), 'SoTayCanBoThon_SaoLuu_' + stamp(true) + '.json'),
    filters: [{ name: 'Tệp dữ liệu', extensions: ['json'] }]
  });
  if (r.canceled || !r.filePath) return;
  fs.writeFileSync(r.filePath, JSON.stringify(store), 'utf8');
  dialog.showMessageBox(win, { type: 'info', title: APP_NAME, message: 'Đã sao lưu dữ liệu.',
    detail: r.filePath + '\n\nTệp này không gồm ảnh. Sao lưu ảnh ở mục Nhập, xuất dữ liệu.' });
}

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
  const giuTC = !(TC_KEY in data) && store[TC_KEY];   // tệp không có thu, chi thì giữ phần đang có trên máy
  const ok = dialog.showMessageBoxSync(win, {
    type: 'warning', buttons: ['Khôi phục', 'Hủy'], defaultId: 1, cancelId: 1, title: APP_NAME,
    message: 'Thay toàn bộ dữ liệu hiện tại bằng bản sao lưu đã chọn?',
    detail: (giuTC ? 'Tệp này không có phần thu, chi của thôn: thu, chi đang có trên máy được giữ nguyên.\n\n' : TC_KEY in data ? 'Thu, chi của thôn cũng được thay theo tệp này.\n\n' : '') +
      'Dữ liệu hiện tại được tự lưu một bản tại thư mục SaoLuu trước khi thay.'
  });
  if (ok !== 0) return;
  flush();
  if (fs.existsSync(DATA_FILE)) fs.copyFileSync(DATA_FILE, path.join(BACKUP_DIR, 'truoc-khoi-phuc_' + stamp(true) + '.json'));
  gen++;                                         // trang cũ gửi dữ liệu cũ khi tải lại: không nhận nữa
  if (giuTC) data[TC_KEY] = giuTC;
  store = data; loadFailed = false; dirty = true; flush();
  win.webContents.reloadIgnoringCache();
}

function buildMenu() {
  const tpl = [
    { label: 'Tệp', submenu: [
      { label: 'Sao lưu dữ liệu ra tệp…', accelerator: 'CmdOrCtrl+Shift+S', click: backupNow },
      { label: 'Khôi phục từ bản sao lưu…', click: restore },
      { label: 'Mở thư mục dữ liệu', click: () => { flush(); shell.openPath(DATA_DIR); } },
      { type: 'separator' },
      { label: 'In…', accelerator: 'CmdOrCtrl+P', click: () => win && win.webContents.print() },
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
        type: 'info', title: APP_NAME, message: APP_NAME + ' – phiên bản ' + hien(app.getVersion()),
        detail: 'Tác giả: Giàng Văn Tịch.\n' +
                'ĐT, Zalo: 0866 047 286\n© 2026 Giàng Văn Tịch.\n\nThư mục dữ liệu:\n' + DATA_DIR }) }
    ] }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(tpl));
}

// ---------- Cửa sổ ----------
function createWindow() {
  // Màn hình Full HD trở lên (tỉ lệ Windows 100%): phóng 10% cho dễ đọc. Người dùng vẫn đổi được ở menu Xem
  const zoomFactor = screen.getPrimaryDisplay().workAreaSize.width >= 1900 ? 1.1 : 1;
  win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 360, minHeight: 500, show: false,
    title: APP_NAME,
    icon: path.join(__dirname, 'build', 'icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false, zoomFactor
    }
  });
  win.once('ready-to-show', () => { win.maximize(); win.show(); });

  // Liên kết ra Internet mở bằng trình duyệt; cửa sổ in (about:blank) mở trong ứng dụng
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:|^mailto:|^tel:/i.test(url)) { shell.openExternal(url); return { action: 'deny' }; }
    return { action: 'allow', overrideBrowserWindowOptions: {
      autoHideMenuBar: true, webPreferences: { contextIsolation: true, sandbox: true, spellcheck: false, nodeIntegration: false } } };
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
  // Sổ tiếng Việt không dùng kiểm tra chính tả: tắt hẳn để trình duyệt nhúng không tự tải từ điển lúc mở
  session.defaultSession.setSpellCheckerEnabled(false); session.defaultSession.setSpellCheckerLanguages([]);
    loadStore();
    buildMenu();
    createWindow();
    try { dailyBackup(); } catch (e) {}
  });
  app.on('before-quit', flush);
  app.on('window-all-closed', () => { flush(); app.quit(); });
}
