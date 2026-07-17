// ===============================
// LOKATIX - SCRIPT.JS
// ===============================

// Navbar berubah saat discroll
window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.classList.add("shadow");
    } else {
        navbar.classList.remove("shadow");
    }
});

// ===============================
// Smooth Scroll
// ===============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// ===============================
// Efek Fade Saat Halaman Dibuka
// ===============================
window.addEventListener("load", () => {
    
    document.querySelectorAll("section").forEach(section => {
        section.classList.add("fade-up");
    });
});

// ===============================
// Tombol Back To Top
// ===============================

// Membuat tombol
const backToTop = document.createElement("button");

backToTop.innerHTML = "↑";
backToTop.id = "backToTop";
document.body.appendChild(backToTop);

// Style tombol
backToTop.style.position = "fixed";
backToTop.style.bottom = "25px";
backToTop.style.right = "25px";
backToTop.style.width = "50px";
backToTop.style.height = "50px";
backToTop.style.border = "none";
backToTop.style.borderRadius = "50%";
backToTop.style.background = "#7C3AED";
backToTop.style.color = "#fff";
backToTop.style.fontSize = "22px";
backToTop.style.cursor = "pointer";
backToTop.style.display = "none";
backToTop.style.zIndex = "999";

// Tampilkan tombol saat scroll
window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

// Klik tombol
backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ===============================
// Validasi Login
// ===============================
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (email === "" || password === "") {
            alert("Email dan password wajib diisi!");
            return;
        }

        alert("Login berhasil!");
        window.location.href = "event.html";
    });
}

// ===============================
// Tahun Otomatis di Footer (Opsional)
// ===============================
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

const ticketType = document.getElementById("ticketType");
const ticketQuantity = document.getElementById("ticketQuantity");

if (ticketType && ticketQuantity) {
    function hitungTotal() {
        const harga = Number(ticketType.value);
        const jumlah = Number(ticketQuantity.value);
        document.getElementById("ticketPrice").textContent =
            "Rp" + harga.toLocaleString("id-ID");
        document.getElementById("ticketCount").textContent = jumlah;
        document.getElementById("totalPrice").textContent =
            "Rp" + (harga * jumlah).toLocaleString("id-ID");
    }
    ticketType.addEventListener("change", hitungTotal);
    ticketQuantity.addEventListener("input", hitungTotal);
}

// ===============================
// Booking Form
// ===============================
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const konfirmasi = confirm(
            "Apakah Anda yakin ingin memesan tiket ini?"
        );

        if (konfirmasi) {
            alert("Pemesanan tiket berhasil!");
            window.location.href = "history.html";
        }
    });
}

// ===============================
// Contact Form
// ===============================
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Pesan berhasil dikirim. Terima kasih telah menghubungi LokaTix!");
        contactForm.reset();
    });
}