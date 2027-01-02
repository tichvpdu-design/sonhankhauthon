// Chép tệp HTML đã dựng (../dist) vào app/index.html, chèn đoạn mã lưu dữ liệu ra tệp; chép biểu tượng.
// Dùng: node scripts/prepare.js [tên tệp trong dist]   (mặc định SoNhanKhau_Thon.html)
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SRC = path.resolve(ROOT, '..');                     // thư mục SoNhanKhauThon_src
const name = process.argv[2] || 'SoNhanKhau_Thon.html';
const input = path.join(SRC, 'dist', name);
if (!fs.existsSync(input)) {
  console.error('Không thấy ' + input + '\nHãy chạy "python build.py" trong thư mục SoNhanKhauThon_src trước.');
  process.exit(1);
}
let html = fs.readFileSync(input, 'utf8');
// Bản cài chạy không cần Internet: bỏ liên kết Google Fonts (phông đã nhúng sẵn trong fonts.css)
html = html.replace(/<link[^>]+(fonts\.googleapis\.com|fonts\.gstatic\.com)[^>]*>\s*/gi, '');
const shim = '<script>\n' + fs.readFileSync(path.join(__dirname, 'shim.js'), 'utf8') + '\n</script>\n';
const meta = html.match(/<meta[^>]*charset[^>]*>/i);
const head = html.match(/<head[^>]*>/i);
if (meta && (!head || meta.index > head.index)) {
  const at = meta.index + meta[0].length;
  html = html.slice(0, at) + '\n' + shim + html.slice(at);
} else if (head) {
  const at = head.index + head[0].length;
  html = html.slice(0, at) + '\n<meta charset="utf-8">\n' + shim + html.slice(at);
} else {
  console.error('Tệp HTML không có thẻ <head>.'); process.exit(1);
}
fs.mkdirSync(path.join(ROOT, 'app'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'app', 'index.html'), html, 'utf8');
console.log('Đã tạo app/index.html từ dist/' + name);
// Chế độ online: mã ứng dụng Google nằm ở ../google.json; khóa của bản máy tính lấy từ biến môi trường khi dựng, không để trong kho
const gg = JSON.parse(fs.readFileSync(path.join(SRC, 'google.json'), 'utf8')).mayTinh || {};
const id = process.env.GOOGLE_MAYTINH_ID || gg.id || '', khoa = process.env.GOOGLE_MAYTINH_KHOA || '';
fs.writeFileSync(path.join(ROOT, 'app', 'google.json'), JSON.stringify(id ? { id, khoa, cong: gg.cong || 0 } : process.env.GOOGLE_NHAP ? { nhap: true } : {}), 'utf8');
console.log(id ? 'Chế độ online: đã gắn mã ứng dụng Google' + (khoa ? '' : ' (THIẾU GOOGLE_MAYTINH_KHOA)') : process.env.GOOGLE_NHAP ? 'Chế độ online: BẢN THỬ, người dùng tự nhập mã ứng dụng Google' : 'Chế độ online: chưa có mã ứng dụng Google, bản này chạy như cũ');
const ico = path.join(SRC, 'assets', 'SoNhanKhau.ico');
fs.mkdirSync(path.join(ROOT, 'build'), { recursive: true });
if (fs.existsSync(ico)) { fs.copyFileSync(ico, path.join(ROOT, 'build', 'icon.ico')); console.log('Đã chép biểu tượng SoNhanKhau.ico'); }
else console.warn('Không thấy assets/SoNhanKhau.ico – dùng biểu tượng mặc định của Electron.');
