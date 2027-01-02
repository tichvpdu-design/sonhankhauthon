// Chế độ online bằng thư mục Google Drive trên máy (ứng dụng Google Drive cho máy tính lo phần gửi lên, tải về).
// Mỗi lần gửi là một tệp mới, không sửa tệp cũ: hai máy không bao giờ ghi vào cùng một tệp nên Google Drive không có gì để ghi đè.
//   Sổ tay cán bộ thôn - <thôn>\so_<số bản>_<ngày giờ>_<tên máy>_<mã bản>.json.gz     bản số lớn nhất là bản gốc hiện tại
//   Sổ tay cán bộ thôn - <thôn>\Ảnh\<hộ, người, loại ảnh> [<mã>].jpg
const fs = require('fs');
const path = require('path');
const os = require('os');
const fsp = fs.promises;

const TIEN = 'Sổ tay cán bộ thôn - ';
const TEP = /^so_(\d{6,})_(\d{8})-(\d{6})_(.*)_([0-9a-f]{12})\.json\.gz$/;
const NGAY = 86400000;
const pad = (n, k) => String(n).padStart(k || 2, '0');
const sach = (s, n) => String(s || '').normalize('NFC').replace(/[<>:"/\\|?*\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n || 60).replace(/[. ]+$/, '');
const coTm = async (d) => { try { return (await fsp.stat(d)).isDirectory(); } catch (e) { return false; } };
class Loi extends Error { constructor(k, m) { super(m || k); this.k = k; } }   // khong: không thấy Google Drive; mat: mất thư mục sổ; day: hết chỗ; khac

const DRIVE = /^(My Drive|Drive của tôi)( ?\(.+\))?$/i;
const driveTrong = async (d) => { for (const n of await fsp.readdir(d)) if (DRIVE.test(n.normalize('NFC')) && await coTm(path.join(d, n))) return path.join(d, n); return ''; };
// Thư mục "Drive của tôi": ổ riêng (thường là G:) hoặc trong thư mục người dùng
async function timGoc() {
  const R = [];
  const noi = process.platform === 'win32' ? [...'DEFGHIJKLMNOPQRSTUVWXYZ'].map((c) => c + ':\\') : [];
  await Promise.all([...noi, os.homedir()].map((d) => Promise.race([
    driveTrong(d).then((x) => { if (x) R.push(x); }).catch(() => {}),
    new Promise((r) => setTimeout(r, 4000))                     // ổ mạng đã ngắt có thể treo lâu
  ])));
  return R.sort();
}

// o: { cauHinh: tệp nhớ thư mục đang dùng, goc(): các thư mục Google Drive, chon(): hộp chọn thư mục, hien(d): mở thư mục }
function taoKho(o) {
  let duong = ''; const duoc = new Set();                       // trang giao diện chỉ mở được thư mục đã tìm thấy hoặc người dùng đã chọn
  try { duong = JSON.parse(fs.readFileSync(o.cauHinh, 'utf8')).duong || ''; } catch (e) {}
  if (duong) duoc.add(duong);
  const dat = (d) => { duong = d; if (d) duoc.add(d); if (d) fs.writeFileSync(o.cauHinh, JSON.stringify({ duong: d })); else fs.rmSync(o.cauHinh, { force: true }); };

  async function ban(d) {
    const R = [];
    for (const n of await fsp.readdir(d)) {
      const m = TEP.exec(n.normalize('NFC')); if (!m) continue;
      const a = m[2], b = m[3];
      R.push({ ten: n, v: +m[1], may: m[4], rid: m[5], luc: new Date(+a.slice(0, 4), a.slice(4, 6) - 1, +a.slice(6), +b.slice(0, 2), +b.slice(2, 4), +b.slice(4)).getTime() });
    }
    return R.sort((x, y) => y.v - x.v || (x.rid < y.rid ? 1 : -1));   // hai máy cùng gửi một số bản: máy nào cũng chọn ra cùng một bản
  }
  async function xem(g) {                                       // các sổ có trong thư mục g
    const so = [], L = [g];
    for (const n of await fsp.readdir(g).catch(() => [])) if (n.normalize('NFC').startsWith(TIEN)) L.push(path.join(g, n));
    for (const d of L) { const b = await ban(d).catch(() => []); if (b.length) { duoc.add(d); so.push({ duong: d, v: b[0].v, may: b[0].may, luc: b[0].luc }); } }
    return so;
  }
  async function kiem() {
    if (!duong) throw new Loi('khong');
    if (await coTm(duong)) return;
    for (const g of await o.goc()) { const d = path.join(g, path.basename(duong)); if (await coTm(d)) { dat(d); return; } }   // Google Drive đổi tên ổ (G: thành H:)
    throw new Loi(await coTm(path.dirname(duong)) ? 'mat' : 'khong');
  }
  const tepAnh = (id) => { if (typeof id !== 'string' || id !== path.basename(id) || !/\.jpg$/.test(id)) throw new Loi('khac', 'Tên ảnh không hợp lệ'); return path.join(duong, 'Ảnh', id); };
  async function ghi(f, nd) {                                   // ghi ra tệp tạm rồi đổi tên, để không ai đọc phải tệp dở
    const t = f + '.tmp';
    try {
      await fsp.writeFile(t, Buffer.from(nd));
      for (let i = 0; ; i++) try { await fsp.rename(t, f); break; } catch (e) { if (i > 4 || !/^(EPERM|EBUSY|EACCES)$/.test(e.code)) throw e; await new Promise((r) => setTimeout(r, 300)); }   // Google Drive, phần mềm diệt vi rút đang giữ tệp
    } catch (e) { await fsp.rm(t, { force: true }).catch(() => {}); throw e; }
  }

  const K = {
    async tim() { const goc = await o.goc(), so = []; for (const g of goc) { duoc.add(g); so.push(...await xem(g)); } return { goc, so }; },
    async chon() { let g = await o.chon(); if (!g) return null; g = await driveTrong(g).catch(() => '') || g; duoc.add(g); return { goc: [g], so: await xem(g) }; },
    async mo(d) { if (!duoc.has(d)) throw new Loi('khac', 'Thư mục chưa được chọn'); dat(d); },
    async tao(g, thon) {
      if (!duoc.has(g)) throw new Loi('khac', 'Thư mục chưa được chọn');
      const d = path.join(g, TIEN + sach(thon));
      await fsp.mkdir(path.join(d, 'Ảnh'), { recursive: true }); dat(d);
      await fsp.writeFile(path.join(d, 'ĐỌC TRƯỚC.txt'), '\ufeffThư mục của phần mềm Sổ tay cán bộ thôn.\r\nKhông sửa, đổi tên hay xóa tệp trong này. Không chia sẻ thư mục: có số định danh, ảnh căn cước của người dân.\r\n');
      return d;
    },
    async bo() { dat(''); },
    async duong() { return duong; },
    async hien() { await kiem(); return o.hien(duong); },
    async dau() {
      await kiem(); const L = await ban(duong); if (!L.length) throw new Loi('mat');
      const cha = path.dirname(duong), goc = path.basename(duong).normalize('NFC').replace(/ \(\d+\)$/, ''), trung = [];
      for (const n of await fsp.readdir(cha).catch(() => [])) if (n !== path.basename(duong) && n.normalize('NFC').replace(/ \(\d+\)$/, '') === goc && (await ban(path.join(cha, n)).catch(() => [])).length) trung.push(n);
      return { rid: L[0].rid, v: L[0].v, may: L[0].may, luc: L[0].luc, trung };
    },
    async ds() { await kiem(); return (await ban(duong)).map((x) => ({ rid: x.rid, v: x.v })); },
    async doc(rid) { await kiem(); const x = (await ban(duong)).find((b) => b.rid === rid); if (!x) throw new Loi('chua'); return new Uint8Array(await fsp.readFile(path.join(duong, x.ten))); },
    // neu: mã bản mà máy này đang dựa vào; trong thư mục đã có bản khác thì không ghi
    async ghi(b) {
      await kiem(); const L = await ban(duong); if ((L[0] ? L[0].rid : '') !== b.neu) return { doi: true };
      if (!/^[0-9a-f]{12}$/.test(b.rid) || !(b.v > 0)) throw new Loi('khac', 'Mã bản không hợp lệ');
      const t = new Date(b.luc), ngay = `${t.getFullYear()}${pad(t.getMonth() + 1)}${pad(t.getDate())}-${pad(t.getHours())}${pad(t.getMinutes())}${pad(t.getSeconds())}`;
      await ghi(path.join(duong, `so_${pad(b.v, 6)}_${ngay}_${sach(b.may, 40)}_${b.rid}.json.gz`), b.nd);
      return { doi: false };
    },
    async anhGhi(ten, ma, nd) {
      await kiem(); if (!/^[A-Za-z0-9_-]{1,100}$/.test(ma)) throw new Loi('khac', 'Mã ảnh không hợp lệ');
      await fsp.mkdir(path.join(duong, 'Ảnh'), { recursive: true });
      const id = `${sach(ten, 90)} [${ma}].jpg`; await ghi(tepAnh(id), nd); return id;
    },
    async anhDoc(id) { await kiem(); try { return new Uint8Array(await fsp.readFile(tepAnh(id))); } catch (e) { if (e.code === 'ENOENT') throw new Loi('chua'); throw e; } },
    async anhXoa(id) { await kiem(); await fsp.rm(tepAnh(id), { force: true }); },
    // Bỏ bớt bản cũ: giữ 30 bản gần nhất, mọi bản trong 3 ngày, và bản cuối của mỗi ngày trong 60 ngày
    async don() {
      await kiem(); const L = await ban(duong), co = new Set(), nay = o.nay ? o.nay() : Date.now(); let n = 0;
      for (const [i, x] of L.entries()) {
        const ng = new Date(x.luc).toDateString(), dauNgay = !co.has(ng); co.add(ng); const tuoi = nay - x.luc;
        if (i < 30 || tuoi < 3 * NGAY || (dauNgay && tuoi < 60 * NGAY)) continue;
        await fsp.rm(path.join(duong, x.ten), { force: true }); n++;
      }
      return n;
    }
  };
  // Trả lỗi về trang dưới dạng { loi, ly } vì lỗi đi qua cầu nối chỉ còn lại dòng chữ
  return async (ten, a) => {
    if (!Object.prototype.hasOwnProperty.call(K, ten)) return { loi: 'khac', ly: 'Không có lệnh này' };
    try { return { kq: await K[ten](...(Array.isArray(a) ? a : [])) }; }
    catch (e) { return { loi: e.k || (e.code === 'ENOSPC' ? 'day' : 'khac'), ly: e.message }; }
  };
}

module.exports = { taoKho, timGoc };
