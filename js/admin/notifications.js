// Thông báo lịch hẹn: bật/tắt loại thông báo, nhật ký gửi.

function aTb() {
  const T = [
    ["xacnhan", "Email xác nhận lịch hẹn", "Gửi ngay khi khách thanh toán thành công."],
    ["nhac", "Tin nhắn nhắc lịch", "Gửi trước giờ hẹn 2 tiếng."],
    ["huy", "Thông báo hủy lịch", "Gửi khi quản trị viên hoặc khách hủy lịch."],
  ];
  return (
    head("Thông báo lịch hẹn") +
    `<div class="panel" style="padding-block:6px">${T.map(([k, t, d]) => `<div class="sw"><label for="tp-${k}"><b>${t}</b><br><span class="muted" style="font-size:13px">${d}</span></label><input type="checkbox" id="tp-${k}" ${tpl[k] ? "checked" : ""} style="width:20px;height:20px;accent-color:var(--accent)" onchange="tpl['${k}']=this.checked;toast(this.checked?'Đã bật':'Đã tắt')"></div>`).join("")}</div>
 <h3>Nhật ký gửi gần đây</h3><div class="panel" style="padding-block:6px">${D.notifs.map((n) => `<div class="sw"><span class="muted num" style="font-size:13px;min-width:110px">${n.time}</span><span>${esc(n.text)}</span></div>`).join("")}</div>`
  );
}
