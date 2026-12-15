# Đặc tả bản chốt cho IT

Cập nhật 15/12/2026. Bản chốt nằm trong thư mục `ban-chot/`: mở `ban-chot/index.html`, chọn cổng học viên hoặc cổng giảng viên. Đây là giao diện mẫu bằng HTML tĩnh với dữ liệu mẫu, không phải mã chạy thật. IT làm lại trên mã nguồn website theo giao diện và quy định ở đây.

Thư mục `mockups/` là bản góp ý vòng 1, giữ lại để tra mã vấn đề (HV-…, GV-…, A-…). Khi hai bản khác nhau thì theo `ban-chot/`.

## 1. Quy định cốt lõi

Chủ dự án đã chốt bốn quy định dưới đây. Con số nằm trong `chung/quy-dinh.js`; cột "Khóa" là tên trong file đó.

| Quy định | Khóa | Mặc định |
|---|---|---|
| Bài tập giao mỗi ngày và bắt buộc. Hạn mặc định là giờ này của ngày mở bài | `giaoBai.gioHanMacDinh` | `23:59` |
| Bài hoàn thành khi có một lượt đạt từ ngưỡng này, áp dụng cho mọi loại bài | `nguongDat` | `70` (%) |
| Số đơn xin nộp muộn mỗi học viên mỗi tháng | `donNopMuon.luotMoiThang` | `3` |
| Hạn mới xa nhất, tính từ hạn hiện tại | `donNopMuon.toiDaNgay` | `7` (ngày) |
| Đơn chỉ gửi được khi bài còn hạn | `donNopMuon.guiTruocHan` | `true` |
| Còn lượt là duyệt ngay, không chờ giáo viên | `donNopMuon.tuDuyet` | `true` |
| Lý do trong đơn, số ký tự tối thiểu | `donNopMuon.lyDoToiThieu` | `10` |
| Điểm phạt khi quá hạn mà chưa đạt và không có đơn | `diemPhat.moiBaiQuaHan` | `1` |
| Học viên hiện ở mục "Cần chú ý" của giáo viên từ số điểm phạt này trong tháng | `diemPhat.baoGiaoVienTu` | `3` |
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
Học viên gửi được khi đủ cả năm điều kiện:
1. Bài chưa Hoàn thành.
2. Bài còn hạn (khi `guiTruocHan = true`).
3. Tháng hiện tại (giờ Việt Nam) còn lượt.
4. Hạn mới sau hạn hiện tại và không quá `toiDaNgay` ngày.
5. Lý do có từ `lyDoToiThieu` ký tự.

Đủ điều kiện thì đơn được duyệt ngay (`tuDuyet = true`): hạn của bài với học viên đó đổi thành hạn mới, lượt tháng giảm 1, giáo viên nhận thông báo. Một bài xin nhiều lần được, mỗi lần tốn một lượt. Hết lượt thì nút "Xin nộp muộn" ẩn và trang Bài tập ghi rõ: bài vẫn phải làm, quá hạn sẽ bị điểm phạt, lượt mới có từ ngày 1 tháng sau.

### Điểm phạt
Đúng giờ hạn (hạn sau cùng, đã tính đơn), nếu bài chưa Hoàn thành thì cộng `moiBaiQuaHan` điểm, một lần cho mỗi bài. Nên chạy bằng tác vụ hẹn giờ ở máy chủ, không tính lúc học viên mở trang.

## 3. Lựa chọn để IT dễ làm và dễ chỉnh

1. **Một chỗ cho mọi con số.** `chung/quy-dinh.js` ở bản mẫu tương ứng với một bảng cấu hình hoặc API (ví dụ `GET /api/quy-dinh`) ở web thật. Máy chủ chấm bằng chính các con số đó. Chữ trên trang lấy số qua `data-q="nguongDat"` và `data-can="8"`, nên đổi ngưỡng không phải sửa từng trang.
2. **Ngưỡng cố định cho mọi bài.** Trang Giao bài không có ô chọn ngưỡng. Muốn đổi thì đổi một chỗ ở cấu hình.
3. **Đơn tự duyệt, giáo viên chỉ xem.** Không có nút Duyệt, Từ chối hay Thu hồi. Trang Đơn nộp muộn (C14) chỉ có danh sách và "Đánh dấu đã xem". Muốn chuyển sang giáo viên duyệt tay thì bật `tuDuyet = false` và thêm hai nút ở C14.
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
| B02 | Tổng quan | học viên | có việc, không có việc, đang tải, lỗi tải |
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
| C01 | Tổng quan | giáo viên | có việc, không có việc, giáo viên mới |
| C02 | Lịch dạy | giáo viên | lịch tháng, hộp lên lịch, hộp báo lỗi |
| C03 | Học viên | giáo viên | danh sách, trống |
| C04 | Chi tiết học viên | giáo viên | tab bài tập, tab điểm phạt, tab thời gian học |
| C05 | Khóa học | giáo viên | danh sách, tạo, tạo báo lỗi, sửa |
| C06 | Học viên lớp | giáo viên | danh sách, đang chọn, xác nhận rút |
| C07 | Kho đề | giáo viên | danh sách, lịch sử phiên bản, xuất bản, gỡ xuất bản, xóa đề đang dùng, tab nghe chép |
| C08 | Tạo và sửa đề | giáo viên | sửa đề đã xuất bản, nháp, kiểm tra đề báo lỗi, tạo mới |
| C09 | Xem trước đề | giáo viên | xem trước, hiện đáp án |
| C10 | Ghép Full Test | giáo viên | chọn 2 passage, đủ 3, xuất bản khi thiếu |
| C11 | Giao bài tập | giáo viên | luyện đề, nghe chép, dịch bài, báo lỗi |
| C12 | Bài tập đã giao | giáo viên | danh sách, kết quả một bài |
| C13 | Chấm bài dịch | giáo viên | chờ chấm, đã chấm, màn hình chấm |
| C14 | Đơn nộp muộn | giáo viên | có đơn chưa xem, đã xem hết, tab tháng |
| C15 | Thông báo | giáo viên | có thông báo |
| C16 | Hồ sơ | giáo viên | mặc định, lỗi đổi mật khẩu |
| C17 | Soạn bài nghe chép | giáo viên | đang soạn, bài mới chưa có audio |
| A | Thành phần dùng chung | IT | thành phần, form báo lỗi, trang 404 |

## 5. Tiêu chí nghiệm thu cho luồng cốt lõi

1. Cho học viên có bài còn hạn và còn 2/3 đơn, khi mở trang Bài tập, thì mỗi bài còn hạn và chưa hoàn thành có link "Xin nộp muộn" và đầu trang ghi "Còn 2/3 đơn nộp muộn trong tháng 12".
2. Khi học viên gửi đơn có lý do 10 ký tự trở lên và hạn mới trong 7 ngày, thì đơn được duyệt ngay, hạn trên bài đổi, số đơn còn lại giảm 1, giáo viên thấy đơn ở C14 và trong chuông.
3. Khi học viên đã dùng hết đơn trong tháng, thì không còn link "Xin nộp muộn" và trang ghi rằng bài vẫn phải làm, quá hạn sẽ bị điểm phạt.
4. Khi bài đã quá hạn, thì không gửi được đơn cho bài đó (với `guiTruocHan = true`).
5. Cho bài 8 câu, khi lượt tốt nhất đúng 5 câu, thì bài ở trạng thái "Cần làm lại" và ghi "cần 6/8"; khi có lượt đúng 6 câu, thì bài chuyển sang "Hoàn thành".
6. Khi tới hạn mà bài chưa đạt và không có đơn, thì học viên bị 1 điểm phạt, bài hiện "Quá hạn, vẫn phải làm" ở tab Cần làm, nút làm bài vẫn bấm được.
7. Khi đổi `nguongDat` từ 70 thành 80 trong cấu hình, thì chữ "70%" và số câu cần đúng trên mọi trang đổi theo mà không sửa trang nào.
8. Không có chỗ nào trên giao diện học viên cho phép xin bỏ bài.
9. Ở trang Giao bài, khi giáo viên chọn ngày mở 16/12, thì hạn tự đặt 23:59 16/12; giáo viên vẫn sửa được hạn.
10. Chỉ dùng bàn phím, học viên mở được hộp đơn, điền và gửi; lỗi hiện ngay dưới ô và trình đọc màn hình đọc được.

## 6. Mặc định đã chọn, chờ chủ dự án duyệt

Mỗi mục đổi được bằng một khóa cấu hình hoặc một chỗ sửa nhỏ.

1. Đơn chỉ gửi trước hạn (`guiTruocHan = true`). Nếu muốn cho gửi cả sau hạn để gỡ điểm phạt thì đổi thành `false`.
2. Hạn mặc định 23:59 ngày mở bài, giờ mở mặc định 08:00 (`giaoBai`).
3. Điểm phạt đã tính thì giữ nguyên, kể cả khi học viên làm đạt sau đó.
4. Giáo viên được báo khi học viên có từ 3 điểm phạt trong tháng (`diemPhat.baoGiaoVienTu`). Chưa có hình thức xử lý nào khác.
5. Chưa rõ thứ 7 và chủ nhật có giao bài không. Bản này để giáo viên tự giao từng ngày, hệ thống không tự tạo bài.

## 7. Đã bỏ so với mockup vòng 1

- Nút "Thu hồi" đơn nộp muộn ở C14 và dòng đơn "Bị từ chối": đơn tự duyệt theo lượt nên không cần.
- Ô chọn ngưỡng đạt và ô "Số lượt làm tối đa" ở trang Giao bài.
- Trang chuyển hướng B04, B12, B13.
- Thanh mockup và danh sách mã vấn đề trên từng trang (chỉ còn thanh trạng thái khi thêm `?it`).
