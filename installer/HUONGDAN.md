# Tạo tệp cài đặt .exe

1. Chạy `python3 ../build.py` để có `dist/SoNhanKhau_Thon.html` và `dist/SoNhanKhau_Thon_DungThu30Ngay.html`.
2. Tạo thư mục `files/` cạnh `setup.nsi`:
   - `files/UngDung/SoNhanKhau_Thon.html` (chép từ `dist/`; bản dùng thử chép tệp DungThu30Ngay và đổi tên thành SoNhanKhau_Thon.html)
   - `files/UngDung/SoNhanKhau.ico` (chép từ `assets/`)
   - `files/HuongDan/HuongDanSuDung_SoNhanKhau.docx`
   - `files/DuLieu/MauTrang_NhapLieu.xlsx`
   - `files/ThongTinTacGia.txt`
3. Cài NSIS 3 (nsis.sourceforge.io hoặc `apt install nsis`), chạy `makensis setup.nsi` (bản thường) hoặc `makensis setup_trial.nsi` (bản dùng thử 30 ngày).
4. Đổi phiên bản: sửa `!define VER`, `VIProductVersion`, `FileVersion`, `ProductVersion` ở đầu tệp `.nsi`.
