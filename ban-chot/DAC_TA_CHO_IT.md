# Đặc tả bản chốt cho IT

Cập nhật 15/12/2026, lần 2. Bản chốt nằm trong thư mục `ban-chot/`: mở `ban-chot/index.html`, chọn cổng học viên hoặc cổng giảng viên. Đây là giao diện mẫu bằng HTML tĩnh với dữ liệu mẫu, không phải mã chạy thật. IT làm lại trên mã nguồn website theo giao diện và quy định ở đây.

Thư mục `mockups/` là bản góp ý vòng 1, giữ lại để tra mã vấn đề (HV-…, GV-…, A-…). Khi hai bản khác nhau thì theo `ban-chot/`.

## 1. Quy định cốt lõi

Chủ dự án đã chốt các quy định dưới đây. Con số nằm trong `chung/quy-dinh.js`; cột "Khóa" là tên trong file đó.

| Quy định | Khóa | Mặc định |
|---|---|---|
| Ngày nào cũng giao một bài, bắt buộc. Bài mở giờ này | `giaoBai.gioMo` | `06:00` |
| Hạn là giờ này sáng hôm sau ngày mở | `giaoBai.gioHan` | `06:00` |
| Ngày có buổi học online thì không giao bài | `giaoBai.khongGiaoNgayCoBuoiHoc` | `true` |
| Bài hoàn thành khi có một lượt đạt từ ngưỡng này, áp dụng cho mọi loại bài, kể cả nghe chép | `nguongDat` | `70` (%) |
| Số đơn xin nộp muộn mỗi học viên mỗi tháng | `donNopMuon.luotMoiThang` | `3` |
| Chỉ xin nộp muộn cho bài của ngày hôm đó, khi bài còn hạn | `donNopMuon.chiBaiHomNay` | `true` |
| Hạn mới xa nhất, tính từ hạn hiện tại | `donNopMuon.toiDaNgay` | `7` (ngày) |
| Còn lượt là duyệt ngay, không chờ giáo viên | `donNopMuon.tuDuyet` | `true` |
| Báo giáo viên khi học viên gửi đơn | `donNopMuon.baoGiaoVien` | `false` (chỉ ghi vào báo cáo tháng) |
| Lý do trong đơn, số ký tự tối thiểu | `donNopMuon.lyDoToiThieu` | `10` |
| Điểm phạt khi quá hạn mà chưa đạt và không có đơn | `diemPhat.moiBaiQuaHan` | `1` |
| Gửi email cho giáo viên phụ trách mỗi lần học viên bị điểm phạt | `diemPhat.emailGiaoVien` | `true` |
| Google Sheet nhận báo cáo tháng | `baoCaoThang.googleSheet` | chủ dự án gửi link |
| Ngày và giờ gửi báo cáo tháng | `baoCaoThang.ngayGui`, `gioGui` | ngày cuối tháng, `23:00` |
| Nghe chép: tự hiện 1 từ gợi ý sau mỗi số lần nghe này | `ngheChep.goiYMoiLanNghe` | `10` |
| Nghe chép: tới lần nghe này mà chưa đúng thì câu thành Chưa hoàn thành | `ngheChep.toiDaLanNghe` | `50` |

**Không có đơn xin bỏ bài.** Giao diện không có nút, ô chọn hay loại đơn nào cho việc này.

### Cách tính "đạt"
- Số cần đúng = làm tròn lên (tổng × ngưỡng / 100). Với ngưỡng 70%: 8 câu cần 6, 10 câu cần 7, 13 câu cần 10.
- Luyện đề: số câu đúng của lượt.
- Dịch bài: điểm giáo viên chấm trên thang 10 (cần từ 7/10).
- Nghe chép: số câu chép đúng 100%. Câu bỏ qua hoặc hết lượt nghe tính 0.
- Lấy lượt tốt nhất. Làm bao nhiêu lượt cũng được: **không có giới hạn số lượt**, vì giới hạn lượt có thể khiến học viên không bao giờ hoàn thành được bài bắt buộc.

## 2. Trạng thái của một bài với một học viên

| Trạng thái | Khi nào | Chữ trên giao diện |
|---|---|---|
| Sắp mở | Chưa tới giờ mở | Sắp mở |
| Chưa làm | Đã mở, chưa có lượt nào, còn hạn | Chưa làm |
| Chưa đạt | Có lượt, chưa lượt nào đạt, còn hạn | Cần làm lại |
| Hoàn thành | Có một lượt đạt (trước hay sau hạn đều được) | Hoàn thành |
| Quá hạn | Hết hạn, chưa đạt | Quá hạn, vẫn phải làm |

Bài Quá hạn vẫn nằm ở tab **Cần làm** của học viên, không chuyển sang tab Hoàn thành. Học viên vẫn làm được và bài chuyển sang Hoàn thành khi đạt. Điểm phạt đã tính thì giữ nguyên.

Máy chủ quyết định trạng thái và điểm phạt. Giao diện chỉ hiển thị.

### Đơn xin nộp muộn
Học viên chỉ xin được cho **bài hôm nay**: bài đang mở, tức là mở lúc 06:00 hôm nay và hạn 06:00 sáng mai. Bài đã quá hạn hay bài của ngày khác thì không xin được. Đơn gửi được khi đủ cả năm điều kiện:
1. Bài là bài hôm nay và chưa Hoàn thành.
2. Bài còn hạn.
3. Tháng hiện tại (giờ Việt Nam) còn lượt.
4. Hạn mới sau hạn hiện tại và không quá `toiDaNgay` ngày.
5. Lý do có từ `lyDoToiThieu` ký tự.

Đủ điều kiện thì đơn được duyệt ngay (`tuDuyet = true`): hạn của bài với học viên đó đổi thành hạn mới, lượt tháng giảm 1. Giáo viên **không** nhận thông báo (`baoGiaoVien = false`); đơn chỉ được ghi vào báo cáo tháng. Mỗi bài xin một lần. Hết lượt thì nút "Xin nộp muộn" ẩn và trang Bài tập ghi rõ: bài vẫn phải làm, quá hạn sẽ bị điểm phạt, lượt mới có từ ngày 1 tháng sau.

Trên giao diện, link "Xin nộp muộn" chỉ có ở dòng "Bài hôm nay" (B05) và ở B02. Hộp đơn không có ô chọn bài.

### Điểm phạt
Đúng giờ hạn (hạn sau cùng, đã tính đơn), nếu bài chưa Hoàn thành thì cộng `moiBaiQuaHan` điểm, một lần cho mỗi bài. Nên chạy bằng tác vụ hẹn giờ ở máy chủ lúc 06:00 mỗi ngày, không tính lúc học viên mở trang.

Mỗi lần cộng điểm phạt, máy chủ gửi **một email cho giáo viên phụ trách khóa** (`emailGiaoVien = true`): tên học viên, tên bài, ngày giao, hạn, lượt tốt nhất. Nhiều học viên cùng bị phạt ở một bài thì gộp vào một email. Giáo viên cũng thấy thông báo này trong chuông và ở C04, tab Điểm phạt.

### Ngày không giao bài
Ngày có buổi học online của khóa thì không giao bài (`khongGiaoNgayCoBuoiHoc = true`). Ở trang Giao bài (C11), bộ chọn ngày khóa các ngày đó và báo lỗi nếu giáo viên gõ tay. Hệ thống không tự tạo bài; giáo viên giao từng ngày. C01 có dải "Lịch giao bài 7 ngày tới" để thấy ngay ngày nào chưa có bài, và chuông nhắc khi còn ngày trống.

### Báo cáo tháng vào Google Sheet
Ngày cuối tháng lúc `gioGui`, máy chủ ghi vào Google Sheet của chủ trung tâm (`baoCaoThang.googleSheet`) một tab mới tên `MM/yyyy`, mỗi học viên một dòng:

| Cột | Ví dụ |
|---|---|
| Khóa | IR221226 |
| Học viên | Lê Minh Anh |
| Giáo viên | Trần Thu Hà |
| Số điểm phạt trong tháng | 1 |
| Bài bị phạt (tên, ngày giao) | Grammar 01 · Tenses (10/12) |
| Số đơn nộp muộn đã dùng | 1/3 |
| Bài đã xin nộp muộn (tên, hạn cũ, hạn mới, lý do) | Reading 01 (06:00 15/12 → 06:00 16/12, "Đi khám…") |
| Số bài hoàn thành / số bài được giao | 18/24 |

Bài của ngày cuối tháng có hạn 06:00 ngày 1 tháng sau, nên điểm phạt của bài đó (nếu có) tính vào báo cáo tháng sau. Nếu ghi vào Sheet bị lỗi, máy chủ thử lại sau 1 giờ, tối đa 3 lần, rồi gửi email báo lỗi cho quản trị viên.

## 3. Lựa chọn để IT dễ làm và dễ chỉnh

1. **Một chỗ cho mọi con số.** `chung/quy-dinh.js` ở bản mẫu tương ứng với một bảng cấu hình hoặc API (ví dụ `GET /api/quy-dinh`) ở web thật. Máy chủ chấm bằng chính các con số đó. Chữ trên trang lấy số qua `data-q="nguongDat"` và `data-can="8"`, nên đổi ngưỡng không phải sửa từng trang.
2. **Ngưỡng cố định cho mọi bài.** Trang Giao bài không có ô chọn ngưỡng. Muốn đổi thì đổi một chỗ ở cấu hình.
3. **Đơn tự duyệt, giáo viên không phải làm gì.** Không có trang duyệt đơn, không có nút Duyệt, Từ chối hay Thu hồi. Giáo viên chỉ thấy ai đang nộp muộn ở kết quả từng bài (C12) và chi tiết học viên (C04). Chủ trung tâm xem tổng hợp trong Google Sheet cuối tháng. Muốn báo giáo viên mỗi lần có đơn thì bật `baoGiaoVien = true`.
4. **Gộp trang.** Đơn nộp muộn và Điểm phạt là hộp thoại và tab trong trang Bài tập (B05), không có trang riêng. Khóa học của học viên nằm trong Lịch học (B03). Menu học viên còn 5 mục.
5. **Dùng thành phần có sẵn của trình duyệt:** `<dialog>` cho hộp thoại, `<details>` cho khối gấp mở (quy định trên B05, từng bài ở C04), bảng HTML thường. Ít thư viện, dễ bảo trì.
6. **Màu và khoảng cách là biến CSS** ở đầu `chung/rise.css` (`--iris`, `--t2`, `--line`...). Vòng 3 đổi nhận diện chỉ sửa các biến này.
7. **Ngày giờ một dạng:** `HH:mm dd/MM/yyyy`, giờ Việt Nam, 24 giờ. Bộ chọn ngày tuần bắt đầu thứ 2.
8. **Trạng thái trang khai báo sẵn.** Mỗi trang có JSON `#mock` liệt kê trạng thái (đang tải, trống, lỗi...). Thêm `?it` vào địa chỉ để hiện thanh chuyển trạng thái, `?it=0` để tắt.

## 4. Trang và trạng thái cần làm

Mọi khối dữ liệu cần đủ 4 trạng thái: đang tải, trống, có dữ liệu, lỗi tải. B02 vẽ đủ cả 4, dùng làm mẫu cho trang chưa vẽ đủ: khung xám khi tải, câu giải thích và một nút ở trạng thái trống, câu báo lỗi kèm nút "Thử lại".

| Mã | Trang | Vai | Trạng thái đã vẽ |
|---|---|---|---|
| B01 | Đăng nhập | chung | mặc định, gửi khi trống, sai mật khẩu, quên mật khẩu |
| B02 | Tổng quan (chuỗi ngày học, bài hôm nay) | học viên | có việc, không có việc, đang tải, lỗi tải |
| B03 | Lịch học (gồm khóa học) | học viên | tuần trống, tuần có buổi |
| B05 | Bài tập (gồm đơn nộp muộn, điểm phạt) | học viên | có bài, hết bài, hộp đơn, hộp đơn báo lỗi, hết đơn, tab điểm phạt |
| B06 | Chi tiết bài tập | học viên | cần làm lại, hoàn thành, quá hạn chưa đạt |
| B07 | Luyện thi | học viên | thư viện đề, lịch sử, lịch sử trống |
| B08 | Chi tiết đề | học viên | mặc định, chưa chọn passage |
| B09 | Phòng thi | học viên | vào từ bài tập, luyện tự do, làm tiếp, hộp nộp, hộp thoát, chế độ đọc |
| B10 | Kết quả | học viên | chưa đạt, hoàn thành, đúng 0 câu, luyện tự do, full test |
| B11 | Sổ từ vựng | học viên | có từ, hộp xuất, vừa xuất, chưa có Google Sheet, sổ trống |
| B14 | Thông báo | học viên | có thông báo, trống |
| B15 | Góp ý ẩn danh | học viên | form, báo lỗi, đã gửi |
| B16 | Hồ sơ | học viên | mặc định, lỗi đổi mật khẩu |
| B17 | Nghe chép | học viên | đang chép, sai, đúng, tự gợi ý, hết lượt nghe, kết quả, hộp thoát, hộp nộp sớm |
| C01 | Tổng quan (bài hôm nay, cần xử lý, lịch giao bài 7 ngày) | giáo viên | có việc, không có việc, giáo viên mới |
| C02 | Lịch dạy | giáo viên | lịch tháng, hộp lên lịch, hộp báo lỗi |
| C03 | Học viên | giáo viên | danh sách, trống |
| C04 | Chi tiết học viên | giáo viên | tab bài tập, tab điểm phạt, tab thời gian học |
| C05 | Khóa học | giáo viên | danh sách, tạo, tạo báo lỗi, sửa |
| C06 | Học viên lớp | giáo viên | danh sách, đang chọn, xác nhận rút |
| C07 | Kho đề | giáo viên | danh sách, lịch sử phiên bản, xuất bản, gỡ xuất bản, xóa đề đang dùng, tab nghe chép |
| C08 | Tạo và sửa đề | giáo viên | sửa đề đã xuất bản, nháp, kiểm tra đề báo lỗi, tạo mới |
| C09 | Xem trước đề | giáo viên | xem trước, hiện đáp án |
| C10 | Ghép Full Test | giáo viên | chọn 2 passage, đủ 3, xuất bản khi thiếu |
| C11 | Giao bài tập (khóa ngày có buổi học) | giáo viên | luyện đề, nghe chép, dịch bài, báo lỗi |
| C12 | Bài tập đã giao | giáo viên | danh sách, kết quả một bài |
| C13 | Chấm bài dịch | giáo viên | chờ chấm, đã chấm, màn hình chấm |
| C15 | Thông báo | giáo viên | có thông báo |
| C16 | Hồ sơ | giáo viên | mặc định, lỗi đổi mật khẩu |
| C17 | Soạn bài nghe chép | giáo viên | đang soạn, bài mới chưa có audio |
| A | Thành phần dùng chung | IT | thành phần, form báo lỗi, trang 404 |

## 5. Tiêu chí nghiệm thu cho luồng cốt lõi

1. Cho học viên chưa làm xong bài hôm nay và còn 2/3 đơn, khi mở trang Bài tập, thì chỉ dòng "Bài hôm nay" có link "Xin nộp muộn" và đầu trang ghi "Còn 2/3 đơn nộp muộn trong tháng 12".
2. Khi học viên gửi đơn có lý do 10 ký tự trở lên và hạn mới trong 7 ngày, thì đơn được duyệt ngay, hạn trên bài đổi, số đơn còn lại giảm 1. Giáo viên không nhận email hay thông báo; đơn xuất hiện trong báo cáo tháng.
3. Khi học viên đã dùng hết đơn trong tháng, thì không còn link "Xin nộp muộn" và trang ghi rằng bài vẫn phải làm, quá hạn sẽ bị điểm phạt.
4. Bài của hôm qua trở về trước (đã quá hạn) và bài chưa mở thì không có link "Xin nộp muộn"; API cũng từ chối đơn cho các bài đó.
5. Cho bài 8 câu, khi lượt tốt nhất đúng 5 câu, thì bài ở trạng thái "Cần làm lại" và ghi "cần 6/8"; khi có lượt đúng 6 câu, thì bài chuyển sang "Hoàn thành". Nghe chép 8 câu cũng cần 6 câu chép đúng.
6. Lúc 06:00, bài hạn 06:00 mà chưa đạt và không có đơn thì học viên bị 1 điểm phạt, bài hiện "Quá hạn, vẫn phải làm" ở tab Cần làm, nút làm bài vẫn bấm được, và giáo viên phụ trách nhận một email.
7. Khi đổi `nguongDat` từ 70 thành 80 trong cấu hình, thì chữ "70%" và số câu cần đúng trên mọi trang đổi theo mà không sửa trang nào.
8. Không có chỗ nào trên giao diện học viên cho phép xin bỏ bài.
9. Ở trang Giao bài, khi giáo viên chọn ngày mở 18/12, thì giờ mở 06:00 18/12 và hạn tự đặt 06:00 19/12; giáo viên vẫn sửa được hạn. Ngày có buổi học online (22/12) không chọn được trong lịch, gõ tay thì báo lỗi ngay dưới ô.
10. Ngày cuối tháng lúc 23:00, Google Sheet có tab mới với đủ cột ở mục 2, mỗi học viên một dòng.
11. Trang tổng quan học viên (B02) luôn hiện chuỗi ngày học: số ngày liên tiếp có làm bài và 7 ngày gần nhất.
12. Chỉ dùng bàn phím, học viên mở được hộp đơn, điền và gửi; lỗi hiện ngay dưới ô và trình đọc màn hình đọc được.

## 6. Mặc định đã chọn, chờ chủ dự án duyệt

Mỗi mục đổi được bằng một khóa cấu hình hoặc một chỗ sửa nhỏ.

1. Hạn mới xa nhất 7 ngày (`donNopMuon.toiDaNgay`). Có thể muốn ngắn hơn, ví dụ 1 ngày, để bài không dồn.
2. Mỗi bài chỉ xin nộp muộn một lần.
3. Điểm phạt đã tính thì giữ nguyên, kể cả khi học viên làm đạt sau đó.
4. Báo cáo tháng gửi lúc 23:00 ngày cuối tháng. Bài của ngày cuối tháng hết hạn lúc 06:00 ngày 1, nên điểm phạt của bài đó vào báo cáo tháng sau. Nếu muốn gom đủ thì đổi giờ gửi sang 06:30 ngày 1 tháng sau.
5. Chuỗi ngày học tính ngày có ít nhất một lượt làm bài (bài được giao hoặc luyện tự do), không cần đạt 70%.
6. Chưa có link Google Sheet. Chủ dự án gửi link và cấp quyền chỉnh sửa cho tài khoản dịch vụ của IT.

## 7. Đã bỏ so với mockup vòng 1

- Trang Đơn nộp muộn (C14) của giáo viên, cùng nút "Thu hồi" và dòng đơn "Bị từ chối": đơn tự duyệt, không báo giáo viên, tổng hợp nằm trong Google Sheet cuối tháng.
- Ô chọn bài trong hộp đơn nộp muộn: chỉ xin được cho bài hôm nay.
- Mục "học viên từ 3 điểm phạt" trên tổng quan giáo viên: thay bằng email mỗi lần có điểm phạt.
- Ô chọn ngưỡng đạt và ô "Số lượt làm tối đa" ở trang Giao bài.
- Trang chuyển hướng B04, B12, B13.
- Thanh mockup và danh sách mã vấn đề trên từng trang (chỉ còn thanh trạng thái khi thêm `?it`).
