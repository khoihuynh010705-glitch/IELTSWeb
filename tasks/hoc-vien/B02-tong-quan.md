> Phạm vi: **một trang**, chỉ chỉnh các mục trong file này. Sửa chung (nhóm A) thuộc `tasks/00-sua-chung.md`. Bối cảnh và quyết định đã chốt: `docs/BOI_CANH.md`.
> Nghiệm thu: xem phần D trong `KE_HOACH_CHINH_SUA_UIUX.md`.

### B2. Tổng quan `/student/dashboard`
**Lỗi / chưa ổn**
- `HV-TQ-1` (P0) Lời chào hiện "Chào 1," vì tên "Demo 1" bị cắt lấy chữ cuối.
- `HV-TQ-2` (P0) Band mục tiêu ghi 6.0, còn hồ sơ ghi 7.0. Đã chốt lấy theo khóa học, xem `HV-HS-1`.
- `HV-TQ-3` (P1) Ô "Bài tập hôm nay: 0 bài" trong khi có 1 bài cần làm lại, hạn ngày mai. Học viên tưởng không có việc gì phải làm.
- `HV-TQ-4` (P1) "Bài gần nhất: 0%" đặt cạnh "Đang ở đây 5.0" dễ gây hiểu nhầm. Số 5.0 lấy từ đâu thì trang không nói.
- `HV-TQ-5` (P2) Thẻ đen "Buổi học tiếp theo" có khoảng trống lớn. Heatmap chỉ chiếm nửa trái khung, chú thích nằm lạc ở góc phải.
- `HV-TQ-6` (P2) Tên khóa "Advanced IELTS Listening & Reading" lặp lại 7 lần trên một màn hình.

**Đề xuất UI/UX:** sắp xếp lại theo câu hỏi "hôm nay tôi cần làm gì":
1. **Hàng 1: Việc cần làm** (rộng 2/3). Danh sách bài cần làm lại, sắp hết hạn, chưa mở. Mỗi dòng có tên bài, hạn kèm đếm ngược ("còn 18 giờ") và một nút chính ("Làm lại"). Bên phải (1/3): **Buổi học tiếp theo** dạng gọn: giờ, ngày, nút "Vào lớp" hoặc "Xem lịch".
2. **Hàng 2: Lộ trình band.** Một thanh tiến độ gồm các mốc Đầu vào → Hiện tại → Mục tiêu. Có dòng nguồn: "Theo khóa IR221226 · ước lượng từ 5 lượt gần nhất".
3. **Hàng 3:** 3 thẻ số liệu (Gia hạn còn lại, Điểm phạt, Thông báo chưa đọc). Bỏ thẻ "Bài tập hôm nay" vì đã có hàng 1.
4. **Chuỗi học:** heatmap trải hết chiều ngang hoặc thu gọn còn 7 ô của tuần này.
5. Tên khóa chỉ ghi một lần ở đầu khối lộ trình.
