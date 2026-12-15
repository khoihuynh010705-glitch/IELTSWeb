# Luồng hoạt động của website (quét ngày 15/12/2026, laptop 1440×900)

Tài liệu mô tả **website đang chạy hiện nay (chưa sửa gì)**, theo từng bước người dùng làm, kèm ảnh chụp. Dùng để phiên làm việc sau hiểu website hoạt động thế nào trước khi sửa.

- Ảnh: `screenshots/hoc-vien/` và `screenshots/giao-vien/` (viết tắt **[HV-xx]** và **[GV-xx]** dưới đây là tên file ảnh). Ảnh chụp toàn trang; trang dài thì ảnh cao hơn 900 px.
- Văn bản và danh sách link của từng trang: `snapshots/hoc-vien.json`, `snapshots/giao-vien.json`.
- **Email trong ảnh và file văn bản đã được thay bằng `email@example.com`.** Mật khẩu không có trong repo.
- Mã lỗi/đề xuất của từng trang nằm ở `tasks/`; tài liệu này chỉ mô tả hiện trạng.
- Dữ liệu thử đang có: 1 khóa "IR221226 — Advanced IELTS Listening & Reading" (trạng thái *Sắp mở*), 1 học viên "Demo 1", 7 phiên bản đề Reading "Huhu…" (1 câu), 1 bài giao đã hết hạn.

## Những gì chưa quét được lần này (ghi rõ để khỏi hiểu nhầm)
- **Phòng thi từ bài tập được giao** (vào bằng "Mở Phòng thi CBT"): đồng hồ ở đó khác phòng thi luyện tự do (xem L4b). Chưa chụp riêng.
- **Các hành động ghi dữ liệu thật:** gửi form gia hạn/góp ý/đổi mật khẩu có nội dung, tạo khóa, lên lịch buổi học, giao bài, xuất bản/gỡ/xóa đề, ghi danh/rút học viên. Với giáo viên, báo lỗi khi bấm gửi form trống ở trang giao bài, tạo khóa và tạo đề cũng chưa chụp lại lần này (đã có mô tả ở `tasks/`).
- **Đáp án mở khóa, luyện dịch, chấm bài dịch:** cần một đề có đáp án đúng để học viên đạt ≥ 70%.
- Ảnh của lần quét đầu đã mất; bộ ảnh này là bộ mới.

---

# PHẦN 1. HỌC VIÊN

Menu trái (11 mục, 3 nhóm): **Học tập** (Tổng quan, Lịch học, Khóa học, Bài tập) · **Luyện thi** (Luyện thi IELTS, Sổ từ vựng) · **Tiện ích & Hồ sơ** (Xin gia hạn, Điểm phạt, Thông báo, Góp ý ẩn danh, Hồ sơ). Thanh đầu trang: logo, nhãn "Cổng Học viên", ô "Tìm nhanh Ctrl K", đồng hồ, nút chế độ tối, chuông thông báo (kèm số chưa đọc), tên người dùng, "Đăng xuất". Cuối menu: khối tên người dùng và nút "Thu gọn".

## L1. Đăng nhập
1. Mở `/login` → form hai ô (email, mật khẩu), nút "Hiện" để xem mật khẩu, nút "Đăng nhập" **[HV-00-login]**.
2. Bấm "Đăng nhập" khi để trống → báo lỗi **[HV-00b-login-empty-submit]**.
3. Nhập đúng → tự chuyển tới `/student/dashboard`. Không có "Quên mật khẩu?".
4. Gõ `/student` hoặc `/teacher` trần → trang 404 (không có trang chung).

## L2. Xem "hôm nay mình cần làm gì" (Tổng quan)
1. Vào `/student/dashboard` **[HV-01-dashboard]**.
2. Từ trên xuống: lời chào ("Chào 1, hôm nay làm một bước nữa.") và nút "Bắt đầu luyện thi" → khối "Lộ trình đến band 6.0" (4 mốc 5.0 / 5.0 / 5.5 / 6.0, gợi ý ưu tiên, tiến độ %) cạnh khối đen "Buổi học tiếp theo" (giờ, ngày, giáo viên, nút "Xem lịch học") → 4 thẻ số liệu (Bài tập hôm nay, Hạn mức gia hạn, Điểm phạt hiệu lực, Thông báo chưa đọc), mỗi thẻ có link → khối "Chuỗi học" với bảng ô 7×14 và nút "Tiếp tục chuỗi học".
3. Ô "Bài tập hôm nay" ghi **0 bài** dù bài cần làm lại vẫn có ở trang Bài tập.

## L3. Làm một bài tập được giao
1. Menu → **Bài tập** `/student/assignments` **[HV-04-assignments]**. Có 7 tab lọc (Tất cả, Hôm nay, Đang mở, Sắp mở, Đã đạt, Cần làm lại, Quá hạn) kèm số đếm. Mỗi bài là một thẻ: loại (Reading), trạng thái, tên khóa, số lần làm, điểm cao nhất kèm yêu cầu ≥ 70%, ngày giao, giờ mở, hạn (nếu được gia hạn thì ghi "Hạn mới (đã gia hạn)" và thời gian còn lại), hai nút "Làm lại bài" và "Xin gia hạn".
2. Bấm "Làm lại bài" hoặc tên bài → trang chi tiết `/student/assignments/:id` **[HV-12-assignment-detail]**. Trang có: tên bài, trạng thái, hạn nộp, điểm cao nhất, dòng "Đạt ≥ 70% để mở đáp án", nút **"Mở Phòng thi CBT"** (kèm câu giải thích kỹ thuật), rồi **một khu làm bài ngay trên trang**: đoạn văn, thanh tiến độ "0 / 1 câu", câu hỏi True/False/Not Given dạng nút, nút "Nộp bài", rồi bảng "Lịch sử các lần nộp (6)" (lần thử, giờ nộp, điểm, trạng thái).
3. Có **hai cách làm bài**: trả lời ngay trên trang rồi "Nộp bài", hoặc "Mở Phòng thi CBT".
4. "Mở Phòng thi CBT" dẫn tới `/student/practice/:id?mode=PART&partId=…&studentAssignmentId=…`, tức trang chi tiết đề (xem L4), rồi phải bấm tiếp "Bắt đầu luyện Part đã chọn" mới vào phòng thi.
5. Nộp xong → trang kết quả (L5).

## L4. Luyện thi tự do
1. Menu → **Luyện thi IELTS** `/student/practice` **[HV-05-practice]**. Đầu trang: tab kỹ năng (Tất cả, Reading, Listening, Vocabulary, Grammar), ô tìm kiếm, bộ lọc chế độ (Hỗ trợ luyện từng Part / Full Test), bộ lọc trình độ.
2. Danh sách thẻ đề (5 đề): kỹ năng, "Mục tiêu 6.5", tên, "1 Passage · 1 câu · 20 phút", nhãn "Part Practice", nút "Chọn chế độ & Làm bài".
3. Cuối trang: "Lượt thi gần đây của bạn": mỗi dòng có tên đề, "Part", trạng thái "Đã nộp", điểm, nút "Xem kết quả".
4. Bấm một thẻ đề → `/student/practice/:id` **[HV-13-practice-detail]** (**[HV-14-practice-detail-part]** là đề khác). Trang có: tên đề, "IELTS Reading", phiên bản, hộp "Luyện từng phần (Part Practice)", danh sách cấu trúc "Passage 1 · 20p", một lựa chọn radio duy nhất, và hai nút: **"Đọc & Học từ vựng (Không tính giờ)"** và **"Bắt đầu luyện Part đã chọn"**.
5. "Bắt đầu luyện Part đã chọn" → vào Phòng thi (chưa chụp, xem phần "Chưa quét được").
6. "Đọc & Học từ vựng" → chế độ đọc không tính giờ, lồng trong trang chi tiết đề; có thể lưu từ vào Sổ từ vựng (L8). Chưa chụp lại lần này.

## L4b. Phòng thi (`/student/exam/:id`), chụp ngày 15/12/2026 16:41
Vào từ "Bắt đầu luyện Part đã chọn" ở L4. **Mỗi lần vào là tạo một lượt làm bài mới** và đồng hồ chạy ngay (đề 20 phút hiện 19:58). Phòng thi là màn riêng, không có menu trái.
1. **Màn đầu** **[HV-40-exam-room-initial]**. Thanh trên: nút "Thoát phòng thi"; nhãn "Reading" và "Part Practice"; tên đề; chữ "Tự động lưu mỗi khi nhập"; thanh tiến độ và chữ "0/1 câu (0%)" (bị xuống 3 dòng); đồng hồ đếm ngược; nút chế độ tối; nút "Nộp bài". Thanh công cụ: tab "PASSAGE 1 0/1", nút Highlight, "Chữ lớn hơn", bộ chia khung 45/55 · 50/50 · 60/40. Thân trang chia hai khung: bài đọc bên trái, câu hỏi bên phải ("Nhóm câu 1", "TRUE / FALSE / NOT GIVEN", câu 1, nút "Gắn cờ", 3 lựa chọn). Dưới cùng: thanh số câu "P1 [1]".
2. **Highlight:** phải bấm nút Highlight để bật (nút đổi màu vàng, xuất hiện thêm nút "Xóa highlight") **[HV-41-highlight-on]**, rồi bôi đen chữ trong bài đọc thì chữ được tô vàng **[HV-42-select-text-highlight]**. Công cụ **hoạt động**, chỉ là phải bật trước.
3. **Chữ lớn hơn:** bấm thì cỡ chữ tăng và nút đổi thành "Cỡ chữ chuẩn" **[HV-43-font-larger]**.
4. **Chia khung:** 45/55 **[HV-44-split-45-55]**, 60/40 **[HV-45-split-60-40]**, 50/50 là mặc định.
5. **Trả lời:** bấm một lựa chọn (đây là câu T/F/NG, có nhãn lặp "NOT_GIVEN NOT GIVEN") **[HV-46-answer-selected]**. Hệ thống tự lưu, chữ đổi thành "Đã lưu lúc 16:41:37", tiến độ thành "1/1 câu (100%)", ô số câu ở dưới đổi màu.
6. **Gắn cờ:** bấm "Gắn cờ" → đổi thành "Đã gắn cờ" (viền cam), ô số câu ở dưới có chấm cam **[HV-47-flag-question]**.
7. **Chế độ tối trong phòng thi** **[HV-48-exam-dark]**.
8. **Nộp bài:** bấm "Nộp bài" → hộp "Xác nhận nộp bài thi" với 3 số (Đã trả lời / Bỏ trống / Đang gắn cờ) và nút "Tiếp tục làm bài" / "Xác nhận nộp bài" **[HV-49-submit-dialog]**. Xác nhận → máy chủ chấm điểm và khóa chỉnh sửa, chuyển sang trang kết quả (L5). Lần chụp này **chưa bấm xác nhận**.
9. **Thoát phòng thi:** bấm là thoát ngay về thư viện đề, **không hỏi xác nhận**, lượt làm vẫn ở trạng thái đang làm, chưa nộp **[HV-50-exit-no-confirm]**.
10. Đồng hồ: vào từ luyện tự do hiện đủ 19:58 (đề 20 phút). Lần đánh giá trước, vào từ bài tập chỉ còn 04:56; chưa rõ nguyên nhân (có thể đồng hồ tính theo hạn nộp hoặc theo lượt đang làm dở).

### Chế độ "Đọc & Học từ vựng" (không tính giờ)
Bấm nút này ở trang chi tiết đề (L4) → bên dưới trang chi tiết mở khung "Chế độ Luyện tập Reading & Sổ tay từ vựng (Không tính giờ)" **[HV-51-reading-mode]**: nút "Đóng chế độ Đọc & Học từ vựng", dòng hướng dẫn "Bôi đen từ bất kỳ…", cùng thanh công cụ như phòng thi (có thêm nút "Sổ từ vựng" kèm số từ). Bôi đen một từ thì hiện nút nổi "Lưu vào sổ từ" **[HV-52-reading-select-word]** (lần chụp **không** bấm lưu). Trang có hai thanh cuộn vì khung này lồng trong trang chi tiết.

## L5. Xem kết quả
1. Từ "Lượt thi gần đây" bấm "Xem kết quả" → `/student/exam/:id/result` **[HV-15-result-1]**, **[HV-16-result-2]**.
2. Trang hiện: nút "Quay lại chi tiết đề thi", tiêu đề "Kết quả: …", nút "Làm lại đề này"; dòng kết luận ("CHƯA ĐẠT (< 70%)"); 4 thẻ (điểm % và số câu đúng; band quy đổi; thời gian làm; giờ nộp); bảng "Phân tích theo từng phần (Passage)"; khối "Luyện dịch Reading nâng cao" (khóa nếu chưa đạt 70%); khối "Đáp án & Giải thích chi tiết" (khóa nếu chưa đạt).
3. Hiện trạng cần lưu ý: 0/1 câu (0%) vẫn hiện "Band 5.0"; giờ hiển thị lệch so với giờ Việt Nam (xem `tasks/hoc-vien/B10-ket-qua-thi.md`).

## L6. Xin gia hạn nộp bài
1. Menu → **Xin gia hạn** `/student/extensions` **[HV-07-extensions]**. 3 thẻ (đã dùng 1/3 lượt, còn 2 lượt, 1 bài đủ điều kiện).
2. Form "Xin gia hạn tự động": chọn bài tập (danh sách thả, ghi hạn hiện tại) → chọn hạn nộp mới (ô ngày giờ kiểu Mỹ `12/17/2026, 10:23 AM`, tối đa +7 ngày kể từ hạn hiện tại) → nhập lý do (tối đa 500 ký tự) → "Gửi yêu cầu gia hạn".
3. Bấm gửi khi lý do trống → khung đỏ đầu form "Lý do xin gia hạn cần tối thiểu 10 ký tự…" **[HV-24-extensions-empty-submit]**.
4. Hợp lệ → hệ thống **tự duyệt** (tối đa 3 lượt/tháng), cập nhật hạn mới, gửi thông báo cho giáo viên, và hoàn tác điểm phạt quá hạn nếu có.
5. Dưới form: "Lịch sử yêu cầu gia hạn" (bài và khóa, hạn cũ → hạn mới, lý do, ghi nhận tự động, trạng thái, giờ gửi).

## L7. Điểm phạt và thông báo
- **Điểm phạt** `/student/penalties` **[HV-08-penalties]**: 3 thẻ (tổng đang hiệu lực, bản ghi phát sinh, bản ghi đã hoàn tác), bảng lịch sử (bài và khóa, thời điểm, +1, lý do kèm "dấu vết kiểm toán", trạng thái "Đã hoàn tác"). Lý do hiện bằng tiếng Anh kèm mã ID.
- **Thông báo** `/student/notifications` **[HV-09-notifications]**: tab Tất cả / Chưa đọc / Đã đọc, nút "Đánh dấu tất cả đã đọc"; mỗi thẻ có loại (Cảnh báo quá hạn, Bài tập mới, Ghi danh lớp), giờ, tiêu đề, nội dung, nút "Đánh dấu đã đọc". Ngày hạn trong nội dung hiện dạng máy `2026-12-13T06:00:00+07:00`. Bấm chuông trên thanh đầu trang cũng đi tới trang này.

## L8. Sổ từ vựng
1. Menu → **Sổ từ vựng** `/student/vocab-notebook` **[HV-06-vocab]**: nút "Thêm từ mới", 3 thẻ (tổng từ, cần ôn tập, đã thuộc), tab Tất cả/Đang học/Đã thuộc, ô tìm, bộ lọc "bài đọc nguồn".
2. Bảng 7 cột: từ & từ loại, nghĩa tiếng Việt, câu ngữ cảnh, ghi chú, bài đọc nguồn, trạng thái, thao tác.
3. Từ được thêm bằng "Thêm từ mới" hoặc lưu từ lúc đọc ở chế độ "Đọc & Học từ vựng".

## L9. Lịch học, Khóa học
- **Lịch học** `/student/calendar` **[HV-02-calendar]**: nút Lịch tuần / Lịch tháng, mũi tên chuyển tuần, "Hôm nay"; 7 ô ngày, mỗi ô ghi "Không có lịch"; dưới là "Danh sách buổi học trong tuần (0)". Tuần này không có buổi nào (buổi gần nhất 22/12).
- **Khóa học** `/student/courses` **[HV-03-courses]**: tab Tất cả/Đang học/Sắp khai giảng/Đã hoàn thành; chỉ một thẻ khóa (mã, loại lớp, trạng thái "Sắp mở", tên, lộ trình band 5 → 6, giáo viên, thời gian "22/12/2026 – —", múi giờ, nút "Xem lịch học").

## L10. Góp ý ẩn danh và Hồ sơ
- **Góp ý** `/student/feedback` **[HV-10-feedback]**: chọn phân loại (5 loại), mức hài lòng 1–5 (tùy chọn), nội dung (≤ 2000 ký tự), "Gửi góp ý ẩn danh". Gửi trống: **[HV-25-feedback-empty-submit]**.
- **Hồ sơ** `/student/profile` **[HV-11-profile]**: khối thông tin (tên, email, trạng thái, SĐT "Chưa cập nhật", "Mục tiêu IELTS Band 7.0", số khóa, điểm phạt, gia hạn đã dùng), form "Cập nhật thông tin cá nhân" (email khóa, họ tên, SĐT, "Lưu thay đổi"), form "Đổi Mật khẩu Tài khoản" (hiện tại, mới, xác nhận, tiêu chuẩn bảo mật, nút đổi màu đỏ). Band mục tiêu ở đây (7.0) khác Tổng quan (6.0).

## L11. Tiện ích dùng chung
- **Tìm nhanh (Ctrl K)** **[HV-20-cmdk]**: hộp tìm trang và thao tác ("Chuyển sang giao diện Tối"…); chỉ tìm được tên trang.
- **Chế độ tối** (nút trên thanh đầu trang) **[HV-27-dark-mode]**.
- **Thu gọn menu** (nút "Thu gọn" cuối menu hoặc nút góc trên trái) **[HV-23-menu-collapsed]**: menu còn biểu tượng, không có nhãn.
- **Đăng xuất**: hộp xác nhận "Đăng xuất khỏi hệ thống?" với nút "Ở lại" / "Đăng xuất" **[HV-26-logout-confirm]**.

---

# PHẦN 2. GIÁO VIÊN

Menu trái: **Lớp học & Lịch dạy** (Tổng quan, Lịch dạy, Học viên, Khóa học) · **Đề thi & Bài tập** (Kho đề thi IELTS, Giao bài tập, Chấm bài dịch) · Hồ sơ cá nhân. Trang Gia hạn không có trong menu; vào qua trang Thông báo. Nhãn "Cổng Giảng viên", chuông, Ctrl K, chế độ tối, thu gọn giống phía học viên **[GV-34-cmdk]**, **[GV-35-menu-collapsed]**.

## M1. Xem tổng quan
`/teacher/dashboard` **[GV-01-dashboard]**: nút "Soạn đề mới" và "Giao bài tập"; 3 thẻ (Khóa học hoạt động **0**, Thông báo chưa đọc 3, Lượt nộp quá hạn 0); khối "Buổi học sắp diễn ra (0)"; khối "Bài tập đã giao gần đây (0)". Hai khối cuối trống dù có khóa và bài giao (do khóa "Sắp mở").

## M2. Tạo khóa học và ghi danh học viên
1. Menu → **Khóa học** `/teacher/courses` **[GV-04-courses]**: tab trạng thái (Tất cả, Đang hoạt động, Chờ phê duyệt, Sắp mở, Đã kết thúc), ô tìm; mỗi thẻ có mã, loại lớp, trạng thái, tên, band 5 → 6, số học viên, lịch cố định "T3 21:00, T6 21:00", nút "Chỉnh sửa khóa học", "Quản lý học viên".
2. "Tạo khóa học mới" → `/teacher/courses/new` **[GV-05-courses-new]**: mã khóa, hình thức (Nhóm / 1:1), tên, band xuất phát, band mục tiêu, trạng thái (ô chọn tay, mặc định "Chờ quản trị phê duyệt"), giảng viên phụ trách, ngày khai giảng, ngày kết thúc dự kiến, "Lịch dạy cố định hàng tuần" (chọn nhanh thứ T2–T7, thêm buổi). Buổi học tự đổ lên Lịch dạy.
3. "Chỉnh sửa khóa học" → `/teacher/courses/:id` **[GV-16-course-edit]**: đầu trang là danh sách học viên của lớp (tìm, tab Tất cả/Đang học/Đã rút), bên dưới mới là form thông tin khóa.
4. "Quản lý học viên" → `/teacher/courses/:id/students` **[GV-17-course-students]**: ô tìm học viên, ô chọn học viên cần ghi danh + "Thêm vào lớp"; bảng học viên (band, thời gian học, điểm phạt, ngày ghi danh, trạng thái, nút "Rút khỏi lớp").

## M3. Lên lịch buổi học và xem lịch
1. Menu → **Lịch dạy** `/teacher/calendar` **[GV-02-calendar]**: tiêu đề "Lịch giảng dạy & Giao bài tập", nút "Giao bài tập" và "Lên lịch buổi học", Lịch tuần / Lịch tháng **[GV-31-calendar-month]**, bộ lọc khóa, mũi tên chuyển tuần, 7 ô ngày ("Trống lịch"), danh sách buổi học và lịch giao bài trong tuần.
2. "Lên lịch buổi học" → hộp thoại **[GV-30-schedule-dialog]**: khóa học, hình thức (Live Google Meet), tiêu đề, ngày dạy, giờ bắt đầu, giờ kết thúc (giờ 12 giờ AM/PM), liên kết Meet, ghi chú, "Hủy" / "Tạo buổi học".
3. Nhấn buổi học trong lịch để sửa hoặc xóa; nhấn bài tập để xem kết quả.

## M4. Soạn, xem trước và xuất bản đề
1. Menu → **Kho đề thi IELTS** `/teacher/question-bank` **[GV-06-question-bank]**: tab kỹ năng, ô tìm, bộ lọc trạng thái (Nháp, Đã xuất bản, Lưu trữ); "Danh sách đề thi (7)": mỗi **phiên bản** là một dòng (v7 Đã xuất bản, v6 Nháp ×2, v5…), mỗi dòng có các nút "Xem", "Sửa", và "Xuất bản" hoặc "Bản v8".
2. "Tạo đề mới" → `/teacher/question-bank/new` **[GV-07-question-new]**: khối "1. Thông tin chung" (tiêu đề, kỹ năng, thời gian, tùy chọn bổ sung), "2. Danh sách Passage" (tên phần, thời lượng, nội dung bài đọc bằng trình soạn TinyMCE), từ vựng, bài dịch mẫu, nhóm câu hỏi và đáp án. Trang báo "Chưa lưu thay đổi" ngay cả khi chưa nhập gì.
3. "Xem" → `/teacher/question-bank/:id/preview` **[GV-19-exam-preview]**: giao diện học viên (đáp án ẩn) với các công cụ Highlight, Sổ từ vựng, Chữ lớn hơn, chia khung 45/55, 50/50, 60/40.
4. "Sửa" một đề đã xuất bản → `/teacher/question-bank/:id/edit` **[GV-20-exam-edit]**: nhãn "PUBLISHED · v7", dòng cảnh báo "mọi chỉnh sửa được lưu sẽ tăng phiên bản trực tiếp", nút "Tạo phiên bản nháp mới (v8)".
5. "Xuất bản" bấm là xuất bản, không hỏi xác nhận; không có nút "Gỡ xuất bản". Đề đã xuất bản hiện ngay cho học viên ở Luyện thi và trong danh sách chọn của trang Giao bài.
6. **Ghép Full Test** `/teacher/question-bank/full-test-builder` **[GV-08-fulltest]**: chọn Full Test Reading hoặc Listening; cột trái là nguồn Passage (7 dòng đều tên "Passage 1"), bấm "Thêm" đưa sang cột phải "Cấu trúc Full Test sẽ tạo"; nút "Tạo bản nháp & Sửa tiếp", "Ghép, Kiểm tra & …".

## M5. Giao bài cho lớp
1. Menu → **Giao bài tập** (hoặc nút "Giao bài tập" ở Lịch dạy) → `/teacher/assignments/new` **[GV-10-assignments-new]**.
2. Các ô: chọn khóa học (nhiều lớp cùng lúc), chọn đề đã xuất bản (danh sách các phiên bản "[READING v7] …"), tiêu đề bài giao (tự gõ), ngày giao (GMT+7), dòng tóm tắt "Mở bài 06:00 … · Hạn nộp 06:00 … (24 giờ)", "Hủy" / "Xác nhận giao bài".
3. **Hiện trạng chặn việc:** ô chọn khóa ghi "Chưa có khóa học nào đang hoạt động." vì khóa đang ở trạng thái "Sắp mở"; không giao được bài.
4. "Danh sách bài giao" → **Bài tập đã giao** `/teacher/assignments` **[GV-09-assignments]**: bộ lọc khóa, bảng (tên bài, khóa, loại đề, ngày, khung mở/hạn, trạng thái "Hết hạn", "Xem kết quả").

## M6. Xem kết quả và theo dõi học viên
1. "Xem kết quả" → `/teacher/assignments/:id/results` **[GV-15-assignment-results]**: bảng theo học viên (tiến độ, số lần nộp, điểm cao nhất, hạn hiệu lực, bài dịch, phạt quá hạn). Chỉ có điểm cao nhất, không xem được bài làm từng lượt.
2. Menu → **Học viên** `/teacher/students` **[GV-03-students]**: ô tìm, bảng (học viên, email, khóa, thời gian học, trạng thái), link "Hồ sơ & Điểm phạt →".
3. → `/teacher/students/:id` **[GV-18-student-detail]**: tổng điểm phạt, thống kê thời gian học trực tuyến (tổng, hôm nay, 7 ngày, chi tiết 14 ngày), lịch sử điểm phạt (cột "Bài tập liên quan" trống, lý do tiếng Anh).

## M7. Chấm bài dịch
Menu → **Chấm bài dịch** `/teacher/translations` **[GV-11-translations]**: hai tab ("Theo Bài tập khóa học", "Theo Passage IELTS v2") và bên trong lại tab "Chờ chấm / Tất cả bài dịch". Hiện trống: bài dịch chỉ xuất hiện sau khi học viên đạt ≥ 70%. Luồng chấm chưa kiểm tra được.

## M8. Gia hạn và thông báo
- **Thông báo** `/teacher/notifications` **[GV-13-notifications]**: nút "Lịch sử gia hạn" và "Đánh dấu tất cả đã đọc", tab, nhãn "Hạn mức tự gia hạn: 3 lượt/tháng"; thẻ "Học viên gia hạn" có "Xem chi tiết"; thẻ "Nhắc lịch giao bài" lặp lại nhiều ngày.
- **Gia hạn** `/teacher/extensions` **[GV-12-extensions]**: chỉ xem (hệ thống tự duyệt): học viên và bài, lý do, hạn cũ → hạn mới, trạng thái, giờ gửi.

## M9. Hồ sơ
`/teacher/profile` **[GV-14-profile]**: khối "Tổng quan tài khoản" (lặp thông tin), form "Thông tin cá nhân", form "Đổi Email Đăng nhập" (cần mật khẩu), form "Đổi Mật khẩu Tài khoản".
