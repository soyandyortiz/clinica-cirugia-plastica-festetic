document.addEventListener("DOMContentLoaded", () => {
  // Toggle menú móvil
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("active");
      navMenu.classList.toggle("active");
      const isExpanded = navMenu.classList.contains("active");
      menuToggle.setAttribute("aria-expanded", isExpanded);
    });

    // Cerrar menú al hacer clic en un enlace
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("active");
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".nav-container")) {
        menuToggle.classList.remove("active");
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

    // Dropdown Toggle (Mobile)
    const dropdownToggles = document.querySelectorAll(".dropdown-toggle-btn");
    dropdownToggles.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation(); // Prevent closing menu or triggering link
        const parentItem = btn.closest(".nav-item.dropdown");
        parentItem.classList.toggle("active");

        // Optional: Close other dropdowns
        document.querySelectorAll(".nav-item.dropdown").forEach((item) => {
          if (item !== parentItem) item.classList.remove("active");
        });
      });
    });
  }

  // Scroll suave para anchors locales si los hubiera
  // Scroll suave para anchors locales
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });

  // Highlight Active Link
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const navLinksAll = document.querySelectorAll(".nav-link, .dropdown-item");

  navLinksAll.forEach((link) => {
    const linkHref = link.getAttribute("href");
    if (linkHref === currentPath) {
      link.classList.add("active");

      // Verify if it is inside a dropdown to highlight the parent
      const parentDropdown = link.closest(".nav-item.dropdown");
      if (parentDropdown) {
        const parentLink = parentDropdown.querySelector(".nav-link");
        if (parentLink) {
          parentLink.classList.add("active");
        }
      }
    }
  });
});
