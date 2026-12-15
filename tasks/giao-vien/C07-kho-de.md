> Phạm vi: **một trang**, chỉ chỉnh các mục trong file này. Sửa chung (nhóm A) thuộc `tasks/00-sua-chung.md`. Bối cảnh và quyết định đã chốt: `docs/BOI_CANH.md`.
> Nghiệm thu: xem phần D trong `KE_HOACH_CHINH_SUA_UIUX.md`.

### C7. Kho đề `/teacher/question-bank`
**Lỗi / chưa ổn**
- `GV-KD-1` (P1) Mỗi phiên bản là một dòng riêng. Tên đề bị cộng dồn hậu tố "(v3) (v5) (v6)". Có 3 bản nháp trùng tên. Nhãn "Reading v6" trộn kỹ năng với phiên bản.
- `GV-KD-2` (P1) Nút "Bản v6", "Bản v7" không cho biết bấm vào sẽ làm gì (tạo phiên bản nháp mới).
- `GV-KD-3` (P0) "Xuất bản" có hiệu lực ngay, không xác nhận, không hoàn tác.
- `GV-KD-4` (P2) Mỗi dòng có tới 4 nút. Nút xóa màu đỏ chỉ có biểu tượng.
- `GV-KD-5` (P0) Không có cách gỡ xuất bản. Đề đã xuất bản chỉ có thể bị xóa hẳn. Cần thêm "Gỡ xuất bản" (ẩn với học viên, giữ nguyên lượt làm cũ).

**Đề xuất UI/UX:**
- **Mỗi đề một dòng:** tên gốc, kỹ năng, trạng thái của phiên bản mới nhất, "v6 · sửa 15/12".
- **Phiên bản cũ:** mở ra xem trong mục "Lịch sử phiên bản".
- **Hành động:** nút chính "Sửa". Menu "⋯" chứa Xem trước · Tạo bản nháp mới · Xuất bản · Xóa.
- **Đặt tên:** không tự thêm "(vN)" vào tên đề.
- **Xuất bản:** hỏi xác nhận, nói rõ ai sẽ thấy đề, ví dụ "Học viên sẽ thấy đề này trong Thư viện luyện thi".
