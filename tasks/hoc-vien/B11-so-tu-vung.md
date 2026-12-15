> Phạm vi: **một trang**, chỉ chỉnh các mục trong file này. Sửa chung (nhóm A) thuộc `tasks/00-sua-chung.md`. Bối cảnh và quyết định đã chốt: `docs/BOI_CANH.md`.
> Nghiệm thu: xem phần D trong `KE_HOACH_CHINH_SUA_UIUX.md`.

### B11. Sổ từ vựng `/student/vocab-notebook`: **BỎ TRANG**
**Quyết định của chủ dự án (15/12/2026):** bỏ trang Sổ từ vựng và mục "Sổ từ vựng" trên menu học viên (menu còn 4 mục: Tổng quan, Bài tập, Luyện thi, Lịch học). Lý do: tính năng chỉ cần học viên tích chọn từ, rồi bấm xuất để gửi các từ đó qua email của học viên. Các mục `HV-TV-1` đến `HV-TV-4` cũ không còn áp dụng. Trang `/student/vocab-notebook` chuyển hướng về Tổng quan.
Mockup: `mockups/B09-phong-thi/#doc` (chọn từ trong chế độ đọc), `mockups/B17-nghe-chep/#ket-qua` (tích từ ở kết quả).

**Tính năng thay thế: chọn từ rồi xuất qua email**
- `HV-TV-5` (P2) **Chọn từ:**
  - Ở chế độ đọc (B09): bôi đen một từ trong bài, bấm "Chọn từ này". Từ được tô màu và thêm vào danh sách "Từ đã chọn" ở khung bên phải. Chỉ có ở chế độ đọc, không có trong phòng thi tính giờ.
  - Ở kết quả nghe chép (B17): mỗi từ trong bảng "Từ bạn hay chép sai" có ô tích.
  - Chọn trùng từ đã có thì báo "đã có trong danh sách". Mỗi lần chọn có thông báo kèm Hoàn tác.
- `HV-TV-6` (P2) **Danh sách "Từ đã chọn":** chỉ hiện từ (không nghĩa, không ngữ cảnh), có số đếm, nút bỏ từng từ và "Bỏ chọn hết". Danh sách được lưu lại giữa các lần mở bài cho tới khi xuất.
- `HV-TV-7` (P2) **Xuất qua email:** nút "Xuất n từ qua email" gửi email tới địa chỉ tài khoản học viên. **Email chỉ gồm danh sách các từ đã chọn.** Gửi xong có thông báo, danh sách được làm trống. Chưa chọn từ nào thì nút bị khóa và ghi rõ cần chọn từ.

**Cần IT xác nhận:** dịch vụ gửi email, tiêu đề và mẫu email (chỉ liệt kê từ), giới hạn số lần gửi để tránh gửi lặp.
