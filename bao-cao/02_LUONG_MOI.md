# Báo cáo 2. Luồng MỚI đã tối ưu, dùng để làm web

Cập nhật 16/12/2026. Đi kèm [01_LUONG_CU.md](01_LUONG_CU.md) (hiện trạng). Tài liệu này là **bản để làm web**: mỗi trang có mục đích, nội dung, thao tác, trạng thái và quy tắc máy chủ.

---

## 0. Ý của chủ dự án (Claude hiểu như sau)

1. **Website có một việc chính:** mỗi ngày học viên làm **một bài bắt buộc** và đạt **≥ 70%**. Mọi thứ khác chỉ phục vụ việc này hoặc bị bỏ.
2. **Không phức tạp:** ít trang, ít menu, mỗi việc chỉ một đường đi, không có tùy chọn thừa.
3. **Học viên có thêm Nghe chép chính tả**, làm được bằng bàn phím, vừa là loại bài được giao vừa luyện tự do được.
4. **Giữ các quy định đã chốt** (đơn nộp muộn 3 lượt/tháng, điểm phạt, 06:00 → 06:00, không giao bài ngày có buổi học online, báo cáo tháng vào Google Sheet, Sổ từ vựng xuất Google Sheet).
5. **Viết đủ kỹ để IT làm**: rõ trang, rõ nút, rõ trạng thái, rõ dữ liệu.

Chỗ nào Claude tự quyết để làm gọn mà bạn chưa chốt thì ghi **[ĐỀ XUẤT]**. Danh sách gom lại ở mục 9.

---

## 1. Làm gọn: giữ, gộp, bỏ

### 1.1 Học viên: 17 trang → 10 trang, menu 11 mục → 5 mục

| Cũ | Mới | Lý do |
|---|---|---|
| Tổng quan (lộ trình band, 4 thẻ số, bảng chuỗi 7×14) | **Hôm nay**: bài hôm nay ở trên cùng, chuỗi ngày học, buổi học tới | Mở web là thấy ngay việc cần làm |
| Bài tập + Chi tiết bài tập + Xin gia hạn + Điểm phạt | **Bài tập** (2 tab + tab Điểm phạt), đơn nộp muộn là hộp thoại | 4 trang thành 1 |
| Làm bài trên trang chi tiết **hoặc** Phòng thi CBT | **Chỉ Phòng thi** | Một đường làm bài |
| Luyện thi + Chi tiết đề (chọn Part) | **Luyện thi**, bấm đề là vào; đề nhiều phần thì hỏi bằng hộp thoại | Bỏ trang trung gian |
| (chưa có) | **Nghe chép** (màn làm bài riêng) | Yêu cầu mới |
| Sổ từ vựng 7 cột | **Sổ từ vựng** 3 cột + Xuất Google Sheet | Đã chốt trước |
| Lịch học + Khóa học | **Lịch học** (thông tin khóa ở đầu trang) | Trang Khóa học chỉ có 1 thẻ |
| Thông báo (trang riêng) | **Chuông** mở khung xổ xuống | Ít loại thông báo |
| Góp ý ẩn danh, Hồ sơ (trên menu) | Trong **menu tên người dùng** (góc phải) | Ít dùng |
| Ctrl K, đồng hồ đầu trang, lộ trình band 4 mốc, tab Vocabulary/Grammar trống, band quy đổi cho đề 1 phần | **Bỏ** | Không phục vụ việc chính, hoặc số liệu sai |

**Menu học viên:** Hôm nay · Bài tập · Luyện thi · Sổ từ vựng · Lịch học.
**Góc phải:** chuông · tên → (Hồ sơ, Góp ý ẩn danh, Chế độ tối, Đăng xuất).

### 1.2 Giáo viên: 17 trang → 11 trang, menu 8 mục → 5 mục

| Cũ | Mới | Lý do |
|---|---|---|
| Tổng quan (3 thẻ số, 2 khối trống) | **Hôm nay**: bài hôm nay bao nhiêu em xong, việc cần xử lý, lịch giao bài 7 ngày | Biết ngay hôm nay làm gì |
| Khóa học + Sửa khóa + Học viên lớp + Lịch dạy + Học viên (toàn bộ) | **Lớp học** → **Chi tiết lớp** (tab Học viên · Buổi học · Bài đã giao · Thông tin) | Mọi thứ của một lớp ở một chỗ |
| Kho đề (mỗi phiên bản một dòng) + Ghép Full Test | **Kho đề** (mỗi đề một dòng, tab Đề thi · Nghe chép); đề có 1–3 Passage (Reading) hoặc 1–4 Part (Listening), đủ phần thì là Full Test | Bỏ trang ghép |
| Giao bài (chỉ đề thi) | **Giao bài**: 3 loại (Luyện đề · Nghe chép · Dịch bài) | Thêm Nghe chép |
| Chấm bài dịch (2 lớp tab) | **Chấm bài**: 1 danh sách "Chờ chấm / Đã chấm" | Bớt tab |
| Gia hạn (trang riêng), Thông báo (trang riêng) | **Bỏ trang**; đơn tự duyệt, tổng hợp ở Google Sheet; thông báo ở chuông | Giáo viên không phải duyệt gì |
| Trạng thái khóa chọn tay | **Tự đổi theo ngày** (Sắp mở → Đang học → Đã kết thúc) | Khỏi kẹt "Sắp mở" |
| Xuất bản không hỏi, không gỡ được | Xuất bản và Gỡ đều hỏi lại | Tránh bấm nhầm |

**Menu giáo viên:** Hôm nay · Lớp học · Giao bài · Kho đề · Chấm bài.
**Góc phải:** chuông · tên → (Hồ sơ, Chế độ tối, Đăng xuất).

---

## 2. Quy định chung (máy chủ quyết định, giao diện chỉ hiển thị)

Mọi con số để ở **một bảng cấu hình** (`GET /api/quy-dinh`). Đổi số không phải sửa trang.

| Quy định | Khóa cấu hình | Giá trị |
|---|---|---|
| Bài mở lúc | `giaoBai.gioMo` | 06:00 |
| Hạn lúc (sáng hôm sau) | `giaoBai.gioHan` | 06:00 |
| Không giao bài ngày có buổi học online | `giaoBai.khongGiaoNgayCoBuoiHoc` | bật |
| Ngưỡng Hoàn thành (mọi loại bài) | `nguongDat` | 70% |
| Đơn nộp muộn mỗi tháng | `donNopMuon.luotMoiThang` | 3 |
| Đơn nộp muộn cộng thêm | `donNopMuon.congThemGio` | 24 giờ **[ĐỀ XUẤT]** |
| Lý do tối thiểu | `donNopMuon.lyDoToiThieu` | 10 ký tự |
| Báo giáo viên khi có đơn | `donNopMuon.baoGiaoVien` | tắt |
| Điểm phạt mỗi bài quá hạn | `diemPhat.moiBaiQuaHan` | 1 |
| Email giáo viên khi có điểm phạt | `diemPhat.emailGiaoVien` | bật |
| Báo cáo tháng vào Google Sheet | `baoCaoThang.googleSheet`, `thoiDiem` | link chờ bạn gửi; 06:30 ngày 1 tháng sau **[ĐỀ XUẤT]** |
| Nghe chép: tự hiện 1 từ sau mỗi | `ngheChep.goiYMoiLanNghe` | 10 lần nghe |
| Nghe chép: tối đa lần nghe mỗi câu | `ngheChep.toiDaLanNghe` | 50 |
| Nghe chép: tự phát khi sang câu | `ngheChep.tuPhatMacDinh` / `tuPhatToiDa` | 1 / 5 |
| Múi giờ, dạng ngày giờ | `muiGio` | Asia/Ho_Chi_Minh, `HH:mm dd/MM/yyyy`, 24 giờ |

### 2.1 Cách tính "đạt"
- Số cần đúng = **làm tròn lên** (tổng × 70 / 100). Ví dụ 8 câu cần 6; 10 câu cần 7; 13 câu cần 10.
- Luyện đề: số câu đúng trong một lượt. Dịch bài: điểm giáo viên chấm, thang 10, cần ≥ 7. Nghe chép: số câu chép đúng 100%.
- Lấy **lượt tốt nhất**. Làm không giới hạn số lượt.

### 2.2 Trạng thái một bài của một học viên

| Trạng thái | Khi nào | Học viên thấy | Ở tab |
|---|---|---|---|
| Sắp mở | Trước 06:00 ngày giao | Sắp mở | (không hiện) |
| Chưa làm | Đã mở, chưa có lượt, còn hạn | Chưa làm | Cần làm |
| Cần làm lại | Có lượt, chưa lượt nào đạt, còn hạn | Cần làm lại · cần 6/8 | Cần làm |
| Quá hạn | Hết hạn, chưa đạt | Quá hạn, vẫn phải làm | Cần làm |
| Hoàn thành | Có một lượt đạt (trước hay sau hạn) | Hoàn thành | Hoàn thành |

### 2.3 Đơn xin nộp muộn
- Chỉ cho **bài hôm nay** (mở 06:00 hôm nay, hạn 06:00 mai), bài chưa Hoàn thành và **còn hạn**.
- Mỗi bài xin **một lần**. Tháng (giờ VN) còn lượt thì **duyệt ngay**.
- **[ĐỀ XUẤT]** Không cho chọn ngày: đơn cộng cố định **+24 giờ** (hạn thành 06:00 ngày kia). Học viên chỉ gõ lý do và bấm Gửi. Bản cũ cho chọn tới +7 ngày, dễ dồn bài và phải làm bộ chọn ngày.
- Không báo giáo viên; ghi vào báo cáo tháng.
- **Không có đơn xin bỏ bài.**

### 2.4 Điểm phạt
- Tác vụ hẹn giờ chạy **06:00 mỗi ngày**: bài hết hạn (hạn sau cùng, đã tính đơn) mà chưa Hoàn thành thì +1 điểm phạt, mỗi bài một lần.
- Điểm phạt đã tính thì **giữ nguyên** dù học viên làm đạt sau đó.
- Gửi **một email** cho giáo viên phụ trách lớp, gộp mọi học viên bị phạt của bài đó (tên, bài, ngày giao, lượt tốt nhất). Chuông giáo viên cũng hiện.

### 2.5 Báo cáo tháng (Google Sheet của chủ trung tâm)
Mỗi tháng một tab `MM/yyyy`, mỗi học viên một dòng: Khóa · Học viên · Giáo viên · Số điểm phạt · Bài bị phạt · Số đơn đã dùng (x/3) · Bài đã xin nộp muộn (tên, hạn cũ → mới, lý do) · Bài hoàn thành / bài được giao. Lỗi ghi Sheet thì thử lại sau 1 giờ, tối đa 3 lần, rồi email quản trị.
**[ĐỀ XUẤT]** Gửi lúc 06:30 ngày 1 tháng sau thay vì 23:00 ngày cuối tháng, để bài của ngày cuối tháng (hạn 06:00 ngày 1) được tính đủ.

### 2.6 Chuỗi ngày học
Số ngày liên tiếp (giờ VN) có ít nhất một lượt làm bài (bài giao hoặc luyện tự do, nghe chép tính luôn). Không cần đạt 70%. Ngày có buổi học online được tính là có học **[ĐỀ XUẤT]**, vì hôm đó không có bài.

---

## 3. Sơ đồ trang

```
HỌC VIÊN                                   GIÁO VIÊN
/login                                     /login (chung)
/hoc-vien/hom-nay            S1            /giao-vien/hom-nay              T1
/hoc-vien/bai-tap            S2            /giao-vien/lop                  T2
   (hộp: Xin nộp muộn)                     /giao-vien/lop/:id              T3  (tab Học viên · Buổi học · Bài đã giao · Thông tin)
/hoc-vien/luyen-thi          S3            /giao-vien/hoc-vien/:id         T4
/lam-bai/de/:luotId          S4 Phòng thi  /giao-vien/giao-bai             T5
/lam-bai/nghe-chep/:luotId   S5 Nghe chép  /giao-vien/bai/:id/ket-qua      T6
/lam-bai/dich/:luotId        S6 Dịch bài   /giao-vien/kho-de               T7  (tab Đề thi · Nghe chép)
/ket-qua/:luotId             S7            /giao-vien/kho-de/de/:id        T8  Soạn đề thi
/hoc-vien/so-tu-vung         S8            /giao-vien/kho-de/nghe-chep/:id T9  Soạn nghe chép
/hoc-vien/lich-hoc           S9            /giao-vien/cham-bai             T10
/hoc-vien/ho-so              S10           /giao-vien/ho-so                T11
```
Gõ `/hoc-vien` hoặc `/giao-vien` trần thì chuyển về trang Hôm nay. Chưa đăng nhập thì về `/login`.

---

## 4. LUỒNG HỌC VIÊN

### Luồng H1. Đăng nhập
1. `/login`: Email, Mật khẩu (nút Hiện), **Đăng nhập**, link **Quên mật khẩu?**.
2. Lỗi hiện ngay dưới ô: "Nhập email", "Nhập mật khẩu", "Email hoặc mật khẩu không đúng" (không nói rõ sai ô nào).
3. Đúng → học viên vào S1, giáo viên vào T1.
4. Quên mật khẩu → nhập email → "Nếu email có trong hệ thống, bạn sẽ nhận link đặt lại trong vài phút." → link đặt lại hết hạn sau 30 phút.
5. Tài khoản do quản trị tạo; không có đăng ký.

### Luồng H2. Mở web: "hôm nay làm gì" (S1 Hôm nay)
Bố cục từ trên xuống:
1. **Thẻ Bài hôm nay** (to nhất): loại bài (Luyện đề / Nghe chép / Dịch bài), tên, hạn "06:00 17/12", trạng thái, lượt tốt nhất "5/8 · cần 6". Nút chính **Làm bài** (vào thẳng S4/S5/S6). Link nhỏ **Xin nộp muộn** (chỉ khi đủ điều kiện, mục 2.3).
   - Đã Hoàn thành: thẻ xanh "Xong bài hôm nay", nút phụ "Luyện thêm" → S3.
   - Ngày có buổi học online: "Hôm nay có buổi học lúc 20:00, không có bài tập", nút **Vào lớp** (link Meet, bật từ 15 phút trước giờ học).
2. **Còn nợ** (chỉ hiện khi có): danh sách bài Quá hạn / Cần làm lại của ngày trước, mỗi dòng có nút Làm bài.
3. **Chuỗi ngày học**: số ngày liên tiếp, kỷ lục, 7 chấm của 7 ngày gần nhất.
4. **Buổi học tới**: giờ, ngày, giáo viên, nút Vào lớp.

Trạng thái trang: đang tải (khung xám) · có dữ liệu · lỗi tải ("Không tải được. Thử lại").

### Luồng H3. Làm bài được giao (S2 Bài tập)
1. Menu **Bài tập**. Đầu trang một dòng: "Còn 2/3 đơn nộp muộn trong tháng 12 · Điểm phạt tháng này: 1". Dòng quy định gấp mở (`<details>`): "Bài mở 06:00, hạn 06:00 hôm sau. Đạt từ 70% mới Hoàn thành. Quá hạn chưa đạt: +1 điểm phạt, bài vẫn phải làm."
2. 3 tab: **Cần làm** (mặc định) · **Hoàn thành** · **Điểm phạt**.
3. Tab Cần làm: bài hôm nay ở trên cùng, rồi bài cũ theo ngày mới nhất trước. Mỗi dòng: loại, tên, ngày giao, hạn, trạng thái, lượt tốt nhất, nút **Làm bài**, link **Xem lượt đã làm** (mở danh sách lượt ngay trong dòng, mỗi lượt có link sang S7).
4. Bấm **Làm bài** → vào thẳng màn làm bài theo loại (H4, H5, H6). Không có trang trung gian.
5. Nộp xong → S7 Kết quả → nút "Về Bài tập". Đạt thì bài chuyển sang tab Hoàn thành.
6. Tab Hoàn thành: bài đã đạt, điểm tốt nhất, ngày đạt.
7. Tab Điểm phạt: bảng Ngày · Bài · Lý do (tiếng Việt: "Quá hạn 06:00 15/12, lượt tốt nhất 4/8") · Điểm.
8. Trống: "Bạn đã xong hết bài. Luyện thêm ở mục Luyện thi." + nút.

### Luồng H3b. Xin nộp muộn (hộp thoại)
1. Bấm **Xin nộp muộn** ở thẻ Bài hôm nay (S1) hoặc dòng bài hôm nay (S2).
2. Hộp thoại: tên bài · "Hạn hiện tại 06:00 17/12 → hạn mới **06:00 18/12**" · ô **Lý do** (≥ 10 ký tự, đếm ký tự) · "Dùng 1 trong 2 đơn còn lại của tháng 12" · nút **Gửi đơn** / **Hủy**.
3. Gửi → đóng hộp, thông báo nhỏ "Đã gia hạn tới 06:00 18/12", hạn trên dòng bài đổi, số đơn giảm.
4. Lỗi: lý do ngắn → báo dưới ô; máy chủ từ chối (hết lượt, bài đã hết hạn) → báo trong hộp, giữ lý do đã gõ.
5. Hết lượt: link không hiện; dòng đầu trang ghi "Hết đơn nộp muộn tháng 12. Bài vẫn phải làm, quá hạn sẽ bị điểm phạt. Có đơn mới từ 01/01."
6. Link **không hiện** khi: bài không phải bài hôm nay, đã Hoàn thành, đã xin rồi, hết lượt.

### Luồng H4. Phòng thi Reading / Listening (S4)
**Vào:** từ Bài tập (bài giao) hoặc Luyện thi. Màn toàn trang, không menu.
1. **Vào lại lượt dở:** nếu đề này đang có lượt chưa nộp thì vào tiếp lượt đó (giữ đáp án và thời gian còn lại), không tạo lượt mới.
2. **Đồng hồ:** đếm ngược theo thời lượng đề, tính từ lúc bắt đầu lượt, **không** phụ thuộc hạn bài. Hết giờ thì tự nộp. Listening: audio phát một lần như thi thật; Luyện tự do cho phép tua **[ĐỀ XUẤT]**.
3. **Thanh trên:** Thoát · tên đề · "Đã lưu 16:41" · đồng hồ · **Nộp bài**.
4. **Thanh công cụ:** tab Passage/Part · Cỡ chữ (A− A+) · Chia khung (kéo vạch giữa). Bỏ nút bật Highlight.
5. **Bôi chữ** trong bài đọc (hoặc transcript sau khi nộp) → menu nổi: **Highlight** · **Note** · **Thêm vào Sổ từ vựng** · (Bỏ highlight nếu đang tô).
   - Note: ô ghi chú cạnh chữ (Lưu / Xóa), bấm lại chữ để sửa. Note đóng khi trống thì bỏ phần tô.
   - Sổ từ vựng: lưu từ + tên bài nguồn + ngày; trùng thì báo "Đã có trong sổ".
6. **Trả lời:** tự lưu mỗi lần chọn hoặc gõ. Gắn cờ câu. Thanh số câu ở dưới: đã làm / bỏ trống / gắn cờ.
7. **Nộp bài:** hộp "Đã trả lời 7/8 · Bỏ trống 1 · Gắn cờ 1" → **Tiếp tục làm** / **Nộp bài**.
8. **Thoát:** hộp "Bài vẫn được lưu, đồng hồ vẫn chạy. Thoát?" → **Ở lại** / **Thoát**. **[ĐỀ XUẤT]** đồng hồ vẫn chạy để không lách giờ.
9. **Mất mạng:** "Đang mất kết nối, đáp án lưu tạm trên máy" và tự gửi lại khi có mạng. Không cho nộp khi chưa gửi xong.

**Chế độ đọc (không tính giờ)**, chỉ ở Luyện thi: như phòng thi nhưng không đồng hồ, không câu hỏi, dùng để đọc và lưu từ. Không tính là lượt làm bài.

### Luồng H5. Nghe chép chính tả (S5) — chức năng mới
**Vào:** từ Bài tập (bài giao loại Nghe chép) hoặc Luyện thi → tab Nghe chép. Màn toàn trang.

**Bố cục**
```
┌ Thoát · Tên bài · Câu 4/12 · Hoàn thành 3 · Chưa hoàn thành 0 · [Tự phát: 1▾] · Nộp bài ┐
│ KHUNG TRÊN: các câu đã chép đúng nối thành đoạn văn                                    │
│   "The museum opens at nine. Visitors must buy tickets online. ..."                    │
│   (câu Chưa hoàn thành hiện "[Câu 2 · chưa hoàn thành]" màu xám)                        │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ KHUNG DƯỚI: câu đang làm                                                               │
│   ▶ Nghe (Ctrl) · Lần nghe 7/50 · Gợi ý (Tab) · Bỏ qua (Alt+N)                          │
│   Gợi ý: "Children under ___"                                                          │
│   [ ô nhập nhiều dòng .......................................... ]                     │
│   Enter: kiểm tra                                                                      │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

**Phím tắt** (không cần chuột)

| Phím | Việc |
|---|---|
| `Enter` | Kiểm tra. Nếu câu đã đúng thì `Enter` lần nữa sang câu sau và tự phát audio |
| `Ctrl` (nhấn rồi thả, không kèm phím khác) | Nghe lại câu đang làm |
| `Tab` | Gợi ý (mở thêm 1 từ) |
| `Alt + N` | Bỏ qua câu |
| `Shift + Enter` | Xuống dòng trong ô (hiếm dùng) |

Danh sách phím luôn hiện mờ dưới ô nhập. `Ctrl + chữ` (ví dụ Ctrl+A, Ctrl+Z) **không** phát audio.

**Từng bước một câu**
1. Vào câu: audio tự phát N lần (N do học viên chọn 1–5 ở thanh trên, mặc định 1, nhớ cho lần sau). Mỗi lần phát tính 1 lần nghe.
2. Học viên gõ → `Enter` kiểm tra. So sánh **bỏ qua hoa thường và dấu câu**, gộp khoảng trắng thừa.
   - **Đúng 100%:** ô viền xanh, "Đúng. Enter để sang câu sau". `Enter` → câu nối vào khung trên → sang câu mới, tự phát.
   - **Sai:** ở lại câu này, "Chưa đúng: 2 từ sai hoặc thiếu". Các từ đúng vị trí tô xanh, các từ sai gạch đỏ, **không** hiện đáp án **[ĐỀ XUẤT]**. Sửa rồi `Enter` kiểm tra lại, không giới hạn lần kiểm tra.
3. **Gợi ý tự động:** cứ mỗi 10 lần nghe mà câu chưa đúng (lần 10, 20, 30, 40) thì tự mở **1 từ**: từ đầu tiên học viên đang sai hoặc thiếu, hiện ở dòng Gợi ý.
4. **Gợi ý tay:** `Tab` hoặc nút Gợi ý → mở 1 từ như trên. Số gợi ý tay được ghi lại cho giáo viên xem; không trừ điểm.
5. **Bỏ qua** (`Alt + N`): câu thành **Chưa hoàn thành**, sang câu sau ngay, không hỏi; thông báo nhỏ có nút **Hoàn tác** trong 5 giây.
6. **Hết lượt nghe:** lần nghe thứ 50 mà câu chưa đúng → câu thành **Chưa hoàn thành** ngay (không cho kiểm tra thêm), sang câu sau.
7. Không có nút nghe chậm; audio phát đúng tốc độ gốc.

**Kết thúc bài**
1. Hết câu → màn Kết quả: "Hoàn thành 9/12 câu (75%) · Đạt" (cần ≥ 70% số câu, làm tròn lên: 12 câu cần 9).
2. Danh sách câu: câu đúng (số lần nghe, số gợi ý) · câu Chưa hoàn thành (hiện đáp án đúng sau khi nộp).
3. Nút **Làm lại câu chưa hoàn thành**: chỉ làm lại các câu đó, lần nghe tính lại từ 0. Kết quả lượt cập nhật.
4. Ô tích những từ hay sai + nút **Thêm n từ vào Sổ từ vựng**.
5. Câu Chưa hoàn thành tính 0. Dưới 70% → bài giao ở trạng thái Cần làm lại; nút **Làm lại cả bài** tạo lượt mới.

**Thoát giữa chừng:** hộp "Tiến độ đã lưu, lần sau làm tiếp từ câu 4." → Ở lại / Thoát. Vào lại thì tiếp tục đúng câu, đúng số lần nghe.
**Nộp sớm:** hộp "Còn 5 câu chưa làm, sẽ tính Chưa hoàn thành. Nộp?" → Tiếp tục làm / Nộp.

**Dữ liệu lưu mỗi câu:** trạng thái (đang làm / đúng / chưa hoàn thành), số lần nghe, số gợi ý tự động, số gợi ý tay, nội dung lần gõ cuối, thời điểm đúng. Lưu sau mỗi lần Enter và mỗi lần nghe.

### Luồng H6. Dịch bài (S6)
1. Vào từ bài giao loại Dịch bài. Màn hai khung: đoạn văn tiếng Anh (trái), ô dịch theo từng đoạn (phải). Tự lưu.
2. **Nộp** → hộp xác nhận → bài ở trạng thái "Chờ chấm".
3. Giáo viên chấm (T10) → học viên nhận chuông "Bài dịch được 8/10" → S7 hiện điểm, nhận xét, bản dịch mẫu.
4. Dưới 7/10 → Cần làm lại → **Làm lại** mở bản dịch cũ để sửa (lượt mới).
5. Bôi chữ trong đoạn tiếng Anh cũng có Highlight · Note · Sổ từ vựng.

### Luồng H7. Kết quả (S7)
Một trang dùng chung cho mọi loại bài:
1. Dòng kết luận to: **Hoàn thành** (xanh) hoặc **Chưa đạt · cần 6/8, bạn được 5/8** (cam).
2. Số liệu: câu đúng / điểm, thời gian làm, giờ nộp (giờ VN). Band quy đổi **chỉ hiện với Full Test**.
3. **Đáp án và giải thích:** hiện khi lượt này đạt ≥ 70% (hoặc bài đã Hoàn thành). Chưa đạt thì chỉ hiện đúng/sai từng câu, không hiện đáp án.
4. Nút: **Làm lại** (lượt mới) · **Về Bài tập** / **Về Luyện thi**.
5. Phần bài đọc ở trang kết quả cũng bôi chữ được để lưu từ.

### Luồng H8. Luyện thi tự do (S3)
1. Menu **Luyện thi**. 3 tab: **Reading** · **Listening** · **Nghe chép**. Ô tìm theo tên.
2. Thẻ đề: tên, số phần, số câu, thời lượng, lượt tốt nhất của mình. Nút **Làm bài**, nút phụ **Đọc không tính giờ** (chỉ Reading).
3. Bấm Làm bài: đề 1 phần → vào thẳng S4. Đề nhiều phần → hộp thoại chọn **Cả đề (Full Test)** hoặc **một Passage/Part** → vào S4.
4. Tab Nghe chép: thẻ bài (tên, số câu, chủ đề, lượt tốt nhất) → **Làm bài** vào S5.
5. Cuối trang: **Lịch sử luyện**: 10 lượt gần nhất, link sang S7.
6. Luyện tự do **không** tính vào bài bắt buộc, không ảnh hưởng điểm phạt; có tính vào chuỗi ngày học.

### Luồng H9. Sổ từ vựng (S8)
1. Từ vào sổ khi học viên bôi chữ → **Thêm vào Sổ từ vựng** (phòng thi, chế độ đọc, kết quả, dịch bài) hoặc tích ở kết quả Nghe chép.
2. Bảng 3 cột: **Từ** · **Bài nguồn** · **Ngày thêm**; mỗi dòng có nút xóa (xóa ngay, có Hoàn tác).
3. Khung **Google Sheet của bạn**: link sheet riêng của học viên (tạo tự động lần xuất đầu).
4. Nút **Xuất sang Google Sheet** → hộp "Xuất 12 từ và xóa khỏi sổ?" → máy chủ thêm vào cuối sheet (cột Từ, Bài nguồn, Ngày) → xóa khỏi sổ → email báo "Sheet từ vựng đã được cập nhật" → trang hiện "Đã xuất 12 từ" và link sheet.
5. Trống: "Bôi chữ trong bài đọc và chọn Thêm vào Sổ từ vựng để lưu từ."
6. Lỗi xuất: giữ nguyên từ trong sổ, "Chưa xuất được, thử lại sau".

### Luồng H10. Lịch học (S9)
1. Đầu trang: thẻ khóa đang học (tên, giáo viên, band đầu → band mục tiêu, ngày khai giảng – kết thúc).
2. Lịch tuần (mặc định) / tháng, tuần bắt đầu thứ 2. Ngày có buổi online ghi giờ, nút Vào lớp (bật từ 15 phút trước). Ngày có bài tập ghi "Bài tập" và trạng thái.
3. Bấm buổi học: giờ, link Meet, ghi chú của giáo viên.

### Luồng H11. Hồ sơ, Góp ý, Chuông
- **Hồ sơ (S10):** tên, email (chỉ xem), SĐT (sửa được), band mục tiêu (lấy từ khóa, chỉ xem), đổi mật khẩu (mật khẩu hiện tại, mới, nhập lại).
- **Góp ý ẩn danh:** hộp thoại từ menu tên: loại góp ý, nội dung (≤ 2000 ký tự), Gửi. Ghi rõ "Giáo viên không biết ai gửi".
- **Chuông:** khung xổ xuống 20 thông báo gần nhất, chấm cho chưa đọc, "Đánh dấu đã đọc hết". Loại thông báo học viên: bài mới đã mở · còn 2 giờ là hết hạn (04:00) · bị điểm phạt · bài dịch đã chấm · được thêm vào lớp.

---

## 5. LUỒNG GIÁO VIÊN

### Luồng G1. Mở web: "hôm nay làm gì" (T1 Hôm nay)
1. **Bài hôm nay** theo từng lớp: "IR221226 · Reading 05 · 7/12 em Hoàn thành", thanh tiến độ, link Xem kết quả (T6). Ngày có buổi học: "Hôm nay có buổi học 20:00, không có bài" + nút Vào lớp.
2. **Cần xử lý** (ô nào bằng 0 thì ẩn): bài dịch chờ chấm (n) · ngày chưa giao bài trong 7 ngày tới (n) · điểm phạt mới hôm nay (n).
3. **Lịch giao bài 7 ngày tới**: 7 ô ngày cho mỗi lớp; ô đã giao ghi tên bài; ô trống có nút **Giao bài** (mở T5 điền sẵn lớp và ngày); ô ngày có buổi học ghi **Nghỉ (có buổi học)**.
4. Giáo viên mới chưa có lớp: "Bạn chưa có lớp. Liên hệ quản trị để được phân lớp."

### Luồng G2. Lớp học (T2 → T3)
1. **T2 Lớp học:** danh sách lớp của mình: mã, tên, trạng thái (tự đổi theo ngày), số học viên, lịch cố định "T3, T6 21:00". Nút **Tạo lớp**.
2. **Tạo lớp** (hộp thoại hoặc trang ngắn): mã, tên, hình thức (Nhóm / 1:1), band đầu, band mục tiêu, ngày khai giảng, ngày kết thúc, lịch cố định hằng tuần (chọn thứ + giờ bắt đầu + giờ kết thúc 24 giờ + link Meet). Lưu → hệ thống tự tạo các buổi học trong khoảng ngày.
3. **T3 Chi tiết lớp**, 4 tab:
   - **Học viên:** bảng tên, % bài hoàn thành, điểm phạt tháng này, đơn nộp muộn đã dùng, link sang T4. Nút **Thêm học viên** (tìm theo tên hoặc email, chọn nhiều). Nút **Rút khỏi lớp** có hộp xác nhận.
   - **Buổi học:** danh sách buổi (ngày, giờ, link Meet). **Thêm buổi**, sửa, hủy buổi. Thêm buổi vào ngày đã có bài giao → cảnh báo "Ngày này đã có bài Reading 05. Vẫn thêm buổi học và giữ bài?".
   - **Bài đã giao:** bảng ngày, loại, tên, số em Hoàn thành / tổng, link T6.
   - **Thông tin:** sửa các ô như lúc tạo.
4. Trạng thái lớp: trước ngày khai giảng = Sắp mở; từ ngày khai giảng tới ngày kết thúc = Đang học; sau đó = Đã kết thúc. **Được giao bài từ khi Sắp mở** để chuẩn bị trước.

### Luồng G3. Giao bài (T5)
1. Vào từ menu **Giao bài**, từ ô trống ở T1, hoặc tab Bài đã giao ở T3.
2. Form một trang, 4 bước từ trên xuống:
   1. **Lớp** (chọn một hoặc nhiều).
   2. **Ngày** (lịch chọn được nhiều ngày). Ngày có buổi học online bị khóa (gạch, ghi "Có buổi học"); ngày đã có bài ghi "Đã có: Reading 05". Dòng tóm tắt: "Mở 06:00 18/12 · Hạn 06:00 19/12".
   3. **Loại bài**: Luyện đề · Nghe chép · Dịch bài.
   4. **Nội dung**: chọn từ Kho đề theo loại (ô tìm). Luyện đề: chọn đề rồi chọn Cả đề hoặc một Passage/Part. Nghe chép: chọn bài nghe chép. Dịch bài: chọn một Passage có bản dịch mẫu.
3. Tên bài tự đặt "Reading · Cam 18 Test 1 Passage 2", sửa được.
4. Chọn nhiều ngày → mỗi ngày một bài; mỗi ngày chọn nội dung riêng trong danh sách hiện ra **[ĐỀ XUẤT]**, để giao trước cả tuần một lần.
5. **Giao bài** → "Đã giao 5 bài cho IR221226" → về T1. Lỗi hiện ngay dưới ô.
6. Sửa/xóa bài đã giao: chỉ khi **chưa mở** (trước 06:00 ngày đó). Đã mở thì chỉ xem.

### Luồng G4. Kết quả một bài (T6) và học viên (T4)
1. **T6:** đầu trang: tên bài, lớp, ngày, "7/12 Hoàn thành". Bảng theo học viên: trạng thái, lượt tốt nhất, số lượt, hạn (ghi "đã xin nộp muộn" nếu có), điểm phạt. Bấm học viên → mở các lượt của em đó; bấm lượt → xem bài làm từng câu (đúng/sai, đáp án em chọn). Với Nghe chép: từng câu, số lần nghe, số gợi ý tay.
2. **T4 Chi tiết học viên:** thông tin, chuỗi ngày học, 3 tab: **Bài tập** (từng bài, trạng thái, lượt tốt nhất) · **Điểm phạt** · **Thời gian học** (14 ngày gần nhất).

### Luồng G5. Kho đề (T7, T8)
1. **T7**, tab **Đề thi**: mỗi đề **một dòng** (bản mới nhất): tên, Reading/Listening, số phần, số câu, trạng thái (Nháp / Đã xuất bản), số lớp đang dùng. Nút: Xem trước · Sửa · Xuất bản / Gỡ xuất bản. Nút **Tạo đề**.
2. **T8 Soạn đề:**
   - Thông tin: tên, kỹ năng, thời lượng.
   - Phần: thêm 1–3 Passage (Reading) hoặc 1–4 Part (Listening, kèm file audio và transcript). Mỗi phần: nội dung, nhóm câu hỏi (dạng câu, câu hỏi, đáp án, giải thích), **bản dịch mẫu** (tùy chọn; có thì Passage dùng được cho bài Dịch bài).
   - Tự lưu nháp. Nút **Kiểm tra đề** báo thiếu: câu chưa có đáp án, phần không có câu hỏi, Listening thiếu audio.
   - **Xuất bản** → hộp xác nhận → học viên thấy ở Luyện thi và giáo viên chọn được ở Giao bài.
3. **Sửa đề đã xuất bản:** lưu thành bản mới; lượt đã làm giữ bản cũ; bài giao chưa mở dùng bản mới. Không hiện số phiên bản cho học viên. Giáo viên xem được "Lịch sử sửa" trong T8.
4. **Gỡ xuất bản:** hộp xác nhận; nếu đề đang có bài giao chưa mở thì báo "Đề đang dùng ở 2 bài sắp mở, gỡ sẽ không ảnh hưởng bài đã giao". **Xóa** chỉ cho đề Nháp chưa từng dùng.
5. Xem trước: đúng màn S4, có nút "Hiện đáp án".

### Luồng G6. Soạn Nghe chép (T7 tab Nghe chép, T9)
1. **Tạo bài nghe chép:** tên, chủ đề, tải **file audio** (mp3).
2. Dán **transcript**, mỗi câu một dòng → hệ thống tách thành danh sách câu.
3. **Đánh dấu thời gian:** bấm Phát; nghe tới đầu mỗi câu thì nhấn `Space` (hoặc nút Đánh dấu) → câu nhận giờ bắt đầu; giờ kết thúc = giờ bắt đầu câu sau. Sửa tay từng mốc (mm:ss.s), nút ▶ nghe thử từng câu.
4. **Kiểm tra:** báo câu chưa có mốc thời gian, câu dài hơn 15 giây (gợi ý tách đôi).
5. **Xuất bản** (hộp xác nhận). Quy tắc cố định hiện ở khung bên: đúng 100% từ, gợi ý mỗi 10 lần nghe, tối đa 50 lần nghe, đạt 70% số câu. Giáo viên không đổi các số này.

### Luồng G7. Chấm bài dịch (T10)
1. Danh sách 2 tab: **Chờ chấm** (cũ nhất lên trước) · **Đã chấm**. Mỗi dòng: học viên, lớp, bài, giờ nộp.
2. Mở bài: trái là đoạn tiếng Anh, giữa là bản dịch của học viên, phải là bản dịch mẫu. Bôi đoạn trong bản dịch để thêm nhận xét.
3. Ô **Điểm (0–10)**, ô **Nhận xét chung** → **Lưu và sang bài tiếp** (mặc định) / **Lưu**.
4. Lưu → học viên nhận chuông; ≥ 7 thì bài Hoàn thành.

### Luồng G8. Chuông và Hồ sơ giáo viên
- **Chuông:** học viên bị điểm phạt (gộp theo bài, giống email) · bài dịch mới chờ chấm · còn ngày chưa giao bài trong 3 ngày tới (nhắc một lần mỗi ngày lúc 18:00, không lặp từng ngày).
- **Hồ sơ (T11):** tên, SĐT, đổi mật khẩu. Đổi email do quản trị làm.

---

## 6. Tác vụ chạy ngầm ở máy chủ

| Giờ | Việc |
|---|---|
| 06:00 mỗi ngày | Mở bài của ngày; tính điểm phạt cho bài vừa hết hạn; gửi email giáo viên; thông báo "bài mới đã mở" cho học viên |
| 04:00 mỗi ngày | Nhắc học viên chưa Hoàn thành bài sắp hết hạn |
| 18:00 mỗi ngày | Nhắc giáo viên nếu còn ngày chưa giao bài trong 3 ngày tới |
| 06:30 ngày 1 hằng tháng | Ghi báo cáo tháng trước vào Google Sheet (thử lại 3 lần nếu lỗi) |
| 00:00 mỗi ngày | Đổi trạng thái lớp theo ngày |

---

## 7. Dữ liệu chính (để IT dựng bảng)

| Bảng | Trường chính |
|---|---|
| NguoiDung | id, vaiTro (hocVien/giaoVien/quanTri), ten, email, sdt, matKhauHash |
| Lop | id, ma, ten, hinhThuc, bandDau, bandMucTieu, ngayBatDau, ngayKetThuc, giaoVienId, lichCoDinh[] |
| GhiDanh | lopId, hocVienId, ngayVao, ngayRut |
| BuoiHoc | id, lopId, batDau, ketThuc, linkMeet, ghiChu |
| De | id, ten, kyNang (reading/listening), thoiLuong, trangThai, phienBan, phan[] (noiDung, audio, transcript, banDichMau, cauHoi[]) |
| BaiNgheChep | id, ten, chuDe, audio, cau[] (thuTu, noiDung, batDau, ketThuc), trangThai |
| BaiGiao | id, lopId, ngay, loai (luyenDe/ngheChep/dichBai), noiDungId, phanId?, ten, moLuc, hanLuc |
| BaiCuaHocVien | baiGiaoId, hocVienId, hanHieuLuc, trangThai, luotTotNhatId, daXinNopMuon, daPhat |
| Luot | id, hocVienId, baiGiaoId? (trống = luyện tự do), loai, noiDungId, phienBan, batDau, nopLuc, soDung, tong, dat, traLoi (JSON) |
| LuotNgheChepCau | luotId, cauId, trangThai, soLanNghe, goiYTuDong, goiYTay, lanGoCuoi |
| BaiDich | luotId, banDich, diem, nhanXet, giaoVienId, chamLuc |
| DonNopMuon | id, baiCuaHocVienId, lyDo, hanCu, hanMoi, guiLuc |
| DiemPhat | id, baiCuaHocVienId, diem, lyDo, tinhLuc |
| TuVung | id, hocVienId, tu, baiNguon, ngayThem |
| GoogleSheetHocVien | hocVienId, sheetUrl |
| HighlightNote | hocVienId, luotId hoặc deId, viTri, loai (highlight/note), noiDung |
| ThongBao | id, nguoiNhanId, loai, noiDung, link, daDoc, taoLuc |
| GopY | id, loai, noiDung, taoLuc (không lưu người gửi) |

**API chính (gợi ý):** `GET /api/quy-dinh` · `GET /api/hom-nay` · `GET /api/bai-tap?tab=` · `POST /api/bai-tap/:id/don-nop-muon` · `POST /api/luot` (tạo hoặc trả lượt dở) · `PATCH /api/luot/:id` (tự lưu) · `POST /api/luot/:id/nop` · `POST /api/luot/:id/nghe-chep/:cauId/nghe | kiem-tra | goi-y | bo-qua` · `GET/POST/DELETE /api/tu-vung` · `POST /api/tu-vung/xuat` · giáo viên: `/api/lop`, `/api/buoi-hoc`, `/api/bai-giao`, `/api/de`, `/api/nghe-chep`, `/api/cham-bai`.

**Kiểm tra Nghe chép phải chạy ở máy chủ** (không gửi đáp án xuống trình duyệt trước khi câu xong). Đếm lần nghe cũng ở máy chủ: mỗi lần phát gọi `/nghe`, máy chủ trả audio đoạn câu và số lần nghe mới.

---

## 8. Tiêu chí nghiệm thu chính

1. Học viên đăng nhập thấy ngay Bài hôm nay ở trên cùng; bấm **Làm bài** là vào màn làm bài, không qua trang nào khác.
2. Bài 8 câu: lượt tốt nhất 5 câu → "Cần làm lại · cần 6/8"; lượt 6 câu → Hoàn thành. Đổi `nguongDat` thành 80 thì mọi chữ và số cần đúng đổi theo.
3. Còn đơn: gửi lý do ≥ 10 ký tự → hạn đổi ngay thành 06:00 ngày kia, đơn còn lại giảm 1, giáo viên không nhận gì. Hết đơn hoặc bài không phải bài hôm nay: không có link, API từ chối.
4. 06:00: bài hết hạn chưa đạt, không đơn → +1 điểm phạt, bài vẫn ở tab Cần làm và làm được, giáo viên nhận 1 email gộp.
5. Giao bài: ngày có buổi học online không chọn được; chọn 18/12 thì mở 06:00 18/12, hạn 06:00 19/12.
6. Thoát phòng thi có hỏi; vào lại tiếp đúng lượt dở, không tạo lượt mới.
7. Nghe chép chỉ dùng bàn phím: `Enter` kiểm tra → `Enter` sang câu và tự phát; `Ctrl` nghe lại; `Ctrl+A` không phát; `Tab` mở 1 từ; `Alt+N` bỏ qua có Hoàn tác; lần nghe 10, 20, 30, 40 tự mở 1 từ; lần 50 câu thành Chưa hoàn thành ngay.
8. Nghe chép 12 câu, hoàn thành 9 → Đạt; 8 → Cần làm lại; nút "Làm lại câu chưa hoàn thành" tính lại lần nghe từ 0.
9. Bôi chữ trong phòng thi và chế độ đọc hiện Highlight · Note · Thêm vào Sổ từ vựng; xuất sổ thì từ sang Google Sheet, sổ trống đi, email tới.
10. Mọi ngày giờ dạng `HH:mm dd/MM/yyyy`, giờ VN, 24 giờ. Không còn chữ tiếng Anh kỹ thuật, mã ID, hay "(v5)" trên giao diện học viên.
11. Mọi khối dữ liệu có đủ 4 trạng thái: đang tải, trống (kèm câu hướng dẫn và một nút), có dữ liệu, lỗi (kèm "Thử lại").

---

## 9. Cần bạn chốt (Claude đã chọn sẵn phương án gọn nhất)

| # | Việc | Phương án Claude chọn | Phương án khác |
|---|---|---|---|
| 1 | Đơn nộp muộn chọn hạn mới | Cố định +24 giờ, không chọn ngày | Cho chọn tới +7 ngày (bản chốt cũ) |
| 2 | Giờ ghi báo cáo tháng | 06:30 ngày 1 tháng sau (đủ bài ngày cuối tháng) | 23:00 ngày cuối tháng |
| 3 | Thoát phòng thi giữa chừng | Đồng hồ vẫn chạy | Đồng hồ dừng khi thoát |
| 4 | Listening ở luyện tự do | Cho tua audio | Phát một lần như thi thật |
| 5 | Nghe chép, kiểm tra sai | Tô xanh từ đúng, gạch đỏ từ sai, không lộ đáp án | Chỉ báo "Chưa đúng" |
| 6 | Giao bài nhiều ngày | Chọn nhiều ngày một lần, mỗi ngày một nội dung | Giao từng ngày |
| 7 | Bỏ hẳn | Ctrl K, đồng hồ đầu trang, lộ trình band, trang Ghép Full Test, trang Thông báo, trang Gia hạn giáo viên, khối "Luyện dịch nâng cao" trong trang kết quả (Dịch bài thành loại bài giao) | Giữ lại mục nào bạn thấy cần |
| 8 | Chuỗi ngày học vào ngày có buổi online | Tính là có học | Phải làm một lượt luyện mới tính |
| 9 | Link Google Sheet báo cáo tháng | Bạn gửi link và cấp quyền sửa cho tài khoản dịch vụ của IT | — |
