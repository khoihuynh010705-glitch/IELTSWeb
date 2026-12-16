# Báo cáo 1. Luồng hoạt động CŨ của website (viết lại từ ảnh chụp)

Website: riseielts.com, chụp ngày 15/12/2026 trên laptop 1440×900. Báo cáo này chỉ mô tả **website đang chạy**, chưa sửa gì. Phần đề xuất nằm ở [02_LUONG_MOI.md](02_LUONG_MOI.md).

- Ảnh: thư mục `screenshots/`. Ký hiệu **[HV-xx]** = `screenshots/hoc-vien/xx…png`, **[GV-xx]** = `screenshots/giao-vien/xx…png`.
- Email trong ảnh đã được thay bằng `email@example.com`.
- Dữ liệu lúc chụp: 1 khóa (IR221226, trạng thái *Sắp mở*), 1 học viên (Demo 1), 7 phiên bản đề Reading "Huhu…" (mỗi đề 1 câu), 1 bài giao đã hết hạn.
- Cuối mỗi luồng có mục **Vấn đề**: chỗ làm người dùng chậm, rối hoặc hiểu sai.

---

## Tổng quan nhanh

| | Học viên | Giáo viên |
|---|---|---|
| Số mục menu | 11 (3 nhóm) | 8 (2 nhóm + Hồ sơ) |
| Số trang | 17 | 17 |
| Việc chính | Làm bài được giao, luyện đề, lưu từ | Tạo khóa, soạn đề, giao bài, xem kết quả, chấm dịch |
| Việc phụ | Xin gia hạn, xem điểm phạt, thông báo, góp ý, hồ sơ | Lịch dạy, gia hạn, thông báo, hồ sơ |

**Năm vấn đề lớn nhất của luồng cũ**
1. **Hai đường làm cùng một bài**: trả lời ngay trên trang chi tiết bài tập, hoặc bấm "Mở Phòng thi CBT" rồi qua thêm trang chi tiết đề mới vào phòng thi. Học viên không biết nên dùng đường nào [HV-12].
2. **Menu học viên dài (11 mục)**, nhiều trang chỉ có một bảng nhỏ (Điểm phạt, Xin gia hạn, Khóa học).
3. **Số liệu không khớp nhau**: Tổng quan ghi "Bài tập hôm nay 0" nhưng trang Bài tập có bài cần làm lại; band mục tiêu 6.0 ở Tổng quan, 7.0 ở Hồ sơ; 0 câu đúng vẫn ra "Band 5.0".
4. **Giáo viên bị chặn**: khóa ở trạng thái "Sắp mở" thì không giao được bài và Tổng quan ghi 0 khóa hoạt động.
5. **Thao tác nguy hiểm không hỏi lại**: thoát phòng thi, xuất bản đề. Ngược lại, thao tác đơn giản lại phải qua nhiều bước (bật Highlight trước khi bôi chữ, chọn Part dù đề chỉ có 1 Part).

---

# PHẦN 1. HỌC VIÊN

**Khung chung.** Menu trái 11 mục: *Học tập* (Tổng quan, Lịch học, Khóa học, Bài tập) · *Luyện thi* (Luyện thi IELTS, Sổ từ vựng) · *Tiện ích & Hồ sơ* (Xin gia hạn, Điểm phạt, Thông báo, Góp ý ẩn danh, Hồ sơ). Thanh đầu trang: logo, nhãn "Cổng Học viên", ô "Tìm nhanh Ctrl K", đồng hồ, nút chế độ tối, chuông, tên, "Đăng xuất".

## L1. Đăng nhập
1. Mở `/login`: ô email, ô mật khẩu (nút "Hiện"), nút "Đăng nhập" [HV-00-login].
2. Bấm khi để trống thì báo lỗi [HV-00b-login-empty-submit].
3. Đúng thì vào `/student/dashboard`.

**Vấn đề:** không có "Quên mật khẩu?"; gõ `/student` hoặc `/teacher` ra trang 404.

## L2. Tổng quan
1. `/student/dashboard` [HV-01-dashboard], từ trên xuống: lời chào và nút "Bắt đầu luyện thi" · khối "Lộ trình đến band 6.0" (4 mốc, % tiến độ) · khối "Buổi học tiếp theo" · 4 thẻ số (Bài tập hôm nay, Hạn mức gia hạn, Điểm phạt, Thông báo chưa đọc) · bảng chuỗi học 7×14 ô.

**Vấn đề:** "Bài tập hôm nay: 0 bài" trong khi vẫn còn bài cần làm lại; lộ trình band không có dữ liệu thật; trang dài, việc cần làm ngay không nằm trên cùng.

## L3. Làm bài tập được giao
1. Menu → **Bài tập** `/student/assignments` [HV-04-assignments]: 7 tab lọc (Tất cả, Hôm nay, Đang mở, Sắp mở, Đã đạt, Cần làm lại, Quá hạn). Mỗi bài một thẻ: loại, trạng thái, khóa, số lần làm, điểm cao nhất (yêu cầu ≥ 70%), ngày giao, giờ mở, hạn; nút "Làm lại bài" và "Xin gia hạn".
2. Bấm bài → **Chi tiết bài tập** `/student/assignments/:id` [HV-12-assignment-detail]: trạng thái, hạn, điểm cao nhất, nút "Mở Phòng thi CBT" kèm câu giải thích kỹ thuật, **khu làm bài ngay trên trang** (đoạn văn + câu hỏi + "Nộp bài"), bảng "Lịch sử các lần nộp".
3. Nếu bấm "Mở Phòng thi CBT" → sang trang chi tiết đề (L4 bước 4) → bấm tiếp "Bắt đầu luyện Part đã chọn" → vào phòng thi (L4b).
4. Nộp → trang kết quả (L5).

**Vấn đề:** hai cách làm bài; 3 lần bấm mới vào phòng thi; 7 tab cho vài bài; chữ kỹ thuật ("mã định danh giao dịch chống trùng lặp") hiện cho học viên; tên bài có "(v3) (v5)".

## L4. Luyện thi tự do
1. Menu → **Luyện thi IELTS** `/student/practice` [HV-05-practice]: tab kỹ năng (Tất cả, Reading, Listening, Vocabulary, Grammar), ô tìm, lọc chế độ, lọc trình độ; thẻ đề có nút "Chọn chế độ & Làm bài"; cuối trang "Lượt thi gần đây".
2. Bấm thẻ → **Chi tiết đề** `/student/practice/:id` [HV-13-practice-detail], [HV-14-practice-detail-part]: chọn Part bằng radio (kể cả khi chỉ có 1 Part), hai nút "Đọc & Học từ vựng (Không tính giờ)" và "Bắt đầu luyện Part đã chọn".

**Vấn đề:** tab Vocabulary và Grammar không có đề; phải qua trang trung gian dù đề chỉ có một phần.

## L4b. Phòng thi `/student/exam/:id`
Màn riêng, không có menu. **Mỗi lần vào là tạo một lượt mới**, đồng hồ chạy ngay.
1. Màn đầu [HV-40-exam-room-initial]: "Thoát phòng thi", tên đề, "Tự động lưu", tiến độ, đồng hồ, chế độ tối, "Nộp bài"; thanh công cụ (tab Passage, Highlight, Chữ lớn hơn, chia khung 45/55 · 50/50 · 60/40); bài đọc bên trái, câu hỏi bên phải; thanh số câu ở dưới.
2. Highlight: phải bấm nút bật trước [HV-41-highlight-on], rồi bôi chữ mới tô vàng [HV-42-select-text-highlight].
3. Chữ lớn hơn [HV-43-font-larger]; chia khung [HV-44-split-45-55], [HV-45-split-60-40].
4. Trả lời: tự lưu, tiến độ cập nhật [HV-46-answer-selected]. Gắn cờ câu [HV-47-flag-question]. Chế độ tối [HV-48-exam-dark].
5. "Nộp bài" → hộp xác nhận (đã trả lời / bỏ trống / gắn cờ) [HV-49-submit-dialog] → máy chủ chấm → trang kết quả.
6. "Thoát phòng thi" → thoát ngay, **không hỏi** [HV-50-exit-no-confirm]; lượt làm vẫn treo ở trạng thái đang làm.
7. **Chế độ Đọc & Học từ vựng** (không tính giờ): mở lồng trong trang chi tiết đề [HV-51-reading-mode]; bôi chữ thì hiện nút "Lưu vào sổ từ" [HV-52-reading-select-word].

**Vấn đề:** thoát không hỏi; nhãn lặp "NOT_GIVEN NOT GIVEN"; Highlight phải bật trước; chế độ đọc có hai thanh cuộn; vào từ bài tập thì đồng hồ có lúc chỉ còn 04:56 (chưa rõ lý do).

## L5. Kết quả `/student/exam/:id/result`
[HV-15-result-1], [HV-16-result-2]: nút quay lại, "Làm lại đề này", dòng kết luận ("CHƯA ĐẠT (< 70%)"), 4 thẻ (điểm %, band quy đổi, thời gian làm, giờ nộp), bảng theo Passage, khối "Luyện dịch Reading nâng cao" (khóa nếu < 70%), khối "Đáp án & Giải thích" (khóa nếu < 70%).

**Vấn đề:** 0% vẫn ra Band 5.0; giờ lệch giờ Việt Nam; band quy đổi cho đề 1 Part không có nghĩa.

## L6. Xin gia hạn `/student/extensions`
[HV-07-extensions]: 3 thẻ (đã dùng 1/3, còn 2, 1 bài đủ điều kiện) → form: chọn bài, chọn hạn mới (ô ngày giờ kiểu Mỹ, tối đa +7 ngày), lý do (≥ 10 ký tự) → gửi. Gửi trống báo lỗi [HV-24-extensions-empty-submit]. Hệ thống tự duyệt, đổi hạn, báo giáo viên, hoàn tác điểm phạt nếu có. Dưới form: lịch sử gia hạn.

**Vấn đề:** trang riêng cho một form; ngày giờ kiểu Mỹ (AM/PM); phải chọn bài và chọn ngày dù thường chỉ cần thêm một ngày.

## L7. Điểm phạt và Thông báo
- **Điểm phạt** `/student/penalties` [HV-08-penalties]: 3 thẻ số, bảng lịch sử; lý do bằng tiếng Anh kèm mã ID.
- **Thông báo** `/student/notifications` [HV-09-notifications]: tab Tất cả / Chưa đọc / Đã đọc; ngày hiện dạng máy `2026-12-13T06:00:00+07:00`.

## L8. Sổ từ vựng `/student/vocab-notebook`
[HV-06-vocab]: nút "Thêm từ mới", 3 thẻ số, tab, ô tìm, bảng 7 cột (từ, nghĩa, câu ngữ cảnh, ghi chú, bài nguồn, trạng thái, thao tác).

**Vấn đề:** bảng nhiều cột học viên ít khi điền; không có cách đưa từ ra ngoài để ôn.

## L9. Lịch học và Khóa học
- **Lịch học** `/student/calendar` [HV-02-calendar]: lịch tuần/tháng, danh sách buổi trong tuần.
- **Khóa học** `/student/courses` [HV-03-courses]: 4 tab, một thẻ khóa với nút "Xem lịch học".

**Vấn đề:** trang Khóa học chỉ có một thẻ và lại dẫn về Lịch học.

## L10. Góp ý, Hồ sơ, tiện ích
- **Góp ý ẩn danh** [HV-10-feedback], gửi trống [HV-25-feedback-empty-submit].
- **Hồ sơ** [HV-11-profile]: thông tin, sửa tên và SĐT, đổi mật khẩu. Band mục tiêu (7.0) khác Tổng quan (6.0).
- **Ctrl K** [HV-20-cmdk] chỉ tìm được tên trang. **Chế độ tối** [HV-27-dark-mode]. **Thu gọn menu** [HV-23-menu-collapsed]. **Đăng xuất** có hỏi lại [HV-26-logout-confirm].

---

# PHẦN 2. GIÁO VIÊN

**Khung chung.** Menu: *Lớp học & Lịch dạy* (Tổng quan, Lịch dạy, Học viên, Khóa học) · *Đề thi & Bài tập* (Kho đề thi, Giao bài tập, Chấm bài dịch) · Hồ sơ. Trang Gia hạn không có trong menu. Ctrl K và thu gọn menu giống học viên [GV-34-cmdk], [GV-35-menu-collapsed].

## M1. Tổng quan `/teacher/dashboard`
[GV-01-dashboard]: nút "Soạn đề mới", "Giao bài tập"; 3 thẻ (Khóa học hoạt động **0**, Thông báo chưa đọc, Lượt nộp quá hạn); "Buổi học sắp diễn ra (0)"; "Bài tập đã giao gần đây (0)".

**Vấn đề:** hiện 0 dù có khóa và bài giao (vì khóa "Sắp mở"); không cho biết hôm nay cần làm gì.

## M2. Khóa học và ghi danh
1. **Khóa học** `/teacher/courses` [GV-04-courses]: 5 tab trạng thái, thẻ khóa có "Chỉnh sửa khóa học", "Quản lý học viên".
2. **Tạo khóa** `/teacher/courses/new` [GV-05-courses-new]: mã, hình thức (Nhóm / 1:1), tên, band đầu, band mục tiêu, trạng thái (chọn tay), giáo viên, ngày khai giảng, ngày kết thúc, lịch cố định hằng tuần.
3. **Sửa khóa** `/teacher/courses/:id` [GV-16-course-edit]: danh sách học viên nằm trên, form khóa nằm dưới.
4. **Học viên của lớp** `/teacher/courses/:id/students` [GV-17-course-students]: chọn học viên → "Thêm vào lớp"; bảng có nút "Rút khỏi lớp".

**Vấn đề:** trạng thái khóa chọn tay nên dễ kẹt "Sắp mở"; trang sửa khóa và trang học viên lớp trùng nội dung.

## M3. Lịch dạy `/teacher/calendar`
[GV-02-calendar], [GV-31-calendar-month]: lịch tuần/tháng, lọc khóa, nút "Lên lịch buổi học" → hộp thoại (khóa, hình thức, tiêu đề, ngày, giờ bắt đầu, giờ kết thúc kiểu AM/PM, link Meet, ghi chú) [GV-30-schedule-dialog].

**Vấn đề:** giờ kiểu AM/PM; lịch tách rời khỏi khóa học.

## M4. Kho đề
1. **Kho đề** `/teacher/question-bank` [GV-06-question-bank]: mỗi **phiên bản** là một dòng (v7, v6 ×2, v5…), nút Xem / Sửa / Xuất bản hoặc "Bản v8".
2. **Tạo đề** [GV-07-question-new]: thông tin chung, danh sách Passage (trình soạn TinyMCE), từ vựng, bài dịch mẫu, nhóm câu hỏi và đáp án. Báo "Chưa lưu thay đổi" khi chưa nhập gì.
3. **Xem trước** [GV-19-exam-preview]: giao diện học viên.
4. **Sửa đề đã xuất bản** [GV-20-exam-edit]: cảnh báo tăng phiên bản, nút "Tạo phiên bản nháp mới (v8)".
5. **Xuất bản**: không hỏi lại, không có "Gỡ xuất bản".
6. **Ghép Full Test** [GV-08-fulltest]: chọn Passage nguồn (7 dòng cùng tên "Passage 1") đưa sang cột phải.

**Vấn đề:** danh sách lặp theo phiên bản, khó tìm đề; Full Test là một trang riêng khó dùng; không gỡ được đề đã xuất bản.

## M5. Giao bài
1. **Giao bài tập** `/teacher/assignments/new` [GV-10-assignments-new]: chọn khóa (nhiều lớp), chọn đề (danh sách phiên bản), tiêu đề tự gõ, ngày giao; tóm tắt "Mở 06:00 · Hạn 06:00 hôm sau (24 giờ)".
2. **Hiện trạng chặn việc:** "Chưa có khóa học nào đang hoạt động" vì khóa "Sắp mở", không giao được.
3. **Bài đã giao** `/teacher/assignments` [GV-09-assignments]: bảng bài, nút "Xem kết quả".

**Vấn đề:** chỉ giao được đề thi, chưa có loại bài nghe chép; không biết ngày nào chưa giao bài.

## M6. Kết quả và học viên
1. **Kết quả một bài** [GV-15-assignment-results]: bảng theo học viên (tiến độ, số lần nộp, điểm cao nhất, hạn, bài dịch, phạt). Không xem được bài làm từng lượt.
2. **Học viên** `/teacher/students` [GV-03-students] → **Chi tiết học viên** [GV-18-student-detail]: tổng điểm phạt, thời gian học, lịch sử điểm phạt (lý do tiếng Anh, cột bài liên quan trống).

## M7. Chấm bài dịch `/teacher/translations`
[GV-11-translations]: hai lớp tab lồng nhau ("Theo Bài tập khóa học" / "Theo Passage IELTS v2", rồi "Chờ chấm / Tất cả"). Đang trống vì bài dịch chỉ mở khi học viên đạt ≥ 70%. Chưa thử được luồng chấm.

## M8. Thông báo, Gia hạn, Hồ sơ
- **Thông báo** [GV-13-notifications]: thẻ "Học viên gia hạn", thẻ "Nhắc lịch giao bài" lặp nhiều ngày.
- **Gia hạn** [GV-12-extensions]: chỉ xem, hệ thống đã tự duyệt.
- **Hồ sơ** [GV-14-profile]: thông tin, đổi email (cần mật khẩu), đổi mật khẩu.

---

## Chưa quét được (để khỏi hiểu nhầm)
- Phòng thi khi vào từ bài tập (đồng hồ khác luyện tự do).
- Các thao tác ghi dữ liệu thật: gửi gia hạn, tạo khóa, lên lịch, giao bài, xuất bản đề, ghi danh và rút học viên.
- Đáp án mở khóa, luyện dịch và luồng chấm dịch (cần một lượt đạt ≥ 70%).
