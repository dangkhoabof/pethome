// Điều hướng, vẽ thanh menu, hộp thông báo, đăng xuất.
const KHACH_NAV = [
  ["home", "Trang chủ"],
  ["services", "Dịch vụ"],
  ["pricing", "Bảng giá"],
  ["reviews", "Đánh giá"],
];
function go(v) {
  S.view = v;
  if (v === "book" && (!S.book || S.book.done)) S.book = newBook();
  render();
  scrollTo(0, 0);
}
function render() {
  S.mode = S.admin ? "admin" : "khach";
  const nav = $("#nav");
  if (S.mode === "khach") {
    nav.innerHTML = KHACH_NAV.map(
      ([k, t]) =>
        `<button ${S.view === k ? 'aria-current="page"' : ""} onclick="go('${k}')">${t}</button>`,
    ).join("");
    const unread = S.user ? D.inbox.filter((n) => n.to === S.user.name && !n.read).length : 0;
    const cta = `<button class="btn cta sm" ${S.view === "book" ? 'aria-current="page"' : ""} onclick="go('book')">Đặt lịch</button>`;
    const bell = `<button class="btn sm bell" onclick="inboxModal()" aria-label="Thông báo, ${unread} chưa đọc" title="Thông báo"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>${unread ? `<span class="badge num">${unread}</span>` : ""}</button>`;
    const parts = S.user ? S.user.name.trim().split(/\s+/) : [];
    const ini = parts.length
      ? (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase()
      : "";
    const inAcc = ["mine", "pets", "account"].includes(S.view);
    const menu = `<div class="mw"><button class="avatar ${inAcc ? "on" : ""}" id="av" onclick="toggleMenu(event)" aria-haspopup="true" aria-expanded="false" aria-label="Menu tài khoản ${esc(S.user?.name || "")}">${esc(ini)}</button>
      <div class="dd" id="dd" hidden><div class="dd-h"><b>${esc(S.user?.name || "")}</b><span class="muted" style="font-size:12px">${esc(S.user?.email || "")}</span></div>
      <button onclick="go('mine')">Lịch hẹn của tôi</button><button onclick="go('pets')">Hồ sơ thú cưng</button><button onclick="go('account')">Thông tin cá nhân</button><hr><button onclick="logout()">Đăng xuất</button></div></div>`;
    $("#who").innerHTML = S.user
      ? cta + bell + menu
      : cta + `<button class="btn sm pri" onclick="S.auth='login';go('auth')">Đăng nhập</button>`;
    $("#app").innerHTML = (V[S.view] || V.home)();
  } else {
    nav.innerHTML = "";
    $("#who").innerHTML =
      `<span class="tag acc">Quản trị viên</span><span class="muted" style="font-size:13px">admin@pethome.vn</span><button class="btn sm" onclick="logout()">Đăng xuất</button>`;
    $("#app").innerHTML = adminShell();
  }
}
function inboxModal() {
  const l = D.inbox.filter((n) => n.to === S.user.name);
  modal(`<header><h2>Thông báo của bạn</h2><button class="x" onclick="closeModal()" aria-label="Đóng">×</button></header>
  ${l.length ? `<div>${l.map((n) => `<div class="sum" style="align-items:flex-start"><span>${n.read ? "" : '<span class="tag acc" style="margin-right:6px">Mới</span>'}${esc(n.text)}<br><span class="muted num" style="font-size:12px">${n.time}</span></span></div>`).join("")}</div>` : '<p class="muted">Bạn chưa có thông báo nào.</p>'}
  <button class="btn" onclick="markRead()">Đánh dấu đã đọc</button>`);
}
function markRead() {
  D.inbox.forEach((n) => {
    if (n.to === S.user.name) n.read = true;
  });
  closeModal();
  render();
}
function toggleMenu(e) {
  e.stopPropagation();
  const d = $("#dd");
  d.hidden = !d.hidden;
  $("#av").setAttribute("aria-expanded", String(!d.hidden));
}
document.addEventListener("click", (e) => {
  const d = $("#dd");
  if (d && !d.hidden && !e.target.closest(".dd")) {
    d.hidden = true;
    $("#av").setAttribute("aria-expanded", "false");
  }
});
function logout() {
  S.user = null;
  S.admin = false;
  S.book = null;
  S.view = "home";
  render();
  scrollTo(0, 0);
  toast("Đã đăng xuất");
}
function needLogin(next) {
  S.next = next;
  S.auth = "login";
  go("auth");
  toast("Vui lòng đăng nhập để tiếp tục");
}
