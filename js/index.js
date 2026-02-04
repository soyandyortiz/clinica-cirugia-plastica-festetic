(function() {
    // TESTIMONIOS CAROUSEL
    const track = document.getElementById('testimoniosTrack');
    // If track doesn't exist, exit this IIFE
    if (!track) return;
    
    const slides = track.querySelectorAll('.testimonio-slide');
    const dotsContainer = document.getElementById('sliderDots');
    
    let currentIndex = 0;
    const totalSlides = slides.length;
    
    // Crear dots
    if (dotsContainer) {
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('button');
            dot.classList.add('slider-dot');
            dot.setAttribute('aria-label', `Ir al testimonio ${i + 1}`);
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }
    
    const dots = dotsContainer ? dotsContainer.querySelectorAll('.slider-dot') : [];
    
    function updateSlider() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    function goToSlide(index) {
        currentIndex = index;
        updateSlider();
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateSlider();
    }
    
    // Auto-play for Testimonios (every 8 seconds)
    let autoplayInterval = setInterval(nextSlide, 8000);
    
    // Pausar autoplay al interactuar
    const sliderWrapper = document.querySelector('.testimonios-slider-wrapper');
    if (sliderWrapper) {
        sliderWrapper.addEventListener('mouseenter', () => {
            clearInterval(autoplayInterval);
        });
        
        sliderWrapper.addEventListener('mouseleave', () => {
            autoplayInterval = setInterval(nextSlide, 8000);
        });
    }
    
    // Soporte para touch/swipe en móvil
    let touchStartX = 0;
    let touchEndX = 0;
    
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        if (touchStartX - touchEndX > 50) {
            nextSlide();
        }
        if (touchEndX - touchStartX > 50) {
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
            updateSlider();
        }
    }
})();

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
