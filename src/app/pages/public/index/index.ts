import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-index',
  imports: [],
  templateUrl: './index.html',
  styleUrl: './index.css',
})
export class Index implements AfterViewInit {

  ngAfterViewInit(): void {
    this.initWebsite();
  }

  initWebsite(): void {

    /* ── Sticky Navbar ─────────────────────── */
    const navbar = document.getElementById('mainNav') as HTMLElement | null;

    window.addEventListener('scroll', () => {
      if (!navbar) return;

      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    /* ── Mobile Menu Toggle ────────────────── */
    const menuToggle = document.getElementById('menuToggle') as HTMLElement | null;
    const navLinks = document.getElementById('navLinks') as HTMLElement | null;

    if (menuToggle && navLinks) {

      menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');

        const icon = menuToggle.querySelector('i') as HTMLElement | null;

        if (icon) {
          icon.classList.toggle('bi-list');
          icon.classList.toggle('bi-x-lg');
        }
      });

      navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          navLinks.classList.remove('active');

          const icon = menuToggle.querySelector('i') as HTMLElement | null;

          if (icon) {
            icon.classList.add('bi-list');
            icon.classList.remove('bi-x-lg');
          }
        });
      });
    }

    /* ── Smooth Scroll ─────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {

  anchor.addEventListener('click', (e: Event) => {

    const link = e.currentTarget as HTMLAnchorElement;

    const href = link.getAttribute('href');
    if (!href) return;

    const target = document.querySelector(href) as HTMLElement | null;

    if (target && navbar) {
      e.preventDefault();

      const offset = navbar.offsetHeight + 10;

      const top =
        target.getBoundingClientRect().top +
        window.pageYOffset -
        offset;

      window.scrollTo({
        top: top,
        behavior: 'smooth'
      });
    }

  });

});

    /* ── Scroll Buttons ────────────────────── */
document.querySelectorAll('.scroll-btn').forEach((btn) => {

  btn.addEventListener('click', (event: Event) => {

    const button = event.currentTarget as HTMLElement;

    const targetId = button.getAttribute('data-scroll');
    const dir = parseInt(button.getAttribute('data-dir') || '1');

    if (!targetId) return;

    const container = document.getElementById(targetId) as HTMLElement | null;

    if (container) {
      container.scrollBy({
        left: 340 * dir,
        behavior: 'smooth'
      });
    }

  });

});

    /* ── Counter Animation ─────────────────── */
    const animateCounters = (): void => {

      document.querySelectorAll('.stat-number[data-target]').forEach((item) => {

        const counter = item as HTMLElement;

        if (counter.dataset['animated']) return;
        counter.dataset['animated'] = 'true';

        const target = parseInt(counter.getAttribute('data-target') || '0');

        let current = 0;
        const duration = 2000;
        const step = target / (duration / 16);

        const timer = window.setInterval(() => {

          current += step;

          if (current >= target) {
            counter.textContent = target.toLocaleString() + '+';
            clearInterval(timer);
          } else {
            counter.textContent = Math.floor(current).toLocaleString() + '+';
          }

        }, 16);

      });

    };

    /* ── Counter Observer ──────────────────── */
    const whySection = document.querySelector('.why-section') as HTMLElement | null;

    if (whySection) {

      const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {
            animateCounters();
            obs.unobserve(entry.target);
          }

        });

      }, { threshold: 0.3 });

      observer.observe(whySection);
    }

    /* ── Reveal Animation ──────────────────── */
    const revealItems = document.querySelectorAll(
      '.section-title, .product-card, .fd-card, .stat-card, .testimonial-card, .video-thumbnail, .video-text'
    );

    const revealObserver = new IntersectionObserver((entries, obs) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          const el = entry.target as HTMLElement;

          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';

          obs.unobserve(el);
        }

      });

    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealItems.forEach((item) => {

      const el = item as HTMLElement;

      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'all 0.6s ease';

      revealObserver.observe(el);

    });

    /* ── Form Submit ───────────────────────── */
    const tripForm = document.getElementById('tripForm') as HTMLFormElement | null;

    if (tripForm) {

      tripForm.addEventListener('submit', (e) => {

        e.preventDefault();

        const btn = tripForm.querySelector('.form-submit-btn') as HTMLButtonElement | null;

        if (!btn) return;

        const originalText = btn.innerHTML;

        btn.innerHTML = `<i class="bi bi-check-circle-fill"></i> Request Sent!`;
        btn.style.background = '#10B981';
        btn.style.boxShadow = '0 4px 20px rgba(16,185,129,.3)';

        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.style.background = '';
          btn.style.boxShadow = '';
          tripForm.reset();
        }, 3000);

      });

    }

    /* ── Hero Parallax ─────────────────────── */
    window.addEventListener('scroll', () => {

      const hero = document.querySelector('.hero-section') as HTMLElement | null;

      if (!hero) return;

      const scrolled = window.pageYOffset;

      if (scrolled < hero.offsetHeight) {
        hero.style.backgroundPositionY = `${scrolled * 0.4}px`;
      }

    });

    /* ── Footer Year ───────────────────────── */
    const yearEl = document.querySelector('.footer-year') as HTMLElement | null;

    if (yearEl) {
      yearEl.textContent = new Date().getFullYear().toString();
    }

    console.log('✦ Himalayan Yatra Loaded Successfully');
  }

  
  
  }

