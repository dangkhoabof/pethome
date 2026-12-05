// Dùng chung cho các màn hình khách hàng. V là danh sách màn hình: mỗi màn hình là V.ten = () => `HTML`.

// V là "danh sách màn hình". Mỗi màn hình được thêm vào V ở bên dưới.
const V = {};

// Vẽ 1 thẻ dịch vụ (tên, mô tả ngắn, giá, số sao). Dùng ở trang chủ và trang Dịch vụ.
function svcCard(s) {
  const rs = D.reviews.filter((r) => r.svc === s.id && r.show);
  return `<button class="card click" onclick="svcModal(${s.id})"><h3>${esc(s.name)}</h3><p class="muted" style="font-size:14px">${esc(s.desc.slice(0, 92))}...</p>
 <div style="display:flex;justify-content:space-between;align-items:end;margin-top:auto;gap:8px"><span class="price num">${vnd(s.price)}</span><span class="tag num">${s.min} phút</span></div>
 <div style="font-size:13px" class="muted">${rs.length ? stars(Math.round(avg(rs))) + " " + rs.length + " đánh giá" : "Chưa có đánh giá"}</div></button>`;
}

// Vẽ 1 dòng đánh giá (tên người, số sao, nội dung, ngày).
function reviewItem(r, showSvc) {
  return `<div class="review"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>${esc(r.who)}</b>${stars(r.star)}</div>
 <p style="margin-top:4px">${esc(r.text)}</p><p class="muted" style="font-size:12px;margin-top:2px">${showSvc ? esc(svcName(r.svc)) + " · " : ""}${dmy(r.date)}</p></div>`;
}
