
(function() {
    // SERVICES CAROUSEL
    const track = document.getElementById('servicesTrack');
    const prevBtn = document.getElementById('servicePrevBtn');
    const nextBtn = document.getElementById('serviceNextBtn');

    if (!track || !prevBtn || !nextBtn) return;

    const cards = track.querySelectorAll('.servicio-card');
    if (cards.length === 0) return;

    let currentIndex = 0;
    const gap = 32; // Matches CSS .services-track { gap: 32px }

    function getCardWidth() {
        return cards[0].getBoundingClientRect().width;
    }

    function getContainerWidth() {
        // Use the wrapper width as the viewport
        return track.parentElement.getBoundingClientRect().width;
    }

    function updateCarousel() {
        const itemWidth = getCardWidth();
        const moveAmount = currentIndex * (itemWidth + gap);
        track.style.transform = `translateX(-${moveAmount}px)`;
    }

    function getMaxIndex() {
        const itemWidth = getCardWidth();
        const containerWidth = getContainerWidth();
        // Calculate how many cards can be fully visible at once
        const visibleCards = Math.floor((containerWidth + gap) / (itemWidth + gap));
        
        // If we have fewer cards than can fit, no scrolling needed
        if (cards.length <= visibleCards) return 0;

        return cards.length - visibleCards;
    }

    function nextSlide() {
        const maxIndex = getMaxIndex(); // recalculate in case of resize
        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0; // Loop back to start
        }
        updateCarousel();
    }

    function prevSlide() {
        const maxIndex = getMaxIndex();
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = maxIndex; // Loop to end
        }
        updateCarousel();
    }

    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetTimer();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetTimer();
    });

    // Auto-play loop every 1.5 seconds as requested
    let serviceAutoplay = setInterval(nextSlide, 1500);

    function resetTimer() {
        clearInterval(serviceAutoplay);
        serviceAutoplay = setInterval(nextSlide, 1500);
    }

    const wrapper = document.querySelector('.services-carousel-wrapper');
    if (wrapper) {
        wrapper.addEventListener('mouseenter', () => clearInterval(serviceAutoplay));
        wrapper.addEventListener('mouseleave', () => resetTimer());
    }

    // Handle resize
    window.addEventListener('resize', () => {
        // Ensure current index is still valid within new bounds
        const maxIndex = getMaxIndex();
        if (currentIndex > maxIndex) {
            currentIndex = maxIndex;
        }
        updateCarousel();
    });
})();

(function() {
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const button = item.querySelector('.faq-question-button');
        if (button) {
            button.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                        const otherBtn = otherItem.querySelector('.faq-question-button');
                        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
                    }
                });
                if (isActive) {
                    item.classList.remove('active');
                    button.setAttribute('aria-expanded', 'false');
                } else {
                    item.classList.add('active');
                    button.setAttribute('aria-expanded', 'true');
                }
            });
        }
    });
    
    if (faqItems.length > 0) {
        faqItems[0].classList.add('active');
        const firstBtn = faqItems[0].querySelector('.faq-question-button');
        if (firstBtn) firstBtn.setAttribute('aria-expanded', 'true');
    }
})();
