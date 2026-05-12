/* =============================================
   HIMALAYAN YATRA — Main JavaScript
   assets/js/main.js
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

    /* ── Sticky Navbar ─────────────────────── */
    const navbar = document.getElementById('mainNav');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ── Mobile Menu Toggle ────────────────── */
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    if (menuToggle) {
        menuToggle.addEventListener('click', function () {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.toggle('bi-list');
            icon.classList.toggle('bi-x-lg');
        });
        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.add('bi-list');
                icon.classList.remove('bi-x-lg');
            });
        });
    }

    /* ── Smooth Scroll for Anchor Links ────── */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = navbar.offsetHeight + 10;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        });
    });

    /* ── Scroll Button Controls ────────────── */
    document.querySelectorAll('.scroll-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const targetId = this.getAttribute('data-scroll');
            const direction = parseInt(this.getAttribute('data-dir'));
            const container = document.getElementById(targetId);
            if (container) {
                const scrollAmount = 340 * direction;
                container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        });
    });

    /* ── Counter Animation ─────────────────── */
    function animateCounters() {
        document.querySelectorAll('.stat-number[data-target]').forEach(function (counter) {
            if (counter.dataset.animated) return;
            counter.dataset.animated = 'true';

            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const timer = setInterval(function () {
                current += step;
                if (current >= target) {
                    counter.textContent = target.toLocaleString() + '+';
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current).toLocaleString() + '+';
                }
            }, 16);
        });
    }

    /* ── Intersection Observer for Counters ── */
    const whySection = document.querySelector('.why-section');
    if (whySection) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        observer.observe(whySection);
    }

    /* ── Scroll Reveal Animation ───────────── */
    const revealElements = document.querySelectorAll(
        '.section-title, .product-card, .fd-card, .stat-card, .testimonial-card, .video-thumbnail, .video-text'
    );
    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(function (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });

    /* ── Form Submission ───────────────────── */
    const tripForm = document.getElementById('tripForm');
    if (tripForm) {
        tripForm.addEventListener('submit', function (e) {
            e.preventDefault();
            // Show success message (replace with actual API call)
            const btn = tripForm.querySelector('.form-submit-btn');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="bi bi-check-circle-fill"></i> Request Sent!';
            btn.style.background = '#10B981';
            btn.style.boxShadow = '0 4px 20px rgba(16, 185, 129, 0.3)';

            setTimeout(function () {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.style.boxShadow = '';
                tripForm.reset();
            }, 3000);
        });
    }

    /* ── Parallax Effect on Hero ────────────── */
    window.addEventListener('scroll', function () {
        const hero = document.querySelector('.hero-section');
        if (hero) {
            const scrolled = window.pageYOffset;
            if (scrolled < hero.offsetHeight) {
                hero.style.backgroundPositionY = (scrolled * 0.4) + 'px';
            }
        }
    });

    /* ── Year in Footer ────────────────────── */
    const yearEl = document.querySelector('.footer-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    console.log('✦ Himalayan Yatra — Website Loaded Successfully');
});