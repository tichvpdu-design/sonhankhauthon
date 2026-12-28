# Mã nguồn ứng dụng Sổ nhân khẩu thôn – phiên bản 5.0.0

Phần mềm cài trên Windows giúp trưởng thôn quản lý hộ, nhân khẩu và việc của thôn. Người chỉ cần biết chữ là dùng được: mỗi màn hình một việc, chữ to, máy hỏi từng câu.

- **Tác giả:** Giàng Văn Tịch – chuyên viên Ban Xây dựng Đảng, Đảng ủy xã Y Tý, tỉnh Lào Cai – ĐT, Zalo: 0866 047 286
- **Bản quyền:** © 2026 Giàng Văn Tịch. Chia sẻ để cùng góp ý, sửa tiếp; không phát hành lại, không dùng vào mục đích thương mại khi chưa có sự đồng ý của tác giả.
- **Không có trong bộ mã:** khóa bí mật cấp mã kích hoạt (chỉ tác giả giữ), dữ liệu của bất kỳ thôn nào.

## 1. Cách hoạt động

- `build.py` ghép các tệp trong `src/` theo thứ tự thành một trang giao diện, thư mục `desktop/` đóng gói trang đó thành ứng dụng Windows (Electron).
- Các tệp dùng chung một phạm vi nên **thứ tự ghép quan trọng** (danh sách `MODS` trong `build.py`).
- Trang nào cũng là một mục trong `PG` (`v` = vẽ, `t` = tiêu đề). Nút bấm có `data-a="tên việc"`, việc đó nằm trong `LAM`. Ngăn xếp trang `ST` giữ đường quay lại.
- Mọi thay đổi dữ liệu đi qua `ghi()` (`khung.js`): kiểm tra quyền sửa, giữ bản trước để hoàn lại, ghi nhật ký, lưu.
- Dữ liệu: `P` (người), `HH` (hộ theo mã hộ), `S` (cài đặt), `LOG` (nhật ký) lưu ở khóa `nhankhau-thon-v1` như các bản 4.x; `V` (sổ việc thôn) lưu ở khóa riêng `so-thon-v5`. Ảnh lưu thành tệp riêng.

## 2. Các tệp nguồn

| Tệp | Nội dung |
| --- | --- |
| `src/nen.js` | Danh mục, tính tuổi, lớp học, mã hộ, lịch sử hộ nghèo theo năm, đọc dữ liệu cũ |
| `src/banquyen.js` | Mã kích hoạt (chữ ký Ed25519), dùng thử 100 hộ hoặc 30 ngày, chống lùi đồng hồ |
| `src/nhatky.js` | Nhật ký, so sánh trước và sau khi sửa |
| `src/anh.js` | Ảnh người, ảnh hai mặt căn cước |
| `src/truong.js` | **Các câu hỏi** cho người (`F`) và hộ (`FH`), cách chia phần (`PHAN`, `PHANH`), 12 chỉ số, vật nuôi |
| `src/khung.js` | Khung trang, chuyển trang, hộp hỏi, ô nhập, kiểm tra, ghi và hoàn lại, bộ hình |
| `src/viec.js` | Việc cần làm: các quy tắc nhắc (`VD`) |
| `src/doi.js` | Ghi thay đổi: từng câu hỏi của mỗi việc (`W`) |
| `src/trang.js` | Trang đầu, danh sách hộ, trang hộ, trang người, sửa hồ sơ, khai tên thôn |
| `src/danhsach.js` | Danh sách lập sẵn (`DS`), tự chọn điều kiện |
| `src/sothon.js` | Sổ việc thôn (`SO`), rà soát hộ nghèo, số liệu |
| `src/in.js` | Xem trước, in, các mẫu giấy |
| `src/excel.js` | Lưu ra, lấy vào Excel |
| `src/thu.js` | 90 hộ giả để xem thử |
| `src/caidat.js` | Cài đặt, sao lưu và lấy lại, mã kích hoạt, xem nhật ký |
| `src/chay.js` | Khởi động |
| `assets/giaodien.css` | Toàn bộ giao diện |
| `desktop/` | Ứng dụng Windows, xem `desktop/HUONGDAN.md` |
| `installer/` | Bộ cài bản HTML cũ, ngừng phát hành từ 4.8 |

## 3. Thư viện, phông chữ bên ngoài

| Thành phần | Phiên bản | Giấy phép | Nguồn |
| --- | --- | --- | --- |
| xlsx-js-style (đọc, ghi Excel có định dạng) | 1.2.0 | Apache-2.0 | `https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js` |
| tweetnacl (kiểm tra chữ ký số mã kích hoạt) | 1.0.3 | Public domain | `https://cdn.jsdelivr.net/npm/tweetnacl@1.0.3/nacl.min.js` |
| Phông Be Vietnam Pro (400, 500, 600, 700; bộ chữ vietnamese + latin) | fontsource 5.x | SIL OFL 1.1 | gói npm `@fontsource/be-vietnam-pro` |

- Ứng dụng chạy không cần Internet: `build.py` **nhúng thẳng** mã thư viện và phông vào trang.
- Không có phông nhúng, giao diện tự dùng phông hệ thống (Segoe UI, Roboto…).

## 4. Sửa và dựng

1. Cần Python 3 và Node.js.
2. Sửa trong `src/`, `assets/`, rồi chạy `python3 build.py`.
3. Mở thử: `cd desktop && npm ci && npm start`. Tạo bộ cài: xem `desktop/HUONGDAN.md`.
4. Thử nhanh: trang đầu của sổ trống, bấm **Xem thử với dữ liệu giả**.

## 5. Mã kích hoạt (chữ ký số)

- Mã có dạng `SNK-<YYMMDD hoặc 000000>-<chữ ký>`: 6 số đầu là hạn dùng (000000 = vô thời hạn), phần sau là chữ ký Ed25519 (mã hóa base32) của chuỗi `SNK|<mã thôn>|<mã xã>|<hạn>`, với mã thôn, mã xã là tên bỏ dấu, viết liền, hoa chữ cái đầu (VD: Choản Thèn → ChoanThen).
- Ứng dụng chỉ chứa **khóa công khai** `LIC_PUB` (trong `banquyen.js`) để kiểm tra. Mã do tác giả cấp bằng công cụ riêng giữ khóa bí mật.
- Nếu người sửa tiếp muốn tự cấp mã cho bản của mình: tạo cặp khóa Ed25519 mới (`nacl.sign.keyPair()`), thay `LIC_PUB` bằng khóa công khai mới; khi đó các mã do tác giả cấp không còn dùng được cho bản đó.

## 6. Khi sửa tiếp

- **Thêm một thông tin cho người hoặc hộ:** thêm câu hỏi vào `F` hoặc `FH`, đưa mã vào `PHAN` hoặc `PHANH` (`truong.js`), thêm cột vào `COLS` hoặc `HCOLS` (`excel.js`). Trang xem, trang sửa, bản in, “Tự chọn điều kiện” và nhật ký tự có theo.
- **Thêm một việc cần nhắc:** thêm vào `VD` và `viecs()` (`viec.js`).
- **Thêm một danh sách:** thêm một dòng vào `DS` (`danhsach.js`).
- **Thêm một loại sổ việc thôn:** thêm một mục vào `SO` (`sothon.js`).
- **Không đổi tên các mã dữ liệu và tên cột Excel đã có**, để sổ và file cũ của các thôn vẫn đọc được.

## 7. Những điều đã kiểm tra trước khi phát hành

Mở sổ của bản 4.8.1; lấy Excel, tệp sao lưu, tệp ảnh của bản 4.8.1; mở rồi lưu lại từng phần hồ sơ mà dữ liệu không đổi; 13 việc ghi thay đổi và hoàn lại; các sổ việc thôn; tệp dữ liệu bị hỏng; hết hạn dùng thử. Thử trên Chromium và Electron bản Linux.

## 8. Lịch sử phiên bản

| Phiên bản | Ngày | Nội dung |
| --- | --- | --- |
| 5.0.0 | 12/2026 | **Viết lại toàn bộ giao diện và cách làm việc.** Trang đầu 8 ô lớn và một ô tìm tên; không còn menu. “Ghi thay đổi” (sinh, mất, đến, đi, vắng, tách hộ, đổi chủ hộ…) hỏi từng câu, xem lại rồi mới lưu, hoàn lại được. Hồ sơ người, hộ chia phần nhỏ, khóa sẵn, sửa phần nào bấm phần đó. Mới: Sổ việc thôn (việc xã giao, họp thôn có in biên bản, thu chi, đóng góp từng hộ, tiêm phòng, ý kiến, sự việc); số liệu báo cáo; danh sách lập sẵn; 12 chỉ số nghèo theo Nghị định 351/2025/NĐ-CP; vật nuôi, đất đai; xem trước khi in, lưu PDF; một tệp sao lưu gồm cả ảnh. Dữ liệu, file Excel, mã kích hoạt cũ vẫn dùng được. Bỏ: tự ghi ra file Excel khi lưu, lọc 80 trường VÀ/HOẶC (thay bằng “Tự chọn điều kiện”), giao diện tối. |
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
