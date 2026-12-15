> Phạm vi: **một trang**, chỉ chỉnh các mục trong file này. Sửa chung (nhóm A) thuộc `tasks/00-sua-chung.md`. Bối cảnh và quyết định đã chốt: `docs/BOI_CANH.md`.
> Nghiệm thu: xem phần D trong `KE_HOACH_CHINH_SUA_UIUX.md`.

### C8. Tạo/Sửa đề `/teacher/question-bank/new`, `/:id/edit`
**Lỗi / chưa ổn**
- `GV-SD-1` (P0) Bấm xuất bản khi chưa nhập tiêu đề: trang báo "Không thể kết nối đến máy chủ", sai nguyên nhân.
- `GV-SD-2` (P0) Câu True/False/Not Given mà ô "Đáp án đúng" là chữ gõ tự do. Đề vẫn xuất bản được với đáp án "sdfsfd", nên không lựa chọn nào được chấm đúng. Ô "Biến thể chấp nhận" cũng hiện ra dù không cần cho dạng câu này.
- `GV-SD-3` (P1) Form mới mở, chưa nhập gì đã hiện "Chưa lưu thay đổi", và rời trang thì trình duyệt hỏi "rời trang?".
- `GV-SD-5` (P0) Trên đề đã xuất bản, nút "Lưu bản nháp" không chuyển đề về nháp. Nó lưu thẳng thành phiên bản mới (v6 → v7), đề vẫn hiển thị với học viên. Nên đổi nhãn đúng với việc nút làm. Nếu muốn có bản nháp riêng thì phải tạo bản nháp mới, không đụng tới bản đang xuất bản.
- `GV-SD-4` (P2) Chữ máy và tiếng Anh: "TARGET_65 · Part", "PUBLISHED · v6", "Hỗ trợ định dạng TinyMCE & Paragraph", "Press Alt+0 for help". Câu "Mọi chỉnh sửa được lưu sẽ tăng phiên bản trực tiếp" khó hiểu.

**Đề xuất UI/UX:**
- **Ô đáp án theo dạng câu:** True/False/Not Given → chọn 1 trong 3; Multiple choice → chọn A–D; điền từ → chữ tự do kèm ô biến thể chấp nhận.
- **Trước khi xuất bản:** chạy bước "Kiểm tra đề" và liệt kê vấn đề (câu chưa có đáp án, passage trống…), bấm vào từng mục để nhảy tới chỗ cần sửa.
- **Thông báo chưa lưu:** chỉ hiện khi đã có thay đổi.
- **Thanh dưới cùng:** "Lưu nháp" · "Xem trước" · "Xuất bản".
- **Thanh mục lục bên trái:** Thông tin → Passage 1 → Nhóm câu 1 …, để di chuyển nhanh trong form dài.
