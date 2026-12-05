// Khung giao diện quản trị: menu bên trái, nút và hàm dùng chung.

// Giao diện quản trị: lịch hẹn, khách hàng, nhân viên, dịch vụ, thanh toán, thông báo, đánh giá.
const ANAV = [
  ["lich", "Quản lý lịch hẹn"],
  ["khach", "Khách hàng"],
  ["nv", "Nhân viên"],
  ["dv", "Dịch vụ"],
  ["tt", "Thanh toán"],
  ["tb", "Thông báo lịch hẹn"],
  ["dg", "Đánh giá và phản hồi"],
];

function adminShell() {
  const A = { lich: aLich, khach: aKhach, nv: aNv, dv: aDv, tt: aTt, tb: aTb, dg: aDg };
  return `<div class="adm"><nav class="side" aria-label="Menu quản trị">${ANAV.map(([k, t]) => `<button ${S.aview === k ? 'aria-current="page"' : ""} onclick="S.aview='${k}';render()">${t}</button>`).join("")}</nav><div style="display:flex;flex-direction:column;gap:18px;min-width:0">${A[S.aview]()}</div></div>`;
}

const head = (t, btn) => `<div class="sec-head"><h2>${t}</h2>${btn || ""}</div>`;

const act = (l, fn, c = "") => `<button class="btn sm ${c}" onclick="${fn}">${l}</button>`;

function del(k, id) {
  modal(
    `<header><h2>Xóa mục này?</h2><button class="x" onclick="closeModal()" aria-label="Đóng">×</button></header><p>Thao tác này không hoàn tác được.</p><div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn" onclick="closeModal()">Giữ lại</button><button class="btn bad" onclick="D['${k}']=D['${k}'].filter(x=>x.id!==${id});closeModal();toast('Đã xóa');render()">Xóa</button></div>`,
  );
}
