// Đăng nhập, đăng ký (và vào giao diện quản trị nếu là email quản trị).

// MÀN HÌNH: Đăng nhập / Đăng ký (hai tab).
V.auth = () => {
  const L = S.auth === "login";
  return `<div class="narrow panel"><div class="tabs" role="tablist"><button role="tab" aria-selected="${L}" onclick="S.auth='login';render()">Đăng nhập</button><button role="tab" aria-selected="${!L}" onclick="S.auth='register';render()">Đăng ký</button></div>
 <form class="form" onsubmit="return doAuth(event)" novalidate>
 ${
   L
     ? ""
     : `<label class="f">Họ và tên<input class="in" id="a-name" autocomplete="name"></label>
 <div class="row2"><label class="f">Giới tính<select class="in" id="a-gender"><option>Nữ</option><option>Nam</option><option>Khác</option></select></label><label class="f">Số điện thoại<input class="in" id="a-phone" inputmode="tel" autocomplete="tel"></label></div>`
 }
 <label class="f">Email<input class="in" id="a-email" type="email" autocomplete="email" value="${L ? "mai.nguyen@example.com" : ""}"></label>
 <label class="f">Mật khẩu<input class="in" id="a-pass" type="password" autocomplete="${L ? "current-password" : "new-password"}" value="${L ? "12345678" : ""}"></label>
 <p class="err" id="a-err" role="alert"></p><button class="btn pri" type="submit">${L ? "Đăng nhập" : "Tạo tài khoản"}</button>
 ${L ? `<div class="muted" style="font-size:13px;display:grid;gap:6px"><span>Tài khoản mẫu, bấm để điền sẵn:</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="chip" onclick="fillAcc('mai.nguyen@example.com','12345678')">Khách hàng</button><button type="button" class="chip" onclick="fillAcc('admin@pethome.vn','admin123')">Quản trị viên</button></div></div>` : ""}</form></div>`;
};

// Nút "Khách hàng / Quản trị viên" dưới form: điền sẵn email và mật khẩu mẫu để thử.
function fillAcc(e, p) {
  $("#a-email").value = e;
  $("#a-pass").value = p;
}

// Khi bấm nút Đăng nhập / Tạo tài khoản: kiểm tra dữ liệu nhập, rồi quyết định vào giao diện quản trị hay khách hàng.
function doAuth(e) {
  e.preventDefault();
  const L = S.auth === "login";
  const em = $("#a-email").value.trim(),
    pw = $("#a-pass").value;
  const err = (m) => {
    $("#a-err").textContent = m;
    return false;
  };
  if (!/^\S+@\S+\.\S+$/.test(em)) return err("Email chưa đúng định dạng, ví dụ ten@gmail.com.");
  if (pw.length < 6) return err("Mật khẩu cần ít nhất 6 ký tự.");
  if (L) {
    if (em.toLowerCase() === ADMIN.email) {
      if (pw !== ADMIN.pw) return err("Sai mật khẩu.");
      S.admin = true;
      S.user = null;
      S.aview = "lich";
      S.next = null;
      toast("Xin chào quản trị viên");
      render();
      scrollTo(0, 0);
      return false;
    }
    const c = D.customers.find((x) => x.email.toLowerCase() === em.toLowerCase());
    if (!c) return err("Email này chưa đăng ký. Chọn tab Đăng ký để tạo tài khoản.");
    if (c.pw !== pw) return err("Sai mật khẩu.");
    S.user = { name: c.name, email: c.email, phone: c.phone, gender: c.gender || "Khác" };
  } else {
    const n = $("#a-name").value.trim(),
      p = $("#a-phone").value.trim();
    if (!n) return err("Vui lòng nhập họ và tên.");
    if (!/^0\d{9}$/.test(p.replace(/\s/g, "")))
      return err("Số điện thoại gồm 10 chữ số, bắt đầu bằng 0.");
    if (
      em.toLowerCase() === ADMIN.email ||
      D.customers.some((x) => x.email.toLowerCase() === em.toLowerCase())
    )
      return err("Email này đã được dùng. Hãy đăng nhập.");
    S.user = { name: n, email: em, phone: p, gender: $("#a-gender").value };
    D.customers.push({
      id: uid(),
      name: n,
      email: em,
      phone: p,
      gender: S.user.gender,
      pw,
      orders: 0,
    });
  }
  toast("Xin chào " + S.user.name);
  const nx = S.next || "home";
  S.next = null;
  if (nx === "book" && !S.book) S.book = newBook();
  go(nx);
  return false;
}
