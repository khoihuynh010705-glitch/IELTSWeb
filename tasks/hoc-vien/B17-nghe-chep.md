> Phạm vi: **một trang mới**, chưa có trên website hiện tại. Sửa chung (nhóm A) thuộc `tasks/00-sua-chung.md`. Bối cảnh: `docs/BOI_CANH.md`.
> Mockup: `mockups/B17-nghe-chep/`.

### B17. Nghe chép chính tả `/student/dictation/:id` (địa chỉ gợi ý)
**Bối cảnh:** chủ dự án chốt ngày 15/12/2026: bài tập gồm 3 loại là luyện đề (Reading, Listening), dịch bài và nghe chép chính tả. Trang này là phòng làm bài nghe chép, mở từ trang Bài tập (B05). Menu học viên vẫn giữ 5 mục.

**Yêu cầu** (cập nhật theo yêu cầu "B. Nghe chép chính tả" của chủ dự án, chốt 15/12/2026)
- `HV-NC-1` (P1) **Làm hết bằng bàn phím, mỗi thao tác một phím:**
  - `Enter` lần 1: kiểm tra câu.
  - Đúng thì `Enter` lần 2: sang câu tiếp và **tự phát audio câu mới**. Số lần tự phát học viên tự chọn trong bài, **1–5 lần, mặc định 1**, nhớ cho lần sau.
  - `Ctrl` (nhấn rồi thả, không kèm phím khác): nghe lại. Ctrl + C/V/Z… không được kích hoạt nghe lại.
  - `Tab` (khi đang ở ô gõ): gợi ý 1 từ. `Shift + Tab` để rời ô gõ.
  - `Alt + N`: bỏ qua câu.
  - Không có nút nghe chậm: audio phát đúng tốc độ gốc của file (chủ dự án chốt).
- `HV-NC-2` (P1) **Bố cục 2 khung:**
  - Khung trên: các câu đã chép đúng nối tiếp nhau thành đoạn văn. Câu Chưa hoàn thành hiện ô đánh dấu (ví dụ "Câu 5 · chưa hoàn thành").
  - Khung dưới: câu đang làm (nút nghe, bộ đếm lượt nghe, gợi ý đã mở, ô gõ, kết quả kiểm tra).
- `HV-NC-3` (P1) **Đúng = đúng 100% các từ của câu.** Bỏ qua hoa thường, dấu câu, gạch nối. Sai thì tô từ sai (kèm chữ học viên gõ, gạch ngang), từ thiếu, từ thừa; học viên ở lại sửa, `Enter` là kiểm tra lại.
- `HV-NC-4` (P1) **Đếm lượt nghe và gợi ý:**
  - Hiện "x / 50 lần nghe" và lần nghe nào sẽ tự mở gợi ý. Tính cả lượt tự phát.
  - Cứ **10 lần nghe** mà chưa đúng thì tự mở 1 gợi ý: **1 từ tiếp theo** (từ đầu tiên học viên đang sai hoặc thiếu), hiện trên dòng ô trống của câu.
  - Vẫn có **nút gợi ý bấm tay** (`Tab`). Mọi gợi ý (tự mở và bấm tay) ghi vào kết quả để giáo viên biết.
- `HV-NC-4b` (P1) **Câu Chưa hoàn thành:**
  - Học viên bỏ qua (`Alt + N`), hoặc nghe tới **lần thứ 50** mà chưa chép đúng: câu tự đánh dấu **Chưa hoàn thành** ngay, không có lần kiểm tra thêm, hiện lời đúng, `Enter` sang câu tiếp.
  - Câu Chưa hoàn thành tính **0 điểm**. Cuối bài có nút **"Làm lại các câu chưa hoàn thành"**; làm đúng thì câu chuyển thành Hoàn thành, kết quả vẫn ghi số gợi ý đã dùng.
  - Bỏ qua không hỏi xác nhận (giữ nhịp bàn phím), thông báo có nút Hoàn tác.
- `HV-NC-5` (P1) Thanh tiến độ theo câu (hoàn thành, chưa hoàn thành, chưa làm), lưu tự động sau mỗi câu và cả số lần nghe, thoát rồi làm tiếp được.
- `HV-NC-6` (P1) Màn hình kết quả: số câu hoàn thành so với ngưỡng đạt (hoàn thành ≥ 80% số câu là Đạt, dưới mức này bài ghi **Chưa hoàn thành**), bảng từng câu (kết quả, số lần nghe, số gợi ý), danh sách từ hay chép sai, nút "Làm lại các câu chưa hoàn thành"; ô tích từng từ hay sai và nút "Xuất các từ đã chọn qua email" (thay cho Sổ từ vựng đã bỏ).
- `HV-NC-7` (P2) Thoát và nộp sớm có hộp xác nhận, nói rõ bài đã lưu và câu chưa làm tính Chưa hoàn thành (0 điểm).

**Chủ dự án đã duyệt:** bỏ qua không hỏi xác nhận; khi làm lại, lượt nghe của câu tính lại từ 0.

**Cần IT xác nhận:** định dạng file nghe, cách cắt câu theo thời gian (giáo viên nhập tay hay tự nhận dạng), số lượt làm lại, cách bắt phím `Ctrl` một mình mà không lẫn với tổ hợp Ctrl khác. Mockup dùng giọng đọc của trình duyệt thay cho file nghe thật.
