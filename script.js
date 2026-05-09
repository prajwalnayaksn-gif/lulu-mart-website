// ==================== MOBILE MENU TOGGLE ====================
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
});

// ==================== SCROLL TO TOP BUTTON ====================
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== SMOOTH SCROLL BEHAVIOR ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 70;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== INTERSECTION OBSERVER FOR ANIMATIONS ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all collection items and cards
document.querySelectorAll('.collection-item, .reason-card, .testimonial-card, .about-highlights').forEach(el => {
    observer.observe(el);
});

// ==================== PARALLAX EFFECT ====================
window.addEventListener('scroll', () => {
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
        const scrollPosition = window.scrollY;
        heroBackground.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
    }
});

// ==================== ANIMATED COUNTER ====================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const counter = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// ==================== HOVER EFFECTS FOR IMAGES ====================
document.querySelectorAll('.collection-image-wrapper, .offer-image-container').forEach(container => {
    container.addEventListener('mouseenter', function() {
        const image = this.querySelector('img');
        if (image) {
            image.style.transform = 'scale(1.08)';
        }
    });

    container.addEventListener('mouseleave', function() {
        const image = this.querySelector('img');
        if (image) {
            image.style.transform = 'scale(1)';
        }
    });
});

// ==================== NAVBAR BACKGROUND ON SCROLL ====================
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    }
});

// ==================== TYPING ANIMATION FOR HERO TEXT ====================
function typeWriter(element, text, speed = 50) {
    let index = 0;
    element.textContent = '';
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ==================== GALLERY LIGHTBOX ====================
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const bgImage = this.style.backgroundImage;
        if (bgImage) {
            const imageUrl = bgImage.slice(5, -2);
            openLightbox(imageUrl);
        }
    });
});

function openLightbox(imageUrl) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <span class="lightbox-close">&times;</span>
            <img src="${imageUrl}" alt="Gallery Image">
        </div>
    `;
    
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        animation: fadeIn 0.3s ease-out;
    `;
    
    document.body.appendChild(lightbox);
    
    lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
        lightbox.remove();
    });
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.remove();
        }
    });
}

// ==================== SMOOTH PAGE LOAD ANIMATION ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ==================== HERO BUTTONS RIPPLE EFFECT ====================
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function(e) {
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            pointer-events: none;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            width: 20px;
            height: 20px;
            transform: translate(-50%, -50%);
            animation: ripple 0.6s ease-out;
        `;
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
    });
});

// ==================== OFFER SECTION SCROLL REVEAL ====================
const offerSection = document.querySelector('.flat-offer');
if (offerSection) {
    const observeOffer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 1s ease-out';
                observeOffer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    observeOffer.observe(offerSection);
}

// ==================== DYNAMIC ACTIVE NAV LINK ====================
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==================== SCROLL INDICATOR ANIMATION ====================
const heroScroll = document.querySelector('.hero-scroll');
if (heroScroll) {
    setTimeout(() => {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                heroScroll.style.opacity = '0';
                heroScroll.style.pointerEvents = 'none';
            } else {
                heroScroll.style.opacity = '1';
                heroScroll.style.pointerEvents = 'auto';
            }
        });
    }, 2000);
}

// ==================== PRELOAD IMAGES ====================
function preloadImages() {
    const images = document.querySelectorAll('img[src], [style*="background-image"]');
    images.forEach(img => {
        const src = img.src || img.style.backgroundImage;
        if (src) {
            const imageElement = new Image();
            imageElement.src = src;
        }
    });
}

preloadImages();

// ==================== LAZY LOADING ====================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================== CONTACT BUTTON TRACKING ====================
document.querySelectorAll('a[href^="tel:"], a[href^="https://wa.me"]').forEach(link => {
    link.addEventListener('click', function() {
        const type = this.href.startsWith('tel') ? 'Call' : 'WhatsApp';
        console.log(`User initiated ${type} contact`);
    });
});

// ==================== FORM VALIDATION (IF NEEDED) ====================
function validateForm(formData) {
    if (!formData.name || formData.name.trim() === '') {
        console.error('Name is required');
        return false;
    }
    if (!formData.phone || formData.phone.trim() === '') {
        console.error('Phone is required');
        return false;
    }
    return true;
}

// ==================== RESPONSIVE IMAGE LOADING ====================
window.addEventListener('resize', () => {
    const width = window.innerWidth;
    document.querySelectorAll('img').forEach(img => {
        if (width < 768) {
            img.style.maxWidth = '100%';
            img.style.height = 'auto';
        }
    });
});

// ==================== COOKIE BANNER (OPTIONAL) ====================
function initCookieBanner() {
    if (!localStorage.getItem('cookieConsent')) {
        // Add cookie consent banner if needed
    }
}

initCookieBanner();

// ==================== ACCESSIBILITY FEATURES ====================
document.addEventListener('keydown', (e) => {
    // Skip to main content with Tab key
    if (e.key === 'Tab') {
        document.body.classList.add('tab-active');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('tab-active');
});

// ==================== PERFORMANCE MONITORING ====================
if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time:', pageLoadTime + 'ms');
    });
}

// ==================== ANALYTICS TRACKING ====================
function trackEvent(category, action, label) {
    if (window.gtag) {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
}

// ==================== SCROLL ANIMATION TRIGGER ====================
const scrollAnimationElements = document.querySelectorAll('.collection-item, .reason-card, .testimonial-card');

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

scrollAnimationElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    scrollObserver.observe(el);
});

// ==================== HAMBURGER MENU SMOOTH CLOSE ====================
document.addEventListener('click', (e) => {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!e.target.closest('.navbar') && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ==================== INITIALIZATION ====================
console.log('%c🎉 Lulu Wholesale Mart Website Loaded Successfully!', 'color: #c41e3a; font-size: 14px; font-weight: bold;');
console.log('%cDesigned with Premium UI/UX for your wholesale shopping experience', 'color: #d4af37; font-size: 12px;');

// ==================== ACTIVE NAV LINK STYLING ====================
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary-color);
    }
    
    .nav-link.active::after {
        width: 100%;
    }
    
    @keyframes ripple {
        to {
            transform: translate(-50%, -50%) scale(20);
            opacity: 0;
        }
    }
    
    .tab-active *:focus {
        outline: 3px solid var(--primary-color);
        outline-offset: 2px;
    }
`;
document.head.appendChild(style);

// ==================== HERO GRADIENT TEXT ANIMATION ====================
function animateGradientText() {
    const title = document.querySelector('.hero-title');
    if (title) {
        const text = title.textContent;
        title.textContent = '';
        
        let delay = 0;
        for (let char of text) {
            const span = document.createElement('span');
            span.textContent = char;
            span.style.display = 'inline-block';
            span.style.animation = `slideInDown 0.6s ease-out ${delay}s both`;
            title.appendChild(span);
            delay += 0.05;
        }
    }
}

// Animate on load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', animateGradientText);
} else {
    animateGradientText();
}
