> Phạm vi: **một trang mới**, chưa có trên website hiện tại. Sửa chung (nhóm A) thuộc `tasks/00-sua-chung.md`. Bối cảnh: `docs/BOI_CANH.md`.
> Mockup: `mockups/B17-nghe-chep/`.

### B17. Nghe chép chính tả `/student/dictation/:id` (địa chỉ gợi ý)
**Bối cảnh:** chủ dự án chốt ngày 15/12/2026: bài tập gồm 3 loại là luyện đề (Reading, Listening), dịch bài và nghe chép chính tả. Trang này là phòng làm bài nghe chép, mở từ trang Bài tập (B05). Menu học viên vẫn giữ 5 mục.

**Yêu cầu**
- `HV-NC-1` (P1) Làm theo từng câu: nghe, gõ lại, bấm "Kiểm tra". Phím tắt: Ctrl + Space nghe lại, Enter kiểm tra.
- `HV-NC-2` (P1) Nghe lại không giới hạn. Có tốc độ chậm (0,75×) và bình thường.
- `HV-NC-3` (P1) Chấm theo từng từ: từ đúng, từ sai (hiện chữ học viên gõ gạch ngang và chữ đúng), từ thiếu, từ thừa. Không phân biệt hoa thường và dấu câu.
- `HV-NC-4` (P2) "Gợi ý 1 từ" điền từ tiếp theo; "Bỏ qua câu" tính câu đó 0 điểm. Cả hai được ghi vào kết quả để giáo viên biết.
- `HV-NC-5` (P1) Thanh tiến độ theo câu, lưu tự động sau mỗi câu, thoát rồi làm tiếp được.
- `HV-NC-6` (P1) Màn hình kết quả: tỉ lệ từ đúng so với ngưỡng đạt (ví dụ ≥ 80%), từng câu kèm từ sai, danh sách từ hay chép sai, nút "Làm lại các câu sai" và "Lưu vào sổ từ vựng".
- `HV-NC-7` (P2) Thoát và nộp sớm có hộp xác nhận, nói rõ bài đã lưu và câu chưa làm tính 0 điểm.

**Cần IT xác nhận:** định dạng file nghe, cách cắt câu theo thời gian (giáo viên nhập tay hay tự nhận dạng), số lượt làm lại, ngưỡng đạt mặc định. Mockup dùng giọng đọc của trình duyệt thay cho file nghe thật.
