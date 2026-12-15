/* Quy định bài tập: MỘT CHỖ DUY NHẤT để đổi con số.
   Trang nào cũng nạp file này trước rise.js. Chữ trên giao diện lấy số từ đây qua
   data-q="đường.dẫn" (ví dụ data-q="nguongDat") và data-can="8" (số câu cần đúng trên 8 câu).
   Khi làm web thật: trả object này từ API cấu hình (ví dụ GET /api/quy-dinh) và
   dùng cùng các con số để chấm ở máy chủ. Giao diện chỉ hiển thị, máy chủ mới quyết định. */
window.QUY_DINH = {
  // Bài chỉ tính Hoàn thành khi đạt từ mức này (%), áp dụng cho mọi loại bài:
  // luyện đề (số câu đúng), dịch bài (điểm giáo viên chấm), nghe chép (số câu chép đúng).
  nguongDat: 70,

  // Đơn xin nộp muộn. Không có đơn xin bỏ bài.
  donNopMuon: {
    luotMoiThang: 3,      // số đơn mỗi học viên mỗi tháng (tính theo giờ Việt Nam, đặt lại ngày 1)
    toiDaNgay: 7,         // hạn mới xa nhất, tính từ hạn hiện tại
    guiTruocHan: true,    // true: chỉ gửi được khi bài còn hạn. false: gửi được cả khi đã quá hạn
    tuDuyet: true,        // true: còn lượt là duyệt ngay. false: chờ giáo viên duyệt
    lyDoToiThieu: 10      // số ký tự tối thiểu của lý do
  },

  // Điểm phạt
  diemPhat: {
    moiBaiQuaHan: 1,      // quá hạn mà chưa đạt và không có đơn
    baoGiaoVienTu: 3      // từ số điểm này trong tháng, học viên hiện ở mục Cần chú ý của giáo viên
  },

  // Giao bài mỗi ngày
  giaoBai: {
    gioHanMacDinh: '23:59', // hạn mặc định: giờ này của ngày mở bài
    gioMoMacDinh: '08:00'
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
