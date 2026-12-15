# Kế hoạch chỉnh sửa giao diện RISE IELTS (bản laptop)

Ngày xem: 15/12/2026 · Khung hình 1440×900 · Tài khoản: 1 học viên (Demo 1), 1 giáo viên (Huỳnh Anh Khôi)

## Phạm vi

- **Đã xem:** 25 trang của học viên (tổng quan, lịch học, khóa học, bài tập, chi tiết bài tập, luyện thi, kết quả thi, sổ từ vựng, gia hạn, điểm phạt, thông báo, góp ý, hồ sơ) và 33 trang của giáo viên (tổng quan, lịch dạy, học viên, chi tiết học viên, khóa học, tạo/sửa khóa học, kho đề, tạo/sửa/xem trước đề, ghép full test, giao bài, kết quả bài giao, chấm bài dịch, gia hạn, thông báo, hồ sơ).
- **Chưa xem, để không thay đổi dữ liệu thật:** làm bài trong phòng thi CBT với vai học viên (mở phòng có thể tạo thêm lượt làm), các nút gửi form (giao bài, tạo khóa, gia hạn, góp ý, đổi mật khẩu), chế độ tối, ô tìm nhanh Ctrl K. Phòng thi chỉ được xem qua chế độ "Xem trước" của giáo viên.
- **Không đánh giá:** điện thoại, theo yêu cầu.

## Mức ưu tiên

- **P0:** hiển thị sai dữ liệu hoặc chặn mất một việc chính. Sửa trước.
- **P1:** người dùng hiểu sai hoặc phải đoán.
- **P2:** chưa nhất quán, chữ thừa, bố cục.

---

## Đợt 1 — P0: sai dữ liệu và luồng bị chặn

| # | Vấn đề | Ở đâu | Đề xuất sửa |
|---|---|---|---|
| 1 | **Đúng 0/1 câu (0%) mà vẫn hiện "Band quy đổi tham khảo 5.0"** | HV · Kết quả thi `/student/exam/.../result` | Sửa bảng quy đổi: 0 câu đúng thì không ra 5.0. Nếu bài quá ngắn (1 câu, 1 passage) để quy ra band thì ẩn ô band và ghi "Chưa đủ câu để quy đổi band". |
| 2 | **Giáo viên không giao được bài.** Trang Giao bài báo "Chưa có khóa học nào đang hoạt động" (đã chọn 0/0), trong khi khóa IR221226 đã có học viên và đã có bài giao. Tổng quan GV cũng hiện "Khóa học hoạt động 0" và "Bài tập đã giao gần đây (0)". Thông báo lại ghi khóa đã "chuyển sang trạng thái hoạt động". | GV · Giao bài, Tổng quan, Khóa học | **Đã chốt: trạng thái tự chuyển theo ngày.** Quy tắc (giờ Việt Nam): **Chờ phê duyệt**, cho đến khi quản trị viên duyệt, bước này vẫn làm tay → **Sắp mở**, khi đã duyệt và chưa tới ngày khai giảng → **Đang hoạt động**, từ 00:00 ngày khai giảng đến hết ngày kết thúc, hoặc mãi mãi nếu không có ngày kết thúc → **Đã kết thúc**, sau ngày kết thúc. Trên form khóa học, bỏ ô chọn "Trạng thái", thay bằng nhãn chỉ xem kèm một dòng giải thích, ví dụ "Tự chuyển sang Đang hoạt động ngày 22/12/2026". Trang Giao bài cho chọn cả khóa "Sắp mở" và "Đang hoạt động", ghi nhãn trạng thái cạnh tên khóa. Nếu ngày giao sớm hơn ngày khai giảng thì cảnh báo nhưng không chặn. Khi không có khóa để chọn, nói rõ lý do (ví dụ "Khóa IR221226 đang chờ quản trị viên duyệt") và đặt link tới khóa đó. Trang tổng quan của giáo viên đếm theo cùng quy tắc. Thông báo "đã được phê duyệt và chuyển sang trạng thái hoạt động" sửa thành "đã được phê duyệt, khai giảng ngày …". |
| 3 | **Band mục tiêu mỗi nơi một số:** Tổng quan HV ghi 6.0, Hồ sơ HV ghi 7.0, khóa học ghi 5 → 6, thẻ đề ghi "Mục tiêu 6.5". GV xem học viên thì band là "Chưa cập nhật". | HV · Tổng quan, Hồ sơ, Luyện thi; GV · Khóa học | **Đã chốt: lấy theo khóa học.** Band đầu vào và band mục tiêu lấy từ "Band xuất phát" và "Band mục tiêu" của khóa đang học (IR221226: 5 → 6). Tổng quan HV, Hồ sơ HV và trang học viên của GV đều đọc từ đó. Ô "Mục tiêu IELTS Band" trong hồ sơ HV đổi thành dữ liệu chỉ xem, ghi rõ nguồn: "Theo khóa Advanced IELTS Listening & Reading". Nếu học viên học nhiều khóa cùng lúc thì lấy khóa đang học có ngày khai giảng gần nhất, và ghi tên khóa cạnh con số. Trên thẻ đề, đổi "Mục tiêu 6.5" thành "Độ khó: band 6.5" để khỏi lẫn với mục tiêu của học viên. |
| 4 | **Lời chào "Chào 1,"**: tên "Demo 1" bị cắt lấy chữ cuối | HV · Tổng quan | Chỉ lấy tên gọi khi tên có từ hai chữ trở lên và chữ cuối không phải số. Nếu không thì dùng nguyên tên. |
| 5 | **`/teacher` trả về trang 404**, kể cả khi vào bằng link đăng nhập `?next=/teacher` | GV | Chuyển `/teacher` sang `/teacher/dashboard`, `/student` sang `/student/dashboard`. Trang 404 cần có tiếng Việt và nút về trang chủ. |
| 6 | **Ngày giờ hiện dạng máy:** "trước 2026-12-13T06:00:00+07:00", "đến 2026-12-16T10:23:00+07:00", "(2026-12-15 – 2026-12-21)" | HV · Thông báo; GV · Thông báo | Định dạng mọi ngày giờ trong thông báo thành `06:00 13/12/2026`. |
| 7 | **Câu tiếng Anh và mã ID hệ thống hiện cho người dùng:** "Automatic penalty reversal upon auto-approved extension request #6b20b292eec531b98e80d1f0". Cột "Bài tập liên quan" trống. | HV · Điểm phạt; GV · Chi tiết học viên | Viết lại bằng tiếng Việt: "Gỡ điểm phạt vì bài đã được gia hạn". Bỏ mã ID. Điền tên bài tập vào cột trống. |
| 8 | **Đáp án hiện mã thô "NOT_GIVEN NOT GIVEN"**, không giống TRUE/FALSE | Phòng thi (xem trước GV, HV dùng cùng giao diện) | Chỉ hiện nhãn "NOT GIVEN". |
| 9 | **GV thấy bài "Hết hạn"** trong khi học viên đã được gia hạn đến 16/12 | GV · Bài tập đã giao | Trạng thái và hạn trong danh sách tính theo hạn mới. Ghi thêm "1 học viên được gia hạn". |

**Tiêu chí nghiệm thu đợt 1**
1. Học viên nộp bài 0 câu đúng thì trang kết quả không hiện band 5.0.
2. Với khóa đã duyệt, khai giảng 22/12/2026, không có ngày kết thúc: ngày 21/12 khóa hiện "Sắp mở", từ 00:00 ngày 22/12 (giờ Việt Nam) hiện "Đang hoạt động", không cần ai bấm gì. Trong cả hai trạng thái, giáo viên đều chọn được khóa này ở trang Giao bài, và tổng quan giáo viên đếm khóa này là 1. Khóa chưa được duyệt thì trang Giao bài nói rõ lý do và có link tới khóa.
3. Khi GV đổi band mục tiêu của khóa từ 6 sang 6.5, Tổng quan HV, Hồ sơ HV và trang học viên của GV đều hiện 6.5, kèm tên khóa.
4. Vào `/teacher` hay `/student` khi đã đăng nhập đều tới đúng trang tổng quan.
5. Không thông báo nào chứa chuỗi kiểu `T06:00:00+07:00` hoặc mã ID 24 ký tự.

---

## Đợt 2 — P1: dễ hiểu sai, phải đoán

### Học viên
1. **Tổng quan:** ô "Bài tập hôm nay: 0 bài" trong khi có 1 bài cần làm lại, hạn ngày mai. Nên đổi thành "Việc cần làm", gồm cả bài cần làm lại và bài sắp hết hạn. "Bài gần nhất: 0%" đặt cạnh "Đang ở đây 5.0" dễ gây hiểu nhầm, nên ghi rõ nguồn của từng số. Lịch chuyên cần (heatmap) chỉ chiếm nửa trái khung, nửa phải trống. Thẻ đen "Buổi học tiếp theo" có một khoảng trống lớn.
2. **Chi tiết bài tập** có hai cách làm bài: trả lời ngay trên trang và nút "Mở Phòng thi CBT". Nên giữ một cách. Bỏ các câu kỹ thuật: "Phòng thi IELTS v2", "đồng hồ server", "mã định danh giao dịch chống trùng lặp", "Chưa có bản nháp cục bộ". Ngưỡng 70% đang được nhắc 2 lần, nên giữ 1. Mỗi dòng trong "Lịch sử các lần nộp" nên mở được để xem bài làm.
3. **Luyện thi · Lượt thi gần đây:** 5 dòng giống hệt nhau ("Huhu (v3) (v5) · Part · Đã nộp · 0%"), không có ngày giờ. Cần thêm thời gian nộp và số câu đúng.
4. **Điểm số:** nơi ghi %, nơi ghi band. Nên thống nhất một cách hiển thị, ví dụ "0/1 câu đúng (0%)", và band chỉ hiện khi bài đủ dài để quy đổi.
5. **Thông báo:** bấm vào thông báo chưa đi tới bài liên quan. "Cảnh báo: Bài tập đã quá hạn" không nói là bài nào.
6. **Trang đề luyện thi:** chỉ có một chế độ "Luyện từng phần" mà vẫn hiển thị nút radio. Hai nút hành động nằm lệch sang bên phải, xa nội dung.

### Giáo viên
7. **Kho đề:** mỗi phiên bản là một dòng riêng. Tên đề bị cộng dồn hậu tố ("Huhu (v3) (v5) (v6)"), có 3 bản nháp trùng tên. Nhãn "Reading v6" trộn kỹ năng với số phiên bản. Nút "Bản v6" không cho biết bấm vào sẽ làm gì. Nên gom các phiên bản dưới một đề, phiên bản cũ để trong lịch sử. Tên đề không tự thêm hậu tố.
8. **Ghép Full Test:** mọi nguồn đều tên "Passage 1", không phân biệt được. Nên hiện tên đề và tiêu đề bài đọc. Danh sách bị cắt trong một khung cuộn nhỏ.
9. **Tổng quan GV** quá ít thông tin, cả màn hình gần như trống. Nên thêm khối "Cần chú ý": học viên chưa nộp, học viên dưới ngưỡng, bản dịch chờ chấm, yêu cầu gia hạn mới.
10. **Gia hạn** không có trong menu bên trái, chỉ vào được qua nút "Lịch sử gia hạn" ở trang Thông báo. Nên đưa vào menu.
11. **Kết quả bài giao:** chưa xem được bài làm và câu sai của từng học viên, từng lần nộp.
12. **Chấm bài dịch:** có hai tầng tab (Chờ chấm/Tất cả, cộng thêm Theo bài tập/Theo Passage IELTS v2), dễ rối. Nên gộp thành một tầng, đổi "IELTS v2" thành từ người dùng hiểu.
13. **Chỉnh sửa khóa học:** danh sách học viên nằm trên form thông tin khóa. Trang tên "Chỉnh sửa" nên đưa form lên đầu. Danh sách học viên đã có trang riêng ("Quản lý học viên").
14. **Danh sách học viên:** "52 phút / 7 ngày: 52 phút" lặp số. Nên thay bằng cột hữu ích hơn: điểm gần nhất, số bài chưa nộp, điểm phạt.

---

## Đợt 3 — P2: nhất quán, chữ, bố cục

### Ngày giờ
- Ô chọn ngày giờ dùng định dạng Mỹ: `12/17/2026, 10:23 AM`, `mm/dd/yyyy`, `09:00 PM`. Phần còn lại của site dùng `dd/mm/yyyy` và giờ 24h. Ở trang Gia hạn, Giao bài, Tạo/Sửa khóa học, nên dùng bộ chọn ngày giờ có định dạng Việt Nam.
- Bỏ "Asia/Ho_Chi_Minh", chỉ ghi "Giờ Việt Nam (GMT+7)".

### Chữ và thuật ngữ
- Quy định mật khẩu không khớp: trang đăng nhập ghi "tối thiểu 6 ký tự", trang hồ sơ ghi 8 ký tự kèm chữ hoa, số, ký tự đặc biệt.
- Viết hoa từng chữ: "Đổi Mật khẩu Tài khoản", "Thông tin Cá nhân", "Đổi Email Đăng nhập", "Tổng quan Tài khoản". Nên chỉ viết hoa chữ đầu câu.
- Cùng một trạng thái mà hai tên: "Sắp mở" và "Sắp khai giảng". Tên trang "Giao bài tập hằng ngày" khác tên menu "Giao bài tập".
- Từ kỹ thuật hoặc khó hiểu: "Dấu vết kiểm toán", "Ghi nhận hệ thống", "TARGET_65 · Part", "Hỗ trợ định dạng TinyMCE & Paragraph", ">=70%", "Sổ điểm phạt & Kỷ luật". Trình soạn thảo đang hiện tiếng Anh ("Press Alt+0 for help", "13 words"), cần chuyển sang tiếng Việt.
- Chữ lặp lại liền nhau:
  - "Lịch sử yêu cầu gia hạn" rồi ngay dưới là "Danh sách các yêu cầu gia hạn bạn đã gửi"
  - Nhãn "Cảnh báo quá hạn" rồi tiêu đề "Cảnh báo: …"
  - Hai thẻ "1/3 lượt" và "2 lượt còn lại"
  - "Tổng tích lũy 52 phút" và "7 ngày gần nhất 52 phút"
- Chữ gợi ý (placeholder) bị cắt: "Tìm từ vựng, nghĩa tiếng V", "Tìm theo mã hoặc tên khó", "Tìm theo tên, email hoặc s", "Tất cả bài đọc nguồn". Cần rút gọn chữ hoặc nới rộng ô.

### Bố cục và trạng thái
- **Sổ từ vựng khi chưa có từ:** vẫn hiện 3 thẻ số 0, nhãn "Cần ôn tập", "0%", cùng ô tìm và bộ lọc. Khi chưa có từ nào thì chỉ nên hiện phần hướng dẫn. Tiêu đề "Chưa có từ vựng nào phù hợp" chỉ hợp với lúc lọc không ra kết quả. Lúc mới dùng nên ghi "Sổ từ vựng đang trống".
- **Khóa học HV:** một thẻ khóa chiếm 1/3 chiều ngang, phần còn lại trống. Ngày kết thúc thiếu thì hiện "— —". Tab không có số đếm như trang Bài tập.
- **Hồ sơ HV:** khối bên trái có khoảng trống lớn. Nút đổi mật khẩu màu đỏ, vốn là màu cho hành động xóa, nên đổi sang màu chính. Hồ sơ HV và hồ sơ GV đang bố cục khác nhau, nên làm theo cùng một mẫu.
- **Thanh trên cùng:** đồng hồ chạy cả ngày giờ chiếm chỗ mà ít giá trị, có thể bỏ.
- **Nhãn trạng thái** có ký tự "▸" ("▸ Đã nộp", "▸ Chưa đạt") trông như nút bấm được. Nên bỏ ký tự này.
- **Kho đề:** mỗi dòng có tới 4 nút. Nút xóa chỉ có biểu tượng đỏ, không có chữ. Nên gom vào menu "⋯" và thêm nhãn cho nút xóa.

### Trang đăng nhập và kỹ thuật
- Thêm link "Quên mật khẩu?" hoặc ghi rõ cần liên hệ ai. Bỏ dòng "Lưu ý: bật hiển thị sẽ hiện rõ mật khẩu".
- Console báo lỗi ở mọi trang: CSP chặn script Cloudflare Insights. Cần thêm `static.cloudflareinsights.com` vào `script-src`, hoặc tắt Web Analytics của Cloudflare.

### Dữ liệu thử nghiệm
- Đề "Huhu", câu hỏi "sdffdsfdssfdsdf", đoạn văn "jsdbnjfsnjdsn…" đang hiện trên giao diện học viên. Cần dọn trước khi học viên thật dùng.

---

## Cần bạn quyết định
1. ~~**Band mục tiêu:** lấy theo hồ sơ học viên hay theo khóa học?~~ **Đã chốt 15/12/2026: theo khóa học** (xem mục 3 của đợt 1).
2. ~~**Trạng thái khóa học:** để giáo viên tự chọn hay tự chuyển theo ngày?~~ **Đã chốt 15/12/2026: tự chuyển theo ngày** (xem mục 2 của đợt 1).
3. **Chỗ bạn chưa hài lòng:** nếu khác với danh sách trên thì cho tôi biết để xếp lại thứ tự ưu tiên.
