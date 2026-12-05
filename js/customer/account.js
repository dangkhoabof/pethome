// Thông tin cá nhân.

// MÀN HÌNH: Thông tin cá nhân (sửa tên, giới tính, số điện thoại, mật khẩu).
V.account = () => {
  if (!S.user) {
    return `<div class="empty">Bạn cần đăng nhập để quản lý thông tin cá nhân.<br><br><button class="btn pri" onclick="needLogin('account')">Đăng nhập</button></div>`;
  }
  const u = S.user;
  return `<div><h1 style="font-size:34px">Thông tin cá nhân</h1></div><form class="panel form narrow" style="margin:0" onsubmit="return saveAcc(event)">
 <label class="f">Họ và tên<input class="in" id="u-name" value="${esc(u.name)}"></label>
 <div class="row2"><label class="f">Giới tính<select class="in" id="u-gender">${["Nữ", "Nam", "Khác"].map((g) => `<option ${g === u.gender ? "selected" : ""}>${g}</option>`).join("")}</select></label>
 <label class="f">Số điện thoại<input class="in" id="u-phone" value="${esc(u.phone)}"></label></div>
 <label class="f">Email<input class="in" value="${esc(u.email)}" disabled></label>
 <label class="f">Mật khẩu mới (bỏ trống nếu không đổi)<input class="in" id="u-pass" type="password" autocomplete="new-password"></label>
 <p class="err" id="u-err" role="alert"></p><button class="btn pri" type="submit">Lưu thay đổi</button></form>`;
};


function saveAcc(e) {
  e.preventDefault();
  const n = $("#u-name").value.trim(),
    p = $("#u-phone").value.trim(),
    pw = $("#u-pass").value;
  const err = (m) => {
    $("#u-err").textContent = m;
    return false;
  };
  if (!n) return err("Họ và tên không được để trống.");
  const ph = p.replace(/\s/g, "");
  if (!/^0\d{9}$/.test(ph)) return err("Số điện thoại gồm 10 chữ số, bắt đầu bằng 0.");
  if (pw && pw.length < 6) return err("Mật khẩu mới cần ít nhất 6 ký tự.");


  const c = D.customers.find((x) => x.email.toLowerCase() === S.user.email.toLowerCase());
  if (!c) return err("Không tìm thấy tài khoản.");

  const oldName = c.name;
  const oldPhone = c.phone;
  c.name = n;
  c.phone = p;
  c.gender = $("#u-gender").value;
  if (pw) c.pw = pw; 


  if (oldName !== n) {
    D.bookings.forEach((b) => {
      if (b.cust === oldName) b.cust = n;
    });
    D.reviews.forEach((r) => {
      if (r.who === oldName) r.who = n;
    });
    D.inbox.forEach((m) => {
      if (m.to === oldName) m.to = n;
    });
    D.notifs.forEach((x) => {
      x.text = x.text.split(oldName).join(n);
    });
  }

  if (oldPhone !== p) {
    D.bookings.forEach((b) => {
      if (b.cust === n && b.phone === oldPhone) b.phone = p;
    });
  }


  Object.assign(S.user, { name: n, phone: p, gender: c.gender });

  $("#u-pass").value = "";
  toast("Đã lưu thông tin");
  render();
  return false;
}

/* hồ sơ thú cưng */