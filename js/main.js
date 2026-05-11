// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX - 5 + 'px';
    cursor.style.top = mouseY - 5 + 'px';
});

function animateCursor() {
    followerX += (mouseX - followerX - 25) * 0.08;
    followerY += (mouseY - followerY - 25) * 0.08;
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effects
const hoverElements = document.querySelectorAll('a, button, .project-card, .service-card, .testimonial-card, .dot, .filter-btn');
hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
        cursorFollower.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
        cursorFollower.classList.remove('hover');
    });
});

// Scroll Progress
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    document.querySelector('.scroll-progress').style.width = scrollPercent + '%';
});

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    
    // Animate mobile menu items
    if (mobileMenu.classList.contains('active')) {
        gsap.from('.mobile-nav-link', {
            y: 50,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out'
        });
    }
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Text Scramble Effect for Hero
class TextScramble {
    constructor(el) {
        this.el = el;
        this.chars = '!<>-_\\/[]{}—=+*^?#________';
    }
    setText(newText) {
        const oldText = this.el.innerText;
        const length = Math.max(oldText.length, newText.length);
        const promise = new Promise((resolve) => this.resolve = resolve);
        this.queue = [];
        for (let i = 0; i < length; i++) {
            const from = oldText[i] || '';
            const to = newText[i] || '';
            const start = Math.floor(Math.random() * 40);
            const end = start + Math.floor(Math.random() * 40);
            this.queue.push({ from, start, end });
        }
        cancelAnimationFrame(this.frame);
        this.frame = 0;
        this.update();
        return promise;
    }
    update() {
        let output = '';
        let complete = 0;
        for (let i = 0, n = this.queue.length; i < n; i++) {
            let { from, start, end, char } = this.queue[i];
            if (this.frame >= end) {
                complete++;
                output += to;
            } else if (this.frame >= start) {
                if (!char || Math.random() < 0.28) {
                    char = this.randomChar();
                    this.queue[i].char = char;
                }
                output += `<span class="dud">${char}</span>`;
            } else {
                output += from;
            }
        }
        this.el.innerHTML = output;
        if (complete === this.queue.length) {
            this.resolve();
        } else {
            this.frame++;
            requestAnimationFrame(() => this.update());
        }
    }
    randomChar() {
        return this.chars[Math.floor(Math.random() * this.chars.length)];
    }
}

// Hero Animations
function initHeroAnimations() {
    const tl = gsap.timeline();

    // Hero badge animation
    tl.to('.hero-badge', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
    })
    // Greeting animation
    .to('.hero-greeting', {
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.4')
    // Title lines with stagger
    .to('.title-line', {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power4.out'
    }, '-=0.4')
    // Subtitle
    .to('.hero-subtitle', {
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.6')
    // CTA buttons
    .to('.hero-cta', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.4')
    // Scroll indicator
    .to('.scroll-indicator', {
        opacity: 0.6,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.3');

    // Parallax for hero shapes
    gsap.to('.hero-shape', {
        y: (i) => (i + 1) * 80,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5
        }
    });

    // Hero rings rotation
    gsap.to('.hero-ring', {
        rotation: 360,
        duration: 30,
        repeat: -1,
        ease: 'none'
    });

    // Particles animation
    gsap.to('.particle', {
        y: '-120vh',
        rotation: 720,
        duration: 'random(10, 20)',
        repeat: -1,
        ease: 'none',
        stagger: {
            each: 0.5,
            from: 'random'
        }
    });
}

// Section Titles Animation
function initSectionAnimations() {
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const title = section.querySelector('.section-title');
        const subtitle = section.querySelector('.section-subtitle');

        if (title) {
            gsap.from(title, {
                y: 60,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            });
        }

        if (subtitle) {
            gsap.from(subtitle, {
                y: 40,
                opacity: 0,
                duration: 0.8,
                delay: 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            });
        }
    });
}

// About Section Animations
function initAboutAnimations() {
    gsap.from('.about-image', {
        x: -100,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.about',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        }
    });

    gsap.from('.about-content', {
        x: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.about',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        }
    });

    // Floating badges continuous animation
    gsap.to('.floating-badge', {
        y: 'random(-15, 15)',
        rotation: 'random(-3, 3)',
        duration: 'random(4, 6)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: {
            each: 0.5
        }
    });

    // Image border pulse
    gsap.to('.image-border', {
        scale: 1.05,
        opacity: 0.5,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    // Skills staggered animation
    gsap.from('.skill-tag', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.about-skills',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        }
    });
}

// Services Section Animations
function initServicesAnimations() {
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach((card, i) => {
        gsap.from(card, {
            y: 80,
            opacity: 0,
            rotation: i % 2 === 0 ? -5 : 5,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    // Hover tilt effect
    serviceCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            gsap.to(card, {
                rotationX: rotateX,
                rotationY: rotateY,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotationX: 0,
                rotationY: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.5)'
            });
        });
    });
}

// Projects Section - Filter + Animations
function initProjectsAnimations() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;

            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter projects with animation
            projectCards.forEach(card => {
                const category = card.dataset.category;

                if (filter === 'all' || category === filter) {
                    gsap.to(card, {
                        display: 'block',
                        opacity: 1,
                        scale: 1,
                        duration: 0.5,
                        ease: 'power3.out'
                    });
                } else {
                    gsap.to(card, {
                        opacity: 0,
                        scale: 0.8,
                        duration: 0.4,
                        ease: 'power3.in',
                        onComplete: () => {
                            card.style.display = 'none';
                        }
                    });
                }
            });
        });
    });

    // Project cards entrance
    projectCards.forEach((card, i) => {
        gsap.from(card, {
            y: 100,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.projects-grid',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    // Parallax effect on project backgrounds
    projectCards.forEach(card => {
        const bg = card.querySelector('.project-bg');
        gsap.to(bg, {
            y: -30,
            ease: 'none',
            scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });
    });
}

// Testimonials Section Animations
function initTestimonialsAnimations() {
    gsap.from('.testimonial-card', {
        y: 60,
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.testimonials-slider',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    });

    // Testimonials slider
    let currentSlide = 0;
    const slides = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    const slider = document.querySelector('.testimonials-slider');
    const totalSlides = slides.length;

    function updateSlider() {
        const slideWidth = slides[0].offsetWidth + 30;
        gsap.to(slider, {
            x: -currentSlide * slideWidth,
            duration: 0.6,
            ease: 'power3.out'
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            currentSlide = i;
            updateSlider();
        });
    });

    // Auto-rotate
    setInterval(() => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    }, 5000);
}

// Contact Section Animations
function initContactAnimations() {
    gsap.from('.contact-info', {
        x: -80,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.contact-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    });

    gsap.from('.contact-form', {
        x: 80,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.contact-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        }
    });

    // Contact shapes parallax
    gsap.to('.contact-shape', {
        y: (i) => (i + 1) * 60,
        rotation: (i) => i * 15,
        ease: 'none',
        scrollTrigger: {
            trigger: '.contact',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
        }
    });
}

// Marquee Animation
function initMarqueeAnimations() {
    gsap.to('.marquee', {
        x: '-50%',
        duration: 30,
        repeat: -1,
        ease: 'none'
    });

    // Hover effect on marquee items
    document.querySelectorAll('.marquee-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            gsap.to(item, {
                scale: 1.1,
                duration: 0.3,
                ease: 'power3.out'
            });
        });
        item.addEventListener('mouseleave', () => {
            gsap.to(item, {
                scale: 1,
                duration: 0.3,
                ease: 'power3.out'
            });
        });
    });
}

// Form validation with animation
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (name && email && message) {
            const btn = contactForm.querySelector('button');
            const originalContent = btn.innerHTML;

            // Success animation
            gsap.to(btn, {
                scale: 1.05,
                duration: 0.2,
                onComplete: () => {
                    gsap.to(btn, {
                        scale: 1,
                        duration: 0.2
                    });
                }
            });

            btn.innerHTML = '<span>✓ Отправлено!</span>';
            btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';

            setTimeout(() => {
                btn.innerHTML = originalContent;
                btn.style.background = '';
                contactForm.reset();
            }, 3000);
        }
    });

    // Input focus animations
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            gsap.to(input, {
                borderColor: '#ff6b35',
                boxShadow: '0 0 25px rgba(255, 107, 53, 0.2)',
                duration: 0.3
            });
        });
        input.addEventListener('blur', () => {
            gsap.to(input, {
                borderColor: 'rgba(255, 255, 255, 0.08)',
                boxShadow: 'none',
                duration: 0.3
            });
        });
    });
}

// Magnetic Button Effect
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.5)'
        });
    });

    // Ripple effect
    btn.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            width: 20px;
            height: 20px;
            background: rgba(255, 255, 255, 0.4);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
            left: ${x}px;
            top: ${y}px;
        `;

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        gsap.to(ripple, {
            width: '300px',
            height: '300px',
            duration: 0.6,
            ease: 'power3.out',
            onComplete: () => ripple.remove()
        });
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            gsap.to(window, {
                duration: 1.2,
                scrollTo: {
                    y: target,
                    offsetY: 80
                },
                ease: 'power3.inOut'
            });
        }
    });
});

// Parallax for all sections
document.querySelectorAll('section').forEach(section => {
    gsap.from(section, {
        y: 30,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            toggleActions: 'play none none reverse'
        }
    });
});

// Additional visual effects

// Floating animation for all floating elements
gsap.to('.floating-badge', {
    y: 'random(-20, 20)',
    rotation: 'random(-5, 5)',
    duration: 'random(4, 7)',
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

// Skill tags hover effect
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', () => {
        gsap.to(tag, {
            scale: 1.1,
            duration: 0.3,
            ease: 'power3.out'
        });
    });
    tag.addEventListener('mouseleave', () => {
        gsap.to(tag, {
            scale: 1,
            duration: 0.3,
            ease: 'power3.out'
        });
    });
});

// Social links animation
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('mouseenter', () => {
        gsap.to(link, {
            y: -8,
            rotation: 5,
            duration: 0.4,
            ease: 'power3.out'
        });
    });
    link.addEventListener('mouseleave', () => {
        gsap.to(link, {
            y: 0,
            rotation: 0,
            duration: 0.4,
            ease: 'power3.out'
        });
    });
});

// Project link rotation
document.querySelectorAll('.project-link').forEach(link => {
    link.addEventListener('mouseenter', () => {
        gsap.to(link, {
            rotation: -45,
            scale: 1.1,
            duration: 0.3
        });
    });
    link.addEventListener('mouseleave', () => {
        gsap.to(link, {
            rotation: 0,
            scale: 1,
            duration: 0.3
        });
    });
});

// Contact links animation
document.querySelectorAll('.contact-link').forEach(link => {
    link.addEventListener('mouseenter', () => {
        gsap.to(link, {
            x: 10,
            duration: 0.3,
            ease: 'power3.out'
        });
    });
    link.addEventListener('mouseleave', () => {
        gsap.to(link, {
            x: 0,
            duration: 0.3
        });
    });
});

// Loader on page load
window.addEventListener('load', () => {
    const body = document.body;
    body.style.opacity = '0';
    body.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        body.style.opacity = '1';
    }, 100);
});

// Console message
console.log('%c Xlorophine Portfolio ', 'font-size: 24px; color: #ff6b35; font-weight: bold; background: #1a1a1a; padding: 10px 20px; border-radius: 8px;');
console.log('%c CEO — Xlorophine ', 'font-size: 14px; color: #ff8c5a;');

// Initialize all animations
document.addEventListener('DOMContentLoaded', () => {
    initHeroAnimations();
    initSectionAnimations();
    initAboutAnimations();
    initServicesAnimations();
    initProjectsAnimations();
    initTestimonialsAnimations();
    initContactAnimations();
    initMarqueeAnimations();
});

// Add WebGL-like particles on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const particles = document.querySelectorAll('.particle');

    particles.forEach((particle, i) => {
        const speed = (i + 1) * 0.5;
        particle.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        cursorFollower.style.transform = 'scale(2)';
        cursorFollower.style.opacity = '0.8';
    }
});

document.addEventListener('keyup', () => {
    cursorFollower.style.transform = 'scale(1)';
    cursorFollower.style.opacity = '0.5';
});