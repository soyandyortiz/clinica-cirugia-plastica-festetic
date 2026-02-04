let currentSlide = 0;
const totalSlides = 3;

function updateCarousel() {
    const wrapper = document.getElementById("carouselWrapper");
    if (wrapper) {
        wrapper.style.transform = `translateX(-${currentSlide * 100}%)`;

        const indicators = document.querySelectorAll(".indicator");
        indicators.forEach((indicator, index) => {
            if (index === currentSlide) {
                indicator.classList.add("active");
            } else {
                indicator.classList.remove("active");
            }
        });
    }
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
}

function previousSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll(".history-paragraph").forEach((paragraph) => {
        observer.observe(paragraph);
    });

    // Auto-advance carousel
    setInterval(() => {
        nextSlide();
    }, 8000);
});
