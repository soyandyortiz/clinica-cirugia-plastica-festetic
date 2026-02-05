document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Logic (Copied from menu.js for standalone functionality if needed,
  // but usually relies on common referenced scripts. Assuming menu.js is loaded).

  // Blog Post Scroll Reveal Animation
  const observerOptions = {
    root: null, // viewport
    threshold: 0.1, // trigger when 10% of the element is visible
    rootMargin: "0px",
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  const articles = document.querySelectorAll(".article-card");
  articles.forEach((article) => {
    observer.observe(article);
  });

  console.log("Blog animations initialized");

  // Search Functionality
  const searchInput = document.getElementById("blogSearch");
  const blogCards = document.querySelectorAll(".article-card");
  const noResultsMessage = document.getElementById("noResultsMessage");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const searchTerm = e.target.value.toLowerCase().trim();
      let hasMatches = false;

      blogCards.forEach((card) => {
        // Search in title, excerpt, and category
        const title = card
          .querySelector(".article-title")
          .textContent.toLowerCase();
        const excerpt = card
          .querySelector(".article-excerpt")
          .textContent.toLowerCase();
        const category = card
          .querySelector(".article-category")
          .textContent.toLowerCase();

        const matches =
          title.includes(searchTerm) ||
          excerpt.includes(searchTerm) ||
          category.includes(searchTerm);

        if (matches) {
          card.style.display = "flex"; // Restore display: flex for proper layout
          // Small delay for opacity transition to work if it was hidden
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 10);
          hasMatches = true;
        } else {
          card.style.display = "none";
          card.style.opacity = "0";
        }
      });

      if (noResultsMessage) {
        if (!hasMatches && searchTerm !== "") {
          noResultsMessage.style.display = "block";
        } else {
          noResultsMessage.style.display = "none";
        }
      }
    });
  }
});
