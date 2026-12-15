# Báo cáo đề xuất UI/UX RISE IELTS, nhìn từ phía người dùng

Ngày: 15/12/2026 · Màn hình laptop 1440×900 · Dựa trên lần đánh giá trước (chi tiết từng lỗi ở `KE_HOACH_CHINH_SUA_UIUX.md`), cộng với một lượt đi lại từ vai người dùng.

---

## 1. Tóm tắt trong 30 giây

Nhìn từ phía người dùng, website **có đủ chức năng nhưng hiển thị quá nhiều thứ cùng lúc**. Khó nhất là tìm ra việc chính phải làm.

1. **Học viên mở web chỉ muốn biết "hôm nay làm gì".** Tổng quan có khoảng 540 chữ, 9 khối và 4 thẻ số liệu. Bài cần làm lại hạn ngày mai thì không nằm ở chỗ dễ thấy, ô "Bài tập hôm nay" lại ghi "0 bài".
2. **Làm một bài tập phải đi vòng.** Có hai cách làm bài, nút "Mở Phòng thi CBT" dẫn sang thư viện luyện thi, phải bấm thêm một lần mới vào phòng thi. Làm xong thì không xem được mình sai câu nào.
3. **Menu học viên có 11 mục.** Năm mục trong số đó (Gia hạn, Điểm phạt, Thông báo, Góp ý, Hồ sơ) là việc phụ, ít dùng, nhưng đứng ngang hàng với việc học.
4. **Giáo viên không làm được việc chính.** Không giao được bài vì khóa đang "Sắp mở". Trang tổng quan gần như trống. Kho đề cần 14 nút cho 7 đề.
5. **Nhiều chữ kỹ thuật và chữ lặp lại** làm người dùng đọc lâu mà không thêm thông tin: "mã định danh giao dịch chống trùng lặp", "Dấu vết kiểm toán", "NOT_GIVEN", mã ID 24 ký tự.

**Hướng chung:** mỗi trang trả lời đúng một câu hỏi, có một nút chính. Những thứ phụ thì gom lại hoặc bỏ đi.

---

## 2. Cách đọc báo cáo

**Độ phức tạp.** Tôi chỉ ước lượng từ giao diện, chưa xem mã nguồn.

| Mức | Nghĩa |
|---|---|
| 🟢 **Thấp** | Đổi chữ, ẩn hoặc bỏ một phần tử, đổi màu, đổi vị trí. Chỉ sửa giao diện của một trang. |
| 🟡 **Trung bình** | Sửa logic hiển thị của một trang, hoặc một thành phần dùng chung cho nhiều trang (form, bộ chọn ngày, thông báo). Cần kiểm tra lại các trang dùng nó. |
| 🔴 **Cao** | Đổi dữ liệu hoặc luồng xử lý phía máy chủ, gộp hoặc tách trang, ảnh hưởng cả hai vai. Cần thiết kế trước và kiểm thử kỹ. |

**Ưu tiên:** **P0** = sai dữ liệu hoặc chặn việc · **P1** = gây khó, dễ hiểu sai · **P2** = gọn và đẹp hơn.

---

## 3. Người dùng vấp ở đâu (đi thử 4 việc chính)

| Việc | Người dùng mong gì | Thực tế | Vấp ở bước |
|---|---|---|---|
| HV: "Hôm nay mình cần làm gì?" | Mở web thấy ngay bài cần làm | Ô "Bài tập hôm nay: 0 bài"; bài cần làm lại nằm ở trang Bài tập | Bước 1: tưởng không có việc gì |
| HV: Làm một bài tập | Bấm "Làm bài" là vào phòng thi | Hai cách làm; nút CBT dẫn sang thư viện, menu nhảy mục, phải bấm thêm "Bắt đầu luyện Part đã chọn" | Bước 2–3: không biết chọn cách nào, tưởng vào nhầm trang |
| HV: Xem mình sai ở đâu | Thấy câu sai và đáp án | 0% mà ghi "Band 5.0"; đáp án bị khóa; lịch sử nộp không mở xem được | Bước cuối: không biết phải sửa gì |
| GV: Giao bài cho lớp | Chọn lớp → chọn đề → giao | "Chưa có khóa học nào đang hoạt động" | Bước 1: bị chặn, không có lời giải thích |

---

## 4. Lỗi phải sửa trước (P0)

Các lỗi này làm người dùng mất niềm tin vào số liệu, hoặc không làm được việc chính.

| # | Trang | Vấn đề | Mô tả | Hướng giải quyết | Độ phức tạp |
|---|---|---|---|---|---|
| 1 | Kết quả thi | Band sai | Đúng 0/1 câu (0%) vẫn hiện "Band quy đổi 5.0" | Sửa bảng quy đổi. Đề quá ngắn thì ẩn ô band, ghi "Chưa đủ câu để quy đổi" | 🟡 Trung bình |
| 2 | Phòng thi, Kết quả | Giờ lệch 7 tiếng | "Đã lưu lúc 08:45", "Nộp lúc 08:46" trong khi giờ thật là 15:45 | Dùng một hàm định dạng giờ chung, luôn theo giờ Việt Nam | 🟢 Thấp |
| 3 | Thông báo (2 vai) | Ngày dạng máy | "2026-12-13T06:00:00+07:00" | Định dạng `06:00 13/12/2026` | 🟢 Thấp |
| 4 | Giao bài (GV) | Không giao được bài | Khóa "Sắp mở" không hiện trong danh sách chọn. Tổng quan GV ghi 0 khóa, 0 buổi học | Trạng thái khóa tự chuyển theo ngày (đã chốt). Cho giao bài cả với khóa sắp khai giảng | 🔴 Cao |
| 5 | Tổng quan, Hồ sơ (HV) | Band mục tiêu mỗi nơi một số | 6.0 / 7.0 / 5→6 / "Mục tiêu 6.5" | Lấy theo khóa học (đã chốt). Hồ sơ chỉ hiển thị | 🟡 Trung bình |
| 6 | Tổng quan (HV) | Lời chào sai | "Chào 1," | Sửa cách tách tên. Không tách được thì dùng nguyên tên | 🟢 Thấp |
| 7 | Phòng thi | Nhãn đáp án lỗi | "NOT_GIVEN NOT GIVEN" | Chỉ hiện nhãn "NOT GIVEN" | 🟢 Thấp |
| 8 | Điểm phạt (2 vai) | Chữ hệ thống lọt ra | Câu tiếng Anh kèm mã ID 24 ký tự. Cột "Bài tập liên quan" trống | Viết lại tiếng Việt, bỏ mã, điền tên bài | 🟢 Thấp |
| 9 | Soạn đề (GV) | Đáp án nhập tự do | Câu True/False/Not Given cho gõ "sdfsfd". Không lựa chọn nào được chấm đúng | Ô đáp án theo dạng câu: T/F/NG thì chọn 1 trong 3. Kiểm tra đề trước khi xuất bản | 🟡 Trung bình |
| 10 | Soạn đề (GV) | Báo lỗi sai | Thiếu tiêu đề mà báo "Không thể kết nối đến máy chủ" | Hiện đúng lỗi ngay tại ô tiêu đề | 🟢 Thấp |
| 11 | Kho đề (GV) | Xuất bản không gỡ được | "Xuất bản" không hỏi xác nhận, không có nút gỡ. "Lưu bản nháp" trên đề đã xuất bản lại tăng phiên bản, đề vẫn hiện với học viên | Thêm xác nhận khi xuất bản, thêm nút "Gỡ xuất bản", đổi nhãn "Lưu bản nháp" cho đúng | 🔴 Cao |
| 12 | Bài tập đã giao (GV) | Trạng thái sai | Ghi "Hết hạn" dù học viên đã được gia hạn | Tính trạng thái theo hạn mới, ghi "1 được gia hạn" | 🟡 Trung bình |
| 13 | `/teacher`, `/student` | Trang 404 | Gõ địa chỉ ngắn ra trang lỗi tiếng Anh | Chuyển về trang tổng quan. Trang 404 viết tiếng Việt | 🟢 Thấp |

---

## 5. Rút gọn và bỏ bớt: Học viên

### 5.1 Menu và khung trang

| # | Chỗ | Vấn đề | Mô tả | Hướng giải quyết | Độ phức tạp |
|---|---|---|---|---|---|
| H1 | Menu trái | Quá nhiều mục | 11 mục, 3 nhóm. Việc phụ đứng ngang việc học | Giảm còn **5 mục**: Tổng quan · Bài tập · Luyện thi · Lịch học · Sổ từ vựng (xem bảng 5.4; Sổ từ vựng làm lại gọn, cập nhật 15/12/2026) | 🔴 Cao |
| H2 | Menu trái | Trang "Khóa học" quá mỏng | Cả trang chỉ có một thẻ khóa học | Bỏ khỏi menu. Thông tin khóa đưa lên đầu Tổng quan và Lịch học | 🟡 Trung bình |
| H3 | Menu trái | Gia hạn, Điểm phạt tách riêng | Đây là việc gắn với từng bài tập, nhưng lại là trang riêng | "Xin gia hạn" thành nút trên từng bài tập. "Điểm phạt" thành một tab trong trang Bài tập | 🔴 Cao |
| H4 | Menu trái | Thông báo trùng chỗ | Đã có chuông trên thanh đầu trang mà menu vẫn có mục Thông báo | Bỏ khỏi menu, chỉ giữ chuông | 🟢 Thấp |
| H5 | Menu trái | Góp ý, Hồ sơ | Việc hiếm dùng | Chuyển vào menu khi bấm tên người dùng trên thanh đầu trang | 🟢 Thấp |
| H6 | Thanh đầu trang | Đồng hồ ít giá trị | Đồng hồ chạy cả ngày giờ chiếm chỗ | Bỏ | 🟢 Thấp |
| H7 | Thanh đầu, cuối menu | Lặp tên, lặp nút | Tên "Demo 1" hiện 2 nơi. Có 2 nút thu gọn menu (góc trên và "Thu gọn" ở dưới) | Giữ tên trên thanh đầu, bỏ khối tên ở cuối menu. Chỉ giữ một nút thu gọn | 🟢 Thấp |
| H8 | Đăng xuất | Thêm một bước thừa | Phải xác nhận "Đăng xuất khỏi hệ thống?" | Bỏ hộp xác nhận | 🟢 Thấp |

### 5.2 Từng trang

| # | Trang | Vấn đề | Mô tả | Hướng giải quyết | Độ phức tạp |
|---|---|---|---|---|---|
| H9 | Tổng quan | Quá nhiều khối | Khoảng 540 chữ, 9 khối. Việc cần làm bị chìm. Tên khóa lặp 7 lần | Còn 3 khối: **Việc cần làm** (danh sách và nút "Làm"), **Buổi học tiếp theo**, **Lộ trình band**. Bỏ 4 thẻ số liệu (đã có ở chuông và trang Bài tập) | 🟡 Trung bình |
| H10 | Tổng quan | Heatmap chuỗi học | Bảng 7×14 ô chiếm nửa trang, phần lớn trống | Thay bằng một dòng: "🔥 Chuỗi 1 ngày · 53 phút tuần này" | 🟢 Thấp |
| H11 | Tổng quan | Khối "Band theo kỹ năng" | Chỉ có một kỹ năng (Đọc), trùng với khối lộ trình | Gộp vào khối lộ trình | 🟢 Thấp |
| H12 | Lịch học | Ô trống lặp chữ | 7 ô cùng ghi "Không có lịch", dưới lại một khung trống | Một dòng: "Tuần này không có buổi học · Buổi gần nhất: T3 22/12 →" | 🟢 Thấp |
| H13 | Bài tập | Tab trộn lẫn | 7 tab trộn thời gian với kết quả | Còn 3 nhóm: **Cần làm · Sắp mở · Đã xong** | 🟡 Trung bình |
| H14 | Chi tiết bài tập | Hai cách làm bài | Trả lời ngay trên trang, cộng thêm nút "Mở Phòng thi CBT" | Bỏ phần trả lời trên trang. Một nút "Làm bài" mở thẳng phòng thi | 🟡 Trung bình |
| H15 | Chi tiết bài tập | Chữ kỹ thuật | "Phòng thi IELTS v2", "đồng hồ server", "mã định danh giao dịch…", "bản nháp cục bộ". Ngưỡng 70% ghi 2 lần | Bỏ hết. Chỉ giữ một dòng "Cần ≥ 70% để mở đáp án" | 🟢 Thấp |
| H16 | Luyện thi | Lịch sử không phân biệt được | Nhiều dòng giống hệt nhau, không có ngày | Chuyển sang tab riêng "Lịch sử", có cột ngày giờ và số câu đúng | 🟡 Trung bình |
| H17 | Luyện thi | Nút dài lặp lại | "Chọn chế độ & Làm bài" trên mọi dòng | Bấm cả thẻ là mở; nút ngắn "Làm bài" | 🟢 Thấp |
| H18 | Chi tiết đề | Lựa chọn không có gì để chọn | Nút radio cho một chế độ duy nhất | Bỏ radio. Hai nút: "Làm bài tính giờ" / "Đọc & học từ vựng" | 🟢 Thấp |
| H19 | Chi tiết đề | Chế độ đọc lồng trong trang | Cả giao diện phòng thi lồng ở cuối trang, có 2 thanh cuộn | Mở thành màn hình riêng giống phòng thi | 🟡 Trung bình |
| H20 | Kết quả thi | Thẻ số liệu thừa | 4 thẻ chữ in hoa giãn cách. Bảng "Phân tích theo phần" khi chỉ có 1 passage | Một dòng kết luận và 2 nút (Làm lại / Về bài tập). Chỉ hiện bảng theo phần khi có từ 2 phần | 🟢 Thấp |
| H21 | Sổ từ vựng (đã làm lại, xem B11) | Sổ trống mà vẫn đầy thứ | 3 thẻ số 0, nhãn "Cần ôn tập", "0%", ô tìm, bộ lọc | Sổ trống thì chỉ hiện hướng dẫn và nút "Mở một bài đọc" | 🟢 Thấp |
| H22 | Sổ từ vựng (đã làm lại, xem B11) | Bảng 7 cột chật | Ghi chú, Bài đọc nguồn ít dùng | Còn 4 cột: Từ · Nghĩa · Ngữ cảnh · Trạng thái. Chi tiết mở khi bấm vào | 🟢 Thấp |
| H23 | Gia hạn | Khoảng 440 chữ cho một form | 3 thẻ số liệu nói cùng một điều; tiêu đề và mô tả lặp | Một dòng "Còn 2/3 lượt tháng này" và form 3 ô. Gộp vào bài tập theo H3 | 🟢 Thấp |
| H24 | Điểm phạt | Khoảng 380 chữ cho 2 dòng | Bản ghi gỡ điểm thành dòng riêng, cùng ghi "+1" | Mỗi lần phạt một dòng. Đã gỡ thì gạch ngang và ghi lý do ngắn | 🟡 Trung bình |
| H25 | Thông báo | Nút trên từng thẻ | Mỗi thẻ có nút "Đánh dấu đã đọc" | Bấm thẻ là mở bài liên quan và tự đánh dấu đã đọc; bỏ nút | 🟡 Trung bình |
| H26 | Hồ sơ | Hai khối lặp thông tin | Khối trái lặp email, tên, SĐT "Chưa cập nhật" của form bên phải | Bỏ khối trái. Một cột: Thông tin · Học tập · Bảo mật | 🟢 Thấp |
| H27 | Đăng nhập | Chú thích thừa | Dòng "Lưu ý: bật hiển thị sẽ hiện rõ mật khẩu" | Bỏ. Thêm "Quên mật khẩu?" | 🟢 Thấp |

### 5.3 Phòng thi (nơi học viên ở lâu nhất)

| # | Vấn đề | Mô tả | Hướng giải quyết | Độ phức tạp |
|---|---|---|---|---|
| H28 | Không biết đang làm gì | Không cho biết là bài tập hay luyện tự do, không hiện hạn nộp | Thêm nhãn "Bài tập · hạn 10:23 16/12" cạnh tên đề | 🟢 Thấp |
| H29 | Đồng hồ khó hiểu | Vào từ bài tập chỉ còn 04:56 thay vì 20:00 | Rê chuột vào đồng hồ thì giải thích; nếu đây là lỗi thì sửa | 🟡 Trung bình |
| H30 | Tô màu phải bật trước | Phải bật công tắc Highlight rồi mới bôi đen. Thử bôi đen không thấy tô | Bôi đen là hiện menu nhỏ: Tô màu · Lưu từ · Bỏ tô. Bỏ công tắc | 🟡 Trung bình |
| H31 | Thanh trên chật | "0/1 câu (0%)" xuống 3 dòng | Viết "1/1 câu" trên một dòng | 🟢 Thấp |

### 5.4 Menu học viên: trước và sau

| Hiện tại (11 mục) | Đề xuất (5 mục, cộng menu tên người dùng) |
|---|---|
| Tổng quan | **Tổng quan** (thêm thông tin khóa học) |
| Lịch học | **Lịch học** |
| Khóa học | → gộp vào Tổng quan / Lịch học |
| Bài tập | **Bài tập** (thêm tab Điểm phạt, nút Xin gia hạn trên từng bài) |
| Luyện thi IELTS | **Luyện thi** |
| Sổ từ vựng | **Sổ từ vựng** làm lại gọn (15/12/2026): kho từ và nút Xuất ra Google Sheet |
| Xin gia hạn | → nút trong Bài tập |
| Điểm phạt | → tab trong Bài tập |
| Thông báo | → chuông trên thanh đầu trang |
| Góp ý ẩn danh | → menu tên người dùng |
| Hồ sơ | → menu tên người dùng |

---

## 6. Rút gọn và bỏ bớt: Giáo viên

| # | Trang | Vấn đề | Mô tả | Hướng giải quyết | Độ phức tạp |
|---|---|---|---|---|---|
| G1 | Tổng quan | Trống, không có việc | 3 thẻ số liệu và 2 khung trống | Thay bằng khối **Cần chú ý**: chưa nộp, dưới 70%, chờ chấm dịch, xin gia hạn mới. Mỗi mục bấm vào được | 🟡 Trung bình |
| G2 | Menu | Thiếu Gia hạn | Chỉ vào được qua nút ở trang Thông báo | Thêm vào menu, có số đếm yêu cầu mới | 🟢 Thấp |
| G3 | Lịch dạy | Tên trang ghép hai việc | "Lịch giảng dạy & Giao bài tập" | Đổi thành "Lịch dạy". Bấm vào ô ngày trống thì mở hộp lên lịch với ngày đã điền | 🟢 Thấp |
| G4 | Học viên | Cột lặp số | "52 phút / 7 ngày: 52 phút" | Bỏ cột này. Thêm: Điểm gần nhất · Bài chưa nộp | 🟢 Thấp |
| G5 | Sửa khóa học | Khối học viên đặt sai chỗ | Danh sách học viên nằm trên form sửa khóa | Bỏ khỏi trang này (đã có trang "Học viên lớp") | 🟢 Thấp |
| G6 | Sửa khóa học | Ô trạng thái chọn tay | Gây lỗi giao bài | Thay bằng nhãn tự tính kèm dòng giải thích | 🔴 Cao (đi cùng P0 #4) |
| G7 | Học viên lớp | Hai ô cho một việc | Ô tìm kiếm và ô chọn tách rời | Gộp thành một ô vừa gõ tìm vừa chọn, chọn được nhiều người | 🟡 Trung bình |
| G8 | Kho đề | Mỗi phiên bản một dòng | 7 dòng cho thực chất 1 đề. Tên cộng dồn "(v3) (v5) (v6)" | Mỗi đề một dòng; phiên bản cũ để trong "Lịch sử phiên bản". Không tự thêm "(vN)" vào tên | 🔴 Cao |
| G9 | Kho đề | Quá nhiều nút | 14 nút và 23 link cho 7 dòng | Một nút "Sửa" và menu "⋯" (Xem trước, Bản nháp mới, Xuất bản, Xóa). Bỏ dòng "Nhấn tên đề để chỉnh sửa nhanh" | 🟢 Thấp |
| G10 | Soạn đề | Form dài, 26 nút | Mọi ô hiện cùng lúc. Có mã "TARGET_65 · Part", chữ "TinyMCE" | Ẩn ô nâng cao (Biến thể, Giải thích) sau nút "Thêm chi tiết". Thêm mục lục bên trái. Bỏ chữ kỹ thuật | 🟡 Trung bình |
| G11 | Soạn đề | Báo "chưa lưu" khi chưa nhập gì | Form trống đã hiện "Chưa lưu thay đổi", rời trang thì bị hỏi | Chỉ báo khi đã có thay đổi | 🟢 Thấp |
| G12 | Ghép Full Test | Nguồn trùng tên | Mọi nguồn đều tên "Passage 1" | Hiện tên đề và tiêu đề bài đọc; thêm ô lọc | 🟢 Thấp |
| G13 | Giao bài | Phải tự gõ tiêu đề | Tiêu đề bài giao phải nhập tay | Tự điền từ tên đề và ngày; giáo viên sửa được | 🟢 Thấp |
| G14 | Kết quả bài giao | Không xem được bài làm | Chỉ có % tốt nhất | Mỗi học viên mở ra xem từng lượt. Đầu trang có "câu sai nhiều nhất" | 🔴 Cao |
| G15 | Chấm bài dịch | Hai tầng tab | Tab trái cộng thêm tab phải "Passage IELTS v2" | Một tầng tab (Chờ chấm · Đã chấm) và một bộ lọc nguồn | 🟢 Thấp |
| G16 | Thông báo | Nhắc trùng | Hai lời nhắc giống nhau cách nhau 1 ngày; nhãn "Hạn mức tự gia hạn" lạc chỗ | Gộp các lời nhắc trùng, thêm nút "Giao bài ngay". Bỏ nhãn hạn mức | 🟡 Trung bình |
| G17 | Hồ sơ | Khối tổng quan lặp | "Tổng quan tài khoản" lặp lại tên, email, SĐT có trong form | Bỏ khối này. Dùng chung mẫu với hồ sơ học viên | 🟢 Thấp |

---

## 7. Sửa chung cho cả hai vai

| # | Vấn đề | Mô tả | Hướng giải quyết | Độ phức tạp |
|---|---|---|---|---|
| C1 | Ô chọn ngày kiểu Mỹ | `12/17/2026, 10:23 AM`, `mm/dd/yyyy`, `09:00 PM` | Dùng chung một bộ chọn ngày `dd/mm/yyyy`, giờ 24h | 🟡 Trung bình |
| C2 | Báo lỗi form mỗi trang một kiểu | Khung đỏ ở đầu form / bong bóng tiếng Anh / dưới ô | Một kiểu chung: lỗi dưới ô, con trỏ nhảy tới ô lỗi đầu tiên | 🟡 Trung bình |
| C3 | Nút bị làm mờ | "Lưu", "Thêm vào lớp", "Lưu thay đổi" mờ cho tới khi điền đủ | Để nút luôn bấm được; bấm thì báo thiếu gì | 🟢 Thấp |
| C4 | Bấm xong không thấy gì | Lưu từ vựng không có xác nhận | Một kiểu toast chung: "Đã lưu · Hoàn tác" | 🟡 Trung bình |
| C5 | Chữ kỹ thuật, tiếng Anh, viết hoa từng chữ | "PUBLISHED", "Part Practice", "Đổi Mật khẩu Tài khoản"… | Dịch hết. Chỉ viết hoa chữ đầu câu. Dùng một bảng thuật ngữ chung | 🟢 Thấp |
| C6 | Ký tự "▸" trong nhãn trạng thái | Trông như nút bấm được | Bỏ ký tự | 🟢 Thấp |
| C7 | Màu đỏ dùng sai | Nút đổi mật khẩu màu đỏ | Đỏ chỉ dùng cho xóa và gỡ | 🟢 Thấp |
| C8 | Tìm nhanh Ctrl K | Chỉ tìm được tên trang | Tìm thêm bài tập, đề, từ vựng, học viên | 🟡 Trung bình |
| C9 | Chữ gợi ý bị cắt | "Tìm từ vựng, nghĩa tiếng V", "Tìm theo mã hoặc tên khó" | Rút gọn chữ | 🟢 Thấp |
| C10 | Thu gọn menu | Hai mục dùng chung biểu tượng; không có nhãn khi rê chuột | Mỗi mục một biểu tượng, rê chuột hiện tên | 🟢 Thấp |
| C11 | Dữ liệu thử | "Huhu", "sdffdsf" đang hiện cho học viên | Dọn trước khi có học viên thật | 🟢 Thấp |

---

## 8. Lộ trình gợi ý

Thứ tự: sửa lỗi trước, rồi làm các việc dễ mà thấy ngay hiệu quả, cuối cùng là các thay đổi lớn về cấu trúc.

| Giai đoạn | Nội dung | Mục | Ghi chú |
|---|---|---|---|
| **1. Sửa lỗi** | Các lỗi P0 độ phức tạp thấp | P0 #2, 3, 6, 7, 8, 10, 13 | Chủ yếu sửa giao diện |
| | Các lỗi P0 độ phức tạp trung bình và cao | P0 #1, 4, 5, 9, 11, 12 | #4 và #11 cần sửa phía máy chủ |
| **2. Việc dễ, thấy ngay** | Bỏ bớt chữ, khối, nút thừa | H4–H8, H10–H12, H15, H17, H18, H20–H23, H26, H27, H31, G2–G5, G9, G11–G13, G15, G17, C3, C5–C7, C9–C11 | Toàn mục 🟢. Làm xong trang gọn hơn rõ rệt |
| **3. Thành phần dùng chung** | Bộ chọn ngày, form, toast, tìm nhanh | C1, C2, C4, C8 | Làm một lần, các trang khác dùng lại |
| **4. Sắp xếp lại trang** | Tổng quan 2 vai, bài tập, phòng thi, kho đề | H9, H13, H14, H16, H19, H24, H25, H28–H30, G1, G7, G10, G16 | Nên vẽ phác bố cục trước khi làm |
| **5. Đổi cấu trúc** | Menu 5 mục, gộp gia hạn và điểm phạt, phiên bản đề, xem bài làm | H1–H3, G6, G8, G14 | Ảnh hưởng nhiều trang; nên làm sau khi giai đoạn 1–4 ổn |

**Kết quả mong đợi sau giai đoạn 2:** menu học viên còn 5 mục và thanh đầu trang gọn hơn. Tổng quan học viên giảm từ 9 khối xuống 3. Kho đề giảm từ 14 nút xuống 7 nút "Sửa" và 7 menu "⋯". Trang Gia hạn và trang Điểm phạt giảm khoảng một nửa số chữ.

---

*Chi tiết đầy đủ từng lỗi, mã mục và tiêu chí nghiệm thu: xem `KE_HOACH_CHINH_SUA_UIUX.md`. Độ phức tạp là ước lượng từ giao diện, cần xác nhận lại khi xem mã nguồn.*
