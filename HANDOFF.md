# HANDOFF — Đánh giá UI/UX website RISE IELTS

Cập nhật: 15/12/2026 (lần 6, cuối phiên: xong Nghe chép mục 10, làm lại Sổ từ vựng mục 11) · Nhánh: `claude/blissful-wright-3yni6u` (nối tiếp `claude/exciting-bell-7du7m6`; repo `khoihuynh010705-glitch/IELTSWeb`)

> **Phiên mới đọc trước:** mục 12 (tóm tắt phiên lần 5–6 và việc tiếp theo). Mục 10 (Nghe chép) và mục 11 (Sổ từ vựng) đã làm xong và đã chốt hết, chờ chủ dự án xem mockup. Sau đó đọc `README.md` (mục lục, bảng phân công) và `docs/BOI_CANH.md`. Không cần đánh giá lại từ đầu.

## 1. Bối cảnh
- **Website:** https://riseielts.com, hệ thống học IELTS có 2 vai:
  - **Học viên:** `/student/...`
  - **Giáo viên:** `/teacher/...`

  Không có trang chung `/teacher` hay `/student`: hai địa chỉ này ra lỗi 404.
- **Đăng nhập:** email và mật khẩu tại `/login`. Tài khoản học viên thử là "Demo 1", tài khoản giáo viên là "Huỳnh Anh Khôi". **Mật khẩu không lưu ở đây**, hỏi lại chủ dự án khi cần.
- **Mã nguồn website:** chưa có. Repo này hiện chỉ chứa tài liệu đánh giá. Muốn sửa code thì phải hỏi chủ dự án mã nguồn nằm ở repo hoặc nhánh nào.
- **Phạm vi chủ dự án yêu cầu:** chỉ màn hình laptop (đã đánh giá ở 1440×900), không đánh giá điện thoại.
- **Ngôn ngữ làm việc:** tiếng Việt.


## 0. Tình trạng hiện tại và kế hoạch 3 vòng (mới)
- **Đã xong:** đánh giá toàn bộ UI/UX; kế hoạch tách thành **33 file nhiệm vụ** (`tasks/00-sua-chung.md`, `tasks/hoc-vien/B01–B16`, `tasks/giao-vien/C01–C16`) để giao nhiều agent; **49 + 13 ảnh chụp** 1440×900 (`screenshots/`), văn bản từng trang (`snapshots/`), mô tả luồng từng bước (`docs/LUONG_HOAT_DONG.md`, gồm phòng thi).
- **Chủ dự án không có mã nguồn website.** IT/đơn vị làm web giữ. Quy trình đã thống nhất (chi tiết `docs/VONG_LAM_VIEC.md`):
  1. **Vòng 1, mockup: đã dựng xong bản đầu (15/12/2026), chờ chủ dự án xem và góp ý.** 35 trang trong `mockups/` (mở `mockups/index.html`), xem mục 9.
  2. **Vòng 2:** chủ dự án gửi báo cáo và mockup cho IT sửa thật. Báo cáo đã đăng thành trang riêng tư (xem mục 3, xin link từ chủ dự án nếu cần).
  3. **Vòng 3, branding:** chỉnh hình ảnh sát nhận diện RISE, **làm sau cùng**, khi chức năng và UX đã xong. Cần chủ dự án cung cấp logo, màu, phông chữ (đặt vào `branding/`).
- **Repo đang công khai.** Email trong ảnh và file văn bản đã được thay bằng `email@example.com`; mật khẩu không lưu. Khi thêm ảnh mới phải che email trước (xem cách làm: thay chữ trong trang bằng script trước khi chụp).
- **Việc gợi ý đầu tiên khi được yêu cầu:** làm `tasks/00-sua-chung.md` (thành phần dùng chung) rồi chia trang theo bảng trong `README.md`.

## 2. Đã làm
1. Xem toàn bộ 25 trang học viên và 33 trang giáo viên, chụp ảnh và lưu cấu trúc trang.
2. Thao tác thật, có sự cho phép của chủ dự án:
   - làm và nộp bài trong phòng thi;
   - dùng chế độ đọc và học từ vựng;
   - bấm gửi form trống để xem báo lỗi;
   - mở các hộp thoại;
   - dùng chế độ tối, ô tìm nhanh Ctrl K, thu gọn menu.
3. Viết kế hoạch sửa theo từng trang và báo cáo đề xuất dạng bảng (mục 3).
4. Tách kế hoạch thành file nhiệm vụ theo trang, chụp ảnh lại toàn bộ (học viên 27 ảnh, giáo viên 24 ảnh, 13 ảnh phòng thi và chế độ đọc), viết mô tả luồng. Phòng thi: Highlight và "Chữ lớn hơn" hoạt động (phải bật Highlight trước); thoát phòng thi không hỏi xác nhận.

## 3. File kết quả (trong repo)
| File | Nội dung |
|---|---|
| `KE_HOACH_CHINH_SUA_UIUX.md` | Kế hoạch chi tiết: A = sửa chung cho toàn website, B = từng trang học viên, C = từng trang giáo viên, D = 3 đợt sửa kèm tiêu chí nghiệm thu. Mỗi vấn đề có mã (`HV-PT-1`, `GV-KD-5`…). |
| `BAO_CAO_DE_XUAT_UIUX.md` | Báo cáo nhìn từ phía người dùng, dạng bảng (vấn đề, mô tả, hướng giải quyết, độ phức tạp): 13 lỗi P0, H1–H31 rút gọn phía học viên, G1–G17 rút gọn phía giáo viên, C1–C11 sửa chung, lộ trình 5 giai đoạn. |
| `README.md`, `docs/`, `tasks/`, `screenshots/`, `snapshots/` | Mục lục, bối cảnh, luồng hoạt động, nhiệm vụ theo trang, ảnh, văn bản trang (xem mục 0). |
| `HANDOFF.md` | File này. |

## 4. Quyết định chủ dự án đã chốt
1. **Band mục tiêu lấy theo khóa học.**
   - Band đầu vào và band mục tiêu lấy từ khóa đang học.
   - Học nhiều khóa thì lấy khóa đang học có ngày khai giảng gần nhất, ghi tên khóa cạnh con số.
   - Hồ sơ học viên chỉ hiển thị band, không cho sửa.
   - Thẻ đề đổi "Mục tiêu 6.5" thành "Độ khó: band 6.5".
2. **Trạng thái khóa học tự chuyển theo ngày (giờ Việt Nam).**
   - Chờ phê duyệt (quản trị viên duyệt tay) → Sắp khai giảng → Đang hoạt động (từ 00:00 ngày khai giảng) → Đã kết thúc.
   - Trang Giao bài cho chọn cả khóa "Sắp khai giảng" và "Đang hoạt động".
3. **Đề "Huhu (v3) (v5) (v6)" (mã `6b20b716eec531b98e80d4b9`) để nguyên.** Đề này bị xuất bản ngoài ý muốn trong lúc kiểm tra và hiện đang ở phiên bản v7, học viên thấy được. Không xóa. Gỡ xuất bản khi website có nút "Gỡ xuất bản" (`GV-KD-5`).
4. **Kế hoạch đã duyệt hướng rút gọn.** Menu học viên từ 11 mục còn 5 (Tổng quan, Bài tập, Luyện thi, Lịch học, Sổ từ vựng). Tổng quan học viên từ 9 khối còn 3. Chi tiết ở báo cáo, mục 5–6.

5. **Nghe chép (B17, C17):** câu đúng 100% mới qua; Enter kiểm tra rồi Enter sang câu và tự phát; gợi ý 1 từ mỗi 10 lần nghe; Chưa hoàn thành khi bỏ qua hoặc nghe tới lần 50; bài đạt khi hoàn thành ≥ 80% số câu. Chi tiết mục 10.
6. **Sổ từ vựng làm lại gọn (B11):** bôi đen chữ hiện Highlight · Note · Sổ từ vựng (phòng thi và chế độ đọc); sổ là kho từ; Xuất thì thêm vào Google Sheet cố định của học viên (cột Từ, Bài nguồn, Ngày), xóa từ khỏi sổ, gửi email báo sheet đã cập nhật. Chi tiết mục 11.

## 5. Dữ liệu thật đã thay đổi trong lúc kiểm tra
- **Học viên Demo 1:**
  - thêm 2 lượt luyện thi đề "Huhu (v3) (v5)", đều 0%;
  - thêm lượt nộp #6 cho bài tập "Huhu (v3) (v5) (12/12/2026)";
  - thêm từ "tiếng" vào sổ từ vựng.
- **Giáo viên:** đề `6b20b716…` bị xuất bản (v6), sau đó thành v7 khi thử "Lưu bản nháp".
- **Học viên Demo 1, ngày 15/12 (lượt chụp phòng thi):** thêm **1 lượt làm bài đang dở, chưa nộp** (mã `6b210b2feec531b98e80f001`; đáp án NOT GIVEN, gắn cờ, có highlight). Không có thay đổi nào khác.

## 6. Phát hiện quan trọng nhất (để nhớ nhanh)
- **Giờ lệch 7 tiếng (giờ UTC)** ở phòng thi và trang kết quả. Ngày dạng máy "2026-12-13T06:00:00+07:00" trong thông báo.
- **Đúng 0% mà vẫn hiện "Band 5.0"** ở trang kết quả.
- **Giáo viên không giao được bài** vì khóa đang "Sắp mở". Tổng quan giáo viên ghi 0 khóa và 0 buổi học, trong khi lịch tháng có 3 buổi.
- **Câu True/False/Not Given cho gõ đáp án tự do.** Đề thử có đáp án "sdfsfd", nên không lựa chọn nào được chấm đúng. Vì vậy chưa kiểm tra được phần đáp án mở khóa, luyện dịch và chấm bài dịch.
- **Xuất bản đề không hỏi xác nhận và không gỡ được.** "Lưu bản nháp" trên đề đã xuất bản chỉ tăng phiên bản, đề vẫn hiện với học viên.
- **Chữ hệ thống lọt ra giao diện:** "Chào 1,", "NOT_GIVEN", câu tiếng Anh kèm mã ID ở trang điểm phạt.

## 7. Việc còn mở / bước tiếp theo
- [x] ~~Hỏi vị trí mã nguồn~~ → **không có**, chuyển IT sửa (mục 0).
- [x] ~~Highlight và "Chữ lớn hơn"~~ → hoạt động; chỉ cần bật Highlight trước.
- [x] ~~Vòng 1: dựng mockup~~ → xong bản đầu, xem mục 9. Còn chờ chủ dự án duyệt từng trang.
- [ ] Kiểm tra **đáp án mở khóa, luyện dịch, chấm bài dịch.** Cần một đề có đáp án đúng; hỏi chủ dự án trước khi sửa đề.
- [ ] Đồng hồ phòng thi chỉ còn 04:56 khi vào từ **bài tập** (đề 20 phút), trong khi vào từ luyện tự do hiện 19:58: chưa rõ nguyên nhân, cần IT xác nhận. Chưa chụp phòng thi vào từ bài tập.
- [ ] Chưa chụp các thao tác ghi dữ liệu thật phía giáo viên (báo lỗi form trống ở Giao bài, Tạo khóa, Tạo đề; hộp thoại xóa đề). Hỏi chủ dự án trước.
- [ ] Vòng 3 branding: chờ chủ dự án cung cấp bộ nhận diện.
- [ ] Cân nhắc chuyển repo sang riêng tư.

## 8. Lưu ý cho phiên mới
- Phiên vòng 1 commit lên `claude/exciting-bell-7du7m6` (tách từ `claude/pensive-pascal-zt72np`). Phiên mới dùng nhánh được giao trong phiên đó. Không tạo PR nếu chủ dự án không yêu cầu.
- Không ghi mật khẩu vào repo hay file nào.
- Hỏi trước khi thao tác làm thay đổi dữ liệu thật: xuất bản, xóa, giao bài, gia hạn, đổi mật khẩu.
- Ảnh của lần đánh giá đầu đã mất; bộ ảnh mới nằm trong `screenshots/`. Chụp lại cần mật khẩu hai tài khoản thử (hỏi chủ dự án; mật khẩu từng được gửi trong chat nên nên đổi). Script chụp dùng Playwright có sẵn, khung 1440×900, giờ `Asia/Ho_Chi_Minh`; nhớ che email trước khi chụp.

## 9. Vòng 1: mockup (15/12/2026)
**Chủ dự án chốt trước khi dựng:**
- Làm đủ 33 trang (A, B01–B16, C01–C16).
- Giữ giao diện hiện tại: màu tím, menu đen, góc cắt, phông Be Vietnam Pro. Đổi nhận diện để vòng 3.
- Khi file nhiệm vụ và báo cáo lệch nhau thì **theo báo cáo**:
  - menu học viên còn 5 mục;
  - Gia hạn và Điểm phạt gộp vào Bài tập;
  - bỏ trang Khóa học học viên;
  - bỏ 4 thẻ số liệu ở Tổng quan học viên.
- Đầu ra: HTML bấm qua lại được trong repo, cộng một link riêng tư.
- **Thêm trang nghe chép chính tả.** Bài tập gồm 3 loại: luyện đề (Reading, Listening), dịch bài, nghe chép chính tả. Trang mới:
  - B17 là phòng làm bài nghe chép (học viên);
  - C17 là soạn bài nghe chép (giáo viên).

  Task: `tasks/hoc-vien/B17-nghe-chep.md`, `tasks/giao-vien/C17-soan-nghe-chep.md`.

**Mặc định ban đầu cho nghe chép** (phần chấm và lượt nghe đã được thay bằng quyết định ở mục 10):
- Học viên làm từng câu.
- Bài mở từ trang Bài tập, không thêm mục menu.
- Giáo viên tải audio, dán lời thoại, hệ thống tách câu; giáo viên chỉnh mốc giờ.
- Bài lưu vào Kho đề (tab Nghe chép) và giao ở Giao bài tập (loại Nghe chép).
- Mockup dùng giọng đọc của trình duyệt thay cho file nghe.

**Cấu trúc `mockups/`:**
- `index.html` là mục lục. Mỗi trang ở `<mã>-<tên>/index.html`.
- `_chung/rise.css`, `_chung/rise.js`, `_chung/logo.js` là thành phần chung:
  - khung trang, menu, chuông, menu người dùng, Ctrl K;
  - ngày giờ và bộ chọn ngày;
  - báo lỗi form, toast có Hoàn tác, chế độ tối;
  - thanh mockup.
- Thanh vàng góc dưới chuyển trạng thái trang (trạng thái nằm sau dấu `#` trên địa chỉ) và liệt kê mã đã áp dụng hoặc bỏ qua.
- B04, B12, B13 là trang chuyển hướng, giải thích chỗ mới.
- Mục lục sinh từ JSON `#mock` của từng trang. Thêm trang thì cập nhật bảng trong `mockups/index.html` theo cùng mẫu.

**Link riêng tư:** đã đăng một bản mockup lên claude.ai (riêng tư, xin link từ chủ dự án). Bản link dùng logo tạm (khung "LOGO") và thư mục `chung/` thay cho `_chung/`, vì máy chủ không nhận tên bắt đầu bằng `_`. Bản trong repo giữ logo thật.
Đăng lại bản mới:
1. Chép `mockups/` ra thư mục tạm.
2. Thay `_chung/logo.js` bằng khung "LOGO".
3. Bỏ chữ "RISE IELTS" và "riseielts.com" trong tiêu đề, aria-label và chú thích.
4. Đổi `_chung` thành `chung` (tên thư mục và mọi đường dẫn).
5. Đăng lại bằng `publish_files` vào đúng artifact cũ. Tìm artifact bằng `list_artifacts` với từ khóa "Mockup vòng 1".

**Đã kiểm tra:**
- Mở hết 35 trang và 73 trạng thái bằng Playwright: không lỗi JS, không link hỏng, nút nào cũng có tên.
- Ở khổ 375px không trang nào phải cuộn ngang; bảng cuộn bên trong khung.

**Còn mở trong mockup (ghi ở mục "Bỏ qua" của từng trang):**
- Nguyên nhân đồng hồ 04:56.
- Số hotline.
- Giới hạn số lượt làm bài.
- Tự dò mốc giờ cho nghe chép.
- Nút "Thu hồi gia hạn" ở C14 là đề xuất thêm, cần chốt.
- Ghi chú bôi đen trên bản dịch (C13) cần IT đánh giá.

## 10. Yêu cầu mới của chủ dự án cho Nghe chép (đã chốt, đã làm 15/12/2026)
Chủ dự án gửi cuối phiên trước, mở đầu bằng "B. Xây dựng tính năng Nghe chép chính tả (Dictation)". Phiên trước chưa sửa gì theo yêu cầu này. Tin nhắn bắt đầu bằng mục "B.", nên có thể còn một mục "A." chưa gửi: hỏi lại chủ dự án.

**Yêu cầu (chép theo lời chủ dự án):**
1. **Phím tắt, làm hết bằng bàn phím:**
   - Gõ xong nhấn `Enter` lần 1 để kiểm tra đáp án.
   - Nếu đúng, nhấn `Enter` lần 2 để sang câu tiếp theo và **tự phát audio câu mới**. Số lần tự phát chỉnh được.
   - Mọi thao tác nghe và chuyển câu đều làm được bằng phím tắt, không cần chuột.
2. **Bố cục 2 khung:**
   - Khung trên: các câu đã chép đúng nối tiếp nhau thành đoạn văn.
   - Khung dưới: ô nhập của câu hiện tại.
3. **Đếm lượt nghe và gợi ý:**
   - Cứ 10 lần nghe mà chưa điền đúng thì tự mở một gợi ý. Lặp lại tới khi làm được.
   - Học viên bấm bỏ qua, hoặc nghe tới 50 lần (đã nhận 5 gợi ý) mà vẫn chưa xong: câu đó tự đánh dấu **Chưa hoàn thành**.

**Đã chốt với chủ dự án (phiên 15/12/2026, lần 5):**
- Không có mục "A." nào khác, chỉ làm phần B (Nghe chép).
- **Đúng = đúng 100% các từ của câu** (vẫn bỏ qua hoa thường và dấu câu). Sai thì ở lại sửa, Enter lần nữa là kiểm tra lại; chỉ khi đúng thì Enter mới sang câu.
- **Số lần tự phát khi sang câu: học viên tự đặt** trong bài, từ 1 đến 5, mặc định 1, nhớ cho lần sau. Giáo viên không đặt.
- **Gợi ý:** tự mở sau mỗi 10 lần nghe chưa đúng, **mỗi gợi ý mở 1 từ tiếp theo** (từ đầu tiên học viên đang sai hoặc thiếu). **Giữ nút gợi ý bấm tay** (ghi lại cho giáo viên).
- **Câu Chưa hoàn thành** (bỏ qua, hoặc hết 50 lần nghe): **0 điểm**, cuối bài có nút làm lại các câu này.
- **Phím tắt, mỗi thao tác một phím:** `Ctrl` (nhấn rồi thả, không kèm phím khác) nghe lại · `Tab` gợi ý · `Alt + N` bỏ qua câu · `Enter` kiểm tra, rồi sang câu khi đã đúng.

**Đã làm (phiên lần 5):**
- `mockups/B17-nghe-chep/index.html` viết lại: 2 khung (đoạn văn đã chép ở trên, câu đang làm ở dưới); Enter kiểm tra, đúng 100% mới Enter sang câu và tự phát; bộ đếm x/50 lần nghe, gợi ý tự mở 1 từ mỗi 10 lần, nút gợi ý tay; Chưa hoàn thành khi bỏ qua hoặc hết 50 lần; kết quả đếm câu hoàn thành và có nút làm lại câu chưa hoàn thành. 8 trạng thái mẫu (thêm: sai, đúng, nghe lần 10, hết 50 lần).
- `tasks/hoc-vien/B17-nghe-chep.md`: thay HV-NC-1 đến HV-NC-7 theo yêu cầu mới (thêm HV-NC-4b).
- `mockups/C17-soan-nghe-chep/index.html` và `tasks/giao-vien/C17-soan-nghe-chep.md`: ngưỡng đạt đổi sang % số câu hoàn thành, bỏ ô "Số lần nghe", thêm khung quy tắc cố định.
- `mockups/B05`, `mockups/C11`, `mockups/index.html`: sửa chữ ngưỡng đạt và danh sách trạng thái B17.
- Kiểm tra lại bằng Playwright: 36 trang, 108 trạng thái, không lỗi JS, không link hỏng; B17 và C17 không cuộn ngang ở 375px; thử luồng bàn phím (Enter, Tab, Ctrl, Ctrl + A không phát, Alt + N).

**Mặc định agent tự đặt, chủ dự án chưa duyệt:**
- Bỏ qua câu không hỏi xác nhận, thông báo có Hoàn tác.
- Làm lại câu chưa hoàn thành: lượt nghe tính lại từ 0.

**Chủ dự án chốt thêm (cùng ngày, sau khi xem bản sửa):**
- **Bỏ nút nghe chậm 0,75×** ở B17 và tùy chọn nghe chậm ở C17: audio phát đúng tốc độ gốc của file.
- **Bài đạt khi hoàn thành ≥ 80% số câu** (giáo viên đổi ở C17). Dưới mức này bài ghi **Chưa hoàn thành** (thay cho "Chưa đạt").
- **Hết 50 lần nghe:** chỉ tính theo số lần nghe. Nghe tới lần thứ 50 mà câu chưa đúng thì câu chuyển Chưa hoàn thành ngay, không cho kiểm tra thêm lần cuối.
- Đã duyệt nốt 2 mặc định: bỏ qua câu không hỏi xác nhận (có Hoàn tác); làm lại câu thì lượt nghe tính lại từ 0. **Nghe chép không còn điểm nào chờ duyệt.**

## 11. Sổ từ vựng: Highlight · Note · kho từ · xuất Google Sheet (15/12/2026, đã chốt, đã làm)
**Diễn biến:** chủ dự án yêu cầu bỏ Sổ từ vựng (thay bằng chọn từ rồi gửi email). Agent làm xong thì chủ dự án đổi ý, chốt bản cuối dưới đây. Bản "gửi email danh sách từ" **không còn dùng**.

**Yêu cầu chốt cuối (lời chủ dự án và câu trả lời khi được hỏi):**
- Học viên bôi đen chữ thì hiện **Highlight**, **Note**, **Sổ từ vựng**. Dùng ở **cả phòng thi và chế độ đọc**.
- Highlight: chữ được tô. Note: ghi chú **như giao diện thi IELTS**. Sổ từ vựng: từ được lưu vào kho.
- Kho là **trang riêng trên menu** (menu học viên 5 mục). Học viên nhấn Xuất thì từ được gửi sang **Google Sheet** và **bị xóa khỏi kho**.
- Google Sheet: **một sheet cố định cho mỗi học viên**, mỗi lần xuất thêm xuống cuối; **mỗi lần xuất gửi email báo sheet đã được cập nhật**. Cột: **Từ, Bài nguồn, Ngày**.

**Đã làm:**
- `mockups/B11-so-tu-vung/` dựng mới: bảng kho (Từ · Bài nguồn · Ngày thêm, xóa từng từ có Hoàn tác), khung "Google Sheet của bạn", nút Xuất có hộp xác nhận. Trạng thái: có 5 từ, hộp xác nhận, vừa xuất xong, chưa có Google Sheet (lần đầu), sổ trống.
- `mockups/B09-phong-thi/` (và `C09-xem-truoc-de/` dùng chung): menu bôi đen Highlight · Note · Sổ từ vựng · Bỏ highlight; ô note (Lưu, Đóng, Xóa; bấm lại chữ để sửa); thanh công cụ đếm "Sổ từ vựng · n từ"; chế độ đọc có khung "Thêm vào sổ trong bài này", "Note trong bài", nút mở sổ.
- `mockups/B17-nghe-chep/` kết quả: tích từ hay sai, "Thêm n từ vào Sổ từ vựng".
- Menu và Ctrl K có lại mục Sổ từ vựng (`mockups/_chung/rise.js`); sửa chữ ở A, B02, B08, C04, mục lục.
- `tasks/hoc-vien/B11-so-tu-vung.md` viết lại (HV-TV-5 đến 8); ghi chú trong kế hoạch, báo cáo, README.
- Kiểm tra Playwright: 36 trang, 109 trạng thái, không lỗi JS, không link hỏng; thử bấm Highlight, Note (lưu, mở lại), thêm vào sổ, xóa từ, xuất.

**Lưu ý kỹ thuật:** chữ có note dùng class `inote` (không dùng `note` vì trùng class khung thông báo trong `rise.css`).

**Mặc định agent tự đặt, chủ dự án chưa duyệt:**
- Note đóng khi chưa gõ gì thì bỏ luôn phần tô.
- Xóa một từ khỏi sổ làm ngay, có Hoàn tác; xuất thì có hộp xác nhận.
- Trùng từ đã có trong sổ thì không thêm, báo "đã có trong sổ".

## 12. Tóm tắt cho phiên sau (cuối phiên 15/12/2026)
- **Nhánh làm việc của phiên này:** `claude/blissful-wright-3yni6u` (nối tiếp `claude/exciting-bell-7du7m6`, đã gồm toàn bộ việc cũ). Phiên mới dùng nhánh được giao trong phiên đó; nếu nhánh mới tách từ `main` hoặc nhánh cũ, fetch và gộp nhánh này trước. Không tạo PR nếu chủ dự án không yêu cầu.
- **Link riêng tư mockup:** đã đăng lại sau mọi thay đổi (artifact "Mockup vòng 1 · website học IELTS", tìm bằng `list_artifacts` từ khóa "Mockup vòng 1"). Cách dựng bản link ở mục 9. `chung/rise.js` bản link khác bản repo ở 2 chỗ: dòng chú thích đầu bỏ "RISE IELTS", và logo dùng `aria-label="Về trang tổng quan"` với chữ tạm `LOGO`.
- **Đã chốt trong phiên:** toàn bộ câu hỏi Nghe chép (mục 10), Sổ từ vựng bản cuối (mục 11).
- **Còn chờ chủ dự án:** 3 mặc định ở cuối mục 11; duyệt mockup vòng 1 từng trang (mục 9 "Còn mở trong mockup").
- **Việc còn mở khác:** xem mục 7 (đáp án mở khóa và luyện dịch, đồng hồ 04:56, ảnh thao tác giáo viên, branding vòng 3, chuyển repo sang riêng tư).
- **Cách kiểm tra lại mockup:** mở từng `mockups/*/index.html` bằng Playwright (file://), đi qua mọi trạng thái trong JSON `#mock`, bắt lỗi JS, kiểm link `file:` tồn tại, nút nào cũng có tên.

## 13. Quy định cốt lõi về bài tập (chủ dự án chốt 15/12/2026, phiên 7)
- Bài tập giao mỗi ngày là **bắt buộc**.
- Không kịp hạn thì học viên gửi **đơn xin nộp muộn**: tối đa **3 lượt mỗi tháng**, duyệt tự động nếu còn lượt. **Không có đơn xin bỏ bài.**
- Bài chỉ tính **Hoàn thành khi đạt ≥ 70%**, cố định cho mọi loại bài (Luyện đề, Dịch bài: từ 7/10 điểm, Nghe chép: ≥ 70% số câu, thay cho 80% trước đây). Giáo viên không đổi ngưỡng ở C11.
- Quá hạn mà không có đơn: +1 điểm phạt, bài vẫn nằm ở "Cần làm" cho tới khi đạt 70%.
- Mockup đã đổi theo: toàn bộ chữ "gia hạn" thành "đơn xin nộp muộn" (B05, B06, B14, C01, C02, C04, C12, C14, C15, menu giáo viên); B05 có khung quy định đầu trang; C11 bỏ ô chọn ngưỡng; B17/C17/C07 đổi 80% thành 70%. Tên thư mục (B12-gia-han, C14-gia-han) giữ nguyên để không gãy link.
- Chủ dự án xác nhận 70% cho Nghe chép. Link riêng tư đã đăng lại sau thay đổi này.

## 14. Bản chốt cho học viên và giáo viên (15/12/2026, phiên 7)
- Chủ dự án yêu cầu: từ bản cũ và các chỗ đã sửa, làm một bản dùng được cho học viên và giáo viên; giữ quy định cốt lõi (mục 13); còn lại tự chọn phương án tốt nhất cho người dùng và dễ cho IT chỉnh.
- Kết quả: thư mục `ban-chot/` (mở `ban-chot/index.html`, có 2 cổng). Đặc tả cho IT: `ban-chot/DAC_TA_CHO_IT.md` (quy định, trạng thái bài, đơn, điểm phạt, trang và trạng thái, tiêu chí nghiệm thu, mặc định chờ duyệt). `mockups/` giữ làm bản góp ý vòng 1; khi khác nhau thì theo `ban-chot/`.
- Điểm chính: mọi con số quy định ở `ban-chot/chung/quy-dinh.js` (chữ trên trang lấy qua `data-q`, `data-can`); thanh trạng thái chỉ hiện khi thêm `?it`; bỏ trang B04, B12, B13; bỏ nút Thu hồi và dòng Bị từ chối ở C14; bỏ ô chọn ngưỡng và ô giới hạn số lượt ở C11; hạn mặc định 23:59 ngày mở bài; bài quá hạn chưa đạt nằm ở Cần làm; thống nhất chữ "Hoàn thành" cho bài đạt từ 70%.
- Mặc định chờ chủ dự án duyệt: mục 6 của `ban-chot/DAC_TA_CHO_IT.md` (đơn chỉ gửi trước hạn, giờ hạn và giờ mở mặc định, điểm phạt giữ nguyên, báo giáo viên từ 3 điểm, thứ 7 và chủ nhật).
- Link riêng tư của bản chốt: artifact "Bản chốt · website học IELTS" (logo tạm, bỏ chữ RISE như bản mockup). Bản trong repo giữ logo thật.

## 15. Quy định bổ sung và chỉnh tổng quan (15/12/2026, phiên 7, lần 2)
- Chủ dự án chốt thêm:
  1. Học viên chỉ xin nộp muộn cho **bài của ngày hôm đó** (`donNopMuon.chiBaiHomNay`).
  2. Bài mở **06:00** và hạn **06:00 sáng hôm sau** (`giaoBai.gioMo`, `giaoBai.gioHan`).
  3. Điểm phạt gửi vào **Google Sheet của chủ trung tâm ngày cuối tháng** (`baoCaoThang`, link Sheet còn trống, chờ chủ dự án gửi).
  4. Giáo viên nhận **email mỗi lần học viên bị điểm phạt** (`diemPhat.emailGiaoVien`). Đơn nộp muộn còn lượt thì **không báo giáo viên**, chỉ thêm vào thống kê cuối tháng (`donNopMuon.baoGiaoVien = false`).
  5. Ngày nào cũng giao bài, **trừ ngày có buổi học online** (`giaoBai.khongGiaoNgayCoBuoiHoc`).
- Đã làm trong `ban-chot/`: bỏ trang C14 (đơn nộp muộn của giáo viên); B05 chỉ dòng "Bài hôm nay" có link xin nộp muộn, hộp đơn bỏ ô chọn bài; C11 hạn tự đặt 06:00 hôm sau, lịch khóa ngày có buổi học (bộ chọn ngày trong `rise.js` nhận `data-block`); thông báo giáo viên (chuông, C15, C04) đổi sang email điểm phạt; mọi ngày giờ đổi sang 06:00 → 06:00.
- C01 làm lại cho dễ nhìn: thẻ "Bài hôm nay" (số hoàn thành lớn, thanh tiến độ), danh sách "Cần xử lý" ngắn (ô 0 thì ẩn), dải "Lịch giao bài 7 ngày tới" có nút Giao bài ở ngày trống và ô Nghỉ ở ngày có buổi học, số liệu khóa/học viên/kho đề gọn một dòng.
- B02 giữ chuỗi ngày học, làm thành thẻ riêng: ngọn lửa, số ngày liên tiếp, kỷ lục, 7 vòng tròn của 7 ngày gần nhất, giờ học trong 7 ngày. Danh sách việc cần làm đưa "Bài hôm nay" lên đầu, có link xin nộp muộn.
- Mặc định mới chờ duyệt: mục 6 của `ban-chot/DAC_TA_CHO_IT.md` (hạn mới tối đa 7 ngày, mỗi bài xin một lần, giờ gửi báo cáo 23:00 và chuyện bài ngày cuối tháng, cách tính chuỗi ngày).
