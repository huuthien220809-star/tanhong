/* =====================================================
   TÂN HỒNG – QUÊ HƯƠNG TÔI  |  script.js
   Phần 1: DỮ LIỆU – bạn chỉ cần sửa phần này
   ===================================================== */

// Email nhận lời nhắn từ biểu mẫu (để trống thì chỉ hiện thông báo)
const EMAIL_NHAN = "huuthien220809@gmail.com";

// Tên bạn (hiện ở trang Về tôi). Để trống thì giữ chữ chờ bổ sung.
const TEN_TOI = "HuuThien";

// Ảnh dự phòng (SVG) khi file ảnh trong thư mục images/ chưa có
const ANH_DU_PHONG = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
  '<rect width="400" height="300" fill="#cfe0b5"/>' +
  '<path d="M0 220 Q100 170 200 210 T400 190 V300 H0Z" fill="#7fae6b"/>' +
  '<path d="M0 255 Q120 215 230 250 T400 235 V300 H0Z" fill="#4f8c4f"/>' +
  '<circle cx="320" cy="70" r="30" fill="#f3e7a9"/>' +
  '<text x="200" y="130" font-family="sans-serif" font-size="18" text-anchor="middle" fill="#2f6b3a">Ảnh minh họa – chờ bổ sung</text></svg>'
);

// Ảnh nổi bật ở trang chủ: đặt file vào thư mục images/ với đúng tên
const ANH_NOI_BAT = [
  { src: "images/noibat1.jpg", mota: "Vòng Xuyến-Thị trấn Sa Rài" },
  { src: "images/noibat2.jpg", mota: "Cánh Đồng lúa xanh" },
  { src: "images/noibat3.jpg", mota: "Chợ Tân Hồng" }
];

// Thư viện ảnh (trang 5)
const THU_VIEN = [
  { src: "images/anh1.jpg", mota: "Phong cảnh Tân Hồng" },
  { src: "images/anh2.jpg", mota: "Đường phố" },
  { src: "images/anh3.jpg", mota: "Một góc đường đê bao Tân Hồng " },
  { src: "images/anh4.jpg", mota: "Phong cảnh thị trấn Sa Rài" },
  { src: "images/anh5.jpg", mota: "Đồng lúa xanh- xã Bìng Phú cũ" },
  { src: "images/anh6.jpg", mota: "Hoàng hôn miền quê" }
];

// Văn hóa & con người (trang 3) – chưa có dữ liệu thật nên để chờ bổ sung
const VAN_HOA = [
  { tieude: "Đời sống người dân", noidung: "Khu vực trung tâm xã (thị trấn Sa Rài cũ) là đầu mối kinh tế, dịch vụ nhộn nhịp với các khu chợ truyền thống bày bán đa dạng nông sản, thủy sản địa phương. Nhờ có đường biên giới dài 6,7 km giáp Campuchia, hoạt động mua bán, trao đổi hàng hóa diễn ra sôi nổi, tạo việc làm ổn định cho người dân.", src: "images/vanhoa1.jpg"},
  { tieude: "Sinh hoạt cộng đồng", noidung: "Các hoạt động sinh hoạt cộng đồng thường diễn ra tại nhà văn hóa, hội quán và các khu dân cư, bao gồm họp mặt, giao lưu văn nghệ, thể dục thể thao, các phong trào thanh niên và hoạt động thiện nguyện. Bên cạnh đó, người dân còn cùng nhau tham gia vệ sinh môi trường, xây dựng nông thôn mới, giúp đỡ những gia đình có hoàn cảnh khó khăn và tổ chức các hoạt động vào dịp lễ, Tết.", src: "images/vanhoa2.jpg" },
  { tieude: "Câu chuyện & giá trị truyền thống", noidung: "Là vùng đất biên giới đậm nghĩa tình xứ sen với lối sống mộc mạc, hiếu khách. Bà con nơi đây luôn gìn giữ đạo lý hiếu nghĩa, sự gắn kết cộng đồng qua lời ca đời thường và Tân Hồng Hội Quán, cùng ý chí cần cù, đồng lòng xây dựng quê hương ngày càng đổi mới.", src: "images/vanhoa3.jpg" }
];

// Ẩm thực (trang 4) – điền tên món khi có thông tin đáng tin cậy
const AM_THUC = [
  { ten: "Cá lóc nướng trui", mota: "là món ăn dân dã đặc trưng của miền Tây Nam Bộ. Cá lóc tươi được làm sạch sơ, xiên que và nướng trực tiếp trên rơm hoặc than cho đến khi chín thơm. Cá có thịt ngọt, mềm, thường ăn kèm rau sống, bánh tráng và nước mắm me, tạo nên hương vị đậm đà", src: "images/amthuc1.jpg" },
  { ten: "Canh chua cá lóc đồng", mota: "Là món ăn dân dã trong bữa cơm người dân xã Tân Hồng. Với nguyên liệu là cá lóc đồng kết hợp cùng me chua và các loại rau, món ăn mang vị chua thanh, ngọt dịu, thể hiện nét mộc mạc trong ẩm thực quê hương.", src: "images/amthuc2.jpg" },
  { ten: "Khô cá lóc đồng", mota: "Là món ăn dân dã được chế biến từ cá lóc đồng tươi ngon, qua quá trình làm sạch, tẩm ướp gia vị và phơi khô. Thành phẩm cá có vị đậm đà, thịt dai ngon, thường được nướng, hấp hoặc chiên để thưởng thức.", src: "images/amthuc3.jpg" }
];

// Tên 12 ấp: điền tên thật vào đây, không để đoán. Để "" thì hiện chờ bổ sung.
const DANH_SACH_AP = [
  "Ấp 1", "Ấp 2", "Ấp 3",
  "Bắc Trang 1", "Bắc Trang 2",
  "Cả Găng", "Công Tạo", "Gò Da", "Rọc Muống",
  "Thống Nhất", "Thống Nhất 1", "Thống Nhất 2"
];

/* =====================================================
   Phần 2: HÀM TIỆN ÍCH
   ===================================================== */
const $ = (id) => document.getElementById(id);

// Tạo thẻ <img> có ảnh dự phòng khi lỗi tải
function taoAnh(src, mota) {
  const img = document.createElement("img");
  img.alt = mota; img.loading = "lazy";
  img.onerror = () => { img.onerror = null; img.src = ANH_DU_PHONG; img.dataset.dp = "1"; };
  img.src = src;
  return img;
}

// Tạo khung ảnh (có nhãn "ảnh minh họa" nếu là ảnh dự phòng)
function taoKhungAnh(src, mota, chuThich) {
  const pic = document.createElement("div");
  pic.className = "pic";
  const img = taoAnh(src, mota);
  pic.appendChild(img);
  // Hiện chú thích dưới ảnh (chỉ khi chuThich = true)
  if (chuThich && mota) {
    const c = document.createElement("span");
    c.className = "cap"; c.textContent = mota;
    pic.appendChild(c);
  }
  img.addEventListener("error", () => {
    const t = document.createElement("span");
    t.className = "tag"; t.textContent = "Ảnh minh họa";
    pic.appendChild(t);
  });
  return pic;
}

/* =====================================================
   Phần 3: DỰNG NỘI DUNG
   ===================================================== */
// Ảnh nổi bật trang chủ
ANH_NOI_BAT.forEach((a) => $("anhNoiBat").appendChild(taoKhungAnh(a.src, a.mota, true)));;

// 12 ấp
DANH_SACH_AP.forEach((ten) => {
  const d = document.createElement("div");
  d.className = "card";
  const h = document.createElement("h4");
  h.textContent = ten || "[Chờ bổ sung tên ấp]";
  d.appendChild(h);
  $("dsAp").appendChild(d);
});

// Văn hóa
VAN_HOA.forEach((v) => {
  const d = document.createElement("article");
  d.className = "vh";
  d.appendChild(taoKhungAnh(v.src, v.tieude));
  const t = document.createElement("div");
  t.className = "t";
  const h = document.createElement("h4"); h.textContent = v.tieude;
  const p = document.createElement("p"); p.textContent = v.noidung; p.className = "todo";
  t.append(h, p); d.appendChild(t);
  $("dsVanHoa").appendChild(d);
});

// Ẩm thực (chạm để mở/đóng trên điện thoại)
AM_THUC.forEach((m) => {
  const d = document.createElement("div");
  d.className = "food"; d.tabIndex = 0;
  d.appendChild(taoKhungAnh(m.src, m.ten));
  const n = document.createElement("div"); n.className = "name"; n.textContent = m.ten;
  const o = document.createElement("div"); o.className = "over";
  o.innerHTML = "<h4></h4><p></p>";
  o.querySelector("h4").textContent = m.ten;
  o.querySelector("p").textContent = m.mota;
  d.append(n, o);
  const bat = () => d.classList.toggle("open");
  d.addEventListener("click", bat);
  d.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); bat(); } });
  $("dsAmThuc").appendChild(d);
});

// Thư viện ảnh + mở lightbox
THU_VIEN.forEach((a, i) => {
  const pic = taoKhungAnh(a.src, a.mota);
  pic.addEventListener("click", () => moAnh(i));
  $("thuVien").appendChild(pic);
});

// Ảnh đại diện & tên
$("avatar").appendChild(taoAnh("images/avatar.jpg", "Ảnh đại diện"));
if (TEN_TOI) $("tenToi").textContent = TEN_TOI;

/* =====================================================
   Phần 4: LIGHTBOX (phóng to ảnh)
   ===================================================== */
let viTri = 0;
function hienAnh() {
  const a = THU_VIEN[viTri];
  const goc = $("thuVien").children[viTri].querySelector("img");
  $("lbImg").src = goc.currentSrc || goc.src; // dùng đúng ảnh đang hiển thị
  $("lbImg").alt = a.mota;
  $("lbCap").textContent = a.mota + (goc.dataset.dp ? " (ảnh minh họa)" : "");
}
function moAnh(i) { viTri = i; hienAnh(); $("lightbox").hidden = false; document.body.style.overflow = "hidden"; }
function dongAnh() { $("lightbox").hidden = true; document.body.style.overflow = ""; }
function chuyen(b) { viTri = (viTri + b + THU_VIEN.length) % THU_VIEN.length; hienAnh(); }
$("lbClose").onclick = dongAnh;
$("lbPrev").onclick = () => chuyen(-1);
$("lbNext").onclick = () => chuyen(1);
$("lightbox").addEventListener("click", (e) => { if (e.target === $("lightbox")) dongAnh(); });
document.addEventListener("keydown", (e) => {
  if ($("lightbox").hidden) return;
  if (e.key === "Escape") dongAnh();
  if (e.key === "ArrowLeft") chuyen(-1);
  if (e.key === "ArrowRight") chuyen(1);
});
// Vuốt trái/phải trên điện thoại
let x0 = null;
$("lightbox").addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
$("lightbox").addEventListener("touchend", (e) => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 50) chuyen(dx < 0 ? 1 : -1);
  x0 = null;
});

/* =====================================================
   Phần 5: MENU, CUỘN TRANG, DARK MODE
   ===================================================== */
const menu = $("menu"), burger = $("burger");
burger.onclick = () => {
  const mo = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", mo);
  burger.textContent = mo ? "✕" : "☰";
};
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  menu.classList.remove("open"); burger.textContent = "☰"; burger.setAttribute("aria-expanded", "false");
}));

// Chế độ sáng/tối (nhớ lựa chọn của người dùng)
const nutTheme = $("themeBtn");
function datTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  nutTheme.textContent = t === "dark" ? "☀️" : "🌙";
  try { localStorage.setItem("theme", t); } catch (e) {}
}
let luu = null;
try { luu = localStorage.getItem("theme"); } catch (e) {}
datTheme(luu || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
nutTheme.onclick = () => datTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");

// Nút lên đầu trang + đổ bóng thanh menu + đánh dấu mục đang xem
const toTop = $("toTop"), links = [...menu.querySelectorAll("a")];
const muc = links.map((a) => document.querySelector(a.getAttribute("href")));
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  toTop.classList.toggle("show", y > 500);
  $("nav").classList.toggle("scrolled", y > 10);
  let dang = 0;
  muc.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 140) dang = i; });
  links.forEach((a, i) => a.classList.toggle("active", i === dang));
}, { passive: true });
toTop.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

/* =====================================================
   Phần 6: HIỆU ỨNG HIỆN RA & ĐẾM SỐ
   ===================================================== */
function demSo(el) {
  const dich = parseFloat(el.dataset.target), thapPhan = +(el.dataset.dec || 0), tt = el.dataset.prefix || "";
  const bd = performance.now(), thoiGian = 1500;
  (function buoc(t) {
    const k = Math.min((t - bd) / thoiGian, 1), e = 1 - Math.pow(1 - k, 3);
    el.textContent = tt + (dich * e).toLocaleString("vi-VN", { minimumFractionDigits: thapPhan, maximumFractionDigits: thapPhan });
    if (k < 1) requestAnimationFrame(buoc);
  })(bd);
}
const quanSat = new IntersectionObserver((ds) => {
  ds.forEach((d) => {
    if (!d.isIntersecting) return;
    d.target.classList.add("show");
    d.target.querySelectorAll("[data-target]").forEach(demSo);
    quanSat.unobserve(d.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => quanSat.observe(el));

/* =====================================================
   Phần 7: BIỂU MẪU LIÊN HỆ
   ===================================================== */
$("formLH").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target, kq = $("kq");
  const ten = f.ten.value.trim(), lh = f.lh.value.trim(), nd = f.nd.value.trim();
  kq.className = "";
  if (!ten || !lh || !nd) { kq.className = "loi"; kq.textContent = "Vui lòng điền đủ tên, cách liên hệ và lời nhắn."; return; }
  if (EMAIL_NHAN) {
    // Mở ứng dụng email trên điện thoại với nội dung đã điền
    const noiDung = encodeURIComponent("Tên: " + ten + "\nLiên hệ: " + lh + "\n\n" + nd);
    location.href = "mailto:" + EMAIL_NHAN + "?subject=" + encodeURIComponent("Lời nhắn từ website Tân Hồng") + "&body=" + noiDung;
    kq.textContent = "Đang mở ứng dụng email để bạn gửi lời nhắn.";
  } else {
    kq.textContent = "Cảm ơn " + ten + "! Để nhận được lời nhắn, hãy điền EMAIL_NHAN ở đầu file script.js.";
  }
  f.reset();
});
