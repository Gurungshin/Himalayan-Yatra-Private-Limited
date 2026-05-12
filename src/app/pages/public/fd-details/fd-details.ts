import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-fd-details',
  imports: [],
  templateUrl: './fd-details.html',
  styleUrl: './fd-details.css',
})
export class FdDetails implements AfterViewInit {
 ngAfterViewInit(): void {

    // ===== NAVBAR SCROLL =====
    const nav = document.getElementById('mainNav');
    window.addEventListener('scroll', () => {
      nav?.classList.toggle('scrolled', window.scrollY > 50);
    });

    // ===== GALLERY THUMBNAILS =====
    const thumbs = document.querySelectorAll<HTMLElement>('.gallery-thumbs .thumb');
    const mainImg = document.getElementById('mainGalleryImg') as HTMLImageElement;
    const currentImgEl = document.getElementById('currentImg');

    thumbs.forEach((thumb, index) => {
      thumb.addEventListener('click', (event) => {

        thumbs.forEach(t => t.classList.remove('active'));

        const target = event.currentTarget as HTMLElement;
        target.classList.add('active');

        mainImg.style.opacity = '0.5';

        setTimeout(() => {
          mainImg.src = target.dataset['full'] || '';
          mainImg.style.opacity = '1';
        }, 200);

        if (currentImgEl) currentImgEl.textContent = (index + 1).toString();
      });
    });

    // ===== LIKE BUTTON =====
    const likeBtn = document.querySelector('.gallery-share-btn[title="Save"]') as HTMLElement;

    likeBtn?.addEventListener('click', (event) => {
      const target = event.currentTarget as HTMLElement;
      target.classList.toggle('liked');

      const icon = target.querySelector('i') as HTMLElement;

      if (icon) {
        icon.className = target.classList.contains('liked')
          ? 'fas fa-heart'
          : 'far fa-heart';
      }
    });

    // ===== READ MORE =====
    const readMoreBtn = document.getElementById('readMoreBtn') as HTMLElement;
    const readMoreContent = document.getElementById('readMoreContent');

    readMoreBtn?.addEventListener('click', () => {
      readMoreContent?.classList.toggle('show');
      readMoreBtn.classList.toggle('open');

      const span = readMoreBtn.querySelector('span');
      if (span) {
        span.textContent = readMoreContent?.classList.contains('show')
          ? 'Read less'
          : 'Read more';
      }
    });

    // ===== ITINERARY =====
    (window as any).toggleDay = (header: HTMLElement) => {
      const day = header.closest('.itinerary-day');
      day?.classList.toggle('active');
    };

    const firstDay = document.querySelector('.itinerary-day[data-day="1"]');
    firstDay?.classList.add('active');

    // Expand / Collapse All
    const expandAllBtn = document.getElementById('expandAllBtn');

    expandAllBtn?.addEventListener('click', (event) => {

      const days = document.querySelectorAll('.itinerary-day');
      const allOpen = Array.from(days).every(d => d.classList.contains('active'));

      days.forEach(d => {
        if (allOpen) d.classList.remove('active');
        else d.classList.add('active');
      });

      const target = event.currentTarget as HTMLElement;

      const icon = allOpen ? 'fas fa-expand-alt' : 'fas fa-compress-alt';
      const text = allOpen ? ' Expand All' : ' Collapse All';

      target.innerHTML = `<i class="${icon}"></i>${text}`;
    });

    // ===== ANCHOR NAVIGATION =====
    const anchorLinks = document.querySelectorAll<HTMLElement>('.anchor-link');
    const sections: { link: HTMLElement; target: HTMLElement }[] = [];

    anchorLinks.forEach(link => {
      const target = document.querySelector(link.getAttribute('href') || '') as HTMLElement;
      if (target) sections.push({ link, target });
    });

    const updateActiveAnchor = () => {
      let current = sections[0];

      sections.forEach(s => {
        if (s.target.getBoundingClientRect().top <= 160) {
          current = s;
        }
      });

      anchorLinks.forEach(l => l.classList.remove('active'));
      current?.link.classList.add('active');
    };

    window.addEventListener('scroll', updateActiveAnchor);

    // Smooth scroll
    anchorLinks.forEach(link => {
      link.addEventListener('click', (event) => {
        event.preventDefault();

        const targetEl = document.querySelector(link.getAttribute('href') || '');
        targetEl?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // ===== GLOBAL SMOOTH SCROLL =====
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (event) => {
        const href = link.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href || '');
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // ===== SCROLL ANIMATION =====
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    const animateElements = document.querySelectorAll<HTMLElement>(
      '.highlight-card, .inclusion-card, .acc-card, .similar-tour-card, .itinerary-day, .recog-logo'
    );

    animateElements.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = `opacity 0.6s ease ${i * 0.05}s, transform 0.6s ease ${i * 0.05}s`;
      observer.observe(el);
    });
  }
}
