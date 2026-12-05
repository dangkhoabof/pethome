// Quản lý danh sách khách hàng.

function aKhach() {
  return (
    head("Danh sách khách hàng") +
    `<div class="tbl"><table><thead><tr><th>Họ tên</th><th>Email</th><th>Điện thoại</th><th>Số lịch đã đặt</th><th></th></tr></thead><tbody>${D.customers.map((c) => `<tr><td><b>${esc(c.name)}</b></td><td>${esc(c.email)}</td><td class="num">${esc(c.phone)}</td><td class="num">${D.bookings.filter((b) => b.cust === c.name).length || c.orders}</td><td>${act("Lịch sử", `custHist(${c.id})`)}</td></tr>`).join("")}</tbody></table></div>`
  );
}

function custHist(id) {
  const c = D.customers.find((x) => x.id === id);
  const l = D.bookings.filter((b) => b.cust === c.name);
  modal(
    `<header><h2>${esc(c.name)}</h2><button class="x" onclick="closeModal()" aria-label="Đóng">×</button></header>${l.length ? l.map((b) => `<div class="sum"><span>#${b.id} · ${b.svc.map(svcName).join(", ")}<br><span class="muted num" style="font-size:13px">${b.slot}, ${dmy(b.date)}</span></span><span class="tag ${STATUS[b.status][1]}">${STATUS[b.status][0]}</span></div>`).join("") : '<p class="muted">Chưa có lịch hẹn trong hệ thống.</p>'}`,
  );
}
