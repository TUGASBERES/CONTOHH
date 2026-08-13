// ==========================================
// EDIT AREA
// Ganti nomor WhatsApp tujuan di bawah.
// Format internasional tanpa + dan tanpa spasi.
// Contoh Indonesia: 6281234567890
// ==========================================
const BUSINESS_WHATSAPP = "6281234567890";

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const form = document.getElementById("partnerForm");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const hotelName = document.getElementById("hotelName").value.trim();
    const hotelLocation = document.getElementById("hotelLocation").value.trim();
    const picName = document.getElementById("picName").value.trim();
    const picRole = document.getElementById("picRole").value.trim();
    const picWhatsapp = document.getElementById("picWhatsapp").value.trim();
    const picEmail = document.getElementById("picEmail").value.trim();
    const roomCount = document.getElementById("roomCount").value.trim();
    const message = document.getElementById("message").value.trim();

    const text =
`Halo NusaLink,

Saya tertarik membahas kerja sama hotel.

Nama Hotel: ${hotelName}
Lokasi: ${hotelLocation}
Nama PIC: ${picName}
Jabatan: ${picRole || "-"}
WhatsApp: ${picWhatsapp}
Email: ${picEmail || "-"}
Jumlah Kamar: ${roomCount || "-"}
Pesan: ${message || "-"}

Terima kasih.`;

    const url = `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  });
}