// Quản lý lịch hẹn: duyệt, phân công nhân viên, hủy, hoàn thành.

function aLich() {
  const bs = D.bookings;
  const c = (k) => bs.filter((b) => b.status === k).length;
  const list = S.filter === "all" ? bs : bs.filter((b) => b.status === S.filter);
  return (
    head("Quản lý lịch hẹn") +
    `<div class="kpis"><div class="kpi"><span class="muted">Chờ duyệt</span><b class="num">${c("cho_duyet")}</b></div><div class="kpi"><span class="muted">Đã phân công</span><b class="num">${c("da_duyet")}</b></div><div class="kpi"><span class="muted">Hoàn thành</span><b class="num">${c("hoan_thanh")}</b></div><div class="kpi"><span class="muted">Đã hủy</span><b class="num">${c("huy")}</b></div></div>
 <div class="filters">${[["all", "Tất cả"], ...Object.entries(STATUS).map(([k, v]) => [k, v[0]])].map(([k, l]) => `<button class="chip" aria-pressed="${S.filter === k}" onclick="S.filter='${k}';render()">${l}</button>`).join("")}</div>
 <div class="tbl"><table><thead><tr><th>Mã</th><th>Khách hàng</th><th>Dịch vụ</th><th>Thời gian</th><th>Nhân viên</th><th>Trạng thái</th><th></th></tr></thead><tbody>
 ${
   list
     .map((b) => {
       const st = STATUS[b.status];
      //  const sf = D.staff.find((s) => s.id === b.staff);
       const sf = D.staff.find((s) => s.id === b.staff)?.name || b.staffName || "";
       return `<tr><td class="num">#${b.id}</td><td><b>${esc(b.cust)}</b><br><span class="muted num" style="font-size:13px">${esc(b.phone)}</span></td>
 <td>${b.svc.map(svcName).join(", ")}<br><span class="muted" style="font-size:13px">${b.pets.map(esc).join(", ")}</span></td><td class="num">${b.slot}<br>${dmy(b.date)}</td><td>${sf ? esc(sf) : '<span class="muted">Chưa có</span>'}</td><td><span class="tag ${st[1]}">${st[0]}</span></td>
 <td><div class="acts">${act("Chi tiết", `bkDetail(${b.id})`)}${b.status === "cho_duyet" ? act("Duyệt và phân công", `assign(${b.id})`, "pri") + act("Hủy", `adminCancel(${b.id})`, "bad") : ""}${b.status === "da_duyet" ? act("Hoàn thành", `bkDone(${b.id})`, "pri") + act("Hủy", `adminCancel(${b.id})`, "bad") : ""}</div></td></tr>`;
     })
     .join("") ||
   '<tr><td colspan="7" class="muted" style="text-align:center;padding:28px">Không có lịch hẹn ở trạng thái này.</td></tr>'
 }</tbody></table></div>`
  );
}

function bkDetail(id) {
  const b = D.bookings.find((x) => x.id === id);
  modal(`<header><h2>Lịch hẹn #${b.id}</h2><button class="x" onclick="closeModal()" aria-label="Đóng">×</button></header>
 <div><div class="sum"><span>Khách hàng</span><b>${esc(b.cust)}</b></div><div class="sum"><span>Điện thoại</span><span class="num">${esc(b.phone)}</span></div><div class="sum"><span>Địa chỉ</span><span style="text-align:right">${esc(b.addr)}</span></div><div class="sum"><span>Dịch vụ</span><span style="text-align:right">${b.svc.map(svcName).join(", ")}</span></div><div class="sum"><span>Thú cưng</span><span>${b.pets.map(esc).join(", ")}</span></div><div class="sum"><span>Ghi chú</span><span style="text-align:right">${esc(b.note) || "Không có"}</span></div><div class="sum"><span>Thanh toán</span><span class="num">${vnd(b.paid)} / ${vnd(b.total)} (${esc(b.method)})</span></div></div>`);
}

function assign(id) {
  const free = D.staff.filter((s) => s.status === "san_sang");
  form(
    "Phân công nhân viên cho #" + id,
    [
      {
        k: "staff",
        l: "Nhân viên đến nhà",
        t: "select",
        o: free.length
          ? free.map((s) => [s.id, `${s.name} (${s.job})`])
          : [["", "Không có nhân viên sẵn sàng"]],
      },
    ],
    {},
    (v) => {
      if (!v.staff) {
        toast("Chưa có nhân viên sẵn sàng");
        return;
      }
      const b = D.bookings.find((x) => x.id === id);
      b.staff = Number(v.staff);
      //them
      b.staffName = D.staff.find((s) => s.id === b.staff).name;

      b.status = "da_duyet";
      notify(
        b.cust,
        `Lịch hẹn #${id} đã được duyệt. Nhân viên ${D.staff.find((s) => s.id === b.staff).name} sẽ đến lúc ${b.slot} ngày ${dmy(b.date)}.`,
        "xacnhan",
      );
      toast("Đã duyệt và phân công");
      render();
    },
  );
}

function bkDone(id) {
  const x = D.bookings.find((b) => b.id === id);
  x.status = "hoan_thanh";
  notify(
    x.cust,
    `Lịch hẹn #${id} đã hoàn thành. Bạn có thể vào Lịch hẹn của tôi để viết đánh giá.`,
  );
  toast("Đã đánh dấu hoàn thành");
  render();
}

function adminCancel(id) {
  modal(
    `<header><h2>Hủy lịch hẹn #${id}?</h2><button class="x" onclick="closeModal()" aria-label="Đóng">×</button></header><p>Khách hàng sẽ nhận thông báo hủy lịch. Giao dịch đã thanh toán cần hoàn tiền thủ công ở mục Thanh toán.</p><div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn" onclick="closeModal()">Giữ lịch</button><button class="btn bad" onclick="doCancel(${id});closeModal()">Hủy lịch</button></div>`,
  );
}
