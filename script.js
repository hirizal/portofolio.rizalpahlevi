// Menandai link navigasi yang sesuai dengan halaman yang sedang dibuka
function highlightActiveNav() {
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll("nav a");

  links.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentFile) {
      link.classList.add("active-link");
    }
  });
}

// Memperbarui tahun copyright secara otomatis agar tidak perlu diedit manual
function updateCopyrightYear() {
  const copyrightEl = document.querySelector(".copyright-line");
  if (!copyrightEl) return;

  const currentYear = new Date().getFullYear();
  copyrightEl.innerHTML = `Copyright &copy; ${currentYear} Noor Rizal Pahlevi.`;
}

// Memberi cadangan jika gambar lokal gagal dimuat
function setupImageFallback() {
  const avatar = document.querySelector("header img");
  if (!avatar) return;

  avatar.addEventListener("error", () => {
    avatar.style.display = "none";
  });
}

// Menjalankan semua fungsi setelah struktur HTML selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
  highlightActiveNav();
  updateCopyrightYear();
  setupImageFallback();
});

const dotsBtn = document.getElementById("dotsMenuBtn");
const featureMenu = document.getElementById("featureMenu");

if (dotsBtn && featureMenu) {
  dotsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = featureMenu.classList.toggle("open");
    dotsBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (e) => {
    if (!featureMenu.contains(e.target) && !dotsBtn.contains(e.target)) {
      featureMenu.classList.remove("open");
      dotsBtn.setAttribute("aria-expanded", "false");
    }
  });
}