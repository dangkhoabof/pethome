// Lịch hẹn của tôi: xem, hủy lịch, viết đánh giá.

// MÀN HÌNH: Lịch hẹn của tôi (trạng thái, hủy lịch, viết đánh giá).
V.mine = () => {
  if (!S.user)
    return `<div class="empty">Đăng nhập để xem lịch hẹn của bạn.<br><br><button class="btn pri" onclick="needLogin('mine')">Đăng nhập</button></div>`;
  const list = D.bookings.filter((x) => x.cust === S.user.name);
  return `<div class="sec-head"><h1 style="font-size:34px">Lịch hẹn của tôi</h1><button class="btn cta" onclick="go('book')">Đặt lịch mới</button></div>
 ${
   list.length
     ? `<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">${list
         .map((x) => {
           const st = STATUS[x.status];
           const rv = D.reviews.some((r) => r.booking === x.id);
          const nv = x.staff ? D.staff.find((s) => s.id === x.staff)?.name || x.staffName || "Nhân viên đã nghỉ" : "";
           return `<div class="card"><div style="display:flex;justify-content:space-between;gap:8px"><b class="num">#${x.id}</b><span class="tag ${st[1]}">${st[0]}</span></div>
 <p><b>${x.svc.map(svcName).join(", ")}</b></p><p class="muted">Cho: ${x.pets.map(esc).join(", ")}</p><p class="num">${x.slot}, ${dmy(x.date)}</p><p class="muted" style="font-size:13px">${esc(x.addr)}</p>
 ${nv ? `<p style="font-size:13px">Nhân viên: <b>${esc(nv)}</b></p>` : ""}<p class="num">
 <b>${vnd(x.total)}</b> <span class="muted" style="font-size:13px">(đã trả ${vnd(x.paid)})</span></p>
 ${x.refund ? `<p><span class="tag ${PAY_ST[x.pay][1]}">${PAY_ST[x.pay][0]} ${vnd(x.refund)}</span></p>` : ""}
 <div style="display:flex;gap:6px;margin-top:auto;flex-wrap:wrap">${x.status === "cho_duyet" || x.status === "da_duyet" ? `<button class="btn sm bad" onclick="cancelMine(${x.id})">Hủy lịch</button>` : ""}${x.status === "hoan_thanh" && !rv ? `<button class="btn sm pri" onclick="reviewForm(${x.id})">Viết đánh giá</button>` : ""}${rv ? '<span class="tag ok">Đã đánh giá</span>' : ""}</div></div>`;
         })
         .join("")}</div>`
     : '<div class="empty">Bạn chưa có lịch hẹn nào.</div>'
 }`;
};

// Bấm "Hủy lịch": hiện hộp hỏi lại cho chắc.
function cancelMine(id) {
  modal(
    `<header><h2>Hủy lịch hẹn #${id}?</h2><button class="x" onclick="closeModal()" aria-label="Đóng">×</button></header><p>Lịch sẽ chuyển sang trạng thái đã hủy. Tiền cọc được hoàn lại trong 3 ngày làm việc nếu bạn hủy trước giờ hẹn 4 tiếng.</p><div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn" onclick="closeModal()">Giữ lịch</button><button class="btn bad" onclick="doCancel(${id});closeModal()">Hủy lịch</button></div>`,
  );
}

// Xác nhận hủy: đổi trạng thái lịch thành "đã hủy" và gửi thông báo.
// Hàm này dùng chung cho cả khách hủy và admin hủy nên không được xóa số tiền đã thu:
// x.paid là dữ liệu duy nhất để mục Thanh toán biết cần hoàn bao nhiêu.
function doCancel(id) {
  const x = D.bookings.find((b) => b.id === id);
  x.status = "huy";
  if (x.paid > 0) {
    x.pay = "hoan"; // giao dịch chuyển sang trạng thái hoàn tiền
    x.refund = x.paid; // số tiền chờ hoàn
    x.refunded = false;
  } else {
    x.pay = "huy";
  }
  notify(
    x.cust,
    `Lịch hẹn #${id} đã được hủy.` +
      (x.refund ? ` Tiền cọc ${vnd(x.refund)} sẽ được hoàn trong 3 ngày làm việc.` : ""),
    "huy",
  );
  toast("Đã hủy lịch hẹn");
  render();
}

// Mở form viết đánh giá cho một lịch đã hoàn thành.
function reviewForm(id) {
  modal(`<header><h2>Đánh giá lịch hẹn #${id}</h2><button class="x" onclick="closeModal()" aria-label="Đóng">×</button></header>
 <form class="form" onsubmit="return sendReview(event,${id})"><label class="f">Số sao<select class="in" id="r-star">${[5, 4, 3, 2, 1].map((n) => `<option value="${n}">${n} sao</option>`).join("")}</select></label>
 <label class="f">Nhận xét<textarea class="in" id="r-text" placeholder="Nhân viên đến đúng giờ không? Bé có thoải mái không?"></textarea></label><button class="btn pri" type="submit">Gửi đánh giá</button></form>`);
}

// Gửi đánh giá. Đánh giá ở trạng thái ẩn cho đến khi quản trị viên duyệt.
function sendReview(e, id) {
  e.preventDefault();
  const x = D.bookings.find((b) => b.id === id);
  const t = $("#r-text").value.trim();
  if (!t) {
    toast("Hãy viết vài dòng nhận xét");
    return false;
  }
  D.reviews.unshift({
    id: uid(),
    booking: id,
    svc: x.svc[0],
    who: S.user.name,
    star: Number($("#r-star").value),
    text: t,
    date: "2026-10-04",
    show: false,
  });
  closeModal();
  toast("Cảm ơn bạn. Đánh giá sẽ hiển thị sau khi được duyệt.");
  render();
  return false;
}