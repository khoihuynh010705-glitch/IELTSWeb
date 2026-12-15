# 3 vòng làm việc

| Vòng | Ai làm | Việc | Đầu ra |
|---|---|---|---|
| **1. Mockup đề xuất** | Agent (chia theo trang, xem `README.md`) | Dựng giao diện đề xuất cho từng trang theo file trong `tasks/` để chủ dự án xem thử | Thư mục `mockups/` (HTML tĩnh, từng trang một) |
| **2. Sửa thật** | IT / đơn vị làm web | Sửa trên mã nguồn website theo `tasks/` và mockup đã duyệt | Website đã sửa; đánh dấu từng mã mục xong |
| **3. Hình ảnh và branding** | Agent + chủ dự án | Chỉnh màu, chữ, logo, biểu tượng, khoảng cách cho sát nhận diện thương hiệu RISE | Bộ chuẩn branding và bản mockup/CSS đã chỉnh |

## Quy ước cho vòng 1
- Mỗi agent nhận **một file** trong `tasks/` và chỉ ghi vào thư mục con riêng `mockups/<mã trang>/` (ví dụ `mockups/B02-tong-quan/`), để không đè lên nhau.
- Mỗi mockup là HTML tĩnh, không cần máy chủ, khung 1440×900, dữ liệu mẫu tiếng Việt. Không dùng mật khẩu hay dữ liệu thật của học viên.
- Thành phần dùng chung nằm ở `mockups/_chung/` (CSS, JS, logo). Trang nào cũng nạp hai file này thay vì tự viết lại. Cấu hình thanh mockup (trạng thái, mã đã áp dụng) đặt trong `<script type="application/json" id="mock">` của từng trang.
- Làm theo "Đề xuất UI/UX" trong file nhiệm vụ và các quyết định đã chốt (`docs/BOI_CANH.md`). Dùng thuật ngữ trong `docs/THUAT_NGU.md`.
- Cuối mỗi mockup ghi danh sách mã mục (ví dụ `HV-PT-2`) đã áp dụng, mục nào bỏ qua thì nêu lý do.
- Mục "sửa chung" (`tasks/00-sua-chung.md`) làm **trước hoặc song song** cho một bộ thành phần dùng chung (khung trang, ngày giờ, form, nút, thông báo) để các trang dùng lại.
- Chỉ commit lên nhánh được giao; không mở PR nếu chủ dự án chưa yêu cầu.

## Vòng 3: branding
Chưa có bộ nhận diện trong repo. Cần chủ dự án cung cấp: logo, màu thương hiệu, phông chữ, ví dụ ấn phẩm. Khi có, đặt vào `branding/` rồi mới bắt đầu vòng này.
