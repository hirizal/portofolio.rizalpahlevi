(function () {
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".bracket-nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href && href.toLowerCase() === currentFile.toLowerCase()) {
      link.classList.add("active-link");
    }
  });

  const toggleBtn = document.getElementById("toggleStyleBtn");
  const savedStyle = localStorage.getItem("portfolioStyle");
  if (savedStyle === "clean") {
    document.body.classList.add("clean-style");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const isClean = document.body.classList.toggle("clean-style");
      localStorage.setItem("portfolioStyle", isClean ? "clean" : "sketch");
    });
  }

  const dotsBtn = document.getElementById("dotsMenuBtn");
  const featureMenu = document.getElementById("featureMenu");
  if (dotsBtn && featureMenu) {
    dotsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = featureMenu.classList.toggle("open");
      dotsBtn.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", (e) => {
      if (!featureMenu.contains(e.target) && !dotsBtn.contains(e.target)) {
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