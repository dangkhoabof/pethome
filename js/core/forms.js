// Biểu mẫu thêm/sửa dùng chung cho cả khách hàng và quản trị.
let _cb = null;
function form(title, fields, vals, cb) {
  _cb = cb;
  modal(`<header><h2>${esc(title)}</h2><button class="x" onclick="closeModal()" aria-label="Đóng">×</button></header><form class="form" id="gform" onsubmit="return gsubmit(event)" novalidate>
 ${fields
   .map((f, i) => {
     const v = vals[f.k] ?? "";
     const id = "g-" + f.k;
     let c;
     if (f.t === "select")
       c = `<select class="in" id="${id}">${f.o
         .map((o) => {
           const [ov, ol] = Array.isArray(o) ? o : [o, o];
           return `<option value="${esc(ov)}" ${String(ov) === String(v) ? "selected" : ""}>${esc(ol)}</option>`;
         })
         .join("")}</select>`;
     else if (f.t === "area") c = `<textarea class="in" id="${id}">${esc(v)}</textarea>`;
     else
       c = `<input class="in" id="${id}" type="${f.t || "text"}" ${f.t === "number" ? 'step="any" min="0"' : ""} value="${esc(v)}">`;
     return `<label class="f">${f.l}${c}</label>`;
   })
   .join("")}
 <p class="err" id="g-err" role="alert"></p><button class="btn pri" type="submit">Lưu</button></form>`);
  window._fields = fields;
}
function gsubmit(e) {
  e.preventDefault();
  const out = {};
  for (const f of window._fields) {
    const v = $("#g-" + f.k).value.trim();
    if (f.req && !v) {
      $("#g-err").textContent = `Vui lòng nhập: ${f.l.toLowerCase()}.`;
      return false;
    }
    out[f.k] = v;
  }
  closeModal();
  _cb(out);
  return false;
}
