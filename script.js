(function () {
  const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".bracket-nav a").forEach((link) => {
    const href = (link.getAttribute("href") || "").split("?")[0].split("/").pop().toLowerCase();
    if (href && href === currentFile) {
      link.classList.add("active-link");
    }
  });

  if (localStorage.getItem("portfolioStyle") === "clean") {
    document.body.classList.add("clean-style");
  }
  const toggleBtn = document.getElementById("toggleStyleBtn");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const isClean = document.body.classList.toggle("clean-style");
      localStorage.setItem("portfolioStyle", isClean ? "clean" : "sketch");
    });
  }

  const dotsBtn = document.getElementById("dotsMenuBtn");
  const featureMenu = document.getElementById("featureMenu");

  if (dotsBtn && featureMenu) {
    dotsBtn.addEventListener("click", () => {
      const isOpen = featureMenu.classList.toggle("open");
      dotsBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!featureMenu.contains(e.target) && !dotsBtn.contains(e.target)) {
        featureMenu.classList.remove("open");
        dotsBtn.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        featureMenu.classList.remove("open");
        dotsBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  const yearEl = document.querySelector(".copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();