# HANDOFF — Đánh giá UI/UX website RISE IELTS

Cập nhật: 15/12/2026 (lần 5: xong Nghe chép mục 10, bỏ Sổ từ vựng mục 11) · Nhánh: `claude/blissful-wright-3yni6u` (nối tiếp `claude/exciting-bell-7du7m6`; repo `khoihuynh010705-glitch/IELTSWeb`)

> Phiên mới: mục 10 (Nghe chép) **đã làm xong**, chờ chủ dự án xem. Đọc file này, rồi `README.md` (mục lục và bảng phân công), rồi `docs/BOI_CANH.md`. Không cần đánh giá lại từ đầu.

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
4. **Kế hoạch đã duyệt hướng rút gọn.** Menu học viên từ 11 mục còn 5, sau đó còn 4 khi bỏ Sổ từ vựng (quyết định 5). Tổng quan học viên từ 9 khối còn 3. Chi tiết ở báo cáo, mục 5–6.

5. **Bỏ Sổ từ vựng (15/12/2026).** Bỏ trang B11 và mục menu. Học viên tích chọn từ, bấm xuất thì hệ thống gửi email chỉ gồm các từ đó. Chi tiết mục 11.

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
  - menu học viên còn 5 mục (nay còn 4, xem mục 11);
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

## 11. Bỏ Sổ từ vựng, thay bằng chọn từ rồi xuất email (15/12/2026)
**Chủ dự án yêu cầu:** loại bỏ Sổ từ vựng. Tính năng thật chỉ cần: học viên tích vào từ, hệ thống lưu các từ đó; học viên nhấn Xuất thì gửi qua email của học viên, email chỉ hiển thị các từ đó.

**Đã làm:**
- Menu học viên còn 4 mục (bỏ Sổ từ vựng trong `mockups/_chung/rise.js`); bỏ nhóm "Từ vựng" trong ô tìm nhanh Ctrl K.
- `mockups/B11-so-tu-vung/` thành trang giải thích "đã bỏ"; mục lục ghi "Đã bỏ".
- B09 chế độ đọc: menu bôi đen có "Chọn từ này" (chỉ ở chế độ đọc); khung phải "Từ đã chọn" (chỉ hiện từ, bỏ từng từ, bỏ chọn hết) và nút "Xuất n từ qua email". C09 đổi chữ theo.
- B17 kết quả: bảng "Từ bạn hay chép sai" có ô tích, nút "Xuất các từ đã chọn qua email".
- Sửa chữ liên quan ở B02, B08, A, C04, mục lục; file nhiệm vụ B11 (HV-TV-5 đến 7), B17; ghi chú trong kế hoạch, báo cáo, README.

**Mặc định agent tự đặt, chủ dự án chưa duyệt:**
- Chọn từ chỉ có ở chế độ đọc và kết quả nghe chép, không có trong phòng thi tính giờ.
- Danh sách từ đã chọn giữ lại giữa các bài cho tới khi xuất; xuất xong thì làm trống.
- Email gửi tới địa chỉ tài khoản, không cho nhập địa chỉ khác.

`docs/LUONG_HOAT_DONG.md` và `docs/PHAM_VI_DA_QUET.md` mô tả website hiện tại nên giữ nguyên phần Sổ từ vựng.
