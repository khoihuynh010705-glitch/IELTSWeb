# Đánh giá và chỉnh sửa UI/UX website RISE IELTS (laptop)

Repo này chứa kết quả quét website https://riseielts.com (học viên và giáo viên) và các việc cần sửa, **đã tách theo trang để giao cho nhiều agent hoặc nhiều người làm song song**. Repo chưa có mã nguồn website.

**Bắt đầu:** đọc [`docs/BOI_CANH.md`](docs/BOI_CANH.md), rồi [`docs/VONG_LAM_VIEC.md`](docs/VONG_LAM_VIEC.md), rồi mở file nhiệm vụ của mình.

## Cấu trúc
| Đường dẫn | Nội dung |
|---|---|
| `docs/BOI_CANH.md` | Bối cảnh, quyết định đã chốt, phát hiện chính |
| `docs/VONG_LAM_VIEC.md` | 3 vòng: mockup → IT sửa → branding, và quy ước làm việc |
| `docs/THU_TU_LAM_VA_NGHIEM_THU.md` | 3 đợt ưu tiên (P0/P1/P2) kèm tiêu chí nghiệm thu |
| `docs/PHAM_VI_DA_QUET.md` | Đã quét gì, chưa quét được gì, dữ liệu thật đã bị đổi |
| `docs/THUAT_NGU.md` | Bảng thuật ngữ tiếng Việt dùng chung |
| `tasks/00-sua-chung.md` | Sửa chung cho cả website (nhóm A) |
| `tasks/hoc-vien/` | 17 file, mỗi file một trang học viên (B17 là trang mới) |
| `tasks/giao-vien/` | 17 file, mỗi file một trang giáo viên (C17 là trang mới) |
| `ban-chot/` | **Bản chốt** cho học viên và giáo viên, mở `ban-chot/index.html`. Đặc tả cho IT: `ban-chot/DAC_TA_CHO_IT.md` |
| `mockups/` | Vòng 1: mockup HTML bấm qua lại được, mở `mockups/index.html` |
| `BAO_CAO_DE_XUAT_UIUX.md` | Báo cáo tổng hợp dạng bảng, có độ phức tạp, để gửi IT |
| `KE_HOACH_CHINH_SUA_UIUX.md` | Bản gốc đầy đủ (các file trong `tasks/` được tách từ đây) |
| `HANDOFF.md` | Ghi chú chuyển phiên |

## Phân công gợi ý
Mỗi người hoặc agent nhận **một dòng** để không đè file của nhau. Nhóm sửa chung nên có người làm trước.

### Chung
| Mã | Nhiệm vụ |
|---|---|
| A | [Sửa chung toàn website](tasks/00-sua-chung.md) |

### Học viên
| Mã | Trang | Địa chỉ |
|---|---|---|
| B1 | [Đăng nhập](tasks/hoc-vien/B01-dang-nhap.md) | `/login` |
| B2 | [Tổng quan](tasks/hoc-vien/B02-tong-quan.md) | `/student/dashboard` |
| B3 | [Lịch học](tasks/hoc-vien/B03-lich-hoc.md) | `/student/calendar` |
| B4 | [Khóa học](tasks/hoc-vien/B04-khoa-hoc.md) | `/student/courses` |
| B5 | [Bài tập](tasks/hoc-vien/B05-bai-tap.md) | `/student/assignments` |
| B6 | [Chi tiết bài tập](tasks/hoc-vien/B06-chi-tiet-bai-tap.md) | `/student/assignments/:id` |
| B7 | [Luyện thi](tasks/hoc-vien/B07-luyen-thi.md) | `/student/practice` |
| B8 | [Chi tiết đề](tasks/hoc-vien/B08-chi-tiet-de.md) | `/student/practice/:id` |
| B9 | [Phòng thi](tasks/hoc-vien/B09-phong-thi.md) | `/student/exam/:id` |
| B10 | [Kết quả thi](tasks/hoc-vien/B10-ket-qua-thi.md) | `/student/exam/:id/result` |
| B11 | [Sổ từ vựng](tasks/hoc-vien/B11-so-tu-vung.md) (**làm lại gọn**: kho từ, xuất Google Sheet) | `/student/vocab-notebook` |
| B12 | [Gia hạn](tasks/hoc-vien/B12-gia-han.md) | `/student/extensions` |
| B13 | [Điểm phạt](tasks/hoc-vien/B13-diem-phat.md) | `/student/penalties` |
| B14 | [Thông báo](tasks/hoc-vien/B14-thong-bao.md) | `/student/notifications` |
| B15 | [Góp ý ẩn danh](tasks/hoc-vien/B15-gop-y-an-danh.md) | `/student/feedback` |
| B16 | [Hồ sơ](tasks/hoc-vien/B16-ho-so.md) | `/student/profile` |
| B17 | [Nghe chép chính tả](tasks/hoc-vien/B17-nghe-chep.md) (mới) | `/student/dictation/:id` (gợi ý) |

### Giáo viên
| Mã | Trang | Địa chỉ |
|---|---|---|
| C1 | [Tổng quan](tasks/giao-vien/C01-tong-quan.md) | `/teacher/dashboard` |
| C2 | [Lịch dạy](tasks/giao-vien/C02-lich-day.md) | `/teacher/calendar` |
| C3 | [Học viên](tasks/giao-vien/C03-hoc-vien.md) | `/teacher/students` |
| C4 | [Chi tiết học viên](tasks/giao-vien/C04-chi-tiet-hoc-vien.md) | `/teacher/students/:id` |
| C5 | [Khóa học](tasks/giao-vien/C05-khoa-hoc.md) | `/teacher/courses` |
| C6 | [Học viên lớp](tasks/giao-vien/C06-hoc-vien-lop.md) | `/teacher/courses/:id/students` |
| C7 | [Kho đề](tasks/giao-vien/C07-kho-de.md) | `/teacher/question-bank` |
| C8 | [Tạo/Sửa đề](tasks/giao-vien/C08-tao-sua-de.md) | `/teacher/question-bank/new` |
| C9 | [Xem trước đề](tasks/giao-vien/C09-xem-truoc-de.md) | `/teacher/question-bank/:id/preview` |
| C10 | [Ghép Full Test](tasks/giao-vien/C10-ghep-full-test.md) | `/teacher/question-bank/full-test-builder` |
| C11 | [Giao bài](tasks/giao-vien/C11-giao-bai.md) | `/teacher/assignments/new` |
| C12 | [Bài tập đã giao](tasks/giao-vien/C12-bai-tap-da-giao.md) | `/teacher/assignments` |
| C13 | [Chấm bài dịch](tasks/giao-vien/C13-cham-bai-dich.md) | `/teacher/translations` |
| C14 | [Gia hạn](tasks/giao-vien/C14-gia-han.md) | `/teacher/extensions` |
| C15 | [Thông báo](tasks/giao-vien/C15-thong-bao.md) | `/teacher/notifications` |
| C16 | [Hồ sơ](tasks/giao-vien/C16-ho-so.md) | `/teacher/profile` |
| C17 | [Soạn bài nghe chép](tasks/giao-vien/C17-soan-nghe-chep.md) (mới) | `/teacher/question-bank/dictation/new` (gợi ý) |

## Các việc phụ thuộc nhau (báo nhau trước khi làm)
- **B5, B6, B12, B13:** menu rút còn 5 mục nên Gia hạn và Điểm phạt chuyển vào trang Bài tập. Giao chung một agent, hoặc thống nhất bố cục trước.
- **B2, B3, B4:** trang Khóa học bị bỏ khỏi menu, thông tin khóa chuyển lên Tổng quan và Lịch học.
- **C5, C11, C2:** trạng thái khóa tự tính theo ngày ảnh hưởng cả sửa khóa, giao bài và lịch dạy.
- **C7, C8, C9:** kho đề, soạn đề, xem trước đề dùng chung phiên bản đề và quy tắc xuất bản/gỡ xuất bản.
- **B5, B17, C7, C11, C17:** bài tập có 3 loại (luyện đề, dịch bài, nghe chép). Bài nghe chép soạn ở C17, nằm trong Kho đề, giao ở C11, học viên làm ở B17.
- **B9, B10:** phòng thi và kết quả dùng chung cách định dạng giờ và bảng quy đổi band.

## Ảnh chụp và mô tả luồng
- [`docs/LUONG_HOAT_DONG.md`](docs/LUONG_HOAT_DONG.md): mô tả từng bước của các luồng học viên (gồm phòng thi) và giáo viên trên website hiện tại, kèm tên ảnh. Có phần ghi rõ những gì chưa quét được.
- `screenshots/hoc-vien/`, `screenshots/giao-vien/`: ảnh chụp 1440×900 (toàn trang) của từng trang và trạng thái (hộp thoại, báo lỗi, Ctrl K, chế độ tối, menu thu gọn). Email đã được che.
- `snapshots/`: văn bản và danh sách link của từng trang (JSON), để agent đọc không cần mở ảnh.

## Mockup vòng 1
Mở [`mockups/index.html`](mockups/index.html) trong trình duyệt (không cần máy chủ). Mục lục liệt kê 35 trang: 33 trang theo `tasks/` cộng B17 và C17.
- Mỗi trang một thư mục `mockups/<mã>-<tên>/index.html`. Thành phần chung (khung trang, ngày giờ, bộ chọn ngày, báo lỗi form, toast, Ctrl K, chế độ tối) nằm trong `mockups/_chung/`.
- Thanh vàng ở góc dưới mỗi trang: chuyển trạng thái (trống, báo lỗi, hộp thoại…) và xem danh sách mã đã áp dụng hoặc bỏ qua. Trạng thái nằm trên địa chỉ, ví dụ `B05-bai-tap/index.html#giahan`.
- B04, B12, B13 là trang đã gộp: chỉ còn lời giải thích và tự chuyển sang trang mới.
