const scrollButton = document.querySelector(".scroll-to-top");

// Scroll to top visibility
window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
        scrollButton.classList.add("visible");
    } else {
        scrollButton.classList.remove("visible");
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    });
});

// Search functionality
const searchInput = document.getElementById('serviceSearch');
const serviceCards = document.querySelectorAll('.service-card');
const noResultsMessage = document.getElementById('noResultsMessage');

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();
        let hasMatches = false;

        serviceCards.forEach(card => {
            // Search in title, description, and features list
            const title = card.querySelector('.service-title').textContent.toLowerCase();
            const description = card.querySelector('.service-description').textContent.toLowerCase();
            const features = card.querySelector('.service-features').textContent.toLowerCase();
            
            const matches = title.includes(searchTerm) || 
                            description.includes(searchTerm) || 
                            features.includes(searchTerm);

            if (matches) {
                card.style.display = 'block';
                // Add a small animation/transition for appearance if desired, 
                // but simple display toggle is robust
                setTimeout(() => {
                    card.style.opacity = '1';
                }, 10);
                hasMatches = true;
            } else {
                card.style.display = 'none';
                card.style.opacity = '0';
            }
        });

        if (noResultsMessage) {
            if (!hasMatches && searchTerm !== '') {
                noResultsMessage.style.display = 'block';
            } else {
                noResultsMessage.style.display = 'none';
            }
        }
    });
}

// Navigation Scroller Logic
const navScroller = document.getElementById('navButtons');
const leftArrow = document.querySelector('.nav-arrow-left');
const rightArrow = document.querySelector('.nav-arrow-right');

if (navScroller && leftArrow && rightArrow) {
    const scrollAmount = 300; // Amount to scroll on click

    leftArrow.addEventListener('click', () => {
        navScroller.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });

    rightArrow.addEventListener('click', () => {
        navScroller.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });

    // Optional: Hide arrows if not scrollable (simple check on load/resize)
    const checkScroll = () => {
        if (navScroller.scrollWidth <= navScroller.clientWidth) {
            leftArrow.style.display = 'none';
            rightArrow.style.display = 'none';
        } else {
            leftArrow.style.display = 'flex';
            rightArrow.style.display = 'flex';
        }
    };

    window.addEventListener('resize', checkScroll);
    // Check initially
    checkScroll();
}
