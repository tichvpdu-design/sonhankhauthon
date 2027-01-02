# Lấy mã ứng dụng Google cho chế độ online

Làm một lần, do tác giả phần mềm làm. Các thôn không phải làm phần này, chỉ cần đăng nhập Google trong phần mềm.
Tên nút trên trang của Google có thể đổi theo thời gian; không thấy đúng tên thì tìm mục gần nghĩa nhất.

1. Mở https://console.cloud.google.com, đăng nhập tài khoản Google của tác giả. Bấm tên dự án ở trên cùng → **New project**, đặt tên `So tay can bo thon` → **Create**.
2. Vào **APIs & Services → Library**, tìm **Google Drive API** → **Enable**.
3. Vào **Google Auth Platform** (hoặc **OAuth consent screen**) → **Get started**: điền tên ứng dụng, email hỗ trợ; **Audience** chọn **External**.
4. Mục **Data access** → **Add or remove scopes**: chỉ tích `.../auth/drive.file`. Không tích quyền Drive nào khác.
5. Mục **Audience** → **Publish app** để chuyển sang **In production**. Để ở *Testing* thì cứ 7 ngày các máy phải đăng nhập lại.
6. Mục **Clients → Create client**, tạo **hai mã trong cùng dự án này**:
   - **Desktop app**, tên `May tinh`. Google cho **Client ID** và **Client secret**.
   - **Web application**, tên `May tinh bang`. Ở **Authorized redirect URIs** thêm đúng địa chỉ trang của bản máy tính bảng, có dấu `/` ở cuối: `https://tichvpdu-design.github.io/sonhankhauthon/`. Chỉ cần lấy **Client ID**.
7. Ghi vào kho:
   - Hai **Client ID** ghi vào `google.json` (`mayTinh.id` và `web.id`). Mã này không phải bí mật.
   - **Client secret** của mã `May tinh`: vào trang GitHub của kho → **Settings → Secrets and variables → Actions → New repository secret**, tên `GOOGLE_MAYTINH_KHOA`. Không ghi vào mã nguồn, không gửi qua Zalo hay khung chat.

Chưa ghi mã thì phần mềm chạy như bản 4.9.1, không hiện gì về chế độ online.

## Thử nhanh trên máy tính bằng bản thử

Bản thử cho nhập mã ngay trong phần mềm, không cần bước 7. Chỉ cần mã **Desktop app** ở bước 6:

1. Cài bản thử, bấm **Chuyển sang online**, dán **Client ID** và **Client secret**, bấm **Lưu mã**. Mỗi máy nhập một lần.
2. Đăng nhập Google, bấm **Đẩy dữ liệu lên**.
3. Máy tính thứ hai cài bản thử, nhập cùng hai mã, đăng nhập cùng tài khoản Google, bấm **Lấy theo Google Drive**.

Người dựng mã: bản thử dựng với biến môi trường `GOOGLE_NHAP=1`.

## Phải thử trước khi phát hành

Dùng dữ liệu giả định, hai thiết bị, một tài khoản Google thử:

1. Máy tính bật online, bấm **Đẩy dữ liệu lên** → mở Google Drive xem có thư mục `Sổ tay cán bộ thôn - <thôn>`.
2. Máy tính bảng đăng nhập cùng tài khoản. **Nếu báo "Google Drive chưa có sổ nào"** nghĩa là Google không cho hai mã thấy tệp của nhau: cho bản máy tính dùng chung mã **Web application** (thêm `http://localhost:53682/` vào Authorized redirect URIs, ghi mã đó vào `mayTinh.id`, đặt `"cong": 53682`, đổi khóa `GOOGLE_MAYTINH_KHOA` theo mã Web).
3. Sửa trên máy tính bảng → máy tính hiện nút **Cập nhật**.
4. Tắt mạng máy tính bảng, sửa, bật mạng lại → tự gửi lên.

## Cách đồng bộ

- Lần đầu đăng nhập, Drive chưa có sổ: phần mềm nêu số hộ, số người, số ảnh và chỉ gửi khi bấm **Đẩy dữ liệu lên**. Chọn *Để sau* thì nút này nằm sẵn ở thanh trên cùng. Drive đã có sổ thì không đẩy đè, chỉ lấy về.
- Bản trên Google Drive là bản gốc. Mỗi lần gửi có mã riêng và danh sách mã các bản trước; máy nào không ở đúng bản mới nhất thì không được gửi, phải cập nhật trước.
- Khi cập nhật, phần mềm lấy bản trên Drive làm nền rồi đặt lại những chỗ máy này vừa sửa mà chưa gửi. Cùng một người, một hộ mà hai nơi sửa khác ô thì giữ cả hai. Sửa trùng dù chỉ một ô (hoặc cùng sửa một phiếu thu chi) thì giữ theo Drive; phần bị bỏ được báo ra và ghi vào Nhật ký chỉnh sửa.
- Hai máy cùng lập hộ mới trùng mã, lập phiếu trùng số: bên cập nhật sau được đổi mã, đổi số và có báo.
- Xóa hoặc sửa hàng loạt (trên 30 người và quá nửa sổ, hoặc xóa quá một phần năm) thì hỏi lại trước khi gửi.
- Không đồng bộ: ngày mở phần mềm gần nhất, các cột đang chọn ở trang Nhân khẩu (`DR_RIENG`).
- Khóa đăng nhập: bản máy tính mã hóa bằng Windows, lưu ở `google.bin` ngoài thư mục `DuLieu`; bản máy tính bảng chỉ giữ trong phiên đang mở, khoảng 1 giờ phải đăng nhập lại.
- Máy tính bảng nên mở trang rồi chọn **Thêm vào màn hình chính**: mở nhanh hơn, và trình duyệt ít tự xóa phần chưa gửi hơn.
