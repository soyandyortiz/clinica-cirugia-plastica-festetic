// Reusing menu logic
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
  articles.forEach((article, index) => {
    // Optional: Add staggered delay based on index if desired,
    // but pure scroll trigger is often smoother for grid.
    // article.style.transitionDelay = `${index * 100}ms`;
    observer.observe(article);
  });

  console.log("Blog animations initialized");
});
