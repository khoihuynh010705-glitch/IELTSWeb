> Phạm vi: **một trang**, chỉ chỉnh các mục trong file này. Sửa chung (nhóm A) thuộc `tasks/00-sua-chung.md`. Bối cảnh và quyết định đã chốt: `docs/BOI_CANH.md`.
> Nghiệm thu: xem phần D trong `KE_HOACH_CHINH_SUA_UIUX.md`.

### B6. Chi tiết bài tập `/student/assignments/:id`
**Lỗi / chưa ổn**
- `HV-CB-1` (P1) Có hai cách làm cùng một bài: trả lời ngay trên trang và nút "Mở Phòng thi CBT". Nút "Mở Phòng thi CBT" lại dẫn sang trang của thư viện luyện thi: menu bên trái nhảy sang "Luyện thi", nút quay lại ghi "Thư viện đề", trang không cho biết đây là bài tập có hạn nộp, và phải bấm thêm "Bắt đầu luyện Part đã chọn".
- `HV-CB-2` (P1) Chữ kỹ thuật: "Phòng thi IELTS v2", "đồng hồ server", "15 dạng câu hỏi", "mã định danh giao dịch chống trùng lặp", "Chưa có bản nháp cục bộ".
- `HV-CB-3` (P2) "Đạt ≥ 70% để mở đáp án" lặp 2 lần.
- `HV-CB-4` (P1) Lịch sử 6 lần nộp chỉ có giờ và %, không mở ra xem được mình sai câu nào.

**Đề xuất UI/UX:**
- **Đầu trang:** tên bài, trạng thái, hạn kèm đếm ngược, điểm tốt nhất, số lượt.
- **Một nút chính:** "Làm bài (lượt 7)", mở thẳng phòng thi. Phòng thi hiện tên bài tập và hạn nộp, nút thoát quay về trang chi tiết bài tập.
- **Bỏ** phần trả lời ngay trên trang.
- **Ngưỡng 70%:** ghi một lần dưới điểm: "Cần ≥ 70% để mở đáp án và phần dịch".
- **Lịch sử nộp:** mỗi dòng có link "Xem bài làm" tới trang kết quả của lượt đó.
