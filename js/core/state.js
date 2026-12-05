// Trạng thái giao diện hiện tại (đang xem trang nào, ai đăng nhập, bước đặt lịch).
const S = {
  mode: "khach",
  view: "home",
  user: null,
  admin: false,
  aview: "lich",
  auth: "login",
  filter: "all",
  book: null,
  svcDetail: null,
};
function newBook(pre) {
  return {
    step: 1,
    svc: pre ? [pre] : [],
    pets: [],
    date: "",
    slot: "",
    addr: "",
    phone: S.user?.phone || "",
    note: "",
    pay: "coc",
    method: "MoMo",
    done: null,
  };
}
const svcName = (id) => D.services.find((s) => s.id === id)?.name || "";
const avg = (list) => (list.length ? list.reduce((a, r) => a + r.star, 0) / list.length : 0);
const pubReviews = () => D.reviews.filter((r) => r.show);
