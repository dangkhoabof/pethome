// Dịch vụ: danh sách, chi tiết dịch vụ, bảng giá.

// MÀN HÌNH: Danh sách tất cả gói dịch vụ.
V.services = () =>
  `<div class="sec-head"><div><h1 style="font-size:34px">Dịch vụ tại nhà</h1><p class="muted">Nhấn vào gói để xem chi tiết và đánh giá.</p></div></div><div class="grid">${D.services.map(svcCard).join("")}</div>`;

// Bấm vào một dịch vụ thì mở hộp chi tiết: mô tả, giá, các đánh giá.
function svcModal(id) {
  const s = D.services.find((x) => x.id === id);
  const rs = D.reviews.filter((r) => r.svc === id && r.show);
  modal(`<header><div><h2>${esc(s.name)}</h2><p class="muted num">${s.min} phút · mã DV${String(s.id).padStart(3, "0")}</p></div><button class="x" onclick="closeModal()" aria-label="Đóng">×</button></header>
 <p>${esc(s.desc)}</p><div class="price num">${vnd(s.price)} <span class="muted" style="font:400 13px var(--f-body)">mỗi thú cưng</span></div>
 <div><h3 style="margin-bottom:6px">Đánh giá ${rs.length ? "(" + avg(rs).toFixed(1) + " trên 5)" : ""}</h3>${rs.length ? rs.map((r) => reviewItem(r)).join("") : '<p class="muted">Chưa có đánh giá cho gói này.</p>'}</div>
 <button class="btn cta" onclick="closeModal();startBook(${id})">Đặt lịch ngay</button>`);
}

// Bấm "Đặt lịch ngay" trong hộp chi tiết: tạo đơn mới đã chọn sẵn dịch vụ đó, rồi sang trang đặt lịch.
function startBook(id) {
  S.book = newBook(id);
  go("book");
}

// MÀN HÌNH: Bảng giá (dạng bảng).
V.pricing =
  () => `<div><h1 style="font-size:34px">Bảng giá</h1><p class="muted">Giá niêm yết cho mỗi thú cưng, chưa gồm phụ phí di chuyển ngoài vùng phục vụ.</p></div>
<div class="tbl"><table><thead><tr><th>Mã</th><th>Dịch vụ</th><th>Thời lượng</th><th style="text-align:right">Giá</th></tr></thead><tbody>
${D.services.map((s) => `<tr><td class="num muted">DV${String(s.id).padStart(3, "0")}</td><td><b>${esc(s.name)}</b></td><td class="num">${s.min} phút</td><td class="num" style="text-align:right"><b>${vnd(s.price)}</b></td></tr>`).join("")}</tbody></table></div>
<div><button class="btn cta" onclick="go('book')">Đặt lịch ngay</button></div>`;
