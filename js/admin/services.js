// Quản lý dịch vụ và bảng giá.

const DV_F = [
  { k: "name", l: "Tên dịch vụ", req: 1 },
  { k: "desc", l: "Mô tả", t: "area" },
  { k: "price", l: "Giá (đồng)", t: "number", req: 1 },
  { k: "min", l: "Thời lượng (phút)", t: "number", req: 1 },
];

function aDv() {
  return (
    head("Quản lý dịch vụ", act("Thêm dịch vụ", `dvForm()`, "pri")) +
    `<div class="tbl"><table><thead><tr><th>Dịch vụ</th><th>Thời lượng</th><th style="text-align:right">Giá</th><th></th></tr></thead><tbody>${D.services.map((s) => `<tr><td><b>${esc(s.name)}</b><br><span class="muted" style="font-size:13px">${esc(s.desc.slice(0, 70))}...</span></td><td class="num">${s.min} phút</td><td class="num" style="text-align:right">${vnd(s.price)}</td><td><div class="acts">${act("Sửa", `dvForm(${s.id})`)}${act("Xóa", `del('services',${s.id})`, "bad")}</div></td></tr>`).join("")}</tbody></table></div>`
  );
}

function dvForm(id) {
  const s = D.services.find((x) => x.id === id);
  form(s ? "Sửa dịch vụ" : "Thêm dịch vụ", DV_F, s || {}, (v) => {
    v.price = Number(v.price) || 0;
    v.min = Number(v.min) || 0;
    s ? Object.assign(s, v) : D.services.push({ id: uid(), ...v });
    toast("Đã lưu, bảng giá được cập nhật");
    render();
  });
}
