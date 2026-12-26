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
  let backdrop = document.getElementById("menuBackdrop");

  if (!backdrop && featureMenu) {
    backdrop = document.createElement("div");
    backdrop.id = "menuBackdrop";
    backdrop.className = "menu-backdrop";
    document.body.appendChild(backdrop);
  }

  function closeMenu() {
    if (!featureMenu || !dotsBtn) return;
    featureMenu.classList.remove("open");
    if (backdrop) backdrop.classList.remove("open");
    dotsBtn.setAttribute("aria-expanded", "false");
  }

  if (dotsBtn && featureMenu) {
    dotsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !featureMenu.classList.contains("open");
      featureMenu.classList.toggle("open", willOpen);
      if (backdrop) backdrop.classList.toggle("open", willOpen);
      dotsBtn.setAttribute("aria-expanded", String(willOpen));
    });

    if (backdrop) backdrop.addEventListener("click", closeMenu);
    featureMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  const yearEl = document.querySelector(".copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();