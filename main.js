
document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor Logic
    const cursor = document.querySelector('.custom-cursor');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Added .mobile-menu-btn so cursor changes when hovering over the hamburger icon
    const hoverElements = document.querySelectorAll('a, button, .feature-card, .gallery-item, .mobile-menu-btn');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    // Mobile Menu Toggle Fix
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;
        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger on load

    // Google Reviews Auto-Slider Logic (3 items visible)
    const track = document.querySelector('.review-track');
    const cards = Array.from(document.querySelectorAll('.review-card'));
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const sliderContainer = document.querySelector('.review-slider-container');
    
    if (track && cards.length > 0) {
        let currentIndex = 0;
        let autoSlideInterval;
        
        // Check window size to know how many cards are visible
        const getCardsPerView = () => {
            if (window.innerWidth <= 768) return 1;
            if (window.innerWidth <= 992) return 2;
            return 3;
        };

        const updateSlider = () => {
            const cardsPerView = getCardsPerView();
            const maxIndex = cards.length - cardsPerView;
            
            if (currentIndex > maxIndex) currentIndex = maxIndex;
            if (currentIndex < 0) currentIndex = 0;

            const cardWidth = cards[0].offsetWidth;
            const gap = 20; 
            const moveAmount = currentIndex * (cardWidth + gap);
            
            track.style.transform = `translateX(-${moveAmount}px)`;
        };

        const moveNext = () => {
            const cardsPerView = getCardsPerView();
            const maxIndex = cards.length - cardsPerView;
            
            if (currentIndex < maxIndex) {
                currentIndex++;
            } else {
                currentIndex = 0; 
            }
            updateSlider();
        };

        const movePrev = () => {
            const cardsPerView = getCardsPerView();
            const maxIndex = cards.length - cardsPerView;
            
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                currentIndex = maxIndex; 
            }
            updateSlider();
        };

        nextBtn.addEventListener('click', () => {
            moveNext();
            resetAutoSlide(); 
        });

        prevBtn.addEventListener('click', () => {
            movePrev();
            resetAutoSlide();
        });

        const startAutoSlide = () => {
            autoSlideInterval = setInterval(moveNext, 4500);
        };

        const resetAutoSlide = () => {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        };

        sliderContainer.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
        sliderContainer.addEventListener('mouseleave', startAutoSlide);
        window.addEventListener('resize', updateSlider);

        updateSlider();
        startAutoSlide();
    }

    // Contact Form Submission
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            formStatus.style.display = 'block';
            formStatus.textContent = 'Sending request...';
            
            setTimeout(() => {
                formStatus.textContent = 'Message sent successfully! We will contact you shortly.';
                formStatus.style.color = 'green';
                form.reset();
                setTimeout(() => { formStatus.style.display = 'none'; }, 5000);
            }, 1500);
        });
    }

    // Easter Egg: Konami Code
    let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;
    
    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex] || e.key.toLowerCase() === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                console.log("EASTER EGG FOUND! You found the secret wrench! 🔧 Installing funmode...");
                document.body.classList.add('barrel-roll');
                setTimeout(() => document.body.classList.remove('barrel-roll'), 2000);
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
});
