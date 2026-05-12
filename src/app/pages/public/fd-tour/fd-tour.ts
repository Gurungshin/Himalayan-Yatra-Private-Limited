import { Component , AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-fd-tour',
  imports: [],
  templateUrl: './fd-tour.html',
  styleUrl: './fd-tour.css',
})
export class FdTour implements AfterViewInit {
ngAfterViewInit(): void {
    this.initFdTour();
  }

  initFdTour(): void {

    /* Navbar Scroll */
    const nav = document.getElementById('mainNav') as HTMLElement | null;

    window.addEventListener('scroll', () => {
      if (nav) {
        nav.classList.toggle('scrolled', window.scrollY > 50);
      }
    });

    /* Month Filter Tags */
    const mfTags = document.querySelectorAll('.mf-tag');
    const fdCards = document.querySelectorAll('.fd-card');

    mfTags.forEach((tag) => {
      tag.addEventListener('click', (event: Event) => {

        const currentTag = event.currentTarget as HTMLElement;

        mfTags.forEach((t) => {
          (t as HTMLElement).classList.remove('active');
        });

        currentTag.classList.add('active');

        const val = currentTag.dataset['filter'] || 'all';

        fdCards.forEach((card) => {

          const item = card as HTMLElement;
          const months = item.dataset['month'] || '';

          if (val === 'all' || months.includes(val)) {
            item.style.display = '';
            item.style.animation = 'fadeInUp 0.4s ease forwards';
          } else {
            item.style.display = 'none';
          }

        });

      });
    });

    /* View Toggle */
    const viewBtns = document.querySelectorAll('.view-btn');
    const cardsList = document.getElementById('fdCardsList') as HTMLElement | null;

    viewBtns.forEach((btn) => {
      btn.addEventListener('click', (event: Event) => {

        const currentBtn = event.currentTarget as HTMLElement;

        viewBtns.forEach((b) => {
          (b as HTMLElement).classList.remove('active');
        });

        currentBtn.classList.add('active');

        if (cardsList) {
          if (currentBtn.dataset['view'] === 'grid') {
            cardsList.classList.add('grid-view');
          } else {
            cardsList.classList.remove('grid-view');
          }
        }

      });
    });

    /* Mobile Filter Toggle */
    const filterBtn = document.getElementById('mobileFilterBtn') as HTMLElement | null;
    const sidebar = document.getElementById('sidebarFilters') as HTMLElement | null;
    const overlay = document.getElementById('mobileFilterOverlay') as HTMLElement | null;

    if (filterBtn && sidebar && overlay) {

      filterBtn.addEventListener('click', () => {
        sidebar.classList.add('show');
        overlay.classList.add('show');
      });

      overlay.addEventListener('click', () => {
        sidebar.classList.remove('show');
        overlay.classList.remove('show');
      });
    }

    /* Wishlist Toggle */
    document.querySelectorAll('.fdc-wishlist').forEach((btn) => {

      btn.addEventListener('click', (event: Event) => {

        const currentBtn = event.currentTarget as HTMLElement;
        const icon = currentBtn.querySelector('i') as HTMLElement | null;

        if (icon) {
          icon.classList.toggle('far');
          icon.classList.toggle('fas');
          icon.classList.toggle('text-danger');
        }

      });

    });

    /* Scroll Reveal */
    const observer = new IntersectionObserver((entries, obs) => {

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

    document.querySelectorAll('.fd-card, .recog-logo').forEach((el, i) => {

      const item = el as HTMLElement;

      item.style.opacity = '0';
      item.style.transform = 'translateY(20px)';
      item.style.transition =
        `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;

      observer.observe(item);

    });

    /* Animation Style */
    const style = document.createElement('style');

    style.textContent = `
      @keyframes fadeInUp {
        from {
          opacity:0;
          transform:translateY(20px);
        }
        to {
          opacity:1;
          transform:translateY(0);
        }
      }
    `;

    document.head.appendChild(style);

  }

}
