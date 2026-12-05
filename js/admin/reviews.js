// Kiểm duyệt đánh giá của khách hàng.

function aDg() {
  return (
    head("Đánh giá và phản hồi") +
    `<div class="tbl"><table><thead><tr><th>Khách hàng</th><th>Dịch vụ</th><th>Đánh giá</th><th>Trạng thái</th><th></th></tr></thead><tbody>${D.reviews
      .map(
        (
          r,
        ) => `<tr><td><b>${esc(r.who)}</b><br><span class="muted num" style="font-size:12px">${dmy(r.date)}</span></td><td>${esc(svcName(r.svc))}</td><td style="min-width:240px">${stars(r.star)}<br>${esc(r.text)}</td><td><span class="tag ${r.show ? "ok" : "warn"}">${r.show ? "Đang hiển thị" : "Đang ẩn"}</span></td>
 <td><div class="acts">${act(r.show ? "Ẩn" : "Duyệt hiển thị", `tglRv(${r.id})`, r.show ? "" : "pri")}${act("Xóa", `del('reviews',${r.id})`, "bad")}</div></td></tr>`,
      )
      .join("")}</tbody></table></div>`
  );
}

function tglRv(id) {
  const r = D.reviews.find((x) => x.id === id);
  r.show = !r.show;
  toast(r.show ? "Đã duyệt hiển thị" : "Đã ẩn đánh giá");
  render();
}
