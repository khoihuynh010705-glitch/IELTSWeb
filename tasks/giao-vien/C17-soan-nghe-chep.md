> Phạm vi: **một trang mới**, chưa có trên website hiện tại. Sửa chung (nhóm A) thuộc `tasks/00-sua-chung.md`. Bối cảnh: `docs/BOI_CANH.md`.
> Mockup: `mockups/C17-soan-nghe-chep/`.

### C17. Soạn bài nghe chép `/teacher/question-bank/dictation/new` (địa chỉ gợi ý)
**Bối cảnh:** bài tập có 3 loại: luyện đề, dịch bài, nghe chép chính tả (chủ dự án chốt 15/12/2026). Bài nghe chép soạn ở đây, lưu vào Kho đề (C07, tab "Nghe chép") và giao qua trang Giao bài tập (C11, loại "Nghe chép").

**Yêu cầu**
- `GV-NC-1` (P1) Tải file nghe (kéo thả hoặc chọn file), hiện tên, độ dài, dung lượng; đổi file được.
- `GV-NC-2` (P1) Dán lời thoại. Hệ thống tự tách câu theo dấu chấm, dấu hỏi, dấu chấm than.
- `GV-NC-3` (P1) Bảng các câu: số thứ tự, thời điểm bắt đầu và kết thúc (sửa được, dạng mm:ss), nút nghe thử từng câu. Sửa lời thoại rồi bấm "Tách câu lại" để tách lại.
- `GV-NC-4` (P1) Cách chấm: ngưỡng đạt theo **% số câu hoàn thành** (mặc định 80%, chủ dự án chốt; dưới mức này bài ghi Chưa hoàn thành); bật/tắt gợi ý bấm tay, chấm dấu câu và hoa thường, cách viết Anh/Mỹ. Quy tắc cố định hiện cho giáo viên biết, không chỉnh: câu đúng 100% mới qua, tự mở 1 từ gợi ý sau mỗi 10 lần nghe, Chưa hoàn thành ngay khi nghe tới lần thứ 50 mà chưa đúng, hoặc khi bỏ qua. Không có tùy chọn nghe chậm: audio phát tốc độ gốc của file. Số lần tự phát khi sang câu do học viên tự chọn ở B17, giáo viên không đặt.
- `GV-NC-5` (P2) Thanh dưới: "Lưu nháp" · "Làm thử như học viên" · "Lưu vào kho đề". Lưu xong có link "Giao bài này" mở trang Giao bài với loại Nghe chép.
- Báo lỗi theo A-4: thiếu tên bài, thiếu file nghe, thiếu lời thoại.

**Cần IT xác nhận:** có tự nhận dạng thời điểm từng câu từ file nghe không, hay giáo viên nhập tay.
