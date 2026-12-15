> Phạm vi: **một trang**, chỉ chỉnh các mục trong file này. Sửa chung (nhóm A) thuộc `tasks/00-sua-chung.md`. Bối cảnh và quyết định đã chốt: `docs/BOI_CANH.md`.
> Nghiệm thu: xem phần D trong `KE_HOACH_CHINH_SUA_UIUX.md`.

### B8. Chi tiết đề `/student/practice/:id`
**Lỗi / chưa ổn**
- `HV-CD-1` (P2) Chỉ có một chế độ "Luyện từng phần" mà vẫn hiện nút radio. Khung chỉ rộng nửa trang.
- `HV-CD-2` (P1) "Đọc & Học từ vựng" mở cả giao diện phòng thi lồng vào cuối trang hiện tại. Phải cuộn xuống mới thấy, và có hai thanh cuộn lồng nhau.
- `HV-CD-3` (P2) Hai nút hành động nằm lệch sang bên phải, xa nội dung.

**Đề xuất UI/UX:**
- **Bố cục:** bên trái là danh sách Passage có ô chọn (số câu, thời gian). Bên phải là thẻ "Bắt đầu" với 2 lựa chọn rõ ràng: **Làm bài tính giờ** (nút chính) và **Đọc & học từ vựng (không tính giờ)** (nút phụ).
- **Chế độ đọc:** mở thành màn hình riêng giống phòng thi, không lồng vào trang.
- **Radio chế độ:** khi chỉ có một chế độ thì bỏ.
