// Số phiên bản hiện cho người dùng: năm.số, ví dụ 2027.01.
// package.json phải theo dạng ba số không có số 0 đứng đầu nên ghi 2027.1.0; bản sửa nhanh 2027.1.1 hiện là 2027.01.1.
const hien = (v) => { const [a, b, c] = String(v).split('.'); return a + '.' + String(b).padStart(2, '0') + (+c ? '.' + c : ''); };
module.exports = { hien };
if (require.main === module) console.log(hien(require('./package.json').version));
