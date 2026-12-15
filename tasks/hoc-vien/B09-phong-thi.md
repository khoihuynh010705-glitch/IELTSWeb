> Phạm vi: **một trang**, chỉ chỉnh các mục trong file này. Sửa chung (nhóm A) thuộc `tasks/00-sua-chung.md`. Bối cảnh và quyết định đã chốt: `docs/BOI_CANH.md`.
> Nghiệm thu: xem phần D trong `KE_HOACH_CHINH_SUA_UIUX.md`.

### B9. Phòng thi `/student/exam/:id`
**Lỗi / chưa ổn**
- `HV-PT-1` (P0) Đáp án hiện "NOT_GIVEN NOT GIVEN": mã hệ thống lẫn vào nhãn, và không cùng kiểu chữ với TRUE/FALSE.
- `HV-PT-2` (P0) "Đã lưu lúc 08:45:18" là giờ UTC. Xem A-1.
- `HV-PT-3` (P1) Khi vào từ bài tập, bộ đếm giờ chỉ còn 04:56 thay vì 20:00 mà không có lời giải thích nào.
- `HV-PT-4` (P1) Phòng thi không cho biết đang làm bài tập hay luyện tự do, cũng không hiện hạn nộp.
- `HV-PT-5` (P1) Bôi đen chữ khi bật Highlight không thấy được tô màu. "Chữ lớn hơn" đổi tên nút nhưng cỡ chữ bài đọc trông không đổi. Cần kiểm tra bằng tay.
- `HV-PT-6` (P2) Chữ tiến độ "0/1 câu (0%)" bị xuống 3 dòng ở thanh trên cùng.
- `HV-PT-7` (P2) Hướng dẫn chung chung "Complete the items below." thay vì hướng dẫn thật của nhóm câu.
- `HV-PT-8` (P2) Thanh dưới cùng chỉ có "P1" và một ô số "1". Câu đã gắn cờ chỉ có một chấm cam rất nhỏ.

**Đề xuất UI/UX:**
- **Thanh trên cùng, trái sang phải:** Thoát · tên đề kèm nhãn "Bài tập · hạn 10:23 16/12" hoặc "Luyện tự do" · khoảng trống · trạng thái lưu · đồng hồ (rê chuột ra giải thích, ví dụ "Thời gian còn lại của lượt đang làm dở") · Nộp bài.
- **Tiến độ:** viết một dòng "1/1 câu". Thanh màu chỉ dùng làm phụ.
- **Highlight:** bôi đen chữ thì hiện menu nhỏ ngay tại chỗ: "Tô màu · Lưu vào sổ từ · Bỏ tô". Không cần bật công tắc trước.
- **Thanh câu hỏi dưới cùng:** ô câu đã trả lời tô đầy, câu gắn cờ có biểu tượng cờ, có chú thích màu. Rê chuột vào thì hiện "Câu 1 · đã trả lời · đã gắn cờ".

## Bổ sung từ lần chụp 15/12/2026 (xem `docs/LUONG_HOAT_DONG.md`, mục L4b)
- **Highlight hoạt động:** phải bấm nút Highlight để bật rồi mới bôi đen (nút đổi sang màu vàng, thêm nút "Xóa highlight"). Vấn đề là không ai biết phải bật trước (khớp `HV-PT-*` về công tắc Highlight). "Chữ lớn hơn" cũng hoạt động và đổi nhãn thành "Cỡ chữ chuẩn".
- **Đồng hồ:** vào từ luyện tự do hiện đủ 19:58 cho đề 20 phút. Trường hợp 04:56 chỉ thấy khi vào từ bài tập; cần xác nhận nguyên nhân với IT.
- **Thoát phòng thi không hỏi xác nhận** và để lại lượt làm dở.
- **Nhãn đáp án lặp "NOT_GIVEN NOT GIVEN"** vẫn còn; chữ "0/1 câu (0%)" ở thanh trên bị xuống 3 dòng.
- Ảnh: `screenshots/hoc-vien/40-…52-*.png`.
