> Phạm vi: **một trang**, chỉ chỉnh các mục trong file này. Sửa chung (nhóm A) thuộc `tasks/00-sua-chung.md`. Bối cảnh và quyết định đã chốt: `docs/BOI_CANH.md`.
> Nghiệm thu: xem phần D trong `KE_HOACH_CHINH_SUA_UIUX.md`.

### B11. Sổ từ vựng `/student/vocab-notebook`: **LÀM LẠI GỌN**
**Quyết định của chủ dự án (15/12/2026, chốt cuối):** Sổ từ vựng chỉ là **kho chứa từ** học viên thêm, cộng **nút Xuất ra Google Sheet**. Giữ mục "Sổ từ vựng" trên menu học viên (menu 5 mục). Các mục `HV-TV-1` đến `HV-TV-4` cũ không còn áp dụng (bỏ thẻ số liệu, "Cần ôn tập", "Đã thuộc", ô tìm, bộ lọc, cột nghĩa, ghi chú).
Mockup: `mockups/B11-so-tu-vung/`, `mockups/B09-phong-thi/` (menu bôi đen), `mockups/B17-nghe-chep/#ket-qua`.

**Yêu cầu**
- `HV-TV-5` (P1) **Menu khi bôi đen chữ** trong **phòng thi và chế độ đọc** (B09; C09 xem trước dùng chung): `Highlight` · `Note` · `Sổ từ vựng`, thêm `Bỏ highlight` khi chữ đã được tô.
  - **Highlight:** tô vàng.
  - **Note:** giống giao diện thi IELTS trên máy: chữ được tô, gạch chân đứt, có chấm nhỏ; ô note mở ngay dưới chữ để gõ ("Lưu note", "Đóng", "Xóa note"). Bấm lại chữ để xem, sửa, xóa; rê chuột thấy nội dung. Đóng khi chưa gõ gì thì bỏ note. Chế độ đọc có danh sách "Note trong bài".
  - **Sổ từ vựng:** từ tô tím và vào kho (lưu kèm bài nguồn và ngày thêm). Thông báo có "Mở sổ" và Hoàn tác. Trùng từ thì báo đã có. Thanh công cụ phòng thi hiện "Sổ từ vựng · n từ".
- `HV-TV-6` (P1) **Kết quả nghe chép (B17):** ô tích từng từ hay sai, nút "Thêm n từ vào Sổ từ vựng".
- `HV-TV-7` (P1) **Trang Sổ từ vựng = kho:** bảng Từ · Bài nguồn · Ngày thêm, mới thêm trước; nút xóa từng từ (làm ngay, toast có Hoàn tác). Khung "Google Sheet của bạn" (tên sheet, số từ, lần cập nhật cuối, nút "Mở Google Sheet"). Sổ trống chỉ hiện hướng dẫn cách thêm từ và nút mở bài đọc.
- `HV-TV-8` (P1) **Xuất:** nút "Xuất n từ ra Google Sheet" mở hộp xác nhận (vì từ bị xóa khỏi sổ). Xuất thì:
  - thêm các từ xuống cuối **một Google Sheet cố định của học viên**, cột **Từ, Bài nguồn, Ngày**;
  - **xóa các từ đó khỏi sổ**;
  - **gửi email báo sheet đã được cập nhật** mỗi lần xuất;
  - lần xuất đầu (chưa có sheet): tạo sheet, chia sẻ tới email tài khoản, gửi link qua email.

**Cần IT xác nhận:** cách tạo và chia sẻ Google Sheet (tài khoản Google của trung tâm tạo rồi chia sẻ cho email học viên, hay học viên đăng nhập Google), mẫu email thông báo, lưu note và highlight theo lượt làm bài hay theo đề.
