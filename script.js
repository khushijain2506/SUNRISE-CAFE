/* ============================================
   SUNRISE CAFE — SCRIPT.JS
   Antigravity Physics, Particles, Scroll FX
   ============================================ */

(function () {
    'use strict';

    // ===== PARTICLE SYSTEM =====
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouseX = 0, mouseY = 0;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.4 + 0.1;
            this.hue = Math.random() > 0.7 ? 30 : 0; // orange or red tones
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            // Slight attraction to mouse
            const dx = mouseX - this.x;
            const dy = mouseY - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 200) {
                this.x += dx * 0.001;
                this.y += dy * 0.001;
            }
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                this.reset();
            }
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 90%, 60%, ${this.opacity})`;
            ctx.fill();
        }
    }

    function initParticles() {
        const count = Math.min(80, Math.floor(window.innerWidth / 15));
        particles = [];
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }
    initParticles();

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(255, 94, 0, ${0.06 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // ===== NAVBAR =====
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    });

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // ===== SCROLL REVEAL =====
    const revealElements = document.querySelectorAll('.reveal-element');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, index * 80);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // ===== COUNTER ANIMATION =====
    const statNumbers = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target);
                animateCounter(el, target);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));

    function animateCounter(el, target) {
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            const current = Math.floor(eased * target);
            el.textContent = current.toLocaleString();
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }

    // ===== MENU CARD TILT =====
    document.querySelectorAll('[data-tilt]').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 12;
            const rotateY = (centerX - x) / 12;
            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ===== CONTACT FORM =====
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('.btn');
        const originalText = btn.textContent;
        btn.textContent = '✅ Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';

        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
            contactForm.reset();
        }, 3000);
    });

    // ===== ANTIGRAVITY PHYSICS ENGINE =====
    const antigravityBtn = document.getElementById('antigravityBtn');
    let antigravityActive = false;
    let physicsElements = [];
    let animationFrameId = null;

    class PhysicsBody {
        constructor(element) {
            this.el = element;
            this.rect = element.getBoundingClientRect();
            this.x = 0;
            this.y = 0;
            this.vx = (Math.random() - 0.5) * 8;
            this.vy = (Math.random() - 0.5) * 8 - 5;
            this.rotation = 0;
            this.angularVelocity = (Math.random() - 0.5) * 6;
            this.gravity = 0.25;
            this.friction = 0.98;
            this.bounce = 0.6;
            this.isDragging = false;
            this.dragOffsetX = 0;
            this.dragOffsetY = 0;

            this.el.addEventListener('mousedown', (e) => this.startDrag(e));
            this.el.addEventListener('touchstart', (e) => this.startDrag(e), { passive: false });
        }

        startDrag(e) {
            e.preventDefault();
            this.isDragging = true;
            const pos = e.touches ? e.touches[0] : e;
            this.dragOffsetX = pos.clientX - this.rect.left - this.x;
            this.dragOffsetY = pos.clientY - this.rect.top - this.y;
            this.vx = 0;
            this.vy = 0;
            this.angularVelocity = 0;
        }

        update() {
            if (this.isDragging) return;

            this.vy += this.gravity;
            this.vx *= this.friction;
            this.vy *= this.friction;
            this.x += this.vx;
            this.y += this.vy;
            this.rotation += this.angularVelocity;
            this.angularVelocity *= 0.98;

            // Boundary collisions
            const maxX = window.innerWidth - this.rect.width;
            const maxY = window.innerHeight - this.rect.top - this.rect.height;

            if (this.y > maxY) {
                this.y = maxY;
                this.vy *= -this.bounce;
                this.angularVelocity *= 0.7;
                if (Math.abs(this.vy) < 1) this.vy = 0;
            }

            if (this.x + this.rect.left < 0) {
                this.x = -this.rect.left;
                this.vx *= -this.bounce;
            }

            if (this.x + this.rect.left + this.rect.width > window.innerWidth) {
                this.x = window.innerWidth - this.rect.left - this.rect.width;
                this.vx *= -this.bounce;
            }

            this.el.style.transform = `translate(${this.x}px, ${this.y}px) rotate(${this.rotation}deg)`;
        }
    }

    function activateAntigravity() {
        antigravityActive = true;
        document.body.classList.add('antigravity-active');
        antigravityBtn.textContent = '🔄 RESTORE';
        antigravityBtn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';

        // Gather elements to apply physics to
        const selectors = [
            '.hero-title .line1',
            '.hero-title .line2',
            '.hero-tag',
            '.hero-desc',
            '.hero-buttons',
            '.menu-card',
            '.feature-card',
            '.testimonial-card',
            '.section-tag',
            '.section-title',
            '.floating-cup',
            '.contact-item',
            '.about-lead',
            '.stat-item'
        ];

        const elements = [];
        selectors.forEach(sel => {
            document.querySelectorAll(sel).forEach(el => {
                elements.push(el);
            });
        });

        physicsElements = elements.map(el => {
            el.classList.add('antigravity-element');
            return new PhysicsBody(el);
        });

        // Mouse / touch drag handling
        const onMove = (e) => {
            const pos = e.touches ? e.touches[0] : e;
            physicsElements.forEach(body => {
                if (body.isDragging) {
                    const newX = pos.clientX - body.rect.left - body.dragOffsetX;
                    const newY = pos.clientY - body.rect.top - body.dragOffsetY;
                    body.vx = (newX - body.x) * 0.3;
                    body.vy = (newY - body.y) * 0.3;
                    body.x = newX;
                    body.y = newY;
                    body.el.style.transform = `translate(${body.x}px, ${body.y}px) rotate(${body.rotation}deg)`;
                }
            });
        };

        const onUp = () => {
            physicsElements.forEach(body => {
                body.isDragging = false;
            });
        };

        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
        document.addEventListener('touchmove', onMove, { passive: false });
        document.addEventListener('touchend', onUp);

        // Store cleanup references
        window._antigravityCleanup = { onMove, onUp };

        // Start physics loop
        function physicsLoop() {
            physicsElements.forEach(body => body.update());
            animationFrameId = requestAnimationFrame(physicsLoop);
        }
        physicsLoop();
    }

    function deactivateAntigravity() {
        antigravityActive = false;
        document.body.classList.remove('antigravity-active');
        antigravityBtn.textContent = '🚀 ANTIGRAVITY';
        antigravityBtn.style.background = '';

        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }

        // Clean up event listeners
        if (window._antigravityCleanup) {
            document.removeEventListener('mousemove', window._antigravityCleanup.onMove);
            document.removeEventListener('mouseup', window._antigravityCleanup.onUp);
            document.removeEventListener('touchmove', window._antigravityCleanup.onMove);
            document.removeEventListener('touchend', window._antigravityCleanup.onUp);
        }

        // Reset all elements
        physicsElements.forEach(body => {
            body.el.classList.remove('antigravity-element');
            body.el.style.transform = '';
        });

        physicsElements = [];
    }

    antigravityBtn.addEventListener('click', () => {
        if (antigravityActive) {
            deactivateAntigravity();
        } else {
            activateAntigravity();
        }
    });

    // ===== SMOOTH PARALLAX ON SCROLL =====
    const heroContent = document.querySelector('.hero-content');
    const heroBgGlow = document.querySelector('.hero-bg-glow');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        if (scrollY < window.innerHeight) {
            const speed = scrollY * 0.3;
            if (heroContent) { heroContent.style.transform = `translateY(${speed}px)`; }
            if (heroBgGlow) { heroBgGlow.style.transform = `translate(-50%, calc(-50% + ${speed * 0.5}px)) scale(${1 + scrollY * 0.0005})`; }
        }
    });

    // ===== ACTIVE NAV LINK HIGHLIGHT =====
    const sections = document.querySelectorAll('.section, .hero');
    const navAnchors = document.querySelectorAll('.nav-links a');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navAnchors.forEach(a => {
                    a.style.color = '';
                    if (a.getAttribute('href') === '#' + id) {
                        a.style.color = '#ff5e00';
                    }
                });
            }
        });
    }, { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' });

    sections.forEach(sec => sectionObserver.observe(sec));

})();
