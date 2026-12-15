> Phạm vi: **một trang**, chỉ chỉnh các mục trong file này. Sửa chung (nhóm A) thuộc `tasks/00-sua-chung.md`. Bối cảnh và quyết định đã chốt: `docs/BOI_CANH.md`.
> Nghiệm thu: xem phần D trong `KE_HOACH_CHINH_SUA_UIUX.md`.

### C5. Khóa học `/teacher/courses` và Tạo/Sửa khóa `/teacher/courses/new`, `/:id`
**Lỗi / chưa ổn**
- `GV-KH-1` (P0) Trạng thái chọn tay ("Sắp mở") khiến giáo viên không giao bài được. **Đã chốt: tự chuyển theo ngày** (xem D, đợt 1).
- `GV-KH-2` (P1) Form tạo khóa dùng bong bóng báo lỗi mặc định của trình duyệt, tiếng Anh. Ngày hiện `mm/dd/yyyy`, giờ hiện `09:00 PM`.
- `GV-KH-3` (P1) Trang "Chỉnh sửa khóa học" đặt danh sách học viên trên form. Band của học viên hiện "Chưa cập nhật".
- `GV-KH-4` (P2) Danh sách khóa chỉ có một dòng, thiếu ngày khai giảng và số bài đã giao.

**Đề xuất UI/UX:**
- **Danh sách khóa:** mỗi khóa một hàng gồm mã, tên, nhãn trạng thái (tự tính), lịch, ngày khai giảng, số học viên, số bài đã giao, và các nút "Học viên", "Bài tập", "Sửa".
- **Form khóa học, 3 khối:**
  1. Thông tin (mã, tên, hình thức, band xuất phát → mục tiêu)
  2. Thời gian (ngày khai giảng, ngày kết thúc, lịch cố định hằng tuần, link Meet)
  3. Mô tả
- **Trạng thái:** chỉ để xem, kèm dòng giải thích, ví dụ "Tự chuyển sang Đang hoạt động ngày 22/12/2026".
- **Danh sách học viên:** bỏ khỏi trang sửa, đã có trang "Học viên lớp".
