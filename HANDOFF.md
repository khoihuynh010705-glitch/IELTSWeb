# HANDOFF — Đánh giá UI/UX website RISE IELTS

Cập nhật: 15/12/2026 · Nhánh: `claude/laughing-davinci-7vi8qu` (repo `khoihuynh010705-glitch/IELTSWeb`)

> Phiên mới: đọc file này trước, rồi mở 2 file trong mục 3. Không cần đánh giá lại từ đầu.

## 1. Bối cảnh
- **Website:** https://riseielts.com, hệ thống học IELTS có 2 vai:
  - **Học viên:** `/student/...`
  - **Giáo viên:** `/teacher/...`

  Không có trang chung `/teacher` hay `/student`: hai địa chỉ này ra lỗi 404.
- **Đăng nhập:** email và mật khẩu tại `/login`. Tài khoản học viên thử là "Demo 1", tài khoản giáo viên là "Huỳnh Anh Khôi". **Mật khẩu không lưu ở đây**, hỏi lại chủ dự án khi cần.
- **Mã nguồn website:** chưa có. Repo này hiện chỉ chứa tài liệu đánh giá. Muốn sửa code thì phải hỏi chủ dự án mã nguồn nằm ở repo hoặc nhánh nào.
- **Phạm vi chủ dự án yêu cầu:** chỉ màn hình laptop (đã đánh giá ở 1440×900), không đánh giá điện thoại.
- **Ngôn ngữ làm việc:** tiếng Việt.

## 2. Đã làm
1. Xem toàn bộ 25 trang học viên và 33 trang giáo viên, chụp ảnh và lưu cấu trúc trang.
2. Thao tác thật, có sự cho phép của chủ dự án:
   - làm và nộp bài trong phòng thi;
   - dùng chế độ đọc và học từ vựng;
   - bấm gửi form trống để xem báo lỗi;
   - mở các hộp thoại;
   - dùng chế độ tối, ô tìm nhanh Ctrl K, thu gọn menu.
3. Viết kế hoạch sửa theo từng trang và báo cáo đề xuất dạng bảng (mục 3).

## 3. File kết quả (trong repo)
| File | Nội dung |
|---|---|
| `KE_HOACH_CHINH_SUA_UIUX.md` | Kế hoạch chi tiết: A = sửa chung cho toàn website, B = từng trang học viên, C = từng trang giáo viên, D = 3 đợt sửa kèm tiêu chí nghiệm thu. Mỗi vấn đề có mã (`HV-PT-1`, `GV-KD-5`…). |
| `BAO_CAO_DE_XUAT_UIUX.md` | Báo cáo nhìn từ phía người dùng, dạng bảng (vấn đề, mô tả, hướng giải quyết, độ phức tạp): 13 lỗi P0, H1–H31 rút gọn phía học viên, G1–G17 rút gọn phía giáo viên, C1–C11 sửa chung, lộ trình 5 giai đoạn. |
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
4. **Kế hoạch đã duyệt hướng rút gọn.** Menu học viên từ 11 mục còn 5. Tổng quan học viên từ 9 khối còn 3. Chi tiết ở báo cáo, mục 5–6.

## 5. Dữ liệu thật đã thay đổi trong lúc kiểm tra
- **Học viên Demo 1:**
  - thêm 2 lượt luyện thi đề "Huhu (v3) (v5)", đều 0%;
  - thêm lượt nộp #6 cho bài tập "Huhu (v3) (v5) (12/12/2026)";
  - thêm từ "tiếng" vào sổ từ vựng.
- **Giáo viên:** đề `6b20b716…` bị xuất bản (v6), sau đó thành v7 khi thử "Lưu bản nháp".

## 6. Phát hiện quan trọng nhất (để nhớ nhanh)
- **Giờ lệch 7 tiếng (giờ UTC)** ở phòng thi và trang kết quả. Ngày dạng máy "2026-12-13T06:00:00+07:00" trong thông báo.
- **Đúng 0% mà vẫn hiện "Band 5.0"** ở trang kết quả.
- **Giáo viên không giao được bài** vì khóa đang "Sắp mở". Tổng quan giáo viên ghi 0 khóa và 0 buổi học, trong khi lịch tháng có 3 buổi.
- **Câu True/False/Not Given cho gõ đáp án tự do.** Đề thử có đáp án "sdfsfd", nên không lựa chọn nào được chấm đúng. Vì vậy chưa kiểm tra được phần đáp án mở khóa, luyện dịch và chấm bài dịch.
- **Xuất bản đề không hỏi xác nhận và không gỡ được.** "Lưu bản nháp" trên đề đã xuất bản chỉ tăng phiên bản, đề vẫn hiện với học viên.
- **Chữ hệ thống lọt ra giao diện:** "Chào 1,", "NOT_GIVEN", câu tiếng Anh kèm mã ID ở trang điểm phạt.

## 7. Việc còn mở / bước tiếp theo
- [ ] Hỏi chủ dự án vị trí **mã nguồn** website, để bắt đầu sửa theo lộ trình (giai đoạn 1: lỗi P0).
- [ ] Kiểm tra phần **đáp án mở khóa, luyện dịch, chấm bài dịch.** Cần một đề có đáp án đúng; hỏi chủ dự án trước khi sửa đề.
- [ ] Kiểm tra bằng tay: công cụ **Highlight** và **"Chữ lớn hơn"** trong phòng thi có hoạt động không (lúc thử tự động không thấy tác dụng).
- [ ] Kiểm tra vì sao **đồng hồ phòng thi** chỉ còn 04:56 khi vào từ bài tập (đề 20 phút).
- [ ] Tùy chọn: đăng báo cáo thành trang web riêng tư để chia sẻ (chủ dự án chưa yêu cầu).

## 8. Lưu ý cho phiên mới
- Commit lên nhánh `claude/laughing-davinci-7vi8qu`. Không tạo PR nếu chủ dự án không yêu cầu.
- Không ghi mật khẩu vào repo hay file nào.
- Hỏi trước khi thao tác làm thay đổi dữ liệu thật: xuất bản, xóa, giao bài, gia hạn, đổi mật khẩu.
- Ảnh chụp màn hình của lần đánh giá nằm trong thư mục tạm của phiên cũ và **đã mất**. Muốn có ảnh thì chụp lại.
