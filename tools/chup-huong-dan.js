// Chụp ảnh minh họa cho trang Hướng dẫn sử dụng (src/huongdan.js) → assets/huongdan/*.webp
// Dùng: python3 build.py && node tools/chup-huong-dan.js [tên ảnh…] && python3 build.py   (cần Playwright)
// Chỉ dùng hộ thử do phần mềm tự sinh, thôn tên "Mẫu"; số định danh, số điện thoại trên ảnh được che bớt. Không chụp từ sổ thật.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), http = require('http');
const GOC = path.join(__dirname, '..'), RA = path.join(GOC, 'assets', 'huongdan'), CHON = process.argv.slice(2);
// Ảnh → các bước được đánh dấu * trong hướng dẫn, để báo khi số trên ảnh và số trong bài lệch nhau
const BAI = {};
for (const m of fs.readFileSync(path.join(GOC, 'src', 'huongdan.js'), 'utf8').matchAll(/\{(?:h:"[^"]*",)?a:"(\w+)",b:(\[.*?\])\}/g)) BAI[m[1]] = JSON.parse(m[2]).map((b, i) => (b[0] === '*' ? i + 1 : 0)).filter(Boolean);

(async () => {
  const br = await chromium.launch(), sv = http.createServer((q, a) => a.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(fs.readFileSync(path.join(GOC, 'dist', 'SoNhanKhau_Thon.html')))).listen(0);
  await new Promise((r) => sv.on('listening', r));
  const c = await br.newContext({ viewport: { width: 1160, height: 760 }, deviceScaleFactor: 1.6, colorScheme: 'light' }), p = await c.newPage();
  p.setDefaultTimeout(3000); p.on('pageerror', (e) => console.log('LỖI TRANG', String(e).slice(0, 200)));
  await p.clock.setFixedTime(new Date(2027, 5, 15, 8, 30));
  await p.addInitScript(() => { const A = {}; window.snkDesktop = { isDesktop: true, img: { keys: async () => Object.keys(A), get: async (k) => A[k] || null, set: async (k, v) => { A[k] = v; }, names: async () => 0, del: async (k) => { delete A[k]; } }, info: () => ({ version: '', dataDir: '' }) }; });
  await p.goto(`http://localhost:${sv.address().port}/`); await p.waitForTimeout(300);
  const nh = (ms) => p.waitForTimeout(ms || 130), bam = async (s) => { await p.click(s); await nh(); }, menu = async (t) => { await p.evaluate((t) => [...document.querySelectorAll('.sbi')].find((e) => e.textContent.includes(t)).click(), t); await nh(); };
  const rong = async (w, h) => { await p.setViewportSize({ width: w, height: h || 760 }); await nh(80); };
  const dong = async () => { await p.evaluate(() => { document.querySelectorAll('.dlgwrap').forEach((e) => e.remove()); document.getElementById('layer').innerHTML = ''; }); await nh(60); };   // bỏ hộp đang mở, không lưu
  const LOI = [];
  // o: {khung: vùng chụp (gộp các phần tử), dem: khoảng chừa, so: {số: phần tử}, che: chiều cao tối đa}
  const chup = async (ten, chuan, o) => {
    if (CHON.length && !CHON.includes(ten) && !o.can) return;
    try {
      await chuan(); await nh(200);
      const B = await p.evaluate(({ khung, so, dem, cao, tren }) => {
        document.querySelectorAll('.toast,.hdsdso').forEach((e) => e.remove()); if (document.activeElement) document.activeElement.blur();
        for (const [n, v] of [['soDinhDanh', '010 *** *** ***'], ['dienThoai', '09** *** ***']]) document.querySelectorAll(`[name="${n}"]`).forEach((e) => { if (e.value) e.value = v; });
        document.querySelectorAll('input[readonly]').forEach((e) => { if (/^0\d{9}$/.test(e.value)) e.value = '09** *** ***'; });
        const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let t; while ((t = w.nextNode())) if (/\b0\d{2,3}[. ]?\d{3}[. ]?\d{3}\b|\b0\d{11}\b/.test(t.data) && !/0866/.test(t.data)) t.data = t.data.replace(/\b0\d{11}\b/g, '010 *** *** ***').replace(/\b0\d{2,3}[. ]?\d{3}[. ]?\d{3}\b/g, '09** *** ***');
        const lay = (s) => { const m = s.match(/^(.*?)::(.+)$/); let L = [...document.querySelectorAll(m ? m[1] : s)]; if (m) L = L.filter((e) => e.textContent.includes(m[2])); return L.map((e) => e.getBoundingClientRect()).filter((r) => r.width && r.height); };
        const gop = (S, mot) => { const R = [].concat(S).flatMap((s) => (mot ? lay(s).slice(0, 1) : lay(s))); if (!R.length) return null; const x = Math.min(...R.map((r) => r.left)), y = Math.min(...R.map((r) => r.top)); return { x, y, r: Math.max(...R.map((r) => r.right)), b: Math.max(...R.map((r) => r.bottom)) }; };
        const thieu = [], K = khung ? gop(khung) : { x: 0, y: 0, r: innerWidth, b: innerHeight }; if (!K) return { thieu: ['khung'] };
        const d = khung ? (dem === undefined ? 16 : dem) : 0, x = Math.max(0, K.x - d), y = Math.max(0, K.y - (tren === undefined ? d : tren)), r = Math.min(innerWidth, K.r + d), b = Math.min(innerHeight, K.b + d, cao ? y + cao : 1e9);
        for (const n in so) { const g = gop(so[n], true); if (!g || g.y > b - 8 || g.b < y || g.x > r) { thieu.push(n); continue; }
          const pad = 4, e = document.createElement('div'), X = Math.max(x + 2, g.x - pad), Y = Math.max(y + 2, g.y - pad), Rr = Math.min(r - 2, g.r + pad), Bb = Math.min(b - 2, g.b + pad);
          e.className = 'hdsdso'; e.style.cssText = `position:fixed;z-index:2147483647;pointer-events:none;box-sizing:border-box;left:${X}px;top:${Y}px;width:${Rr - X}px;height:${Bb - Y}px;border:2.5px solid #d9480f;border-radius:10px`;
          const s = document.createElement('span'); s.textContent = n; s.style.cssText = `position:fixed;left:${Math.min(r - 30, Math.max(x + 3, X - 24))}px;top:${Math.max(y + 3, Y - 16)}px;width:27px;height:27px;border-radius:50%;background:#d9480f;color:#fff;font:700 15px/27px "Be Vietnam Pro",sans-serif;text-align:center;box-shadow:0 0 0 2.5px #fff`; e.appendChild(s); document.body.appendChild(e); }
        return { x, y, width: r - x, height: b - y, thieu };
      }, { khung: o.khung, so: o.so || {}, dem: o.dem, cao: o.cao, tren: o.tren });
      const can = (BAI[ten] || []).join(), co = Object.keys(o.so || {}).map(Number).sort((a, b) => a - b).join();
      if (!BAI[ten]) LOI.push(`${ten}: không có mục nào dùng ảnh này`); else if (can !== co) LOI.push(`${ten}: bài đánh số ${can}, ảnh đánh số ${co}`);
      if (B.thieu.length) LOI.push(`${ten}: không thấy trên màn hình: ${B.thieu.join()}`);
      if (B.width) {
        const png = await p.screenshot({ clip: { x: B.x, y: B.y, width: B.width, height: B.height } }), q = await c.newPage();
        const w = await q.evaluate(async (b64) => { const i = new Image(); i.src = 'data:image/png;base64,' + b64; await i.decode(); const k = document.createElement('canvas'); k.width = i.naturalWidth; k.height = i.naturalHeight; k.getContext('2d').drawImage(i, 0, 0); return k.toDataURL('image/webp', 0.84).split(',')[1]; }, png.toString('base64'));
        await q.close(); fs.writeFileSync(path.join(RA, ten + '.webp'), Buffer.from(w, 'base64'));
      }
    } catch (e) { LOI.push(`${ten}: ${String(e).split('\n')[0].slice(0, 160)}`); }
    await p.evaluate(() => document.querySelectorAll('.hdsdso').forEach((e) => e.remove()));
  };
  const ve = (w, h, f) => p.evaluate(([w, h, f]) => { const k = document.createElement('canvas'); k.width = w; k.height = h; (0, eval)('(' + f + ')')(k.getContext('2d'), w, h); return k.toDataURL('image/jpeg', 0.92).split(',')[1]; }, [w, h, String(f)]).then((b) => Buffer.from(b, 'base64'));
  const tep = (b) => ({ name: 'anh.jpg', mimeType: 'image/jpeg', buffer: b });
  // Chọn hộ đầu tiên có người mang quan hệ qh
  const hoCo = async (qh) => { await menu('Hộ gia đình'); const n = await p.$$eval('#holistul [data-ho]', (L) => L.length); for (let i = 0; i < n; i++) { await p.evaluate((i) => document.querySelectorAll('#holistul [data-ho]')[i].click(), i); if (await p.evaluate((q) => [...document.querySelectorAll('#view tbody tr td:first-child')].some((e) => e.textContent.trim() === q), qh)) { await nh(); return; } } throw new Error('không có hộ nào có ' + qh); };
  const hoNguoi = async () => { await menu('Hộ gia đình'); const t = await p.evaluate(async () => { const L = document.querySelectorAll('#holistul [data-ho]').length; for (let i = 0; i < L; i++) { document.querySelectorAll('#holistul [data-ho]')[i].click(); await new Promise((r) => setTimeout(r, 15)); for (const r of document.querySelectorAll('#view tbody tr')) { const c = [...r.cells].map((x) => x.textContent.trim()); if (c[0] === 'Con' && c[4] === 'Nữ' && +c[3] >= 20 && +c[3] < 30) return c[1]; } } return null; }); await nh(); if (!t) throw new Error('không có con gái từ 20 tuổi'); return t; };
  const nutHo = async (act) => { if (!await p.isVisible(`.hhacts>[data-act=${act}]`)) await p.click('.hmore summary'); await bam(`[data-act=${act}]`); };

  // ----- Khai thôn, tạo hộ thử -----
  await menu('Cài đặt'); for (const [k, v] of [['thon', 'Mẫu'], ['xa', 'Mẫu'], ['tinh', 'Lào Cai']]) await p.fill('#' + k, v); await bam('[data-act=savethon]');
  await chup('mo', async () => {}, { khung: ['.sidebar,#side', '.io2>.card:first-child'], dem: 14, cao: 650, so: { 1: '.sbi::Cài đặt', 2: '.io2 .fg3', 3: '[data-act=savethon]' } });
  await chup('kh', async () => {}, { khung: '#licCard', so: { 3: '#licCard textarea', 4: '#licCard .btn.primary' } });
  await menu('Nhập, xuất'); await bam('[data-act=demo]'); await bam('.dlgwrap .primary'); await nh(700);

  await chup('mh', () => menu('Tổng quan'), { cao: 700, so: { 1: '.sbn', 2: '.kpis', 3: '.hviec', 4: '#tactions [data-act=newho]', 5: '#themeBtn' } });
  await chup('thu', async () => { await menu('Nhập, xuất'); await p.evaluate(() => document.querySelector('[data-act=demodel]').scrollIntoView({ block: 'center' })); }, { khung: '.io .card::Nơi lưu dữ liệu', so: { 2: '[data-act=demo]', 3: '[data-act=demodel]' } });
  // ----- Hộ, người -----
  await menu('Hộ gia đình');
  await rong(980, 860);
  await chup('themho', async () => { await bam('[data-act=newho]'); for (const [k, v] of [['hoTen', 'Vàng A Mẫu'], ['ngaySinh', '12/03/1985']]) await p.fill(`[name=${k}]`, v); await p.check('[name=gioiTinh][value=Nam]', { force: true }); await p.selectOption('[name=danToc]', { label: 'Mông' }); await nh(); }, { khung: '.drawer', dem: 0, cao: 745, so: { 2: '.cobox', 3: '.f:has(>[name=maHo])', 4: '.pacts [data-act=save]' } }); await dong();
  await rong(1160); await menu('Hộ gia đình');
  await chup('themng', async () => {}, { khung: '#view', dem: 0, cao: 560, so: { 2: '[data-act=addmem]' } });
  await chup('nhanh', async () => { await bam('[data-act=quicknew]'); const D = [['Vàng A Mẫu', '12/03/1985', 'Nam', 'Chủ hộ'], ['Lý Thị Thử', '05/09/1988', 'Nữ', 'Vợ'], ['Vàng Seo Thử', '20/11/2012', 'Nam', 'Con']]; for (let i = 0; i < 3; i++) { await p.fill(`[name=q_${i}_hoTen]`, D[i][0]); await p.fill(`[name=q_${i}_ngaySinh]`, D[i][1]); await p.selectOption(`[name=q_${i}_gioiTinh]`, D[i][2]); await p.selectOption(`[name=q_${i}_quanHe]`, D[i][3]); await p.selectOption(`[name=q_${i}_danToc]`, 'Mông'); } }, { khung: '.drawer', dem: 0, cao: 470, so: { 2: 'tr[data-qr="0"]', 3: ['[name=q_1_quanHe]', '[name=q_2_quanHe]'], 4: '[data-act=qadd]', 5: '[data-act=qsave]' } }); await dong();
  await rong(980, 800); await menu('Nhân khẩu');
  await chup('nguoi', () => bam('#nkbody tr[data-act=edit], tr[data-act=edit]'), { khung: '.drawer', dem: 0, cao: 560, so: { 2: '.dtabs', 3: '#pacts', 4: '#pback' } });
  const mat = await ve(600, 800, function (g, w, h) { g.fillStyle = '#cfe3e6'; g.fillRect(0, 0, w, h); g.fillStyle = '#31566b'; g.beginPath(); g.ellipse(300, 800, 250, 260, 0, 0, 7); g.fill(); g.fillStyle = '#e7b48d'; g.fillRect(255, 470, 90, 110); g.beginPath(); g.ellipse(300, 370, 125, 155, 0, 0, 7); g.fill(); g.fillStyle = '#2b2422'; g.beginPath(); g.ellipse(300, 285, 138, 98, 0, 3.1, 6.33); g.fill(); g.fillRect(162, 275, 26, 90); g.fillRect(412, 275, 26, 90); g.fillStyle = '#2b2422'; g.beginPath(); g.arc(252, 372, 9, 0, 7); g.arc(348, 372, 9, 0, 7); g.fill(); g.strokeStyle = '#9c5a3c'; g.lineWidth = 7; g.beginPath(); g.arc(300, 425, 42, 0.35, 2.8); g.stroke(); });
  const the = (chu) => p.evaluate((chu) => { const k = document.createElement('canvas'); k.width = 1000; k.height = 630; const g = k.getContext('2d'); g.fillStyle = '#e4ebee'; g.fillRect(0, 0, 1000, 630); g.fillStyle = '#aebcc3'; g.fillRect(70, 190, 230, 300); for (let i = 0; i < 5; i++) g.fillRect(360, 200 + i * 58, 540 - i * 60, 24); g.fillStyle = '#4a5c65'; g.font = '700 54px sans-serif'; g.textAlign = 'center'; g.fillText(chu, 500, 120); return k.toDataURL('image/jpeg', 0.92).split(',')[1]; }, chu).then((b) => Buffer.from(b, 'base64'));
  await p.setInputFiles('.pavn input[type=file]', tep(mat)).catch(() => {}); await nh(400); if (await p.$('.avxem .primary')) await bam('.avxem .primary'); await nh(300);
  await chup('anh1', async () => {}, { khung: '.cobox', so: { 2: '.pavn' } });
  await chup('anh2', async () => { await bam('[data-act=pedit]'); await bam('[data-act=ptab][data-k=anh]'); await p.setInputFiles('input[data-anh=t]', tep(await the('ẢNH MẪU – MẶT TRƯỚC'))); await nh(300); }, { khung: '.drawer', dem: 0, cao: 620, so: { 1: '[data-act=ptab][data-k=anh]', 2: ['.cc[data-anhbox=t] .anb', '.cc[data-anhbox=s] .anb'], 3: '.pacts [data-act=save]' } });
  await dong();
  await rong(1000, 800); await menu('Hộ gia đình');
  await chup('hoso', async () => { await bam('[data-act=edho]'); await bam('#hf [data-act=ngadd]'); }, { khung: '.drawer', dem: 0, cao: 690, so: { 2: ['#ngBox', '#hf [data-act=ngadd]'], 3: '#hf fieldset::Điều kiện sống' } });
  await chup('hoso2', async () => { await p.evaluate(() => { const f = [...document.querySelectorAll('#hf fieldset')].find((e) => e.textContent.includes('Gia đình văn hóa')); const i = f.querySelectorAll('input[type=checkbox]'); i[0].checked = i[1].checked = true; f.scrollIntoView({ block: 'start' }); document.getElementById('hf').scrollTop -= 40; }); }, { khung: '.drawer', dem: 0, cao: 640, so: { 2: '#hf fieldset::Gia đình văn hóa', 3: ['#hf fieldset::Hộ sản xuất', '#hf fieldset::Được hỗ trợ'], 4: '[data-act=saveho]' } }); await dong();
  await rong(1160, 760); await hoCo('Con dâu').catch(() => hoCo('Con rể'));
  await chup('tach1', () => nutHo('hotach'), { khung: '.dlgwrap .dlg', so: { 2: '.pml', 3: '.dlgwrap .primary' } });
  await rong(1000);
  await chup('tach2', async () => { await p.evaluate(() => { const L = [...document.querySelectorAll('.pmi')], x = L.find((e) => /Con ·/.test(e.textContent)); (x || L[0]).querySelector('input').click(); }); await bam('.dlgwrap .primary'); await p.evaluate(() => { const s = [...document.querySelectorAll('#mvf tbody tr')].filter((r) => /Vợ|Chồng|Con/.test(r.querySelector('select').value)); s.forEach((r) => { r.querySelector('input').checked = true; }); }); }, { khung: '.drawer', dem: 0, cao: 620, so: { 1: '#mvf fieldset:first-of-type', 2: '#mvf fieldset:nth-of-type(2)', 3: '[data-act=mvsave]' } }); await dong();
  await chup('chuyen', async () => { await rong(1160); const ten = await hoNguoi(); await nutHo('hochuyen'); await p.evaluate((ten) => [...document.querySelectorAll('.pmi')].find((e) => e.textContent.includes(ten)).querySelector('input').click(), ten); await bam('.dlgwrap .primary'); await rong(1000); await p.selectOption('#mvTo', { index: 2 }); await p.selectOption('[name=mvRel]', 'Con dâu'); }, { khung: '.drawer', dem: 0, cao: 560, so: { 2: ['#mvQ', '#mvTo'], 3: '.f:has([name=mvRel])', 4: '[data-act=mvsave]' } }); await dong();
  await rong(1160, 860); await menu('Hộ gia đình');
  await chup('di', async () => { await p.evaluate(() => document.querySelector('#holistul [data-ho]').click()); await nh(); await nutHo('hodi'); await p.evaluate(() => { const c = [...document.querySelectorAll('input[name=hd]')]; c.slice(2).forEach((x) => x.click()); }); await p.fill('[name=hdNgay]', '10/06/2027'); await p.fill('[name=hdNoi]', 'xã Bản Xèo, tỉnh Lào Cai'); }, { khung: '.dlgwrap .dlg', so: { 2: '.pml', 3: '.dlgwrap .fg', 4: '#hdHead', 5: '.dlgwrap .primary' } }); await dong();
  await rong(980); await menu('Nhân khẩu');
  await chup('mat', async () => { await bam('tr[data-act=edit]'); await bam('[data-act=pedit]'); await p.selectOption('[name=tinhTrang]', 'Đã mất'); await p.fill('[name=ngayMat]', '02/06/2027'); await p.evaluate(() => document.querySelector('[name=tinhTrang]').scrollIntoView({ block: 'center' })); }, { khung: '.drawer', dem: 0, cao: 600, so: { 2: '.f:has([name=tinhTrang])', 3: '#gMat', 4: '.pacts [data-act=save]' } });
  await chup('nham', async () => { await p.evaluate(() => { const s = document.querySelector('[name=tinhTrang]'); s.value = 'Thường trú'; s.dispatchEvent(new Event('change', { bubbles: true })); const b = document.querySelector('[data-act=archive]'); b.scrollIntoView({ block: 'center' }); }); }, { khung: ['.mvbox', '.drawer div:has(>[data-act=archive])'], so: { 2: '[data-act=archive]' } });
  await dong();
  // ----- Tìm, theo dõi -----
  await rong(1160); await menu('Nhân khẩu');
  await chup('tim', async () => { await p.fill('#nkTu', '6'); await p.fill('#nkDen', '14'); await nh(250); await bam('#fBtn'); }, { khung: ['.topbar', '#tactions', '#view'], dem: 0, cao: 640, so: { 1: '#nkq', 2: ['#nkTu', '#nkDen'], 3: '#fBtn', 4: '.ms[data-ms=_qf] .btn', 5: '.ms[data-ms=_col] .btn', 6: ['[data-act=prnk]', '[data-act=exnk]'] } });
  await chup('nangcao', async () => { await bam('#fBtn'); await p.fill('#nkTu', ''); await p.fill('#nkDen', ''); await bam('.advbtn'); await bam('[data-act=advadd]'); await p.fill('#advRows [data-adv=v]', '18'); await nh(300); await bam('[data-act=advadd]'); await nh(200); await p.evaluate(() => { const s = [...document.querySelectorAll('#advRows select[data-adv=f]')].pop(), o = [...s.options].find((x) => /Giới tính/.test(x.textContent)); if (o) { s.value = o.value; s.dispatchEvent(new Event('change', { bubbles: true })); } }); await nh(300); }, { khung: '#view', dem: 0, cao: 560, so: { 2: '#advRows', 3: '[data-act=advadd]', 4: '[data-adv=mode]', 5: '[data-act=qfsave]' } });
  await p.evaluate(() => { const b = document.querySelector('[data-act=nkclear]'); if (b) b.click(); }); await nh();
  await chup('viec', async () => { await menu('Việc cần làm'); await bam('[data-r="g:hoc"]'); }, { khung: '#view', dem: 0, cao: 560, so: { 1: '.nvtabs', 2: '.sgl', 3: '.sgr tbody tr' } });
  await rong(1000);
  await chup('ngheo', async () => { await p.evaluate(() => document.querySelector('.sbi[data-r="g:ngheo"]').click()); await nh(); await bam('[data-act=ngyear]'); }, { khung: '.drawer', dem: 0, cao: 560, so: { 2: '#ngY', 3: '[data-act=ngcopy]', 4: '#ngf td:last-child select', 5: '[data-act=ngysave]' } }); await dong();
  await chup('bhyt', async () => { await bam('[data-r="g:bhyt"]'); await bam('[data-act=bhytgh]'); }, { khung: '.drawer', dem: 0, cao: 560, so: { 2: '#bhf .bhh', 3: '#bhf tbody td:first-child', 4: '[data-act=bhytghsave]' } }); await dong();
  // ----- Thu, chi -----
  await rong(1160); await menu('Thu, chi'); const Y = 2027;
  const dien = async (o) => { for (const k in o) { const s = `.tcd [name="${k}"]`; if (k === 'quy') await p.selectOption(s, o[k]); else await p.fill(s, o[k]); } }, luu = () => bam('.tcd .primary'), ghi = async (l, o) => { await bam(`#tactions [data-tc="${l}"]`); await dien(o); await luu(); };
  await bam('[data-tc="quymoi"]'); await dien({ ten: 'Quỹ khuyến học', dau: '1200000' }); await luu(); await bam('[data-tc="chonquy"][data-q="Quỹ thôn"]'); await bam('[data-tc="quysua"]'); await dien({ dau: '3500000' }); await luu();
  await ghi('thu', { tien: '2000000', ngay: '10/02/' + Y, nd: 'Ủng hộ làm đường', nguoi: 'Nhà hảo tâm' }); await ghi('chi', { tien: '1200000', ngay: '15/03/' + Y, nd: 'Mua loa cho nhà văn hóa', nguoi: 'Cửa hàng điện máy' }); await ghi('chi', { tien: '850000', ngay: '20/05/' + Y, nd: 'Sửa mái nhà văn hóa', nguoi: 'Thợ sửa' });
  await chup('quy1', async () => {}, { khung: ['.topbar', '#tactions', '#view'], dem: 0, cao: 560, so: { 2: '.tcq', 3: '#tactions', 4: '.tct tbody tr' } });
  await chup('quy2', async () => { await bam('#tactions [data-tc="chi"]'); await dien({ tien: '600000', ngay: '01/06/' + Y, nd: 'Quà cho thiếu nhi', nguoi: 'Chi đoàn thôn' }); }, { khung: '.dlgwrap .dlg', so: { 1: '.tcd .fg', 2: '.tcd .primary' } }); await dong();
  await bam('[data-tc="tab"][data-k="gop"]');
  await bam('#tactions [data-tc="lap"], [data-tc="lap"]'); await p.fill('.tcd [name=ten]', 'Quỹ thôn năm ' + Y); await p.click('.tcd .seg label:nth-child(2)'); await dien({ muc: '20000', han: '31/12/' + Y, hop: '12/01/' + Y }); await nh();
  await chup('gop1', async () => {}, { khung: '.dlgwrap .dlg', so: { 2: '.tcd .f:has([name=ten])', 3: '.tcd .seg', 4: ['.tcd .f:has([name=muc])', '.tcd .f:has([name=han])'], 5: '.tcd .tcck', 6: ['#tcDu', '.tcd .primary'] } });
  await luu(); for (let i = 0, k = 0; i < 24; i++) { await p.evaluate((k) => { const b = document.querySelectorAll('#tcRows [data-tc="nopdu"]')[k]; if (b) b.click(); }, k); await nh(40); if (i % 2) k++; }
  await chup('gop2', async () => { await rong(1330, 800); await p.evaluate(() => { const v = document.getElementById('main'); if (v) v.scrollTo(0, 0); }); }, { khung: '#view', dem: 0, cao: 690, so: { 1: '.tcloc [data-k="chua"]', 2: '#tcRows [data-tc="nopdu"]', 3: '#tcRows .btn[data-tc="ho"]', 4: ['[data-tc="ingop"]', '[data-tc="xlgop"]'] } });
  await rong(1160);
  await chup('ck', async () => { await bam('[data-tc="tab"][data-k="bc"]'); }, { khung: '#view', dem: 0, cao: 690, so: { 2: ['.tcbl .f:has([data-tcs=ky])', '.tcbl .f:has([data-tcs=quy])'], 3: '.giay', 4: '[data-tc="inck"]', 5: '[data-tc="khoa"]' } });
  // ----- Excel, in, an toàn -----
  await chup('xuat', async () => { await menu('Việc cần làm'); await bam('[data-r="g:hoc"]'); await p.evaluate(() => { const L = [...document.querySelectorAll('.sgl button')], b = L.find((e) => /lớp 1/.test(e.textContent)) || L[0]; b.click(); }); await nh(); await bam('[data-act=exsect]'); }, { khung: '.dlg.xu', so: { 2: '.xuco', 3: '.xug', 4: '.xuk>summary', 5: '.xum', 6: '.xu .primary' } }); await dong();
  await menu('Hộ gia đình');
  await chup('inho', async () => {}, { khung: '#view', dem: 0, cao: 420, so: { 2: '[data-act=hoprint]' } });
  await menu('Nhập, xuất');
  await chup('nhap', async () => {}, { khung: ['.io .card::Xuất Excel, in sổ', '.io .card::Nhập từ Excel'], so: { 1: '[data-act=template]', 2: 'label.btn:has(#imp)' } });
  await chup('xltd', async () => { await p.evaluate(() => document.getElementById('xlCard').scrollIntoView({ block: 'center' })); }, { khung: '#xlCard', so: { 2: '[data-act=xlpick]' } });
  await chup('saoluu', async () => { await p.evaluate(() => document.getElementById('anhCard').scrollIntoView({ block: 'center' })); }, { khung: '#anhCard', so: { 2: '[data-act=anhxuat]' } });
  await chup('nhatky', async () => { await menu('Nhân khẩu'); for (const [i, k, v] of [[3, 'tinhTrang', 'Tạm vắng'], [0, 'ngheNghiep', 'Buôn bán, dịch vụ'], [1, 'hocVan', 'Tốt nghiệp THCS']]) { await p.evaluate((i) => document.querySelectorAll('tr[data-act=edit]')[i].click(), i); await nh(); await bam('[data-act=pedit]'); await p.evaluate(([k, v]) => { const s = document.querySelector(`#pf [name=${k}]`); const o = [...s.options].find((x) => x.textContent === v) || s.options[2]; s.value = o.value; s.dispatchEvent(new Event('change', { bubbles: true })); }, [k, v]); await bam('.pacts [data-act=save]'); await nh(200); await dong(); } await menu('Cài đặt'); await bam('[data-r=log]'); }, { khung: '#view', dem: 0, cao: 460, so: { 1: '.nvtabs', 2: '.logt tbody tr' } });
  for (const k in BAI) if (!fs.existsSync(path.join(RA, k + '.webp'))) LOI.push(`${k}: bài cần ảnh này nhưng chưa chụp được`);
  console.log(LOI.length ? 'CẦN XEM LẠI:\n' + LOI.join('\n') : 'Ảnh khớp số với bài.'); await br.close(); sv.close();
})().catch((e) => { console.error(e); process.exit(1); });
