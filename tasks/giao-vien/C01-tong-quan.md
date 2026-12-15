> Phạm vi: **một trang**, chỉ chỉnh các mục trong file này. Sửa chung (nhóm A) thuộc `tasks/00-sua-chung.md`. Bối cảnh và quyết định đã chốt: `docs/BOI_CANH.md`.
> Nghiệm thu: xem phần D trong `KE_HOACH_CHINH_SUA_UIUX.md`.

### C1. Tổng quan `/teacher/dashboard`
**Lỗi / chưa ổn**
- `GV-TQ-1` (P0) "Khóa học hoạt động 0" và "Bài tập đã giao gần đây (0)", trong khi khóa IR221226 đã có học viên và bài giao.
- `GV-TQ-2` (P0) "Buổi học sắp diễn ra (0)", trong khi lịch tháng có buổi 22/12, 25/12, 29/12.
- `GV-TQ-3` (P1) Trang quá ít thông tin, gần như trống cả màn hình.

**Đề xuất UI/UX:**
1. **Hàng 1: Cần chú ý.** Đếm số và bấm vào được: học viên chưa nộp bài sắp hết hạn, học viên dưới ngưỡng 70%, bản dịch chờ chấm, yêu cầu gia hạn mới, khóa chờ duyệt.
2. **Hàng 2:** "Buổi dạy tiếp theo" kèm nút mở link Meet, và "Bài giao gần đây" kèm tỉ lệ đã nộp và đã đạt.
3. **Hàng 3:** 3 thẻ số liệu (Khóa học, Học viên, Đề đã xuất bản).

Mọi số đếm dùng chung quy tắc trạng thái khóa đã chốt (tự chuyển theo ngày).
