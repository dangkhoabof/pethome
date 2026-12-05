// Quản lý hồ sơ nhân viên.

const NV_F = [
  { k: "name", l: "Họ và tên", req: 1 },
  { k: "phone", l: "Số liên lạc", req: 1 },
  { k: "job", l: "Công việc", t: "select", o: ["Bác sĩ thú y", "Groomer", "Nhân viên chăm sóc"] },
  {
    k: "status",
    l: "Trạng thái",
    t: "select",
    o: Object.entries(STAFF_ST).map(([k, v]) => [k, v[0]]),
  },
];

function aNv() {
  return (
    head("Hồ sơ nhân viên", act("Thêm nhân viên", `nvForm()`, "pri")) +
    `<div class="tbl"><table><thead><tr><th>Họ tên</th><th>Điện thoại</th><th>Công việc</th><th>Trạng thái</th><th></th></tr></thead><tbody>${D.staff.map((s) => `<tr><td><b>${esc(s.name)}</b></td><td class="num">${esc(s.phone)}</td><td>${esc(s.job)}</td><td><span class="tag ${STAFF_ST[s.status][1]}">${STAFF_ST[s.status][0]}</span></td><td><div class="acts">${act("Sửa", `nvForm(${s.id})`)}${act("Xóa", `nvDel(${s.id})`, "bad")}</div></td></tr>`).join("")}</tbody></table></div>`
  );
}

function nvForm(id) {
  const s = D.staff.find((x) => x.id === id);
  form(s ? "Sửa nhân viên" : "Thêm nhân viên", NV_F, s || { status: "san_sang" }, (v) => {
    s ? Object.assign(s, v) : D.staff.push({ id: uid(), ...v });
    toast("Đã lưu");
    render();
  });
}


const nvAssigned = (id) =>
  D.bookings.filter((b) => b.staff === id && b.status === "da_duyet");


const nvDialog = (title, body, buttons) => `
  <header>
    <h2>${esc(title)}</h2>
    <button class="x" onclick="closeModal()" aria-label="Đóng">×</button>
  </header>
  ${body}
  <div style="display:flex;gap:8px;justify-content:flex-end">${buttons}</div>`;

// Bấm "Xóa".
function nvDel(id) {
  const s = D.staff.find((x) => x.id === id);
  if (!s) return;

  const open = nvAssigned(id);

  // Còn việc đã phân công chưa hoàn thành thì chưa cho xóa.
  if (open.length) {
    const list = open.map((b) => "#" + b.id).join(", ");
    const body = `
      <p>Nhân viên này đã được phân công <b>${open.length} lịch hẹn</b> chưa hoàn thành:</p>
      <p class="num"><b>${list}</b></p>
      <p class="muted">Hãy hoàn thành hoặc chuyển các lịch đó cho người khác rồi mới xóa.</p>`;
    modal(nvDialog("Chưa thể xóa " + s.name, body, '<button class="btn" onclick="closeModal()">Đã hiểu</button>'));
    return;
  }

  // Không còn vướng thì hỏi lại cho chắc.
  const body = `
    <p>Không có lịch hẹn nào đang chờ nhân viên này thực hiện.</p>
    <p class="muted">Thao tác này không hoàn tác được; lịch sử các lịch đã hoàn thành vẫn giữ tên đã lưu.</p>`;
  const buttons = `
    <button class="btn" onclick="closeModal()">Giữ lại</button>
    <button class="btn bad" onclick="nvDelConfirm(${id})">Xóa nhân viên</button>`;
  modal(nvDialog("Xóa nhân viên " + s.name + "?", body, buttons));
}

// Xác nhận: kiểm tra lại lần nữa rồi mới xóa thật.
function nvDelConfirm(id) {
  const s = D.staff.find((x) => x.id === id);
  if (!s) return;

  if (nvAssigned(id).length) {
    closeModal();
    toast("Nhân viên còn lịch đã phân công chưa hoàn thành");
    render();
    return;
  }

  D.staff = D.staff.filter((x) => x.id !== id);
  closeModal();
  toast("Đã xóa nhân viên");
  render();
}
