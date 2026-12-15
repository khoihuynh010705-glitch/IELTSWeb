> Phạm vi: **một trang**, chỉ chỉnh các mục trong file này. Sửa chung (nhóm A) thuộc `tasks/00-sua-chung.md`. Bối cảnh và quyết định đã chốt: `docs/BOI_CANH.md`.
> Nghiệm thu: xem phần D trong `KE_HOACH_CHINH_SUA_UIUX.md`.

### B10. Kết quả thi `/student/exam/:id/result`
**Lỗi / chưa ổn**
- `HV-KQ-1` (P0) Đúng 0/1 câu (0%) mà vẫn hiện "Band quy đổi tham khảo 5.0".
- `HV-KQ-2` (P0) "Nộp lúc 08:46" là giờ UTC.
- `HV-KQ-3` (P2) Nhãn chữ in hoa giãn cách ("KẾT LUẬN ĐẠT NGƯỠNG") khác kiểu với các trang còn lại. Vòng tròn biểu đồ rỗng khi 0%.
- `HV-KQ-4` (P1) Khi chưa đạt, trang không có bước tiếp theo nào ngoài "Làm lại đề này".

**Đề xuất UI/UX:**
- **Đầu trang:** một dòng kết luận lớn, ví dụ "Chưa đạt · 0/1 câu đúng · cần ≥ 70%", ngay dưới là hai nút: "Làm lại" (chính) và "Về bài tập" (phụ).
- **Band:** chỉ hiện khi đề đủ dài để quy đổi (ví dụ Full Test hoặc ≥ 13 câu). Nếu không thì ghi "Chưa đủ câu để quy đổi band".
- **Thời gian:** ghi "Làm trong 1 phút 07 giây · nộp lúc 15:46 15/12/2026".
- **Đáp án bị khóa:** giữ khung khóa, ghi cụ thể "Còn thiếu 1 câu đúng để mở đáp án".
