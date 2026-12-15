> Phạm vi: **một trang**, chỉ chỉnh các mục trong file này. Sửa chung (nhóm A) thuộc `tasks/00-sua-chung.md`. Bối cảnh và quyết định đã chốt: `docs/BOI_CANH.md`.
> Nghiệm thu: xem phần D trong `KE_HOACH_CHINH_SUA_UIUX.md`.

### B13. Điểm phạt `/student/penalties`
**Lỗi / chưa ổn**
- `HV-DP-1` (P0) Câu tiếng Anh kèm mã ID: "Automatic penalty reversal upon auto-approved extension request #6b20b292eec531b98e80d1f0".
- `HV-DP-2` (P1) Hai dòng cùng "+1" nhưng tổng điểm là 0. Học viên không hiểu dòng thứ hai là dòng gỡ điểm. Có dòng ghi "Hoàn tác bởi: Demo 1", như thể học viên tự gỡ điểm phạt cho mình.
- `HV-DP-3` (P2) Tên trang "Sổ điểm phạt & Kỷ luật" và cột "Lý do & Dấu vết kiểm toán" nặng nề.

**Đề xuất UI/UX:** đổi tên trang thành "Điểm phạt". Mỗi lần phạt là một hàng: bài tập, lý do ("Trễ hạn 06:00 13/12"), điểm. Nếu đã gỡ thì gạch ngang số điểm và thêm dòng phụ "Đã gỡ 10:22 15/12 vì bài được gia hạn". Bản ghi gỡ điểm không thành một hàng riêng. Không hiện mã ID.
