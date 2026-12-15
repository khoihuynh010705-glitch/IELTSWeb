/* Quy định bài tập: MỘT CHỖ DUY NHẤT để đổi con số.
   Trang nào cũng nạp file này trước rise.js. Chữ trên giao diện lấy số từ đây qua
   data-q="đường.dẫn" (ví dụ data-q="nguongDat") và data-can="8" (số câu cần đúng trên 8 câu).
   Khi làm web thật: trả object này từ API cấu hình (ví dụ GET /api/quy-dinh) và
   dùng cùng các con số để chấm ở máy chủ. Giao diện chỉ hiển thị, máy chủ mới quyết định. */
window.QUY_DINH = {
  // Bài chỉ tính Hoàn thành khi đạt từ mức này (%), áp dụng cho mọi loại bài:
  // luyện đề (số câu đúng), dịch bài (điểm giáo viên chấm), nghe chép (số câu chép đúng).
  nguongDat: 70,

  // Giao bài: mỗi ngày một bài, mở lúc gioMo, hạn lúc gioHan sáng hôm sau.
  giaoBai: {
    gioMo: '06:00',
    gioHan: '06:00',             // của ngày hôm sau
    khongGiaoNgayCoBuoiHoc: true // ngày có buổi học online thì không giao bài
  },

  // Đơn xin nộp muộn. Không có đơn xin bỏ bài.
  donNopMuon: {
    luotMoiThang: 3,      // số đơn mỗi học viên mỗi tháng (giờ Việt Nam, đặt lại ngày 1)
    chiBaiHomNay: true,   // chỉ xin cho bài của ngày hôm đó, trước khi bài hết hạn
    toiDaNgay: 7,         // hạn mới xa nhất, tính từ hạn hiện tại
    tuDuyet: true,        // còn lượt là duyệt ngay
    baoGiaoVien: false,   // false: không báo giáo viên, chỉ ghi vào báo cáo tháng
    lyDoToiThieu: 10      // số ký tự tối thiểu của lý do
  },

  // Điểm phạt
  diemPhat: {
    moiBaiQuaHan: 1,      // quá hạn mà chưa đạt và không có đơn
    emailGiaoVien: true   // gửi email cho giáo viên phụ trách mỗi lần học viên bị điểm phạt
  },

  // Báo cáo tháng gửi chủ trung tâm (ghi vào Google Sheet)
  baoCaoThang: {
    googleSheet: '',      // đường dẫn Google Sheet của chủ trung tâm, IT điền khi cài đặt
    ngayGui: 'cuoi-thang',// ngày cuối cùng của tháng
    gioGui: '23:00',
    gom: ['diemPhat', 'donNopMuon'] // mỗi học viên: điểm phạt, số đơn nộp muộn đã dùng
  },

  // Nghe chép chính tả
  ngheChep: {
    goiYMoiLanNghe: 10,   // cứ mỗi số lần nghe này, tự hiện thêm 1 từ
    toiDaLanNghe: 50,     // tới lần nghe này mà chưa đúng: câu thành Chưa hoàn thành
    tuPhatMacDinh: 1,     // số lần tự phát khi sang câu mới (học viên đổi được 1–5)
    tuPhatToiDa: 5
  },

  muiGio: 'Asia/Ho_Chi_Minh'
};
