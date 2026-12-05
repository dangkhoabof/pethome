// Hồ sơ thú cưng: xem, thêm, sửa, xóa.

// Danh sách ô nhập của form thú cưng (tên, loài, cân nặng, giới tính, sức khỏe, tính cách).
const PET_FIELDS = [
  { k: "name", l: "Tên thú cưng", req: 1 },
  { k: "species", l: "Loài", t: "select", o: ["Chó", "Mèo", "Khác"] },
  { k: "weight", l: "Cân nặng (kg)", t: "number" },
  { k: "gender", l: "Giới tính", t: "select", o: ["Đực", "Cái"] },
  { k: "health", l: "Tình trạng sức khỏe", t: "area" },
  { k: "trait", l: "Tính cách", t: "area" },
];

// MÀN HÌNH: Hồ sơ thú cưng.
V.pets = () => {
  if (!S.user)
    return `<div class="empty">Bạn cần đăng nhập để quản lý hồ sơ thú cưng.<br><br><button class="btn pri" onclick="needLogin('pets')">Đăng nhập</button></div>`;
  return `<div class="sec-head"><div><h1 style="font-size:34px">Hồ sơ thú cưng</h1><p class="muted">Nhân viên xem hồ sơ này trước khi đến nhà bạn.</p></div><button class="btn pri" onclick="petForm()">Thêm thú cưng</button></div>
 ${
   D.pets.length
     ? `<div class="grid">${D.pets
         .map(
           (
             p,
           ) => `<div class="card"><div style="display:flex;justify-content:space-between;gap:8px"><h3>${esc(p.name)}</h3><span class="tag acc">${esc(p.species)}</span></div>
 <p class="muted num">${p.weight} kg · ${esc(p.gender)}</p><p><b>Sức khỏe:</b> ${esc(p.health) || "Chưa ghi"}</p><p><b>Tính cách:</b> ${esc(p.trait) || "Chưa ghi"}</p>
 <div style="display:flex;gap:6px;margin-top:auto"><button class="btn sm" onclick="petForm(${p.id})">Sửa</button><button class="btn sm bad" onclick="delPet(${p.id})">Xóa</button></div></div>`,
         )
         .join("")}</div>`
     : '<div class="empty">Chưa có thú cưng nào. Thêm hồ sơ đầu tiên để đặt lịch.</div>'
 }`;
};

// Mở form thêm thú cưng (không có id) hoặc sửa thú cưng (có id).
function petForm(id) {
  const p = D.pets.find((x) => x.id === id);
  form(
    p ? "Sửa hồ sơ thú cưng" : "Thêm thú cưng",
    PET_FIELDS,
    p || { species: "Chó", gender: "Đực" },
    (v) => {
      v.weight = Number(v.weight) || 0;
      if (p) Object.assign(p, v);
      else D.pets.push({ id: uid(), ...v });
      toast("Đã lưu hồ sơ");
      render();
    },
  );
}


function delPet(id) {
  const p = D.pets.find((x) => x.id === id);
  if (!p) return;
  // Lịch hẹn lưu tên thú cưng (không phải id) nên đối chiếu theo tên và theo chủ lịch.
  const busy = D.bookings.some(
    (b) => b.cust === S.user?.name && (b.status === "cho_duyet" || b.status === "da_duyet") && b.pets.includes(p.name),
  );
  if (busy) {
    toast("Không thể xóa: " + p.name + " đang có lịch hẹn. Hãy hủy lịch trước.");
    return;
  }
  modal(
    `<header><h2>Xóa hồ sơ thú cưng?</h2><button class="x" onclick="closeModal()" aria-label="Đóng">×</button></header>
  <p>Bạn sắp xóa hồ sơ của <b>${esc(p.name)}</b>. Thao tác này không hoàn tác được.</p>
  <div style="display:flex;gap:8px;justify-content:flex-end">
  <button class="btn" onclick="closeModal()">Hủy</button>
  <button class="btn bad" onclick="doDelPet(${id})">Xóa</button></div>`,
  );
}

// Thực hiện xóa sau khi người dùng xác nhận, đồng thời gỡ khỏi lựa chọn đang đặt lịch.
function doDelPet(id) {
  D.pets = D.pets.filter((p) => p.id !== id);
  if (S.book) S.book.pets = S.book.pets.filter((x) => x !== id);
  closeModal();
  toast("Đã xóa hồ sơ");
  render();
}
/* đặt lịch: 4 bước */
