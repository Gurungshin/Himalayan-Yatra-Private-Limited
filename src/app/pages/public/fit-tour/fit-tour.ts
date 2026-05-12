import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-fit-tour',
  imports: [],
  templateUrl: './fit-tour.html',
  styleUrl: './fit-tour.css',
})
export class FitTour implements AfterViewInit {
ngAfterViewInit(): void {

    // Navbar scroll
    const nav = document.getElementById('mainNav');
    window.addEventListener('scroll', () => {
      nav?.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Quick Filter Tags
   const qfTags = document.querySelectorAll('.qf-tag');
const cards = document.querySelectorAll<HTMLElement>('.tour-card');

qfTags.forEach(tag => {
  tag.addEventListener('click', (event) => {

    // remove active
    qfTags.forEach(t => t.classList.remove('active'));

    const target = event.currentTarget as HTMLElement;
    target.classList.add('active');

    const filter = target.dataset['filter'] || '';
    let visibleCount = 0;

    cards.forEach(card => {
      const theme = card.dataset['theme'] || '';

      if (filter === 'all' || theme.includes(filter)) {
        card.style.display = '';
        card.style.animation = 'fadeInUp 0.4s ease forwards';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    const resultEl = document.querySelector('.results-num');
    if (resultEl) resultEl.textContent = visibleCount.toString();
  });
});

    // View Toggle
    const viewBtns = document.querySelectorAll('.view-btn');
    const cardsList = document.getElementById('tourCardsList');

    viewBtns.forEach(btn => {
  btn.addEventListener('click', (event) => {
    viewBtns.forEach(b => b.classList.remove('active'));

    const target = event.currentTarget as HTMLElement;
    target.classList.add('active');

    const view = target.dataset['view'];

    if (view === 'grid') {
      cardsList?.classList.add('grid-view');
    } else {
      cardsList?.classList.remove('grid-view');
    }
  });
});

   document.querySelectorAll('.tc-wishlist').forEach(btn => {
  btn.addEventListener('click', (event) => {

    const target = event.currentTarget as HTMLElement;
    target.classList.toggle('liked');

    const icon = target.querySelector('i') as HTMLElement;

    if (icon) {
      icon.className = target.classList.contains('liked')
        ? 'fas fa-heart'
        : 'far fa-heart';
    }
  });
});

    // Mobile Filter Toggle
    const mobileFilterBtn = document.getElementById('mobileFilterBtn');
    const sidebar = document.getElementById('sidebarFilters');
    const overlay = document.getElementById('mobileFilterOverlay');

    mobileFilterBtn?.addEventListener('click', () => {
      sidebar?.classList.toggle('show');
      overlay?.classList.toggle('show');
    });

    overlay?.addEventListener('click', () => {
      sidebar?.classList.remove('show');
      overlay?.classList.remove('show');
    });

    // Sort functionality
    const sortSelect = document.getElementById('sortBy') as HTMLSelectElement;

    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        const cardsArr = Array.from(cards);
        const container = document.getElementById('tourCardsList');

        cardsArr.sort((a: any, b: any) => {
          switch (sortSelect.value) {
            case 'price-low':
              return +a.dataset.price - +b.dataset.price;
            case 'price-high':
              return +b.dataset.price - +a.dataset.price;
            case 'duration-short':
              return +a.dataset.duration - +b.dataset.duration;
            case 'duration-long':
              return +b.dataset.duration - +a.dataset.duration;
            default:
              return 0;
          }
        });

        cardsArr.forEach(card => {
          container?.appendChild(card);
          (card as HTMLElement).style.animation = 'fadeInUp 0.4s ease forwards';
        });
      });
    }

    // Scroll animation
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.tour-card, .expert-cta-card').forEach(el => {
      const element = el as HTMLElement;
      element.style.opacity = '0';
      element.style.transform = 'translateY(20px)';
      element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(element);
    });

    // Add animation keyframe
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeInUp {
        from { opacity:0; transform:translateY(20px) }
        to { opacity:1; transform:translateY(0) }
      }`;
    document.head.appendChild(style);
  }
}
