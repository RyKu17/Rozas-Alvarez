/* ========================================
   ROZAS-ALVAREZ - Main JavaScript
   Animations, Interactions & Functionality
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    Loader.init();
    Navigation.init();
    ScrollAnimations.init();
    ParallaxEffects.init();
    ContactForm.init();
    SmoothScroll.init();
    CounterAnimation.init();
});

/* ========================================
   LOADER MODULE
   ======================================== */
const Loader = {
    init() {
        const loader = document.querySelector('.loader');
        if (!loader) return;

        // Hide loader after page load
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('hidden');
                document.body.style.overflow = 'visible';
            }, 800);
        });

        // Fallback - hide loader after 3 seconds max
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = 'visible';
        }, 3000);
    }
};

/* ========================================
   NAVIGATION MODULE
   ======================================== */
const Navigation = {
    init() {
        this.header = document.querySelector('.header');
        this.mobileBtn = document.querySelector('.mobile-menu-btn');
        this.navLinks = document.querySelector('.nav-links');
        
        this.bindEvents();
        this.handleScroll();
    },

    bindEvents() {
        // Scroll event for header
        window.addEventListener('scroll', () => this.handleScroll());

        // Mobile menu toggle
        if (this.mobileBtn) {
            this.mobileBtn.addEventListener('click', () => this.toggleMobileMenu());
        }

        // Close mobile menu on link click
        if (this.navLinks) {
            this.navLinks.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => this.closeMobileMenu());
            });
        }

        // Close mobile menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeMobileMenu();
            }
        });
    },

    handleScroll() {
        const scrollY = window.scrollY;
        
        if (scrollY > 30) {
            this.header.classList.add('scrolled');
        } else {
            this.header.classList.remove('scrolled');
        }
    },

    toggleMobileMenu() {
        this.mobileBtn.classList.toggle('active');
        this.navLinks.classList.toggle('active');
        this.header.classList.toggle('menu-open');
        document.body.style.overflow = this.navLinks.classList.contains('active') ? 'hidden' : '';
    },

    closeMobileMenu() {
        if (this.mobileBtn) this.mobileBtn.classList.remove('active');
        if (this.navLinks) this.navLinks.classList.remove('active');
        if (this.header) this.header.classList.remove('menu-open');
        document.body.style.overflow = '';
    }
};

/* ========================================
   SCROLL ANIMATIONS MODULE
   ======================================== */
const ScrollAnimations = {
    init() {
        this.animatedElements = document.querySelectorAll('.animate-on-scroll, .animate-left, .animate-right, .animate-scale');
        
        if (this.animatedElements.length === 0) return;

        // Create intersection observer
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            {
                root: null,
                rootMargin: '0px',
                threshold: 0.15
            }
        );

        // Observe all elements
        this.animatedElements.forEach(el => this.observer.observe(el));

        // Also check on scroll for elements already in view
        this.checkElementsInView();
    },

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                // Optionally unobserve after animation
                // this.observer.unobserve(entry.target);
            }
        });
    },

    checkElementsInView() {
        this.animatedElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            if (rect.top < windowHeight * 0.85) {
                el.classList.add('animated');
            }
        });
    }
};

/* ========================================
   PARALLAX EFFECTS MODULE
   ======================================== */
const ParallaxEffects = {
    init() {
        this.parallaxImages = document.querySelectorAll('.parallax-image img');
        
        if (this.parallaxImages.length === 0) return;

        window.addEventListener('scroll', () => this.handleScroll());
    },

    handleScroll() {
        const scrollY = window.scrollY;

        this.parallaxImages.forEach(img => {
            const container = img.closest('.parallax-image');
            const rect = container.getBoundingClientRect();
            
            // Only animate if element is in view
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const speed = 0.1;
                const yPos = (rect.top - window.innerHeight / 2) * speed;
                img.style.transform = `translateY(${yPos}px) scale(1.1)`;
            }
        });
    }
};

/* ========================================
   CONTACT FORM MODULE
   ======================================== */
const ContactForm = {
    init() {
        this.form = document.querySelector('.contact-form form');
        this.successMessage = document.querySelector('.success-message');
        
        if (!this.form) return;

        this.bindEvents();
    },

    bindEvents() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        // Input focus effects
        const inputs = this.form.querySelectorAll('.form-input, .form-textarea, .form-select');
        inputs.forEach(input => {
            input.addEventListener('focus', () => this.handleFocus(input));
            input.addEventListener('blur', () => this.handleBlur(input));
        });
    },

    handleFocus(input) {
        input.parentElement.classList.add('focused');
    },

    handleBlur(input) {
        if (!input.value) {
            input.parentElement.classList.remove('focused');
        }
    },

    handleSubmit(e) {
        e.preventDefault();

        // Validate form
        if (!this.validateForm()) return;

        // Simulate form submission
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            this.showSuccess();
            this.form.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    },

    validateForm() {
        const requiredFields = this.form.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                this.showError(field, 'Este campo es obligatorio');
            } else {
                this.clearError(field);
            }
        });

        // Email validation
        const emailField = this.form.querySelector('input[type="email"]');
        if (emailField && emailField.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailField.value)) {
                isValid = false;
                this.showError(emailField, 'Por favor, introduce un email válido');
            }
        }

        return isValid;
    },

    showError(field, message) {
        field.classList.add('error');
        let errorEl = field.parentElement.querySelector('.error-message');
        
        if (!errorEl) {
            errorEl = document.createElement('span');
            errorEl.className = 'error-message';
            errorEl.style.cssText = 'color: #e74c3c; font-size: 0.8rem; margin-top: 0.25rem; display: block;';
            field.parentElement.appendChild(errorEl);
        }
        
        errorEl.textContent = message;
    },

    clearError(field) {
        field.classList.remove('error');
        const errorEl = field.parentElement.querySelector('.error-message');
        if (errorEl) errorEl.remove();
    },

    showSuccess() {
        this.form.style.display = 'none';
        if (this.successMessage) {
            this.successMessage.classList.add('show');
        }
    }
};

/* ========================================
   SMOOTH SCROLL MODULE
   ======================================== */
const SmoothScroll = {
    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const targetId = anchor.getAttribute('href');
                
                if (targetId === '#') return;
                
                const target = document.querySelector(targetId);
                
                if (target) {
                    e.preventDefault();
                    
                    const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
};

/* ========================================
   COUNTER ANIMATION MODULE
   ======================================== */
const CounterAnimation = {
    init() {
        this.counters = document.querySelectorAll('.about-stat-number');
        
        if (this.counters.length === 0) return;

        // Create intersection observer for counters
        const observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            { threshold: 0.5 }
        );

        this.counters.forEach(counter => observer.observe(counter));
    },

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                this.animateCounter(entry.target);
            }
        });
    },

    animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target')) || parseInt(counter.textContent);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            
            if (current < target) {
                counter.textContent = Math.floor(current) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + '+';
            }
        };

        updateCounter();
    }
};

/* ========================================
   IMAGE LAZY LOADING
   ======================================== */
const LazyLoad = {
    init() {
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                img.src = img.dataset.src;
            });
        }
    }
};

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', () => LazyLoad.init());

/* ========================================
   BANNER ANIMATION - Seamless Loop
   ======================================== */
const BannerAnimation = {
    init() {
        const bannerContent = document.querySelector('.banner-content');
        
        if (!bannerContent) return;

        // Clone items within the same container for seamless loop
        const items = bannerContent.querySelectorAll('.banner-item');
        items.forEach(item => {
            const clone = item.cloneNode(true);
            bannerContent.appendChild(clone);
        });
    }
};

document.addEventListener('DOMContentLoaded', () => BannerAnimation.init());

/* ========================================
   TESTIMONIAL SLIDER (BASIC)
   ======================================== */
const TestimonialSlider = {
    init() {
        this.slider = document.querySelector('.testimonial-slider');
        this.slides = document.querySelectorAll('.testimonial-item');
        
        if (!this.slider || this.slides.length <= 1) return;

        this.currentIndex = 0;
        this.showSlide(0);
        
        // Auto-advance every 5 seconds
        setInterval(() => this.nextSlide(), 5000);
    },

    showSlide(index) {
        this.slides.forEach((slide, i) => {
            slide.style.display = i === index ? 'block' : 'none';
            slide.style.opacity = i === index ? '1' : '0';
        });
    },

    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.showSlide(this.currentIndex);
    }
};

document.addEventListener('DOMContentLoaded', () => TestimonialSlider.init());

/* ========================================
   PROJECT FILTER (IF NEEDED)
   ======================================== */
const ProjectFilter = {
    init() {
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.projects = document.querySelectorAll('.project-card');
        
        if (this.filterBtns.length === 0) return;

        this.bindEvents();
    },

    bindEvents() {
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => this.filter(btn));
        });
    },

    filter(btn) {
        const category = btn.dataset.filter;

        // Update active button
        this.filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Filter projects
        this.projects.forEach(project => {
            const projectCategory = project.dataset.category;
            
            if (category === 'all' || projectCategory === category) {
                project.style.display = 'block';
                setTimeout(() => {
                    project.style.opacity = '1';
                    project.style.transform = 'scale(1)';
                }, 10);
            } else {
                project.style.opacity = '0';
                project.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    project.style.display = 'none';
                }, 300);
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => ProjectFilter.init());

/* ========================================
   CURSOR EFFECTS (OPTIONAL ENHANCEMENT)
   ======================================== */
const CursorEffects = {
    init() {
        // Only on desktop
        if (window.innerWidth < 1024) return;

        this.cursor = document.createElement('div');
        this.cursor.className = 'custom-cursor';
        this.cursor.innerHTML = '<div class="cursor-dot"></div>';
        document.body.appendChild(this.cursor);

        this.addStyles();
        this.bindEvents();
    },

    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .custom-cursor {
                position: fixed;
                pointer-events: none;
                z-index: 9999;
                mix-blend-mode: difference;
            }
            .cursor-dot {
                width: 20px;
                height: 20px;
                background: white;
                border-radius: 50%;
                transform: translate(-50%, -50%);
                transition: transform 0.15s ease, width 0.15s ease, height 0.15s ease;
            }
            .custom-cursor.hover .cursor-dot {
                width: 50px;
                height: 50px;
            }
        `;
        document.head.appendChild(style);
    },

    bindEvents() {
        document.addEventListener('mousemove', (e) => {
            this.cursor.style.left = e.clientX + 'px';
            this.cursor.style.top = e.clientY + 'px';
        });

        // Hover effect on links and buttons
        const interactives = document.querySelectorAll('a, button, .service-card, .project-card');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => this.cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => this.cursor.classList.remove('hover'));
        });
    }
};

// Uncomment to enable custom cursor
// document.addEventListener('DOMContentLoaded', () => CursorEffects.init());

/* ========================================
   SCROLL PROGRESS INDICATOR
   ======================================== */
const ScrollProgress = {
    init() {
        // Create progress bar
        this.progressBar = document.createElement('div');
        this.progressBar.className = 'scroll-progress';
        this.progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, #E07B54, #2A7B9B);
            z-index: 9999;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(this.progressBar);

        window.addEventListener('scroll', () => this.updateProgress());
    },

    updateProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        this.progressBar.style.width = scrollPercent + '%';
    }
};

document.addEventListener('DOMContentLoaded', () => ScrollProgress.init());

/* ========================================
   TYPING EFFECT FOR HERO
   ======================================== */
const TypingEffect = {
    init() {
        const element = document.querySelector('.typing-effect');
        if (!element) return;

        const text = element.textContent;
        element.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };

        // Start typing when element is in view
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                typeWriter();
                observer.disconnect();
            }
        });

        observer.observe(element);
    }
};

document.addEventListener('DOMContentLoaded', () => TypingEffect.init());
