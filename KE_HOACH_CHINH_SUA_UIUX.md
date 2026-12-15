# Kế hoạch chỉnh sửa giao diện và UI/UX RISE IELTS (bản laptop)

Ngày đánh giá: 15/12/2026 · Khung hình 1440×900 · Tài khoản: học viên "Demo 1", giáo viên "Huỳnh Anh Khôi"

**Cách đọc file này**
- **Phần A:** sửa một lần, áp dụng cho cả website: ngày giờ, form, chữ, nút, khung trang. Nên làm trước, vì nó giải quyết lỗi ở nhiều trang cùng lúc.
- **Phần B:** từng trang của học viên. **Phần C:** từng trang của giáo viên. Mỗi trang có hai mục: **Lỗi / chưa ổn** và **Đề xuất UI/UX**.
- **Phần D:** thứ tự làm theo 3 đợt, kèm tiêu chí nghiệm thu.
- **Mức ưu tiên:** **P0** là sai dữ liệu hoặc chặn mất việc chính. **P1** là người dùng dễ hiểu sai hoặc phải đoán. **P2** là chưa nhất quán, chữ thừa, bố cục.
- **Mã mục:** mỗi vấn đề có một mã (ví dụ `HV-PT-2`) để giao việc và đánh dấu đã xong.

## Phạm vi đã kiểm tra

- **Học viên, tất cả trang:**
  - Đã làm và nộp 2 lượt luyện thi và 1 lượt bài tập trong phòng thi CBT.
  - Đã thử công cụ Highlight, cỡ chữ, chia khung, gắn cờ, hộp xác nhận nộp bài.
  - Đã thử chế độ Đọc & Học từ vựng: lưu 1 từ, mở hộp thoại xóa rồi hủy.
  - Đã thử ô tìm nhanh Ctrl K, chế độ tối, thu gọn menu, đăng xuất.
  - Đã bấm gửi form trống ở các trang Gia hạn, Góp ý và Đổi mật khẩu để xem báo lỗi.
- **Giáo viên, tất cả trang:**
  - Đã bấm gửi form trống ở các trang Giao bài, Tạo khóa học, Tạo đề.
  - Đã mở hộp thoại xóa đề rồi hủy, đã thử nút "Xuất bản".
  - Đã mở hộp thoại lên lịch buổi học, lịch tháng, trang học viên của lớp, kết quả bài giao.
- **Chưa kiểm tra được:**
  - **Đáp án mở khóa, luyện dịch bài, chấm bài dịch.** Đề duy nhất có đáp án nhập thử ("sdfsfd"), nên không lượt làm nào đạt 70%.
  - **Lưu thật** các form tạo khóa, lên lịch buổi học, giao bài, gia hạn, góp ý, đổi mật khẩu/email. Tôi không gửi để tránh tạo dữ liệu thật hoặc khóa tài khoản.
  - **Màn hình điện thoại**, theo yêu cầu của bạn.

### Dữ liệu đã thay đổi trong lúc kiểm tra
- **Học viên Demo 1:**
  - Thêm 2 lượt luyện thi đề "Huhu (v3) (v5)", đều 0%.
  - Thêm lượt nộp #6 cho bài tập "Huhu (v3) (v5) (12/12/2026)".
  - Thêm 1 từ "tiếng" vào sổ từ vựng.
- **Giáo viên:** đề "Huhu (v3) (v5) (v6)" (mã `6b20b716…`) **đã bị xuất bản**. Nút "Xuất bản" không hỏi xác nhận, xem `GV-KD-3`. Thử gỡ bằng "Lưu bản nháp" thì đề vẫn ở trạng thái xuất bản, chỉ tăng lên v7 (xem `GV-SD-5`). Hiện học viên thấy đề này trong Thư viện luyện thi. Giao diện không có cách gỡ xuất bản (xem `GV-KD-5`), chỉ còn cách xóa đề.

---

## A. Sửa chung cho toàn website

| Mã | Mức | Vấn đề | Đề xuất |
|---|---|---|---|
| A-1 | P0 | **Giờ lệch 7 tiếng (hiện giờ UTC)** ở phòng thi ("Đã lưu lúc 08:45:18" lúc 15:45) và trang kết quả ("Nộp lúc 08:46"). Các trang Bài tập thì đúng giờ Việt Nam. | Dùng một hàm định dạng giờ chung, luôn theo giờ Việt Nam (Asia/Ho_Chi_Minh). Rà mọi chỗ đang tự format giờ. |
| A-2 | P0 | **Ngày giờ hiện dạng máy** trong thông báo: "2026-12-13T06:00:00+07:00", "(2026-12-15 – 2026-12-21)". | Mọi ngày giờ hiển thị theo `HH:mm dd/MM/yyyy`. Khoảng ngày viết `15/12 – 21/12/2026`. |
| A-3 | P1 | **Ô chọn ngày giờ của trình duyệt hiện kiểu Mỹ:** `12/17/2026, 10:23 AM`, `mm/dd/yyyy`, `09:00 PM`. | Thay bằng bộ chọn ngày giờ của website: hiển thị `dd/mm/yyyy`, giờ 24h, tuần bắt đầu từ thứ Hai. Dùng ở Gia hạn, Giao bài, Tạo/Sửa khóa học, Lên lịch buổi học. |
| A-4 | P1 | **Báo lỗi form mỗi trang một kiểu:** <br>• Gia hạn, Góp ý, Đổi mật khẩu: một khung đỏ ở đầu form, ô lỗi không tô đỏ, mỗi lần chỉ báo một lỗi.<br>• Giao bài: lỗi nằm dưới ô (đúng).<br>• Tạo khóa học: bong bóng mặc định của trình duyệt, tiếng Anh ("Please fill out this field").<br>• Tạo đề để trống mà bấm Xuất bản: báo "Không thể kết nối đến máy chủ", sai nguyên nhân. | Một kiểu chung cho mọi form: <br>1. Kiểm tra khi rời ô và khi bấm gửi.<br>2. Lỗi hiện ngay dưới ô, ô viền đỏ, có biểu tượng chứ không chỉ dùng màu.<br>3. Khi gửi mà có lỗi: cuộn và đặt con trỏ vào ô lỗi đầu tiên; nếu có từ 3 lỗi trở lên thì thêm khung tóm tắt ở đầu form.<br>4. Bỏ bong bóng mặc định của trình duyệt (thêm `noValidate`).<br>5. Lỗi từ máy chủ hiện đúng nội dung, không gộp chung thành "mất kết nối". |
| A-5 | P1 | **Ô bắt buộc không có dấu \***: "Lý do xin gia hạn", "Nội dung góp ý" (ô này có \*, nhưng tối thiểu 10 ký tự chỉ ghi trong chữ gợi ý). | Ô bắt buộc nào cũng có dấu \*. Điều kiện như "tối thiểu 10 ký tự" ghi thành dòng hướng dẫn dưới ô, không giấu trong chữ gợi ý. |
| A-6 | P1 | **Nút bị làm mờ cho tới khi điền đủ** ("Lưu" trong hộp lưu từ vựng, "Lưu thay đổi" ở hồ sơ, "Ghép, Kiểm tra & Xuất bản", "Thêm vào lớp"). Người dùng không biết còn thiếu gì. | Để nút luôn bấm được. Khi bấm mà thiếu thông tin thì báo lỗi ngay tại ô theo A-4. |
| A-7 | P1 | **Bấm xong không có phản hồi**: lưu từ vựng xong chỉ có số đếm đổi từ 0 sang 1. | Dùng một kiểu thông báo nhỏ (toast) cho mọi thao tác thành công: "Đã lưu "tiếng" vào sổ từ vựng · Xem sổ". Tự ẩn sau 5 giây, có nút "Hoàn tác" khi phù hợp. |
| A-8 | P1 | **Hỏi xác nhận chưa đúng chỗ:** <br>• Đăng xuất phải xác nhận, dù đây là thao tác rủi ro thấp.<br>• "Xuất bản" đề cho học viên thì không hỏi gì.<br>• Xóa từ vựng mở hộp "Bạn có chắc?", không có hoàn tác. | • Bỏ hộp xác nhận khi đăng xuất.<br>• "Xuất bản" hỏi xác nhận, nói rõ ai sẽ thấy đề, hoặc cho hoàn tác trong 10 giây.<br>• Xóa từ vựng: xóa ngay, kèm toast "Hoàn tác". Chỉ giữ hộp xác nhận cho thao tác lớn không hoàn tác được: xóa đề, rút học viên. |
| A-9 | P2 | **Chữ:** <br>• Viết hoa từng chữ ("Đổi Mật khẩu Tài khoản", "Thông tin Cá nhân", "Tổng quan Tài khoản").<br>• Lẫn tiếng Anh: "Part Practice", "PUBLISHED · v6", "Complete the items below.", "Press Alt+0 for help", "13 words", "TARGET_65 · Part".<br>• Từ kỹ thuật: "TinyMCE", "đồng hồ server", "mã định danh giao dịch chống trùng lặp", "bản nháp cục bộ", "Phòng thi IELTS v2", "Dấu vết kiểm toán", ">=70%". | • Chỉ viết hoa chữ đầu câu.<br>• Dịch toàn bộ giao diện sang tiếng Việt, kể cả trình soạn thảo (TinyMCE có gói tiếng Việt).<br>• Giữ tiếng Anh cho thuật ngữ IELTS (Passage, True/False/Not Given), không giữ cho chữ của hệ thống.<br>• Lập một bảng thuật ngữ chung (gợi ý ở cuối file). |
| A-10 | P2 | **Nhãn trạng thái có ký tự "▸"** ("▸ Đã nộp", "▸ Chưa đạt", "▸ Đang học") trông như nút bấm được. | Bỏ "▸". Nhãn trạng thái dùng màu kèm chữ, không dùng mũi tên. |
| A-11 | P2 | **Nút xóa và nút gỡ màu đỏ chỉ có biểu tượng.** Nút đổi mật khẩu cũng màu đỏ. | Đỏ chỉ dành cho xóa và gỡ. Nút chỉ có biểu tượng thì phải có nhãn khi rê chuột. Nút "Xác nhận đổi mật khẩu" dùng màu chính. |
| A-12 | P2 | **Thanh trên cùng:** đồng hồ chạy cả ngày giờ chiếm chỗ mà ít giá trị. Tên người dùng không bấm được. | Bỏ đồng hồ, hoặc chỉ giữ ngày. Bấm tên người dùng thì mở menu (Hồ sơ, Chế độ tối, Đăng xuất). |
| A-13 | P2 | **Menu thu gọn:** "Khóa học" và "Luyện thi IELTS" dùng chung biểu tượng quyển sách. | Mỗi mục một biểu tượng riêng. Khi menu thu gọn, rê chuột vào biểu tượng thì hiện tên mục. |
| A-14 | P2 | **Ô tìm nhanh Ctrl K** chỉ tìm được tên trang, không tìm được bài tập, đề, từ vựng, học viên. | Thêm kết quả nội dung, chia nhóm: Trang / Bài tập / Đề / Từ vựng. Bên giáo viên thêm nhóm Học viên. |
| A-15 | P2 | **Chữ gợi ý bị cắt:** "Tìm từ vựng, nghĩa tiếng V", "Tìm theo mã hoặc tên khó", "Tìm học viên theo tên hoặ", "Tất cả bài đọc nguồn". | Rút gọn chữ gợi ý ("Tìm từ hoặc nghĩa") hoặc nới rộng ô. |
| A-16 | P2 | **Trang 404 bằng tiếng Anh.** `/teacher` và `/student` dẫn tới 404. | Chuyển `/teacher` sang `/teacher/dashboard`, `/student` sang `/student/dashboard`. Trang 404 viết tiếng Việt, có nút "Về trang tổng quan". |
| A-17 | P2 | **Console báo lỗi ở mọi trang:** CSP chặn script Cloudflare Insights. | Thêm `static.cloudflareinsights.com` vào `script-src`, hoặc tắt Web Analytics của Cloudflare. |
| A-18 | P2 | **Dữ liệu thử đang hiện cho học viên:** đề "Huhu", câu hỏi "sdffdsfdssfdsdf", đáp án "sdfsfd". | Dọn trước khi có học viên thật. |

---

## B. Luồng học viên — theo từng trang

### B1. Đăng nhập `/login`
**Lỗi / chưa ổn**
- `HV-DN-1` (P1) Không có "Quên mật khẩu?". Người quên mật khẩu không biết phải làm gì.
- `HV-DN-2` (P2) Dưới ô mật khẩu có hai dòng chú thích. Dòng "Lưu ý: bật hiển thị sẽ hiện rõ mật khẩu" là thừa.
- `HV-DN-3` (P1) Trang này ghi "tối thiểu 6 ký tự", trang hồ sơ đòi 8 ký tự có chữ hoa, số, ký tự đặc biệt.

**Đề xuất UI/UX:** thêm link "Quên mật khẩu?" cạnh nhãn Mật khẩu. Nếu chưa có luồng tự đặt lại mật khẩu, link mở hướng dẫn liên hệ quản trị viên. Bỏ dòng lưu ý. Thống nhất quy định mật khẩu ở cả hai trang.

### B2. Tổng quan `/student/dashboard`
**Lỗi / chưa ổn**
- `HV-TQ-1` (P0) Lời chào hiện "Chào 1," vì tên "Demo 1" bị cắt lấy chữ cuối.
- `HV-TQ-2` (P0) Band mục tiêu ghi 6.0, còn hồ sơ ghi 7.0. Đã chốt lấy theo khóa học, xem `HV-HS-1`.
- `HV-TQ-3` (P1) Ô "Bài tập hôm nay: 0 bài" trong khi có 1 bài cần làm lại, hạn ngày mai. Học viên tưởng không có việc gì phải làm.
- `HV-TQ-4` (P1) "Bài gần nhất: 0%" đặt cạnh "Đang ở đây 5.0" dễ gây hiểu nhầm. Số 5.0 lấy từ đâu thì trang không nói.
- `HV-TQ-5` (P2) Thẻ đen "Buổi học tiếp theo" có khoảng trống lớn. Heatmap chỉ chiếm nửa trái khung, chú thích nằm lạc ở góc phải.
- `HV-TQ-6` (P2) Tên khóa "Advanced IELTS Listening & Reading" lặp lại 7 lần trên một màn hình.

**Đề xuất UI/UX:** sắp xếp lại theo câu hỏi "hôm nay tôi cần làm gì":
1. **Hàng 1: Việc cần làm** (rộng 2/3). Danh sách bài cần làm lại, sắp hết hạn, chưa mở. Mỗi dòng có tên bài, hạn kèm đếm ngược ("còn 18 giờ") và một nút chính ("Làm lại"). Bên phải (1/3): **Buổi học tiếp theo** dạng gọn: giờ, ngày, nút "Vào lớp" hoặc "Xem lịch".
2. **Hàng 2: Lộ trình band.** Một thanh tiến độ gồm các mốc Đầu vào → Hiện tại → Mục tiêu. Có dòng nguồn: "Theo khóa IR221226 · ước lượng từ 5 lượt gần nhất".
3. **Hàng 3:** 3 thẻ số liệu (Gia hạn còn lại, Điểm phạt, Thông báo chưa đọc). Bỏ thẻ "Bài tập hôm nay" vì đã có hàng 1.
4. **Chuỗi học:** heatmap trải hết chiều ngang hoặc thu gọn còn 7 ô của tuần này.
5. Tên khóa chỉ ghi một lần ở đầu khối lộ trình.

### B3. Lịch học `/student/calendar`
**Lỗi / chưa ổn**
- `HV-LH-1` (P2) Tuần không có buổi nào: 7 ô cùng ghi "Không có lịch", bên dưới lại một khung trống nữa.
- `HV-LH-2` (P2) Không có gợi ý buổi gần nhất (22/12) khi tuần hiện tại trống.

**Đề xuất UI/UX:** tuần trống thì ẩn chữ trong từng ô, chỉ để một dòng: "Tuần này không có buổi học · Buổi gần nhất: Thứ 3, 22/12 lúc 21:00 →" (bấm vào nhảy tới tuần đó).

### B4. Khóa học `/student/courses`
**Lỗi / chưa ổn**
- `HV-KH-1` (P2) Một thẻ chiếm 1/3 chiều ngang, phần còn lại trống. Thiếu ngày kết thúc thì hiện "– —".
- `HV-KH-2` (P2) Hiện chữ "Múi giờ lớp: Asia/Ho_Chi_Minh".
- `HV-KH-3` (P2) Thẻ ghi trạng thái "Sắp mở", tab lại ghi "Sắp khai giảng". Tab không có số đếm như trang Bài tập.

**Đề xuất UI/UX:** hiển thị dạng danh sách rộng hết trang. Mỗi khóa một hàng: mã, tên, giáo viên, lịch ("Thứ 3, Thứ 6 · 21:00–23:00"), ngày khai giảng, tiến độ bài tập (x/y), nút "Bài tập" và "Lịch". Thiếu ngày kết thúc thì ghi "Học cuốn chiếu". Thống nhất một tên trạng thái "Sắp khai giảng". Thêm số đếm vào tab.

### B5. Bài tập `/student/assignments`
**Lỗi / chưa ổn**
- `HV-BT-1` (P1) Tab trộn hai kiểu phân loại: theo thời gian (Hôm nay, Sắp mở, Quá hạn) và theo kết quả (Đã đạt, Cần làm lại).
- `HV-BT-2` (P1) Điểm ghi bằng % ("Điểm cao nhất: 0%"), trang khác ghi band. Xem `HV-KQ-1`.
- `HV-BT-3` (P2) Dòng nhãn quá dày: Reading, Đã nộp, tên khóa, Số lần làm, Điểm cao nhất.

**Đề xuất UI/UX:** chia thành 3 nhóm, xếp theo thứ tự cần làm: **Cần làm** (chưa đạt, còn hạn, sắp hết hạn lên đầu) / **Sắp mở** / **Đã xong** (đạt hoặc hết hạn). Mỗi bài một hàng: tên bài, hạn kèm đếm ngược, điểm tốt nhất "0/1 câu · cần ≥ 70%", số lượt, nút chính ("Làm bài" hoặc "Làm lại"). "Xin gia hạn" là link phụ, chỉ hiện khi bài còn hạn và còn lượt gia hạn.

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

### B7. Luyện thi `/student/practice`
**Lỗi / chưa ổn**
- `HV-LT-1` (P1) "Lượt thi gần đây": nhiều dòng giống hệt nhau ("Huhu (v3) (v5) · Part · Đã nộp · 0%"), không có ngày giờ, không phân biệt được.
- `HV-LT-2` (P1) Thẻ đề ghi "Mục tiêu 6.5", dễ lẫn với mục tiêu của học viên.
- `HV-LT-3` (P2) Nút "Chọn chế độ & Làm bài" lặp lại trên mọi dòng.

**Đề xuất UI/UX:** tách 2 tab: **Thư viện đề** / **Lịch sử làm bài**.
- **Thư viện đề:** mỗi đề có kỹ năng, "Độ khó: band 6.5", số passage, số câu, thời gian, điểm tốt nhất của mình nếu đã làm. Bấm cả thẻ để mở. Nút ngắn "Làm bài".
- **Lịch sử làm bài:** bảng gồm ngày giờ (giờ Việt Nam), đề, chế độ, số câu đúng, thời gian làm, link "Xem kết quả".

### B8. Chi tiết đề `/student/practice/:id`
**Lỗi / chưa ổn**
- `HV-CD-1` (P2) Chỉ có một chế độ "Luyện từng phần" mà vẫn hiện nút radio. Khung chỉ rộng nửa trang.
- `HV-CD-2` (P1) "Đọc & Học từ vựng" mở cả giao diện phòng thi lồng vào cuối trang hiện tại. Phải cuộn xuống mới thấy, và có hai thanh cuộn lồng nhau.
- `HV-CD-3` (P2) Hai nút hành động nằm lệch sang bên phải, xa nội dung.

**Đề xuất UI/UX:**
- **Bố cục:** bên trái là danh sách Passage có ô chọn (số câu, thời gian). Bên phải là thẻ "Bắt đầu" với 2 lựa chọn rõ ràng: **Làm bài tính giờ** (nút chính) và **Đọc & học từ vựng (không tính giờ)** (nút phụ).
- **Chế độ đọc:** mở thành màn hình riêng giống phòng thi, không lồng vào trang.
- **Radio chế độ:** khi chỉ có một chế độ thì bỏ.

### B9. Phòng thi `/student/exam/:id`
**Lỗi / chưa ổn**
- `HV-PT-1` (P0) Đáp án hiện "NOT_GIVEN NOT GIVEN": mã hệ thống lẫn vào nhãn, và không cùng kiểu chữ với TRUE/FALSE.
- `HV-PT-2` (P0) "Đã lưu lúc 08:45:18" là giờ UTC. Xem A-1.
- `HV-PT-3` (P1) Khi vào từ bài tập, bộ đếm giờ chỉ còn 04:56 thay vì 20:00 mà không có lời giải thích nào.
- `HV-PT-4` (P1) Phòng thi không cho biết đang làm bài tập hay luyện tự do, cũng không hiện hạn nộp.
- `HV-PT-5` (P1) Bôi đen chữ khi bật Highlight không thấy được tô màu. "Chữ lớn hơn" đổi tên nút nhưng cỡ chữ bài đọc trông không đổi. Cần kiểm tra bằng tay.
- `HV-PT-6` (P2) Chữ tiến độ "0/1 câu (0%)" bị xuống 3 dòng ở thanh trên cùng.
- `HV-PT-7` (P2) Hướng dẫn chung chung "Complete the items below." thay vì hướng dẫn thật của nhóm câu.
- `HV-PT-8` (P2) Thanh dưới cùng chỉ có "P1" và một ô số "1". Câu đã gắn cờ chỉ có một chấm cam rất nhỏ.

**Đề xuất UI/UX:**
- **Thanh trên cùng, trái sang phải:** Thoát · tên đề kèm nhãn "Bài tập · hạn 10:23 16/12" hoặc "Luyện tự do" · khoảng trống · trạng thái lưu · đồng hồ (rê chuột ra giải thích, ví dụ "Thời gian còn lại của lượt đang làm dở") · Nộp bài.
- **Tiến độ:** viết một dòng "1/1 câu". Thanh màu chỉ dùng làm phụ.
- **Highlight:** bôi đen chữ thì hiện menu nhỏ ngay tại chỗ: "Tô màu · Lưu vào sổ từ · Bỏ tô". Không cần bật công tắc trước.
- **Thanh câu hỏi dưới cùng:** ô câu đã trả lời tô đầy, câu gắn cờ có biểu tượng cờ, có chú thích màu. Rê chuột vào thì hiện "Câu 1 · đã trả lời · đã gắn cờ".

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

### B11. Sổ từ vựng `/student/vocab-notebook`
> **Cập nhật 15/12/2026: chủ dự án chốt làm lại gọn.** Sổ từ vựng chỉ là kho từ (thêm bằng menu bôi đen Highlight · Note · Sổ từ vựng) và nút Xuất ra Google Sheet. Xem `tasks/hoc-vien/B11-so-tu-vung.md`. Các mục dưới đây không còn áp dụng.

**Lỗi / chưa ổn**
- `HV-TV-1` (P2) Khi chưa có từ nào: vẫn hiện 3 thẻ số 0, nhãn "Cần ôn tập", "0%", cùng ô tìm và bộ lọc. Tiêu đề "Chưa có từ vựng nào phù hợp" lại là câu dành cho lúc lọc không ra kết quả.
- `HV-TV-2` (P1) Lưu từ thành công mà không có thông báo xác nhận. Xem A-7.
- `HV-TV-3` (P2) Có nhãn "Cần ôn tập" nhưng không có chức năng ôn tập.
- `HV-TV-4` (P2) Bảng có 7 cột, cột câu ngữ cảnh rất chật, nút xóa màu đỏ chỉ có biểu tượng.

**Đề xuất UI/UX:**
- **Khi sổ trống:** chỉ hiện phần hướng dẫn "Sổ từ vựng đang trống", 3 bước cách lưu từ và nút "Mở một bài đọc".
- **Khi có từ:** mỗi từ một thẻ hoặc một hàng gọn (từ, loại từ, nghĩa, câu ngữ cảnh có tô từ, nguồn). Nút "Đã thuộc" bấm một lần là đổi trạng thái.
- **Ôn tập:** thêm nút "Ôn tập (x từ)" mở chế độ thẻ lật (flashcard). Đây là đề xuất tính năng, không bắt buộc.

### B12. Gia hạn `/student/extensions`
**Lỗi / chưa ổn**
- `HV-GH-1` (P1) Ô chọn ngày giờ hiện kiểu Mỹ `12/17/2026, 10:23 AM`. Xem A-3.
- `HV-GH-2` (P1) Ô "Lý do" bắt buộc mà không có dấu \*. Lỗi hiện ở khung đầu form thay vì dưới ô. Xem A-4, A-5.
- `HV-GH-3` (P2) Hai thẻ "1/3 lượt" và "2 lượt còn lại" nói cùng một điều. Tiêu đề "Lịch sử yêu cầu gia hạn" lại có dòng "Danh sách các yêu cầu gia hạn bạn đã gửi" ngay dưới.
- `HV-GH-4` (P2) Tên "Xin gia hạn tự động" khó hiểu.

**Đề xuất UI/UX:** đầu trang một dòng "Còn 2/3 lượt gia hạn trong tháng 12". Form gọn: chọn bài → chọn hạn mới (bộ chọn có giới hạn +7 ngày, gợi ý nhanh "+1 ngày", "+2 ngày", "+3 ngày") → lý do → nút "Gửi yêu cầu". Bên dưới ghi "Yêu cầu được duyệt tự động nếu còn lượt". Bảng lịch sử để bên dưới, bỏ dòng mô tả trùng.

### B13. Điểm phạt `/student/penalties`
**Lỗi / chưa ổn**
- `HV-DP-1` (P0) Câu tiếng Anh kèm mã ID: "Automatic penalty reversal upon auto-approved extension request #6b20b292eec531b98e80d1f0".
- `HV-DP-2` (P1) Hai dòng cùng "+1" nhưng tổng điểm là 0. Học viên không hiểu dòng thứ hai là dòng gỡ điểm. Có dòng ghi "Hoàn tác bởi: Demo 1", như thể học viên tự gỡ điểm phạt cho mình.
- `HV-DP-3` (P2) Tên trang "Sổ điểm phạt & Kỷ luật" và cột "Lý do & Dấu vết kiểm toán" nặng nề.

**Đề xuất UI/UX:** đổi tên trang thành "Điểm phạt". Mỗi lần phạt là một hàng: bài tập, lý do ("Trễ hạn 06:00 13/12"), điểm. Nếu đã gỡ thì gạch ngang số điểm và thêm dòng phụ "Đã gỡ 10:22 15/12 vì bài được gia hạn". Bản ghi gỡ điểm không thành một hàng riêng. Không hiện mã ID.

### B14. Thông báo `/student/notifications`
**Lỗi / chưa ổn**
- `HV-TB-1` (P0) Ngày dạng máy: "trước 2026-12-13T06:00:00+07:00".
- `HV-TB-2` (P1) Bấm vào thông báo không đi tới bài liên quan. "Cảnh báo: Bài tập đã quá hạn" không nói là bài nào.
- `HV-TB-3` (P2) Nhãn "Cảnh báo quá hạn" rồi tiêu đề lại bắt đầu bằng "Cảnh báo:".

**Đề xuất UI/UX:** nhóm theo ngày (Hôm nay / Hôm qua / Trước đó). Mỗi thông báo có biểu tượng loại, tiêu đề có tên bài, giờ tương đối ("2 ngày trước", rê chuột thấy giờ đầy đủ). Bấm cả thẻ thì mở bài liên quan và tự đánh dấu đã đọc. Bỏ nút "Đánh dấu đã đọc" trên từng thẻ, giữ nút "Đánh dấu tất cả".

### B15. Góp ý ẩn danh `/student/feedback`
- `HV-GY-1` (P1) Lỗi "Nội dung góp ý phải có tối thiểu 10 ký tự" hiện ở đầu form thay vì dưới ô. Xem A-4.
- `HV-GY-2` (P2) Sau khi gửi không có gì cho biết góp ý đã tới đâu.

**Đề xuất UI/UX:** báo lỗi ngay dưới ô. Gửi xong hiện "Cảm ơn bạn, góp ý đã được gửi ẩn danh tới quản trị viên" và nút "Gửi góp ý khác".

### B16. Hồ sơ `/student/profile`
**Lỗi / chưa ổn**
- `HV-HS-1` (P0) "Mục tiêu IELTS Band 7.0" lệch với 6.0 ở tổng quan.
- `HV-HS-2` (P2) Khối bên trái có khoảng trống lớn. Nút "Xác nhận đổi mật khẩu" màu đỏ. Tiêu đề viết hoa từng chữ.
- `HV-HS-3` (P1) Lỗi mật khẩu gộp vào một khung đỏ, không nói rõ ô nào sai (mật khẩu hiện tại sai hay hai mật khẩu mới không khớp).

**Đề xuất UI/UX:**
- **Dùng chung một mẫu** với hồ sơ giáo viên: (1) Thông tin cá nhân, (2) Học tập, (3) Bảo mật.
- **Học tập:** band đầu vào và band mục tiêu lấy theo khóa, chỉ để xem, ghi rõ "Theo khóa IR221226" (đã chốt).
- **Bảo mật:** quy định mật khẩu hiện thành danh sách tự đánh dấu khi gõ (✓ 8 ký tự, ✓ chữ hoa…). Báo "Mật khẩu xác nhận không khớp" ngay dưới ô xác nhận.

---

## C. Luồng giáo viên — theo từng trang

### C1. Tổng quan `/teacher/dashboard`
**Lỗi / chưa ổn**
- `GV-TQ-1` (P0) "Khóa học hoạt động 0" và "Bài tập đã giao gần đây (0)", trong khi khóa IR221226 đã có học viên và bài giao.
- `GV-TQ-2` (P0) "Buổi học sắp diễn ra (0)", trong khi lịch tháng có buổi 22/12, 25/12, 29/12.
- `GV-TQ-3` (P1) Trang quá ít thông tin, gần như trống cả màn hình.

**Đề xuất UI/UX:**
1. **Hàng 1: Cần chú ý.** Đếm số và bấm vào được: học viên chưa nộp bài sắp hết hạn, học viên dưới ngưỡng 70%, bản dịch chờ chấm, yêu cầu gia hạn mới, khóa chờ duyệt.
2. **Hàng 2:** "Buổi dạy tiếp theo" kèm nút mở link Meet, và "Bài giao gần đây" kèm tỉ lệ đã nộp và đã đạt.
3. **Hàng 3:** 3 thẻ số liệu (Khóa học, Học viên, Đề đã xuất bản).

Mọi số đếm dùng chung quy tắc trạng thái khóa đã chốt (tự chuyển theo ngày).

### C2. Lịch dạy `/teacher/calendar`
**Lỗi / chưa ổn**
- `GV-LD-1` (P1) Hộp "Lên lịch buổi học": ngày `12/15/2026`, giờ `07:30 PM`. Xem A-3.
- `GV-LD-2` (P1) Hộp lên lịch chọn được khóa "Sắp mở", trang Giao bài thì không. Hai nơi không nhất quán.
- `GV-LD-3` (P2) Tên trang "Lịch giảng dạy & Giao bài tập" ghép hai việc. Dòng "Nhấn buổi học để sửa/xóa · Nhấn bài tập để xem kết quả" nhỏ, dễ bỏ qua.

**Đề xuất UI/UX:** đổi tên trang thành "Lịch dạy". Giữ lịch tuần và lịch tháng (lịch tháng đang dùng tốt). Bấm vào ô ngày trống thì mở hộp lên lịch với ngày đã điền sẵn. Rê chuột vào buổi học thì hiện giờ, khóa và link Meet.

### C3. Học viên `/teacher/students`
- `GV-HV-1` (P2) Cột thời gian học ghi "52 phút / 7 ngày: 52 phút", lặp số. Thiếu thông tin hữu ích cho giáo viên.

**Đề xuất UI/UX:** các cột: Học viên · Khóa · Điểm gần nhất · Bài chưa nộp · Điểm phạt · Hoạt động gần nhất. Có bộ lọc theo khóa, sắp xếp được, bấm cả hàng để mở chi tiết.

### C4. Chi tiết học viên `/teacher/students/:id`
- `GV-CH-1` (P0) Lý do điểm phạt là câu tiếng Anh kèm mã ID. Cột "Bài tập liên quan" trống.
- `GV-CH-2` (P1) Bảng "Tiến độ bài tập" không mở được từng lượt nộp.

**Đề xuất UI/UX:** đầu trang ghi tên, khóa, band (theo khóa), điểm phạt. Chia tab: Bài tập (mỗi bài mở ra xem các lượt và câu sai) / Điểm phạt / Thời gian học.

### C5. Khóa học `/teacher/courses` và Tạo/Sửa khóa `/teacher/courses/new`, `/:id`
**Lỗi / chưa ổn**
- `GV-KH-1` (P0) Trạng thái chọn tay ("Sắp mở") khiến giáo viên không giao bài được. **Đã chốt: tự chuyển theo ngày** (xem D, đợt 1).
- `GV-KH-2` (P1) Form tạo khóa dùng bong bóng báo lỗi mặc định của trình duyệt, tiếng Anh. Ngày hiện `mm/dd/yyyy`, giờ hiện `09:00 PM`.
- `GV-KH-3` (P1) Trang "Chỉnh sửa khóa học" đặt danh sách học viên trên form. Band của học viên hiện "Chưa cập nhật".
- `GV-KH-4` (P2) Danh sách khóa chỉ có một dòng, thiếu ngày khai giảng và số bài đã giao.

**Đề xuất UI/UX:**
- **Danh sách khóa:** mỗi khóa một hàng gồm mã, tên, nhãn trạng thái (tự tính), lịch, ngày khai giảng, số học viên, số bài đã giao, và các nút "Học viên", "Bài tập", "Sửa".
- **Form khóa học, 3 khối:**
  1. Thông tin (mã, tên, hình thức, band xuất phát → mục tiêu)
  2. Thời gian (ngày khai giảng, ngày kết thúc, lịch cố định hằng tuần, link Meet)
  3. Mô tả
- **Trạng thái:** chỉ để xem, kèm dòng giải thích, ví dụ "Tự chuyển sang Đang hoạt động ngày 22/12/2026".
- **Danh sách học viên:** bỏ khỏi trang sửa, đã có trang "Học viên lớp".

### C6. Học viên lớp `/teacher/courses/:id/students`
- `GV-HL-1` (P2) Có cả ô tìm kiếm lẫn ô chọn học viên cho cùng một việc. Nút "Thêm vào lớp" bị làm mờ. Cột band hiện "—".

**Đề xuất UI/UX:** gộp thành một ô vừa gõ tìm vừa chọn (gõ tên hoặc email ra gợi ý), chọn được nhiều học viên, rồi bấm "Thêm vào lớp". "Rút khỏi lớp" giữ hộp xác nhận, ghi rõ dữ liệu bài làm có được giữ lại không.

### C7. Kho đề `/teacher/question-bank`
**Lỗi / chưa ổn**
- `GV-KD-1` (P1) Mỗi phiên bản là một dòng riêng. Tên đề bị cộng dồn hậu tố "(v3) (v5) (v6)". Có 3 bản nháp trùng tên. Nhãn "Reading v6" trộn kỹ năng với phiên bản.
- `GV-KD-2` (P1) Nút "Bản v6", "Bản v7" không cho biết bấm vào sẽ làm gì (tạo phiên bản nháp mới).
- `GV-KD-3` (P0) "Xuất bản" có hiệu lực ngay, không xác nhận, không hoàn tác.
- `GV-KD-4` (P2) Mỗi dòng có tới 4 nút. Nút xóa màu đỏ chỉ có biểu tượng.
- `GV-KD-5` (P0) Không có cách gỡ xuất bản. Đề đã xuất bản chỉ có thể bị xóa hẳn. Cần thêm "Gỡ xuất bản" (ẩn với học viên, giữ nguyên lượt làm cũ).

**Đề xuất UI/UX:**
- **Mỗi đề một dòng:** tên gốc, kỹ năng, trạng thái của phiên bản mới nhất, "v6 · sửa 15/12".
- **Phiên bản cũ:** mở ra xem trong mục "Lịch sử phiên bản".
- **Hành động:** nút chính "Sửa". Menu "⋯" chứa Xem trước · Tạo bản nháp mới · Xuất bản · Xóa.
- **Đặt tên:** không tự thêm "(vN)" vào tên đề.
- **Xuất bản:** hỏi xác nhận, nói rõ ai sẽ thấy đề, ví dụ "Học viên sẽ thấy đề này trong Thư viện luyện thi".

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

### C9. Xem trước đề `/teacher/question-bank/:id/preview`
- Dùng chung giao diện với phòng thi, nên các lỗi `HV-PT-1`, `HV-PT-7` cũng xuất hiện ở đây. Nút "Thoát phòng thi" nên đổi thành "Đóng xem trước".

### C10. Ghép Full Test `/teacher/question-bank/full-test-builder`
- `GV-FT-1` (P1) Mọi nguồn đều tên "Passage 1", không phân biệt được. Danh sách bị cắt trong khung cuộn nhỏ.

**Đề xuất UI/UX:** mỗi nguồn hiện tiêu đề bài đọc, tên đề và số câu. Có ô lọc theo đề. Kéo thả để sắp thứ tự ở cột phải. Nút xuất bản nằm cố định ở cuối.

### C11. Giao bài `/teacher/assignments/new`
**Lỗi / chưa ổn**
- `GV-GB-1` (P0) "Chưa có khóa học nào đang hoạt động (đã chọn 0/0)": giáo viên không giao được bài.
- `GV-GB-2` (P1) Ngày giao hiện `12/15/2026`. Tên trang "Giao bài tập hằng ngày" khác tên menu "Giao bài tập".

**Đề xuất UI/UX:** cho chọn khóa "Sắp khai giảng" và "Đang hoạt động", có nhãn trạng thái cạnh tên. Đề chọn qua ô vừa gõ tìm vừa chọn, có xem trước số câu và thời gian. Tiêu đề bài giao tự điền từ tên đề và ngày, giáo viên sửa được. Khung giờ mở/đóng giữ như hiện tại (đang rõ ràng).

### C12. Bài tập đã giao `/teacher/assignments` và Kết quả `/:id/results`
- `GV-BG-1` (P0) Bài hiện "Hết hạn" trong khi học viên đã được gia hạn đến 16/12.
- `GV-BG-2` (P1) Trang kết quả không xem được bài làm và câu sai của từng lượt nộp. Bấm tên học viên lại mở trang hồ sơ học viên.
- `GV-BG-3` (P2) Danh sách chỉ lọc được theo khóa. Thiếu tìm kiếm và lọc trạng thái.

**Đề xuất UI/UX:**
- **Danh sách:** mỗi bài giao ghi tiến độ "1/1 đã nộp · 0/1 đạt" và "1 được gia hạn".
- **Trang kết quả, đầu trang:** tỉ lệ đạt, và câu sai nhiều nhất cả lớp. Giáo viên biết nên chữa câu nào.
- **Trang kết quả, từng học viên:** mỗi hàng mở ra xem từng lượt nộp.

### C13. Chấm bài dịch `/teacher/translations`
- `GV-CD-1` (P1) Hai tầng tab (Chờ chấm/Tất cả, cộng thêm Theo bài tập/Theo Passage IELTS v2). Có chữ "IELTS v2", ">=70%".
- Chưa kiểm tra được màn hình chấm, vì không có bài dịch nào.

**Đề xuất UI/UX:** gộp thành một tầng tab (Chờ chấm · Đã chấm) và một bộ lọc Nguồn (Bài tập / Luyện tự do). Đổi chữ thành "≥ 70%".

### C14. Gia hạn `/teacher/extensions`
- `GV-GH-1` (P1) Không có trong menu bên trái, chỉ vào được qua nút "Lịch sử gia hạn" ở trang Thông báo.

**Đề xuất UI/UX:** thêm "Gia hạn" vào menu, nhóm "Lớp học", có số đếm yêu cầu mới.

### C15. Thông báo `/teacher/notifications`
- `GV-TB-1` (P0) Ngày dạng máy: "2026-12-16T10:23:00+07:00", "(2026-12-15 – 2026-12-21)".
- `GV-TB-2` (P2) Hai lời nhắc "Nhắc lên lịch giao bài" gần như giống hệt nhau, cách nhau một ngày. Nhãn "Hạn mức tự gia hạn: 3 lượt/tháng" đặt lạc chỗ.

**Đề xuất UI/UX:** giống `HV-TB`. Các lời nhắc giống nhau gộp thành một và cập nhật lại nội dung thay vì tạo thông báo mới. Lời nhắc có nút "Giao bài ngay".

### C16. Hồ sơ `/teacher/profile`
- `GV-HS-1` (P2) Bố cục khác hồ sơ học viên. Tiêu đề viết hoa từng chữ. Nút đổi mật khẩu màu đỏ. Hiện "GMT+7 (Asia/Ho_Chi_Minh)".

**Đề xuất UI/UX:** dùng chung mẫu với `HV-HS` (Thông tin · Đăng nhập & bảo mật). Phần đổi email và đổi mật khẩu gộp vào khối Bảo mật.

---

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

## Phụ lục: bảng thuật ngữ đề xuất

| Đang dùng | Nên dùng |
|---|---|
| Sắp mở / Sắp khai giảng | Sắp khai giảng |
| Phòng thi CBT / Phòng thi IELTS v2 | Phòng thi |
| Part Practice / Luyện từng phần | Luyện từng phần |
| Mục tiêu 6.5 (trên đề) | Độ khó: band 6.5 |
| Sổ điểm phạt & Kỷ luật | Điểm phạt |
| Lý do & Dấu vết kiểm toán | Lý do |
| Xin gia hạn tự động | Xin gia hạn |
| Giao bài tập hằng ngày | Giao bài tập |
| Lịch giảng dạy & Giao bài tập | Lịch dạy |
| PUBLISHED · v6 | Đã xuất bản · phiên bản 6 |
| >=70% | ≥ 70% |
