// Hàm tiện ích dùng chung: định dạng tiền, ngày, thông báo nhanh (toast), hộp thoại (modal).
const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const vnd = (n) => Number(n).toLocaleString("vi-VN") + "đ";
const stars = (n) =>
  '<span class="stars" aria-label="' +
  n +
  ' trên 5 sao">' +
  "★".repeat(n) +
  '<span style="opacity:.25">' +
  "★".repeat(5 - n) +
  "</span></span>";
const dmy = (d) => (d ? d.split("-").reverse().join("/") : "");
const uid = () => Date.now() + Math.floor(Math.random() * 999);
let tt;
function toast(m) {
  const t = $("#toast");
  t.textContent = m;
  t.hidden = false;
  clearTimeout(tt);
  tt = setTimeout(() => (t.hidden = true), 2400);
}
function modal(html) {
  $("#sheet").innerHTML = html;
  $("#modal").hidden = false;
  const f = $("#sheet").querySelector("input,select,textarea,button");
  f && f.focus();
}
function closeModal() {
  $("#modal").hidden = true;
}
$("#modal").addEventListener("mousedown", (e) => {
  if (e.target.id === "modal") closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
