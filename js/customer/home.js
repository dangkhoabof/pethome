// Trang chủ.

// MÀN HÌNH: Trang chủ (thông tin đặt lịch, 5 bước, vài dịch vụ, vài đánh giá).
V.home = () => {
  const b = D.branches[0];
  const open = D.staff.filter((s) => s.status !== "vang").length;
  return `<section class="hero"><div><span class="tag acc">Nhận đặt lịch tại Hà Nội</span><h1 style="margin-top:12px">Tắm, tỉa lông và khám bệnh cho thú cưng ngay tại nhà bạn</h1>
 <p class="lead">Chọn gói dịch vụ, khung giờ và thú cưng cần chăm sóc. Nhân viên mang đủ dụng cụ đến tận cửa. Bé không phải đi xa, không bị stress.</p>
 <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn cta" onclick="go('book')">Đặt lịch ngay</button><button class="btn" onclick="go('services')">Xem dịch vụ</button></div></div>
 <aside class="hero-card" aria-label="Thông tin đặt lịch"><h3>Thông tin đặt lịch</h3>
 <p><span class="status-dot"></span>${open} nhân viên đang nhận lịch hôm nay</p>
 <dl><dt>Chi nhánh gần nhất</dt><dd>${esc(b.name)}</dd><dt>Địa chỉ</dt><dd>${esc(b.addr)}</dd><dt>Giờ làm việc</dt><dd class="num">${esc(b.hours)}</dd><dt>Hotline</dt><dd class="num">${esc(b.phone)}</dd><dt>Phục vụ tại</dt><dd>${esc(b.area)}</dd></dl>
 <p style="font-size:13px;opacity:.85">Hủy hoặc đổi lịch miễn phí trước giờ hẹn 4 tiếng. Đặt cọc 30% khi đặt lịch.</p></aside></section>
 <section><div class="sec-head" style="margin-bottom:12px"><h2>Đặt lịch qua 5 bước</h2></div>
 <ol class="steps"><li><b>Chọn dịch vụ</b><span class="muted">Xem gói, giá và đánh giá</span></li><li><b>Đăng nhập, chọn thú cưng</b><span class="muted">Hồ sơ lưu lại cho lần sau</span></li><li><b>Chọn ngày giờ</b><span class="muted">Xác nhận địa chỉ và ghi chú</span></li><li><b>Thanh toán</b><span class="muted">Ví điện tử hoặc thẻ</span></li><li><b>Nhận xác nhận</b><span class="muted">Hệ thống nhắc trước giờ hẹn</span></li></ol></section>
 <section><div class="sec-head" style="margin-bottom:12px"><h2>Gói dịch vụ</h2><button class="btn sm" onclick="go('services')">Xem tất cả</button></div><div class="grid">${D.services.slice(0, 3).map(svcCard).join("")}</div></section>
 <section><div class="sec-head" style="margin-bottom:12px"><h2>Khách hàng nói gì</h2><button class="btn sm" onclick="go('reviews')">Xem tất cả</button></div>
 <div class="grid">${pubReviews()
   .slice(0, 3)
   .map((r) => `<div class="card">${reviewItem(r, true).replace('class="review"', "")}</div>`)
   .join("")}</div></section>`;
};
