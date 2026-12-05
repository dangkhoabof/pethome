// Đặt lịch 4 bước: chọn dịch vụ + thú cưng, chọn giờ + địa chỉ, thanh toán, hoàn tất.

// MÀN HÌNH: Đặt lịch, gồm 4 bước. Biến b.step cho biết đang ở bước nào (1 dịch vụ + thú cưng, 2 thời gian + địa chỉ, 3 thanh toán, 4 hoàn tất).
V.book = () => {
  if (!S.user)
    return `<div class="empty">Bạn cần đăng nhập trước khi đặt lịch.<br><br><button class="btn pri" onclick="needLogin('book')">Đăng nhập hoặc đăng ký</button></div>`;
  const b = S.book || (S.book = newBook());
  const labels = ["Dịch vụ và thú cưng", "Thời gian và địa chỉ", "Thanh toán", "Hoàn tất"];
  const head = `<h1 style="font-size:34px">Đặt lịch hẹn</h1><div class="wiz" aria-label="Các bước">${labels.map((l, i) => `<span class="${b.step === i + 1 ? "on" : b.step > i + 1 ? "done" : ""}">${i + 1}. ${l}</span>`).join("")}</div>`;
  const total = bookTotal(b);
  if (b.step === 1)
    return `<div class="panel">${head}<h3 style="margin-bottom:8px">Chọn một hoặc nhiều dịch vụ</h3><div class="pick">${D.services.map((s) => `<label class="opt"><input type="checkbox" ${b.svc.includes(s.id) ? "checked" : ""} onchange="tgl('svc',${s.id})"><span><b>${esc(s.name)}</b><br><span class="muted num">${vnd(s.price)} · ${s.min} phút</span></span></label>`).join("")}</div>
 <h3 style="margin:20px 0 8px">Chọn thú cưng</h3>${D.pets.length ? `<div class="pick">${D.pets.map((p) => `<label class="opt"><input type="checkbox" ${b.pets.includes(p.id) ? "checked" : ""} onchange="tgl('pets',${p.id})"><span><b>${esc(p.name)}</b><br><span class="muted">${esc(p.species)} · ${p.weight} kg</span></span></label>`).join("")}</div>` : '<p class="muted">Bạn chưa có hồ sơ thú cưng.</p>'}
 <p style="margin-top:8px"><button class="btn sm" onclick="go('pets');petForm()">Thêm thú cưng mới</button></p>
 <p class="err" id="b-err" role="alert"></p>
 <div class="bar"><span class="price num">Tạm tính: ${vnd(total)}</span><button class="btn pri" onclick="bookNext()">Tiếp tục</button></div></div>`;
  if (b.step === 2) {
    const today = "2026-10-04";
    return `<div class="panel">${head}<div class="form"><label class="f" style="max-width:240px">Ngày nhân viên đến<input class="in" type="date" id="b-date" min="${today}" value="${b.date}" onchange="S.book.date=this.value;S.book.slot='';render()"></label>
 <div><div class="muted" style="font-size:13px;font-weight:500;margin-bottom:6px">Khung giờ${b.date ? " ngày " + dmy(b.date) : ""}</div>${
   b.date
     ? `<div class="slots">${SLOTS.map((t) => {
         const full = slotFull(b.date, t);
         return `<button class="slot" ${full ? "disabled" : ""} aria-pressed="${b.slot === t}" onclick="S.book.slot='${t}';render()">${t}</button>`;
       }).join(
         "",
       )}</div><p class="muted" style="font-size:12px;margin-top:6px">Khung giờ gạch ngang đã hết nhân viên.</p>`
     : '<p class="muted">Chọn ngày để xem khung giờ trống.</p>'
 }</div>
 <label class="f">Địa chỉ thực hiện<input class="in" id="b-addr" value="${esc(b.addr)}" placeholder="Số nhà, ngõ, phường, quận" oninput="S.book.addr=this.value"></label>
 <label class="f">Số điện thoại liên hệ<input class="in" id="b-phone" value="${esc(b.phone)}" inputmode="tel" oninput="S.book.phone=this.value"></label>
 <label class="f">Ghi chú đặc biệt (không bắt buộc)<textarea class="in" id="b-note" oninput="S.book.note=this.value" placeholder="Ví dụ: bé sợ tiếng máy sấy, cổng chung cư cần đăng ký">${esc(b.note)}</textarea></label></div>
 <p class="err" id="b-err" role="alert"></p><div class="bar"><button class="btn" onclick="S.book.step=1;render()">Quay lại</button><button class="btn pri" onclick="bookNext()">Tiếp tục</button></div></div>`;
  }
  if (b.step === 3) {
    const dep = Math.round((total * 0.3) / 1000) * 1000;
    const pay = b.pay === "full" ? total : dep;
    return `<div class="panel">${head}<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr));align-items:start"><div>
 <h3 style="margin-bottom:8px">Tóm tắt lịch hẹn</h3>${b.svc
   .map((id) => {
     const s = D.services.find((x) => x.id === id);
     return `<div class="sum"><span>${esc(s.name)} × ${b.pets.length} thú cưng</span><span class="num">${vnd(s.price * b.pets.length)}</span></div>`;
   })
   .join("")}
 <div class="sum"><span>Thú cưng</span><span>${b.pets.map((id) => esc(D.pets.find((p) => p.id === id).name)).join(", ")}</span></div><div class="sum"><span>Thời gian</span><span class="num">${b.slot}, ${dmy(b.date)}</span></div><div class="sum"><span>Địa chỉ</span><span style="text-align:right">${esc(b.addr)}</span></div>
 <div class="sum big"><span>Tổng cộng</span><span class="num">${vnd(total)}</span></div></div>
 <div class="form"><h3>Hình thức thanh toán</h3>
 <label class="opt"><input type="radio" name="pay" ${b.pay === "coc" ? "checked" : ""} onchange="S.book.pay='coc';render()"><span><b>Đặt cọc 30%</b><br><span class="muted num">${vnd(dep)} bây giờ, phần còn lại trả sau khi xong</span></span></label>
 <label class="opt"><input type="radio" name="pay" ${b.pay === "full" ? "checked" : ""} onchange="S.book.pay='full';render()"><span><b>Thanh toán toàn bộ</b><br><span class="muted num">${vnd(total)}</span></span></label>
 <label class="f">Phương thức<select class="in" id="b-method" onchange="S.book.method=this.value">${["MoMo", "ZaloPay", "Thẻ ngân hàng"].map((m) => `<option ${m === b.method ? "selected" : ""}>${m}</option>`).join("")}</select></label>
 <p class="muted" style="font-size:13px">Bản mẫu không kết nối cổng thanh toán thật. Nút bên dưới giả lập giao dịch thành công.</p></div></div>
 <div class="bar"><button class="btn" onclick="S.book.step=2;render()">Quay lại</button><button class="btn cta" onclick="payNow()">Thanh toán ${vnd(pay)}</button></div></div>`;
  }
  const d = b.done;
  return `<div class="panel narrow" style="text-align:center;display:flex;flex-direction:column;gap:12px;align-items:center"><span class="tag ok">Thanh toán thành công</span><h2>Đã nhận lịch hẹn #${d.id}</h2>
 <p class="muted">Chúng tôi vừa gửi thông báo xác nhận. Quản trị viên sẽ phân công nhân viên và hệ thống nhắc bạn trước giờ hẹn.</p>
 <p class="num"><b>${d.slot}, ${dmy(d.date)}</b><br>${esc(d.addr)}</p><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><button class="btn pri" onclick="go('mine')">Xem lịch hẹn của tôi</button><button class="btn" onclick="S.book=newBook();go('book')">Đặt thêm lịch</button></div></div>`;
};

// Tính tổng tiền = (tổng giá các dịch vụ đã chọn) x (số thú cưng).
function bookTotal(b) {
  return b.svc.reduce((a, id) => a + D.services.find((s) => s.id === id).price, 0) * b.pets.length;
}

// Kiểm tra một khung giờ đã hết nhân viên chưa (số lịch cùng giờ >= số nhân viên đang làm).
function slotFull(date, t) {
  const active = D.staff.filter((s) => s.status !== "vang").length;
  return (
    D.bookings.filter((x) => x.date === date && x.slot === t && x.status !== "huy").length >= active
  );
}

// Tích / bỏ tích một dịch vụ hoặc thú cưng trong danh sách chọn.
function tgl(k, id) {
  const a = S.book[k];
  const i = a.indexOf(id);
  i < 0 ? a.push(id) : a.splice(i, 1);
  render();
}

// Bấm "Tiếp tục": kiểm tra bước hiện tại đã nhập đủ chưa, nếu đủ thì sang bước sau.
function bookNext() {
  const b = S.book;
  const err = (m) => {
    $("#b-err").textContent = m;
  };
  if (b.step === 1) {
    if (!b.svc.length) return err("Chọn ít nhất một dịch vụ.");
    if (!b.pets.length) return err("Chọn ít nhất một thú cưng.");
  }
  if (b.step === 2) {
    if (!b.date) return err("Chọn ngày nhân viên đến.");
    if (b.date < "2026-10-04") return err("Không thể đặt lịch cho ngày đã qua.");
    if (!b.slot) return err("Chọn một khung giờ còn trống.");
    if (b.addr.trim().length < 8) return err("Nhập địa chỉ đầy đủ để nhân viên tìm đến.");
    if (!/^0\d{9}$/.test(b.phone.replace(/\s/g, "")))
      return err("Số điện thoại gồm 10 chữ số, bắt đầu bằng 0.");
  }
  b.step++;
  render();
  scrollTo(0, 0);
}

// Bấm "Thanh toán": tạo lịch hẹn mới, gửi thông báo cho khách, chuyển sang bước 4. (Chưa thanh toán thật.)
function payNow() {
  const b = S.book;
  const total = bookTotal(b);
  const dep = Math.round((total * 0.3) / 1000) * 1000;
  const rec = {
    id: uid() % 100000,
    cust: S.user.name,
    phone: b.phone,
    svc: [...b.svc],
    pets: b.pets.map((id) => D.pets.find((p) => p.id === id).name),
    date: b.date,
    slot: b.slot,
    addr: b.addr,
    note: b.note,
    total,
    paid: b.pay === "full" ? total : dep,
    method: b.method,
    pay: b.pay,
    status: "cho_duyet",
    staff: null,
    reconciled: false,
  };
  D.bookings.unshift(rec);
  notify(
    rec.cust,
    `Đã nhận lịch hẹn #${rec.id} lúc ${rec.slot} ngày ${dmy(rec.date)}. Chúng tôi sẽ phân công nhân viên sớm.`,
    "xacnhan",
  );
  b.done = rec;
  b.step = 4;
  render();
  scrollTo(0, 0);
}