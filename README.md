# Sổ tay trưởng thôn số – phiên bản 1.0

Phần mềm cài trên Windows giúp trưởng thôn quản lý hộ, nhân khẩu và việc của thôn. Người chỉ cần biết chữ là dùng được: mỗi màn hình một việc, chữ to, máy hỏi từng câu.

> **Đây là phần mềm riêng, không gộp với Sổ nhân khẩu thôn.** Sổ nhân khẩu thôn nằm ở nhánh `main`; Sổ tay trưởng thôn số nằm ở nhánh `so-tay-truong-thon-so`. Hai phần mềm cài song song được trên một máy, giữ sổ riêng, đọc được tệp của nhau (mục 6).

- **Tác giả:** Giàng Văn Tịch – chuyên viên Ban Xây dựng Đảng, Đảng ủy xã Y Tý, tỉnh Lào Cai – ĐT, Zalo: 0866 047 286
- **Bản quyền:** © 2026 Giàng Văn Tịch. Chia sẻ để cùng góp ý, sửa tiếp; không phát hành lại, không dùng vào mục đích thương mại khi chưa có sự đồng ý của tác giả.
- **Không có trong bộ mã:** khóa bí mật cấp mã kích hoạt (chỉ tác giả giữ), dữ liệu của bất kỳ thôn nào.

## 1. Cách hoạt động

- `build.py` ghép các tệp trong `src/` theo thứ tự thành một trang giao diện, thư mục `desktop/` đóng gói trang đó thành ứng dụng Windows (Electron).
- Các tệp dùng chung một phạm vi nên **thứ tự ghép quan trọng** (danh sách `MODS` trong `build.py`).
- Trang nào cũng là một mục trong `PG` (`v` = vẽ, `t` = tiêu đề). Nút bấm có `data-a="tên việc"`, việc đó nằm trong `LAM`. Ngăn xếp trang `ST` giữ đường quay lại.
- Mọi thay đổi dữ liệu đi qua `ghi()` (`khung.js`): kiểm tra quyền sửa, giữ bản trước để hoàn lại, ghi nhật ký, lưu.
- Dữ liệu: `P` (người), `HH` (hộ theo mã hộ), `S` (cài đặt), `LOG` (nhật ký) lưu ở khóa `nhankhau-thon-v1`, cùng dạng với Sổ nhân khẩu thôn; `V` (sổ việc thôn) lưu ở khóa riêng `so-thon-v5`. Ảnh lưu thành tệp riêng.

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
| `src/dungchung.js` | Dùng chung tệp với Sổ nhân khẩu thôn |
| `src/chay.js` | Khởi động |
| `assets/giaodien.css` | Toàn bộ giao diện |
| `desktop/` | Ứng dụng Windows, xem `desktop/HUONGDAN.md` |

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

## 6. Dùng chung tệp với Sổ nhân khẩu thôn

- **Đưa sang Sổ nhân khẩu thôn:** Cài đặt → “Lưu tệp để mở ở Sổ nhân khẩu thôn” (`.json`), rồi ở Sổ nhân khẩu thôn vào menu Tệp → “Khôi phục từ bản sao lưu”. Tệp `.snk` (sao lưu tất cả) chỉ Sổ tay đọc được.
- **Lấy từ Sổ nhân khẩu thôn:** ở đó vào menu Tệp → “Sao lưu dữ liệu ra tệp”, rồi ở Sổ tay vào Cài đặt → “Lấy tệp của Sổ nhân khẩu thôn”. Lấy được cả Excel và tệp ảnh.
- Sổ nhân khẩu thôn (đến bản 4.8.1) bỏ mất vật nuôi, đất đai, rác thải, 12 chỉ số, gia đình văn hóa khi lưu hồ sơ hộ. Vì vậy khi lấy tệp về, `giuRieng()` và `ghepSo()` (`dungchung.js`) giữ lại các mục này cùng Sổ việc thôn đang có. Thêm mục mới cho hộ thì thêm mã vào `HRIENG`.
- Hai phần mềm dùng chung khóa kiểm tra nên mã kích hoạt của thôn dùng được cho cả hai.

## 7. Khi sửa tiếp

- **Thêm một thông tin cho người hoặc hộ:** thêm câu hỏi vào `F` hoặc `FH`, đưa mã vào `PHAN` hoặc `PHANH` (`truong.js`), thêm cột vào `COLS` hoặc `HCOLS` (`excel.js`). Trang xem, trang sửa, bản in, “Tự chọn điều kiện” và nhật ký tự có theo.
- **Thêm một việc cần nhắc:** thêm vào `VD` và `viecs()` (`viec.js`).
- **Thêm một danh sách:** thêm một dòng vào `DS` (`danhsach.js`).
- **Thêm một loại sổ việc thôn:** thêm một mục vào `SO` (`sothon.js`).
- **Không đổi tên các mã dữ liệu và tên cột Excel đã có**, để sổ và file cũ của các thôn vẫn đọc được.

## 8. Những điều đã kiểm tra trước khi phát hành

Mở sổ của bản 4.8.1; lấy Excel, tệp sao lưu, tệp ảnh của bản 4.8.1; mở rồi lưu lại từng phần hồ sơ mà dữ liệu không đổi; 13 việc ghi thay đổi và hoàn lại; các sổ việc thôn; tệp dữ liệu bị hỏng; hết hạn dùng thử; đưa tệp sang Sổ nhân khẩu thôn 4.8.1, sửa ở đó rồi lấy về. Thử trên Chromium và Electron bản Linux.

## 9. Lịch sử phiên bản

| Phiên bản | Ngày | Nội dung |
| --- | --- | --- |
| 1.0 | 12/2026 | Bản đầu tiên. Trang đầu 8 ô lớn và một ô tìm tên, không có menu. “Ghi thay đổi” (sinh, mất, đến, đi, vắng, tách hộ, đổi chủ hộ…) hỏi từng câu, xem lại rồi mới lưu, hoàn lại được. Hồ sơ người, hộ chia phần nhỏ, khóa sẵn, sửa phần nào bấm phần đó. Sổ việc thôn (việc xã giao, họp thôn có in biên bản, thu chi, đóng góp từng hộ, tiêm phòng, ý kiến, sự việc); số liệu báo cáo; danh sách lập sẵn; 12 chỉ số nghèo theo Nghị định 351/2025/NĐ-CP; vật nuôi, đất đai; xem trước khi in, lưu PDF; một tệp sao lưu gồm cả ảnh. Dùng chung tệp với Sổ nhân khẩu thôn. |

Phần tính toán, Excel và mã kích hoạt lấy từ Sổ nhân khẩu thôn 4.8.1; lịch sử của phần mềm đó xem ở nhánh `main`.
