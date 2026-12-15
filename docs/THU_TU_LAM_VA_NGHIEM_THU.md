## D. Thứ tự làm

### Đợt 1 — P0: sai dữ liệu, chặn việc
A-1, A-2, `HV-TQ-1`, `HV-TQ-2`/`HV-HS-1`, `HV-PT-1`, `HV-KQ-1`, `HV-DP-1`/`GV-CH-1`, `GV-TQ-1`, `GV-TQ-2`, `GV-KH-1`/`GV-GB-1`, `GV-KD-3`, `GV-KD-5`, `GV-SD-1`, `GV-SD-2`, `GV-SD-5`, `GV-BG-1`, A-16 (/teacher 404).

**Đã chốt**
- **Band mục tiêu lấy theo khóa học.** Band đầu vào và band mục tiêu lấy từ khóa đang học. Nếu học viên học nhiều khóa thì lấy khóa đang học có ngày khai giảng gần nhất, ghi tên khóa cạnh con số. Ô band trong hồ sơ học viên chỉ để xem. Thẻ đề đổi thành "Độ khó: band x".
- **Trạng thái khóa tự chuyển theo ngày (giờ Việt Nam):**
  - **Chờ phê duyệt:** cho đến khi quản trị viên duyệt, bước này vẫn làm tay.
  - **Sắp khai giảng:** đã duyệt, chưa tới ngày khai giảng.
  - **Đang hoạt động:** từ 00:00 ngày khai giảng đến hết ngày kết thúc, hoặc mãi mãi nếu không có ngày kết thúc.
  - **Đã kết thúc:** sau ngày kết thúc.

  Trang Giao bài cho chọn cả "Sắp khai giảng" và "Đang hoạt động". Ngày giao sớm hơn ngày khai giảng thì chỉ cảnh báo, không chặn.

**Tiêu chí nghiệm thu**
1. Mọi giờ trên phòng thi, trang kết quả và thông báo khớp giờ Việt Nam (đồng hồ trên đầu trang). Không còn chuỗi kiểu `T06:00:00+07:00` hay mã ID 24 ký tự nào trên giao diện.
2. Nộp bài đúng 0 câu thì trang kết quả không hiện band 5.0.
3. Khi giáo viên đổi band mục tiêu của khóa từ 6 sang 6.5, Tổng quan HV, Hồ sơ HV và trang học viên của GV đều hiện 6.5, kèm tên khóa.
4. Khóa đã duyệt, khai giảng 22/12/2026, không có ngày kết thúc: ngày 21/12 hiện "Sắp khai giảng", từ 00:00 ngày 22/12 hiện "Đang hoạt động", không cần ai bấm gì. Ở cả hai trạng thái, giáo viên đều chọn được khóa này ở trang Giao bài, và tổng quan giáo viên đếm khóa là 1, buổi sắp tới là 3.
5. Câu True/False/Not Given chỉ chọn được đáp án TRUE, FALSE hoặc NOT GIVEN. Đề có câu chưa có đáp án thì không xuất bản được, và màn hình chỉ ra câu đó.
6. Bấm "Xuất bản" thì có bước xác nhận hoặc nút hoàn tác.
7. Vào `/teacher` hay `/student` khi đã đăng nhập đều tới đúng trang tổng quan.
8. Phòng thi hiện "NOT GIVEN", không còn "NOT_GIVEN".

### Đợt 2 — P1: rõ ràng, dễ dùng
A-3 đến A-8, cùng các mục P1 trong phần B và C. Nên làm theo cụm trang:
1. **Luồng làm bài của học viên:** `HV-BT`, `HV-CB`, `HV-CD`, `HV-PT`, `HV-KQ`, `HV-LT`. Đây là việc học viên làm nhiều nhất.
2. **Tổng quan hai vai:** `HV-TQ-3`, `HV-TQ-4`, `GV-TQ-3`.
3. **Kho đề và soạn đề:** `GV-KD`, `GV-SD`, `GV-FT`.
4. **Thông báo, gia hạn, điểm phạt:** `HV-TB`, `HV-GH`, `HV-DP`, `GV-TB`, `GV-GH`.

**Tiêu chí nghiệm thu, ví dụ**
- Từ Tổng quan, học viên vào làm lại một bài cần làm lại chỉ với 2 lần bấm.
- Mọi form: để trống rồi bấm gửi thì con trỏ nhảy tới ô lỗi đầu tiên, lỗi hiện ngay dưới ô.
- Chỉ dùng bàn phím vẫn làm xong và nộp được một bài trong phòng thi.
- Trình đọc màn hình đọc được trạng thái của từng câu ("Câu 1, đã trả lời, đã gắn cờ"; hiện đã có, cần giữ).

### Đợt 3 — P2: nhất quán, đánh bóng
A-9 đến A-18 và các mục P2 còn lại. Chạy lại `/ui-ux-behaves:copy-check` sau khi sửa chữ.

---
