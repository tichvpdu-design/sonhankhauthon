# Ứng dụng cài trên máy – Sổ tay cán bộ thôn

Thư mục `desktop/` đóng gói tệp HTML do `build.py` tạo ra thành **phần mềm cài trên Windows** (Electron). Có biểu tượng ngoài màn hình nền, mở như phần mềm thường, không cần Chrome hay Edge.

## 1. Đặt thư mục

Chép cả thư mục `desktop` vào trong thư mục mã nguồn:

```
SoNhanKhauThon_src/
├── build.py
├── src/  assets/  dist/ …
└── desktop/          ← thư mục này
```

## 2. Tạo tệp cài đặt

**Cách 1 – GitHub tự dựng (khuyên dùng):** đẩy mã lên kho GitHub, quy trình `.github/workflows/build-exe.yml` tự tạo 2 bộ cài; tải ở thẻ **Actions** (mục Artifacts) hoặc **Releases** nếu đẩy thẻ `v4.9.0`.

**Cách 2 – trên máy Linux:** cần Python 3, Node.js 22, NSIS (`apt install nsis`):

```
python3 build.py
cd desktop && npm ci && npm run setup
```

**Cách 3 – trên Windows:** cài Python 3, Node.js LTS, NSIS 3, Git for Windows rồi bấm đúp `desktop\TaoBoCai.bat`.

Kết quả trong `desktop/release/`:
- `CaiDat_SoTayCanBoThon_5.0.0.exe` – bản thường;
- `CaiDat_SoTayCanBoThon_DungThu30Ngay_5.0.0.exe` – bản dùng thử 30 ngày.

Mở thử không đóng gói: `npm start`. Đổi số phiên bản: sửa `"version"` trong `desktop/package.json`.

## 3. Bộ cài (`installer/setup.nsi`)

- Cài cho người dùng hiện tại, không cần quyền quản trị, vào `%LOCALAPPDATA%\Programs\SoNhanKhauThon` – **trùng thư mục và khóa gỡ cài đặt của bộ cài HTML cũ**, nên cài đè sẽ thay bản cũ trong Cài đặt → Ứng dụng; lối tắt màn hình nền, menu Start cùng tên được thay.
- Từ bản 4.9.0 phần mềm mang tên **Sổ tay cán bộ thôn** (tên cũ: Sổ nhân khẩu thôn). Thư mục cài, tệp chạy, thư mục dữ liệu giữ tên cũ để máy đang dùng nâng cấp không mất dữ liệu; bộ cài tự bỏ lối tắt mang tên cũ.
- Tệp chạy: `SoNhanKhauThon.exe`; gỡ cài đặt: `GoCaiDat.exe` (không xóa dữ liệu).
- electron-builder chỉ dùng để dựng thư mục chương trình (`--win dir`); bộ cài tạo bằng NSIS nên dựng được trên Linux, không cần Wine.

## 4. Dữ liệu lưu ở đâu

- Dữ liệu ghi thẳng ra tệp trên ổ đĩa của máy, **không phụ thuộc trình duyệt**:
  `C:\Users\<tên máy>\AppData\Roaming\SoNhanKhauThon\DuLieu\data.json`
- Mỗi lần thay đổi, ứng dụng tự ghi sau khoảng 0,4 giây. Cách ghi an toàn: ghi ra tệp tạm rồi mới thay tệp chính; giữ bản liền trước `data.prev.json`.
- Mỗi ngày tự sao lưu một bản vào `DuLieu\SaoLuu\data_YYYY-MM-DD.json`, giữ 60 bản gần nhất.
- Ảnh đại diện, ảnh căn cước lưu ở `DuLieu\Anh\<mã hộ> - Hộ <chủ hộ> - <họ tên> - <loại ảnh> [<mã người>].jpg`; tên tệp tự đổi theo khi sửa họ tên, chủ hộ, chuyển hộ. Ứng dụng nhận ảnh nhờ loại ảnh và mã trong ngoặc vuông, không sửa hai phần này. Ảnh của bản trước 4.9.0 (`<mã người>.<av|t|s>.jpg`) tự đổi sang tên mới khi mở ứng dụng. Ảnh **không** nằm trong `data.json` và bản sao lưu hằng ngày; sao lưu bằng nút **Sao lưu ảnh** ở mục Nhập, xuất dữ liệu.
- Sổ thu, chi của thôn nằm trong cùng tệp `data.json`, ở khóa riêng `thu-chi-v1`, nên có trong bản sao lưu hằng ngày và tệp sao lưu ở menu Tệp.
- Menu **Tệp**: Sao lưu dữ liệu ra tệp…, Khôi phục từ bản sao lưu…, Mở thư mục dữ liệu. Khôi phục từ tệp không có thu, chi (tệp của Sổ tay trưởng thôn số, bản sao lưu trước 4.9.0) thì thu, chi đang có trên máy được giữ nguyên.
- Gỡ cài đặt hoặc cài bản mới **không xóa** dữ liệu.
- Chỉ mở được một cửa sổ ứng dụng cùng lúc, để tránh hai nơi cùng ghi dữ liệu.
- Sao lưu, trao đổi bằng file Excel trong ứng dụng vẫn dùng như cũ.

## 5. Cách hoạt động (cho người sửa mã)

- `scripts/prepare.js` chép `../dist/SoNhanKhau_Thon.html` vào `app/index.html` và chèn `scripts/shim.js` lên đầu trang. Biểu tượng lấy từ `../assets/SoNhanKhau.ico`.
- `shim.js` chạy trước mã ứng dụng: thay `localStorage` bằng bộ nhớ trong + tệp `DuLieu\data.json` (mỗi lần `setItem/removeItem/clear` đều ghi ra tệp), nên **không còn giới hạn 5–10 MB** của trình duyệt; cứ 30 giây và khi đóng cửa sổ thì đối chiếu lại toàn bộ. **Không phải sửa gì trong `src/`.**
- Lần chạy đầu, nếu `localStorage` đã có dữ liệu thì chuyển sang tệp.
- `preload.js` chỉ mở các lệnh lưu dữ liệu cho trang; trang không truy cập được Node.js (`contextIsolation`, `sandbox`).
- Liên kết Internet mở bằng trình duyệt mặc định; cửa sổ in mở trong ứng dụng; tải file Excel thì hỏi nơi lưu (mặc định thư mục Tài liệu).

## 6. Lưu ý

- Electron 45 chạy trên **Windows 10, 11** 64 bit. Máy Windows 7, 8 không chạy được.
- Tệp `.exe` chưa ký số nên lần đầu Windows SmartScreen có thể cảnh báo: chọn “More info” → “Run anyway”.
- Dữ liệu của bản HTML cũ (đang nằm trong Chrome, Edge) **không tự chuyển** sang ứng dụng. Chuyển bằng cách xuất Excel ở bản cũ rồi nhập Excel ở ứng dụng.

## 7. Chế độ online (Google Drive)

Nhiều máy tính Windows dùng chung một sổ qua ứng dụng **Google Drive cho máy tính** của Google. Phần mềm chỉ đọc, ghi một thư mục trên máy; ứng dụng Google Drive lo phần gửi lên, tải về. Không cần mã ứng dụng Google. Không chạy trên Android, iPad.

**Cách dùng**

1. Trên mỗi máy: cài [Google Drive cho máy tính](https://www.google.com/drive/download/), đăng nhập cùng một tài khoản Google của thôn.
2. Trên máy đang giữ sổ: bấm **Chuyển sang online**, đặt tên máy, bấm **Đẩy dữ liệu lên**. Chờ ứng dụng Google Drive báo đã đồng bộ xong.
3. Trên máy khác: bấm **Chuyển sang online**, phần mềm thấy sổ trên Google Drive và lấy về. Sổ đang có trên máy đó (nếu có) được lưu lại trong `DuLieu\SaoLuu` trước khi thay.
4. Từ đó sửa ở máy nào cũng tự gửi sau vài giây. Máy kia hiện nút **Cập nhật**, bấm xong mới sửa tiếp.

**Cách đồng bộ (cho người sửa mã)**

- Thư mục `Sổ tay cán bộ thôn - <thôn>` trong "Drive của tôi". Mỗi lần gửi là một tệp mới `so_<số bản>_<ngày giờ>_<tên máy>_<mã bản>.json.gz`, không sửa tệp cũ, nên Google Drive không có gì để ghi đè. Ảnh ở thư mục con `Ảnh`.
- Bản số lớn nhất là bản gốc; cùng số thì máy nào cũng chọn cùng một mã bản. Trong tệp có `chuoi` (mã các bản trước) để biết máy này đang dựa vào bản nào.
- Máy không dựa vào bản gốc thì không ghi được, phải bấm Cập nhật. Khi cập nhật, chỗ sửa trên máy được trộn vào theo từng ô; hai máy sửa cùng một ô thì giữ theo Drive, phần bị bỏ báo ra và ghi vào Nhật ký chỉnh sửa.
- Bản cũ được dọn bớt: giữ 30 bản gần nhất, mọi bản trong 3 ngày, bản cuối mỗi ngày trong 60 ngày.
- Đường dẫn thư mục đang dùng ghi ở `online.json` trong thư mục dữ liệu của ứng dụng. Google Drive đổi tên ổ (G: thành H:) thì phần mềm tự tìm lại.
- Chạy thử không cần Google Drive: đặt biến môi trường `SNK_DRIVE_GIA=<thư mục bất kỳ>` rồi `npm start` (bản đã đóng gói bỏ qua biến này).

**An toàn dữ liệu:** sổ có số định danh, ảnh căn cước của người dân. Dùng tài khoản Google riêng của thôn, bật xác minh 2 bước, không chia sẻ thư mục.
