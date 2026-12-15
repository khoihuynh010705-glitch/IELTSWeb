# Bối cảnh dự án (đọc trước khi nhận việc)

- **Website:** https://riseielts.com, hệ thống học IELTS, 2 vai: học viên `/student/...` và giáo viên `/teacher/...`. `/student` và `/teacher` trần ra 404.
- **Phạm vi:** chỉ màn hình laptop (đánh giá ở 1440×900). Không làm điện thoại.
- **Ngôn ngữ:** tiếng Việt, cho cả giao diện lẫn tài liệu.
- **Mã nguồn website: chưa có trong repo này.** Chủ dự án không giữ mã nguồn; IT/đơn vị làm web giữ. Vì vậy mọi việc "sửa" ở giai đoạn này là **bản đề xuất giao diện (mockup)** để chủ dự án xem, rồi chuyển IT sửa thật.
- **Tài khoản thử:** học viên "Demo 1", giáo viên "Huỳnh Anh Khôi". Mật khẩu không lưu trong repo; hỏi chủ dự án.
- **Không thao tác làm đổi dữ liệu thật** (xuất bản, xóa, giao bài, gia hạn, đổi mật khẩu) khi chưa hỏi chủ dự án.

## Quyết định chủ dự án đã chốt
1. **Band mục tiêu lấy theo khóa học.** Band đầu vào và mục tiêu lấy từ khóa đang học; học nhiều khóa thì lấy khóa có ngày khai giảng gần nhất, ghi tên khóa cạnh con số. Hồ sơ chỉ hiển thị, không cho sửa. Thẻ đề đổi "Mục tiêu 6.5" thành "Độ khó: band 6.5".
2. **Trạng thái khóa tự chuyển theo ngày (giờ Việt Nam):** Chờ phê duyệt (quản trị viên duyệt tay) → Sắp khai giảng → Đang hoạt động (từ 00:00 ngày khai giảng) → Đã kết thúc. Trang Giao bài cho chọn cả "Sắp khai giảng" và "Đang hoạt động".
3. **Đề "Huhu (v3) (v5) (v6)" (mã `6b20b716eec531b98e80d4b9`) để nguyên**, không xóa. Gỡ xuất bản khi website có nút "Gỡ xuất bản" (`GV-KD-5`).
4. **Hướng rút gọn đã duyệt:** menu học viên từ 11 mục còn 5; Tổng quan học viên từ 9 khối còn 3.

## Phát hiện nặng nhất (nhớ nhanh)
- Giờ lệch 7 tiếng (đang hiển thị giờ UTC) ở phòng thi và kết quả; ngày dạng máy trong thông báo.
- Đúng 0% vẫn hiện "Band 5.0".
- Giáo viên không giao được bài vì khóa "Sắp mở"; tổng quan GV ghi 0 khóa, 0 buổi trong khi lịch có 3 buổi.
- Câu True/False/Not Given cho gõ đáp án tự do.
- Xuất bản đề không hỏi xác nhận và không gỡ được.
- Chữ hệ thống lọt ra giao diện: "Chào 1,", "NOT_GIVEN", câu tiếng Anh kèm mã ID.

## Dữ liệu thật đã bị thay đổi lúc kiểm tra
Xem `docs/PHAM_VI_DA_QUET.md`.

## Chưa kiểm tra được
Đáp án mở khóa, luyện dịch, chấm bài dịch (cần một đề có đáp án đúng); công cụ Highlight và "Chữ lớn hơn" trong phòng thi; vì sao đồng hồ phòng thi chỉ còn 04:56 khi vào từ bài tập. Cần tài khoản thử để kiểm tra tiếp.

## Ảnh chụp màn hình
Ảnh và bản lưu cấu trúc trang của lần quét đầu **đã mất** (nằm trong thư mục tạm của phiên cũ). Văn bản kết quả quét nằm đầy đủ trong `tasks/`. Muốn có ảnh thì chụp lại bằng tài khoản thử.
