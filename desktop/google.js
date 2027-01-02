// Đăng nhập Google và gọi Google Drive cho bản cài trên máy.
// Đăng nhập bằng trình duyệt của máy (không nhúng trang Google vào ứng dụng), nhận kết quả ở địa chỉ nội bộ 127.0.0.1, có PKCE.
// Trang giao diện không bao giờ thấy khóa vào tài khoản: chỉ nhờ tiến trình chính gọi hộ, và chỉ gọi được địa chỉ của Drive API.
const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const SCOPE = 'https://www.googleapis.com/auth/drive.file';   // chỉ thấy tệp do phần mềm này tạo

module.exports = function ({ app, ipcMain, net, safeStorage, shell, getWin }) {
  let CF = null, nhap = false;
  try { CF = JSON.parse(fs.readFileSync(path.join(__dirname, 'app', 'google.json'), 'utf8')); } catch (e) {}
  if (CF && CF.nhap) nhap = true;                                // bản thử (dựng với GOOGLE_NHAP=1): người thử tự nhập mã ứng dụng Google trong Cài đặt
  if (!CF || !CF.id) CF = null;                                  // bản dựng chưa gắn mã ứng dụng Google: không có chế độ online
  const FMA = path.join(app.getPath('userData'), 'google-ma.bin');
  if (!CF && nhap && fs.existsSync(FMA)) try { CF = JSON.parse(safeStorage.decryptString(fs.readFileSync(FMA))); } catch (e) { CF = null; }
  function datMa(id, khoa) {
    id = String(id || '').trim(); khoa = String(khoa || '').trim();
    if (!nhap) return 'Bản này không nhập mã được.';
    if (!/^[0-9a-z-]+\.apps\.googleusercontent\.com$/i.test(id)) return 'Client ID chưa đúng. Mã này kết thúc bằng .apps.googleusercontent.com';
    if (!/^[\w-]{10,}$/.test(khoa)) return 'Client secret chưa đúng. Hãy chép lại cả dòng, không có dấu cách.';
    boKhoa(); CF = { id, khoa, cong: 0 };
    if (safeStorage.isEncryptionAvailable()) fs.writeFileSync(FMA, safeStorage.encryptString(JSON.stringify(CF)));
    return '';
  }
  // Chỉ dùng khi thử trên máy người viết mã: trỏ sang máy chủ giả lập
  const GIA = !app.isPackaged && process.env.SNK_GOOGLE_GIA || '';
  const AUTH = GIA ? GIA + '/auth' : 'https://accounts.google.com/o/oauth2/v2/auth';
  const TOKEN = GIA ? GIA + '/token' : 'https://oauth2.googleapis.com/token';
  const FILE = path.join(app.getPath('userData'), 'google.bin');   // ngoài thư mục DuLieu nên không lọt vào tệp sao lưu
  let refresh = '', access = '', het = 0, cho = null;

  function docKhoa() {
    if (refresh || !fs.existsSync(FILE) || !safeStorage.isEncryptionAvailable()) return refresh;
    try { refresh = safeStorage.decryptString(fs.readFileSync(FILE)); } catch (e) { refresh = ''; }
    return refresh;
  }
  function catKhoa() { if (refresh && safeStorage.isEncryptionAvailable()) fs.writeFileSync(FILE, safeStorage.encryptString(refresh)); }   // không mã hóa được thì chỉ giữ trong phiên này
  function boKhoa() { refresh = access = ''; het = 0; fs.rmSync(FILE, { force: true }); }

  async function xin(o) {
    const r = await net.fetch(TOKEN, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ client_id: CF.id, ...(CF.khoa ? { client_secret: CF.khoa } : {}), ...o }).toString() });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.access_token) { const e = new Error(j.error || 'http ' + r.status); e.ma = j.error; throw e; }
    access = j.access_token; het = Date.now() + (j.expires_in || 3600) * 1000;
    if (j.refresh_token) { refresh = j.refresh_token; catKhoa(); }
  }
  async function token() {
    if (access && het > Date.now() + 60000) return access;
    if (!docKhoa()) return '';
    try { await xin({ grant_type: 'refresh_token', refresh_token: refresh }); return access; }
    catch (e) { if (e.ma === 'invalid_grant') { boKhoa(); return ''; } throw e; }
  }

  function vao(email) {
    if (cho) cho('huy');
    return new Promise((resolve) => {
      const b64 = (b) => b.toString('base64url'), ver = b64(crypto.randomBytes(48)), state = b64(crypto.randomBytes(18));
      let xong = false, redirect = '';
      const ket = (v) => { if (xong) return; xong = true; cho = null; clearTimeout(t); setTimeout(() => sv.close(), 500); resolve(v); };
      const t = setTimeout(() => ket('quá 5 phút chưa đăng nhập xong'), 300000);
      cho = ket;
      const sv = http.createServer(async (rq, rs) => {
        const u = new URL(rq.url, 'http://127.0.0.1');
        if (u.pathname !== '/' || u.searchParams.get('state') !== state) { rs.writeHead(404).end(); return; }
        const trang = (h, p) => rs.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', Connection: 'close' })
          .end(`<!doctype html><html lang="vi"><meta charset="utf-8"><title>Sổ tay cán bộ thôn</title><body style="font-family:Segoe UI,Arial,sans-serif;display:grid;place-items:center;min-height:90vh;color:#12343b"><div style="text-align:center"><h2>${h}</h2><p>${p}</p></div>`);
        if (!u.searchParams.get('code')) { trang('Chưa đăng nhập', 'Anh chị đã bấm hủy. Đóng trang này và quay lại phần mềm.'); ket('huy'); return; }
        try {
          await xin({ grant_type: 'authorization_code', code: u.searchParams.get('code'), code_verifier: ver, redirect_uri: redirect });
          trang('Đã đăng nhập', 'Đóng trang này và quay lại phần mềm Sổ tay cán bộ thôn.'); ket('ok');
          const w = getWin(); if (w) { if (w.isMinimized()) w.restore(); w.focus(); }
        } catch (e) { trang('Chưa đăng nhập được', 'Đóng trang này, quay lại phần mềm và thử lại.'); ket('Google báo lỗi ' + e.message); }
      });
      sv.on('error', (e) => ket(e.message));
      sv.listen(CF.cong || 0, '127.0.0.1', () => {
        redirect = CF.cong ? 'http://localhost:' + CF.cong + '/' : 'http://127.0.0.1:' + sv.address().port + '/';
        shell.openExternal(AUTH + '?' + new URLSearchParams({ client_id: CF.id, redirect_uri: redirect, response_type: 'code', scope: SCOPE, state,
          code_challenge: b64(crypto.createHash('sha256').update(ver).digest()), code_challenge_method: 'S256', access_type: 'offline',
          prompt: 'consent', ...(email ? { login_hint: email } : {}) }));
      });
    });
  }

  // Trang chỉ được gọi các địa chỉ này; không có lệnh xóa hẳn (ảnh cũ chỉ bỏ vào thùng rác)
  const DUOC = /^https:\/\/www\.googleapis\.com(\/upload)?\/drive\/v3\/(files(\/[A-Za-z0-9_-]+)?|about)(\?|$)/;
  async function goi(rq) {
    const m = String(rq && rq.m), url = String(rq && rq.url);
    if (!DUOC.test(url) || !['GET', 'POST', 'PATCH'].includes(m)) throw new Error('Địa chỉ không được phép');
    for (let lan = 0; ; lan++) {
      let t; try { t = await token(); } catch (e) { return { ma: 0, than: new Uint8Array() }; }
      if (!t) return { ma: 401, than: new Uint8Array() };
      try {
        const r = await net.fetch(GIA ? url.replace('https://www.googleapis.com', GIA) : url, { method: m, cache: 'no-store', signal: AbortSignal.timeout(120000),
          headers: { Authorization: 'Bearer ' + t, ...(rq.loai ? { 'Content-Type': String(rq.loai) } : {}) }, body: rq.than ? Buffer.from(rq.than) : undefined });
        if (r.status === 401 && !lan) { het = 0; continue; }       // khóa vừa hết hạn: xin khóa mới rồi gọi lại một lần
        return { ma: r.status, than: new Uint8Array(await r.arrayBuffer()) };
      } catch (e) { return { ma: 0, than: new Uint8Array() }; }
    }
  }

  ipcMain.on('snk:ggCo', (e) => { e.returnValue = !!CF; });
  ipcMain.on('snk:ggNhap', (e) => { e.returnValue = nhap; });
  ipcMain.handle('snk:ggMa', (e, id, khoa) => datMa(id, khoa));
  ipcMain.handle('snk:ggVao', (e, email) => CF ? vao(typeof email === 'string' ? email : '') : 'bản này chưa có chế độ online');
  ipcMain.handle('snk:ggHuy', () => { if (cho) cho('huy'); });
  ipcMain.handle('snk:ggThoat', () => boKhoa());
  ipcMain.handle('snk:ggGoi', (e, rq) => goi(rq));
};
