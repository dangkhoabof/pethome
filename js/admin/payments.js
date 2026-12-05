// Theo dõi thanh toán và đối soát.

function aTt() {
  // Tiền thực giữ lại: đã thu trừ phần đã hoàn xong.
  const refunded = D.bookings.filter((b) => b.pay === "da_hoan").reduce((a, b) => a + (b.refund || 0), 0);
  const paid = D.bookings.reduce((a, b) => a + b.paid, 0) - refunded;
  // Tiền đang chờ hoàn: lịch đã hủy nhưng chưa xác nhận hoàn cho khách.
  const waiting = D.bookings.filter((b) => b.pay === "hoan").reduce((a, b) => a + (b.refund || 0), 0);
  const un = D.bookings.filter((b) => b.paid > 0 && b.status !== "huy" && !b.reconciled).length;
  return (
    head("Giao dịch thanh toán") +
    `<div class="kpis"><div class="kpi"><span class="muted">Đã thu</span><b class="num">${vnd(paid)}</b></div><div class="kpi"><span class="muted">Chờ hoàn tiền</span><b class="num">${vnd(waiting)}</b></div><div class="kpi"><span class="muted">Chưa đối soát</span><b class="num">${un}</b></div></div>
 <div class="tbl"><table><thead><tr><th>Lịch hẹn</th><th>Khách hàng</th><th>Phương thức</th><th style="text-align:right">Đã thu</th><th>Hình thức</th><th>Hoàn tiền</th><th>Đối soát</th></tr></thead><tbody>${D.bookings
   .map((b) => {
     const pt = PAY_ST[b.pay] || PAY_ST.huy;
     return `<tr><td class="num">#${b.id}</td><td>${esc(b.cust)}</td><td>${esc(b.method)}</td><td class="num" style="text-align:right">${vnd(b.paid)}<br><span class="muted" style="font-size:12px">/ ${vnd(b.total)}</span></td><td><span class="tag ${pt[1]}">${pt[0]}</span></td>
 <td>${refundCell(b)}</td>
 <td>${b.paid === 0 || b.status === "huy" ? '<span class="muted">Không có</span>' : b.reconciled ? '<span class="tag ok">Đã đối soát</span>' : act("Đối soát", `recon(${b.id})`, "pri")}</td></tr>`;
   })
   .join("")}</tbody></table></div>`
  );
}

// Cột "Hoàn tiền": số tiền chờ hoàn và nút xác nhận đã chuyển lại cho khách.
function refundCell(b) {
  if (b.pay === "hoan")
    return `<span class="tag warn">Chờ hoàn tiền ${vnd(b.refund)}</span> ${act("Xác nhận đã hoàn tiền", `refundForm(${b.id})`, "pri")}`;
  if (b.pay === "da_hoan") return `<span class="tag ok">Đã hoàn tiền ${vnd(b.refund)}</span>`;
  return '<span class="muted">Không có</span>';
}

// Xem lại số tiền trước khi xác nhận hoàn.
function refundForm(id) {
  const b = D.bookings.find((x) => x.id === id);
  modal(`<header><h2>Hoàn tiền lịch hẹn #${id}</h2><button class="x" onclick="closeModal()" aria-label="Đóng">×</button></header>
 <div><div class="sum"><span>Khách hàng</span><b>${esc(b.cust)}</b></div><div class="sum"><span>Đã thu</span><span class="num">${vnd(b.paid)}</span></div><label class="f">Chờ hoàn tiền<input class="in" value="${vnd(b.refund)}" readonly></label></div>
 <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn" onclick="closeModal()">Để sau</button><button class="btn pri" onclick="refundDone(${id});closeModal()">Xác nhận đã hoàn tiền</button></div>`);
}

// Đánh dấu đã hoàn tiền và báo cho khách.
function refundDone(id) {
  const b = D.bookings.find((x) => x.id === id);
  b.pay = "da_hoan";
  b.refunded = true;
  notify(b.cust, `Đã hoàn ${vnd(b.refund)} tiền cọc lịch hẹn #${id} qua ${b.method}.`);
  toast("Đã xác nhận hoàn tiền");
  render();
}

function recon(id) {
  D.bookings.find((b) => b.id === id).reconciled = true;
  toast("Đã đối soát giao dịch");
  render();
}