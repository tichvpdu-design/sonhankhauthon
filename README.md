# Mã nguồn ứng dụng Sổ tay cán bộ thôn – phiên bản 2027.1.0

Tên cũ trước bản 4.9.0: Sổ nhân khẩu thôn. Tên thư mục dữ liệu, tệp chạy, khóa dữ liệu giữ nguyên.

Bộ mã nguồn dạng thư mục: sửa các tệp trong `src/`, `assets/` rồi chạy `python3 build.py` để dựng lại ứng dụng (thư mục `dist/`); tạo tệp cài đặt `.exe` theo `installer/HUONGDAN.md`.

- **Tác giả:** Giàng Văn Tịch – ĐT, Zalo: 0866 047 286
- **Bản quyền:** © 2026 Giàng Văn Tịch. Chia sẻ để cùng góp ý, sửa tiếp; không phát hành lại, không dùng vào mục đích thương mại khi chưa có sự đồng ý của tác giả.
- **Không có trong tài liệu:** khóa bí mật cấp mã kích hoạt (chỉ tác giả giữ); mã đã nén của thư viện bên ngoài và phông chữ (xem mục 3).

## 1. Tổng quan kỹ thuật

- Ứng dụng là **một tệp HTML duy nhất**, chạy trong Chrome hoặc Edge, không cần máy chủ, không cần Internet. Dữ liệu lưu trong `localStorage` của trình duyệt (khóa `nhankhau-thon-v1`; thu, chi của thôn ở khóa `thu-chi-v1`), sao lưu, trao đổi bằng file Excel.
- Mã JavaScript chia thành 14 mô-đun, ghép tuần tự vào một hàm tự chạy `(function(){ "use strict"; … })()` – các mô-đun dùng chung phạm vi, nên **thứ tự ghép quan trọng**.
- Giao diện: HTML sinh bằng chuỗi mẫu (template string); mọi nút có thuộc tính `data-act`, xử lý tập trung ở `events.js`.
- Dữ liệu chính: `P` (mảng nhân khẩu), `HH` (đối tượng hồ sơ hộ theo mã hộ), `S` (cài đặt: tên thôn, xã, tỉnh, mốc tuổi, mã kích hoạt, bộ lọc đã lưu), `LOG` (nhật ký).

## 2. Cấu trúc tệp nguồn

| Tệp | Nội dung |
| --- | --- |
| `head.html` | Phần đầu trang: thẻ meta, thư viện, CSS gốc (mục 4) |
| `extra.css` | CSS bổ sung, chèn vào giữa dấu `/*EXTRA-CSS*/ … /*END-EXTRA*/` (mục 5) |
| `core.js` | Hằng số, danh mục (dân tộc, quan hệ, nghề…), lưu trữ (localStorage, nén gọn; LOADFAIL chống ghi đè), tính tuổi, lớp, cảnh báo (computeAlerts), chuyển đổi dữ liệu cũ (migrate), lịch sử hộ nghèo theo năm (plOf, refreshPL, năm danh sách NGY/ngRefY); người chuyển đi (isDi, rowCls); hộ đã chuyển đi, hộ không còn người (hoDi, hoHet) |
| `lic.js` | Bản quyền: kiểm tra mã kích hoạt bằng chữ ký số Ed25519 (khóa công khai LIC_PUB), dùng thử 100 hộ (TRIAL_HO; không còn dựng bản dùng thử theo ngày), chống chỉnh lùi đồng hồ, khung Kích hoạt |
| `ui1.js` | Khung giao diện: biểu tượng (ICON), biểu tượng nút gắn tự động theo data-act (ICB, ACT_IC, decoBtn), thanh menu 5 nhóm (renderSide; mục gộp GNG, RSG và thẻ trang con subBar), thanh điều hướng dưới đáy trên điện thoại, trang Nhật ký (vLog), chủ đề sáng / tối, định nghĩa trang chuyên đề (SECT), điều hướng, render(), chỉ số tổng hợp |
| `ui2.js` | Trang Tổng quan, Hộ gia đình (sổ hộ); danh sách hộ tách hộ đã chuyển đi, hộ không còn người (hoItems); đầu trang hộ và thanh chức năng (hoHead), chuyển đi khỏi thôn (hoDiDlg), chọn thành viên tách hộ, chuyển khẩu (pickMem), in phiếu hộ, phiếu hộ Excel (hoSheet, printHo, exportHo) |
| `ui3.js` | Trang chuyên đề, rà soát, nhắc việc (vGroup, sectRows), Cài đặt, xuất danh sách ra Excel hoặc in (exportRows; printHtml, printTable dùng chung cho mọi bản in), Internet; trang Liên hệ hỗ trợ (vLH; mã QR vẽ bằng nét: QRZL nhóm Zalo, QRUH chuyển khoản) |
| `ui4.js` | Biểu mẫu nhân khẩu 07 thẻ (openPerson, readForm), hồ sơ hộ (openHousehold), hộp thoại (ask, askText) |
| `ui5.js` | Trang Nhân khẩu: bộ lọc 04 nhóm (FDEF), lọc nhanh, lưu bộ lọc, chọn cột, xuất danh sách lọc; nhắc việc theo tháng; biến động; nhập nhanh cả hộ; tách hộ, chuyển khẩu |
| `ui6.js` | Lọc nâng cao (80 trường, VÀ/HOẶC); cập nhật danh sách hộ nghèo, cận nghèo theo năm cho cả thôn (ngWarn, ngYearSave); gia hạn thẻ BHYT hàng loạt (openBhytBulk) |
| `anh.js` | Ảnh đại diện, ảnh 2 mặt căn cước: thu nhỏ, xoay, xem; đổi ảnh ngay ở trang cá nhân, trang hộ (avNut, avDoi); lưu ở IndexedDB (bản HTML) hoặc `DuLieu\Anh` (bản cài trên máy); sao lưu, khôi phục ảnh; giữ ảnh khi nhập lại Excel (imgKeepIds) |
| `excel.js` | Xuất, nhập Excel (6 sheet + Nhật ký), định dạng ô, tự cập nhật file Excel khi lưu (File System Access API). Dữ liệu từng trang ở soTrang, tạo tệp ở luồng nền (tepExcel, Web Worker); cột thêm khi xuất luôn nối vào cuối trang, không trùng tên cột dùng để nhận trang (findTable) |
| `thuchi.js` | Thu, chi của thôn: sổ quỹ, khoản đóng góp của hộ (theo hộ, nhân khẩu, lao động), bảng công khai, in phiếu, khóa sổ năm; lưu ở khóa riêng `thu-chi-v1` (đối tượng TC); nút bấm dùng thuộc tính `data-tc`, xử lý ở TCA |
| `xuat.js` | Bảng tích chọn thông tin khi xuất, in (chonXuat): danh mục cột của người (XUP), của hộ (XUH), gợi ý theo chuyên đề (GYN, GYH, goiYNguoi); xuất danh sách người, hộ (xuatNguoi, xuatHo). Lựa chọn nhớ ở khóa riêng `snk-xuat`, không ghi vào sổ |
| `xemthu.js` | Chỉ ghép vào bản xem thử trên web (`dist/xemthu/`, hằng `XEMTHU`): nạp 100 hộ giả định và thu, chi mẫu vào bộ nhớ, che `localStorage` để không ghi gì vào trình duyệt, không nhận tệp, nút quay lại của điện thoại. Bộ cài không có phần này |
| `huongdan.js` | Trang Hướng dẫn sử dụng: nội dung từng mục (HDN), ô tìm không cần gõ dấu (hdTim), mở mục từ trang khác (hdMo). Bước bắt đầu bằng `*` có đánh số trên ảnh. Ảnh ở `assets/huongdan/`, chụp lại bằng `tools/chup-huong-dan.js` mỗi khi đổi giao diện (chỉ chụp từ hộ thử) |
| `log.js` | Nhật ký chỉnh sửa (logAct, diffPerson, diffHo) |
| `events.js` | Tạo 90 hộ thử (DEMO_HO, demoBuild, makeDemo – dữ liệu giả định); toàn bộ xử lý sự kiện (bấm nút data-act, thay đổi ô), khởi động ứng dụng |
| `build.py` | Ghép các phần thành tệp HTML hoàn chỉnh (mục 7) |
| `setup.nsi` | Kịch bản NSIS tạo tệp cài đặt `.exe` bản HTML (mục 8) |
| `desktop/` | Bản ứng dụng cài trên máy (Electron): dữ liệu lưu ra tệp `%APPDATA%\SoNhanKhauThon\DuLieu\data.json`, không phụ thuộc trình duyệt; xem `desktop/HUONGDAN.md` |

## 3. Thư viện, phông chữ bên ngoài

| Thành phần | Phiên bản | Giấy phép | Nguồn |
| --- | --- | --- | --- |
| xlsx-js-style (đọc, ghi Excel có định dạng) | 1.2.0 | Apache-2.0 | `https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js` |
| tweetnacl (kiểm tra chữ ký số mã kích hoạt) | 1.0.3 | Public domain | `https://cdn.jsdelivr.net/npm/tweetnacl@1.0.3/nacl.min.js` |
| Phông Be Vietnam Pro (400, 500, 600, 700; bộ chữ vietnamese + latin) | fontsource 5.x | SIL OFL 1.1 | gói npm `@fontsource/be-vietnam-pro` |

- Bản chạy trên mạng dùng thẻ `<script src="…">` như trên. Bản cài trên máy (chạy không cần Internet) **nhúng thẳng** mã thư viện vào thẻ `<script>` và nhúng phông dưới dạng `@font-face` với `src:url(data:font/woff2;base64,…)` – xem `build.py`.
- Không có phông nhúng, giao diện tự dùng phông hệ thống (Segoe UI, Roboto…).

## 4. Cấu trúc thư mục

```
SoNhanKhauThon_src/
├── README.md              tệp này
├── build.py               dựng ứng dụng → dist/
├── src/                   14 mô-đun JavaScript (ghép theo thứ tự trong build.py)
├── assets/
│   ├── head.html          phần đầu trang + CSS gốc (có chỗ chèn /*EXTRA-CSS*/)
│   ├── extra.css          CSS bổ sung (giao diện 3.7 – 4.7)
│   ├── fonts.css          phông Be Vietnam Pro nhúng base64 (SIL OFL 1.1)
│   ├── SoNhanKhau.ico     biểu tượng ứng dụng
│   ├── huongdan/          ảnh minh họa của trang Hướng dẫn sử dụng (.webp, chụp từ hộ thử)
│   └── vendor/            xlsx.bundle.js (xlsx-js-style 1.2.0, Apache-2.0), nacl.min.js (tweetnacl 1.0.3)
├── installer/             setup.nsi, setup_trial.nsi, HUONGDAN.md (bộ cài bản HTML cũ, ngừng phát hành từ 4.8)
├── desktop/               bản ứng dụng cài trên máy (Electron) – desktop/HUONGDAN.md
├── tools/                 chup-huong-dan.js: chụp lại ảnh minh họa của trang Hướng dẫn sử dụng
├── .github/workflows/     GitHub tự dựng bộ cài .exe
└── dist/                  tệp do build.py tạo (không đưa vào kho); dist/xemthu/ là bản xem thử trên web, đưa sang kho công khai bằng tools/trang-cong-khai.js
```

## 5. Bắt đầu nhanh

1. Cần Python 3 (không cần thư viện thêm).
2. Sửa mã trong `src/` hoặc `assets/`.
3. Chạy `python3 build.py`; rồi `cd desktop && npm ci && npm start` để mở thử ứng dụng; tạo bộ cài .exe theo `desktop/HUONGDAN.md`.
4. Đối chiếu bằng các bộ dữ liệu thử (sheet “Kịch bản kiểm thử”), hoặc bấm **Nhập, xuất dữ liệu → Tạo 90 hộ thử** để có ngay bộ dữ liệu giả định đủ tình huống.

Khóa bí mật cấp mã kích hoạt **không** có trong bộ mã nguồn; tác giả giữ riêng (tệp KhoaBiMat_CapMa_TacGia.md).

## 6. Mã kích hoạt (chữ ký số)

- Mã có dạng `SNK-<YYMMDD hoặc 000000>-<chữ ký>`: 6 số đầu là hạn dùng (000000 = vô thời hạn), phần sau là chữ ký Ed25519 (mã hóa base32) của chuỗi `SNK|<mã thôn>|<mã xã>|<hạn>`, với mã thôn, mã xã là tên bỏ dấu, viết liền, hoa chữ cái đầu (VD: Choản Thèn → ChoanThen).
- Ứng dụng chỉ chứa **khóa công khai** `LIC_PUB` (trong `lic.js`) để kiểm tra. Mã do tác giả cấp bằng công cụ riêng giữ khóa bí mật.
- Nếu người sửa tiếp muốn tự cấp mã cho bản của mình: tạo cặp khóa Ed25519 mới (`nacl.sign.keyPair()`), thay `LIC_PUB` bằng khóa công khai mới; khi đó các mã do tác giả cấp không còn dùng được cho bản đó.

## 7. Kiểm thử

- Ba bộ dữ liệu thử 20, 100, 200 hộ có sheet “Kịch bản kiểm thử” ghi từng tình huống và cảnh báo phải hiện. Sau mỗi lần sửa nên nhập lại các bộ này, đối chiếu đủ kịch bản. Lưu ý từ bản 4.2, bản thường chưa kích hoạt nhận tối đa 100 hộ, nên bộ 200 hộ cần thử trên bản đã kích hoạt hoặc bản dùng thử 30 ngày.
- Nút **Tạo 90 hộ thử** sinh cùng một bộ dữ liệu giả định mỗi lần (khoảng 400 người), dùng để xem nhanh mọi trang chuyên đề và cảnh báo.
- Ngày giờ ảnh hưởng nhiều cảnh báo (tuổi, hạn thẻ, mốc năm): kết quả trong các bộ thử tính theo ngày 04/10/2026; dữ liệu 90 hộ thử tự tính theo ngày tạo.

## 8. Gợi ý khi sửa tiếp

- Thêm trường thông tin cho nhân khẩu: khai báo ô ở `ui4.js` (biểu mẫu và `readForm`), cột Excel ở `excel.js` (`COLS`), cột hiển thị ở `ui5.js` (`COLX`), trường lọc nâng cao ở `ui6.js` (`ADV`), so sánh nhật ký tự có qua `COLS`. Nếu muốn hộ thử có trường mới, bổ sung ở `demoBuild` (`events.js`).
- Thêm cảnh báo: hàm `computeAlerts` trong `core.js` – gọi `add(mức, nhóm, tiêu đề, chi tiết, mã người hoặc mã hộ)`.
- Thêm trang chuyên đề: khai báo ở `SECT` (`ui1.js`), danh sách ở `sectRows0`, chỉ số ở `topKpi` (`ui3.js`), thêm vào nhóm menu: mảng `MG` (trang con của một mục) hoặc `SB` trong `renderSide`.
- Giữ nguyên tên các khóa dữ liệu đã có để file Excel, dữ liệu cũ của các thôn vẫn nhập được.

## 9. Lịch sử phiên bản

| Phiên bản | Ngày | Nội dung |
| --- | --- | --- |
| 2027.1.0 | 01/2027 | Thêm mục **Hướng dẫn sử dụng** ở menu trái: chia theo từng mục nhỏ, có ô tìm, ảnh minh họa đánh số từng bước, phần hỏi đáp. Từ bản này chỉ dựng **một bộ cài** (chưa kích hoạt thì dùng thử tối đa 100 hộ), không dựng bản dùng thử 30 ngày nữa. Thêm **bản xem thử trên web** có sẵn 100 hộ giả định, mở bằng điện thoại (dọc, ngang) hoặc máy tính: https://tichvpdu-design.github.io/sonhankhauthon/. Điện thoại xoay ngang: sổ hộ, danh sách đứng cạnh nội dung. Hộ thử có ngày sinh rải đều trong năm. Số phiên bản bắt đầu bằng năm, bản sau là 2027.1.1. Không đổi khóa dữ liệu, tên trường, tên cột Excel. |
| 4.9.3 | 01/2027 | Thêm mục **Liên hệ hỗ trợ** ở menu trái: mã QR nhóm Zalo hỗ trợ, số điện thoại tác giả, mã QR ủng hộ tác giả (chuyển từ trang Cài đặt sang). Ô tìm người, tìm hộ, lọc tuổi hiện kết quả ngay theo từng phím khi máy đủ nhanh. Menu trái tự thu gọn ở màn hình thấp. Không đổi khóa dữ liệu, tên trường, tên cột Excel. |
| 4.9.2 | 01/2027 | **Xuất, in danh sách**: luôn hiện bảng tích chọn thông tin, có sẵn gợi ý theo từng danh sách (học sinh: bố, mẹ, điện thoại phụ huynh; hộ nghèo: nguyên nhân, thiếu hụt, lao động…), xem trước 3 dòng, nhớ lựa chọn lần trước; danh sách nào cũng có cột Chủ hộ. Tệp Excel cả sổ thêm cột Chủ hộ và cột chọn thêm ở **cuối** từng trang, không đổi tên, thứ tự cột cũ. **Chạy nhẹ hơn**: lưu dữ liệu, tạo tệp Excel ở nền; danh sách dài vẽ dần khi cuộn; nhớ tạm kết quả tính theo hộ, chuyên đề; bỏ hiệu ứng mờ nền; tự cập nhật tệp Excel sau khi ngừng sửa 15 giây. Không đổi khóa dữ liệu, tên trường. |
| 4.9.1 | 12/2026 | Mã hộ do phần mềm tự cấp, không gõ sửa được ở biểu mẫu nhân khẩu (trước đây gõ nhầm là người đó sang hộ khác). Đổi hộ bằng nút Tách hộ, Chuyển sang hộ khác. Không đổi khóa dữ liệu, tên cột Excel. |
| 4.9.0 | 12/2026 | Đổi tên phần mềm thành **Sổ tay cán bộ thôn** (tên cũ: Sổ nhân khẩu thôn); dữ liệu, mã kích hoạt dùng tiếp. Thêm mục **Thu, chi của thôn**: sổ quỹ nhiều quỹ, phiếu thu, phiếu chi; khoản đóng góp tính theo hộ, nhân khẩu hoặc lao động, miễn cho hộ nghèo, cận nghèo hoặc từng hộ, nộp nhiều lần; bảng công khai theo kỳ, danh sách nộp, xuất Excel, khóa sổ năm; trang hộ hiện khoản còn thiếu, trang Tổng quan nhắc khoản sắp đến hạn. Tệp ảnh đại diện, căn cước trong thư mục dữ liệu mang tên gồm mã hộ, chủ hộ, họ tên, loại ảnh; thẻ “Ảnh căn cước” chỉ còn ảnh hai mặt căn cước. Hồ sơ hộ thêm mục **Gia đình văn hóa** (tích theo năm, chung trường `gdvh` với Sổ tay trưởng thôn số), có ở trang hộ, phiếu hộ và cột “Năm đạt gia đình văn hóa” của sheet “Hồ sơ hộ”. Thông tin tác giả chuyển từ cuối menu vào trang Cài đặt, kèm mã QR “Ủng hộ tác giả”. Ảnh đại diện hiện to ở trang thông tin cá nhân, ảnh chủ hộ ở trang hộ, đổi ảnh ngay bên ngoài. Khôi phục từ tệp không có thu, chi thì giữ thu, chi đang có. Không đổi khóa dữ liệu nhân khẩu, tên các cột Excel đã có, phần mã kích hoạt. |
| 4.8.3 | 12/2026 | Sửa lỗi nhập Excel kiểu “Thay toàn bộ” làm mất các mục do phần mềm Sổ tay trưởng thôn số ghi: tệp do Sổ tay xuất thì đọc đủ các cột đó, tệp không có thì giữ theo sổ đang có. Sửa lỗi lưu hồ sơ hộ làm mất phân loại “Không thuộc diện” và năm rà soát. Không đổi khóa dữ liệu, cột Excel xuất ra, phần mã kích hoạt. |
| 4.8.2 | 12/2026 | Sửa lỗi lưu hồ sơ hộ làm mất các mục do phần mềm Sổ tay trưởng thôn số ghi (diện tích nhà, xử lý rác, 12 chỉ số thiếu hụt, đất ruộng, đất nương, đất rừng, vật nuôi, gia đình văn hóa). Sửa số hộ “thoát từ hộ nghèo”, “thoát từ hộ cận nghèo” đếm thiếu sau khi lưu hồ sơ hộ. Hộ mà người cuối cùng đã mất (VD người neo đơn) tách xuống mục **Hộ không còn người** cuối danh sách hộ, ghi tên và ngày mất; không còn trong bảng cập nhật hộ nghèo theo năm, không tính vào mức 100 hộ dùng thử; sheet “Hồ sơ hộ” của Excel ghi thêm “(đã mất)”, “(đã chuyển đi)” sau tên chủ hộ. Sửa lỗi hộ có con chuyển đi từ trước bị ghi là hộ đã chuyển đi khi người ở lại mất; sửa lỗi bản dùng thử đủ 100 hộ không lưu được hồ sơ của hộ chỉ có 1 người. Không đổi khóa dữ liệu, cột Excel, phần mã kích hoạt. |
| 4.8.1 | 12/2026 | Trang thông tin cá nhân hiện toàn màn hình, có nút **Quay lại**; mặc định khóa (chỉ xem), bấm **Sửa thông tin** mới sửa được; hỏi lại khi rời đi mà chưa lưu. Bố cục riêng cho màn hình Full HD (1920×1080). Trang hộ hiện đủ các nút trên một hàng, hết chỗ mới gom vào “Thao tác khác”. |
| 4.8.0 | 12/2026 | **Chỉ phát hành ứng dụng cài trên Windows**, ngừng bản HTML. Gom giao diện: menu còn 11 mục; mỗi trang chuyên đề hiện một danh sách, chọn ở cột bên trái; trang Tổng quan đưa việc cần xử lý lên đầu, thống kê thu gọn; trang hộ gom thao tác ít dùng vào “Thao tác khác”; thông tin thôn, bản quyền, nhật ký chuyển vào Cài đặt; màu đỏ chỉ dùng cho cảnh báo. Thêm ảnh đại diện và ảnh 2 mặt căn cước ở thẻ “Ảnh, căn cước” của biểu mẫu nhân khẩu; sao lưu, khôi phục ảnh; lọc nâng cao theo người có ảnh. Sửa lỗi khôi phục từ bản sao lưu không có tác dụng (bản cài trên máy); sửa lỗi thẻ BHYT báo hết hạn ngay trong ngày cuối cùng của hạn thẻ. |
| 4.7.1 | 11/10/2026 | Sửa lỗi bản 4.7: trên máy tính bảng, điện thoại nội dung bị ép vào cột hẹp 272px (chữ xuống dòng từng từ, bị cắt). Giảm cỡ chữ chung một bậc (nội dung 14px, tiêu đề trang 20px, số liệu 23px; điện thoại 13,5px); ô thông tin hộ không cắt chữ; dòng bản quyền cuối menu xuống dòng thay vì ẩn bớt. |
| 4.7 | 11/10/2026 | Thanh menu mới (mẫu B): tối giản, một màu nhấn, biểu tượng nét mảnh, 5 nhóm Quản lý – Giảm nghèo, chính sách – Chuyên đề – Rà soát, nhắc việc – Hệ thống; gộp Hộ nghèo, cận nghèo, mới thoát nghèo thành mục Giảm nghèo và Rà soát dữ liệu, Kiểm tra hộ thành một mục (chọn bằng thẻ trên trang); trang Nhật ký chỉnh sửa riêng. Nút **Chuyển đi** ở trang hộ: ghi chuyển đi khỏi thôn cho cả hộ hoặc một số người, bắt buộc ngày chuyển đi, chọn chủ hộ mới khi chủ hộ đi; hộ đã chuyển đi tách xuống mục riêng cuối danh sách hộ; tên người đã chuyển đi gạch ngang. Bắt buộc nhập **dân tộc** (biểu mẫu, nhập nhanh) và **ngày chuyển đi** khi tình trạng “Đã chuyển đi”; dữ liệu cũ thiếu thì cảnh báo ở Rà soát dữ liệu. Không đổi khóa dữ liệu, cột Excel, phần mã kích hoạt. |
| 4.6 | 11/10/2026 | Giao diện thích ứng máy tính, máy tính bảng (menu trượt), điện thoại (thanh điều hướng dưới đáy; nút trên cùng chỉ còn biểu tượng; biểu mẫu một cột; hộp thoại trượt từ dưới). Mọi nút có biểu tượng theo chức năng. Nút In ở mọi chỗ có xuất Excel: từng danh sách chuyên đề, danh sách nhân khẩu đang lọc, phiếu hộ, in toàn bộ sổ (mỗi hộ một trang); bản in có Quốc hiệu, ngày tháng, chữ ký Người lập biểu – Trưởng thôn; nhật ký ghi lần in. |
| 4.5 | 11/10/2026 | Thiết kế lại trang hộ gia đình: biểu tượng, tiêu đề “Hộ <chủ hộ>”, nhãn mã hộ, số người, phân loại, SXKD giỏi; thanh chức năng Sửa hồ sơ hộ, Thêm người, Nhập nhanh, In phiếu hộ (A4 ngang, có chữ ký chủ hộ, trưởng thôn), Phiếu hộ (Excel), Tách hộ, Chuyển khẩu (chọn thành viên ngay tại trang hộ). Không có chức năng xóa hộ. |
| 4.4 | 11/10/2026 | Giao diện mới tươi sáng; nút đổi chủ đề sáng / tối (ghi nhớ trên máy). Bỏ xóa nhân khẩu: “Ghi chuyển đi”, “Lưu trữ hồ sơ” (tình trạng “Lưu trữ”, khôi phục được). Ẩn “Xóa toàn bộ”, thay bằng “Xóa hộ thử”. Sửa gợi ý mã hộ hiện sai chỗ. |
| 4.3 | 11/10/2026 | Sửa lỗi khối thông tin cuối menu (tác giả, bản quyền, lưu trữ) bị che, nay luôn hiện. Sang năm mới chưa cập nhật danh sách hộ nghèo thì giữ kết quả năm trước, có cảnh báo; lưu danh sách năm là xác nhận; nút “Chép diện năm trước”. Gia hạn thẻ BHYT hàng loạt. Dừng ghi khi không đọc được dữ liệu cũ (tránh mất dữ liệu). Sửa danh sách hộ nghèo ở nhà tạm; chỉ số thẻ BHYT còn hạn. |
| 4.2 | 11/10/2026 | Dùng thử khi chưa kích hoạt: tối đa **100 hộ** (trước đây 20 hộ). Nút “Tạo 2 hộ thử” thành **“Tạo 90 hộ thử”**: khoảng 400 nhân khẩu giả định, đủ tình huống như thôn thật; hỏi xác nhận trước khi tạo; bản thường không tạo nếu tổng số hộ vượt 100. Không đổi khóa dữ liệu, cột Excel, phần mã kích hoạt. |
| 4.1 | 10/2026 | Bản gốc của bộ mã nguồn này. |
