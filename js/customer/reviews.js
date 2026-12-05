// Trang đánh giá của khách hàng.

// MÀN HÌNH: Đánh giá của khách hàng (chỉ hiện đánh giá đã được quản trị duyệt).
V.reviews = () => {
  const rs = pubReviews();
  return `<div class="sec-head"><div><h1 style="font-size:34px">Đánh giá từ khách hàng</h1><p class="muted">Chỉ hiển thị các đánh giá đã được quản trị viên duyệt.</p></div>
 <div class="card" style="align-items:center"><span class="price num">${avg(rs).toFixed(1)} / 5</span>${stars(Math.round(avg(rs)))}<span class="muted" style="font-size:13px">${rs.length} đánh giá</span></div></div>
 <div class="panel">${rs
   .map((r) => reviewItem(r, true))
   .join("")
   .replace('review"', 'review" style="border-top:0;padding-top:0"')}</div>`;
};
