/* =============================================
   HIMALAYAN YATRA — FD Details Page JS
   ============================================= */

document.addEventListener('DOMContentLoaded', function() {

  // ===== NAVBAR SCROLL =====
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', function() {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ===== GALLERY =====
  const thumbs = document.querySelectorAll('.gallery-thumbs .thumb');
  const mainImg = document.getElementById('mainGalleryImg');
  const currentImgEl = document.getElementById('currentImg');
  thumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', function() {
      thumbs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      mainImg.style.opacity = '0.5';
      setTimeout(() => { mainImg.src = this.dataset.full; mainImg.style.opacity = '1'; }, 200);
      if(currentImgEl) currentImgEl.textContent = index + 1;
    });
  });

  // Gallery like
  const likeBtn = document.querySelector('.gallery-share-btn[title="Save"]');
  if(likeBtn) {
    likeBtn.addEventListener('click', function() {
      this.classList.toggle('liked');
      this.querySelector('i').className = this.classList.contains('liked') ? 'fas fa-heart' : 'far fa-heart';
    });
  }

  // ===== READ MORE =====
  const readMoreBtn = document.getElementById('readMoreBtn');
  const readMoreContent = document.getElementById('readMoreContent');
  if(readMoreBtn && readMoreContent) {
    readMoreBtn.addEventListener('click', function() {
      readMoreContent.classList.toggle('show');
      readMoreBtn.classList.toggle('open');
      readMoreBtn.querySelector('span').textContent = readMoreContent.classList.contains('show') ? 'Read less' : 'Read more';
    });
  }

  // ===== ITINERARY ACCORDION =====
  window.toggleDay = function(header) {
    header.closest('.itinerary-day').classList.toggle('active');
  };
  const firstDay = document.querySelector('.itinerary-day[data-day="1"]');
  if(firstDay) firstDay.classList.add('active');

  const expandAllBtn = document.getElementById('expandAllBtn');
  if(expandAllBtn) {
    expandAllBtn.addEventListener('click', function() {
      const days = document.querySelectorAll('.itinerary-day');
      const allOpen = [...days].every(d => d.classList.contains('active'));
      days.forEach(d => allOpen ? d.classList.remove('active') : d.classList.add('active'));
      this.innerHTML = '<i class="fas fa-' + (allOpen ? 'expand-alt' : 'compress-alt') + '"></i> ' + (allOpen ? 'Expand All' : 'Collapse All');
    });
  }

  // ===== DEPARTURE DATE FILTERS =====
  const depFilters = document.querySelectorAll('.dep-filter');
  const depCards = document.querySelectorAll('.departure-card');
  depFilters.forEach(filter => {
    filter.addEventListener('click', function() {
      depFilters.forEach(f => f.classList.remove('active'));
      this.classList.add('active');
      const val = this.dataset.filter;
      depCards.forEach(card => {
        if(val === 'all' || card.dataset.month === val) {
          card.style.display = '';
          card.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ===== ANCHOR NAV =====
  const anchorLinks = document.querySelectorAll('.anchor-link');
  const sections = [];
  anchorLinks.forEach(link => {
    const target = document.querySelector(link.getAttribute('href'));
    if(target) sections.push({ link, target });
  });
  function updateActiveAnchor() {
    let current = sections[0];
    sections.forEach(s => { if(s.target.getBoundingClientRect().top <= 160) current = s; });
    anchorLinks.forEach(l => l.classList.remove('active'));
    if(current) current.link.classList.add('active');
  }
  window.addEventListener('scroll', updateActiveAnchor);
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ===== SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if(href === '#') return;
      const target = document.querySelector(href);
      if(target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  // ===== SCROLL ANIMATIONS =====
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.highlight-card, .inclusion-card, .similar-tour-card, .itinerary-day, .departure-card, .recog-logo').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.04}s, transform 0.6s ease ${i * 0.04}s`;
    observer.observe(el);
  });

  // fadeInUp animation
  const style = document.createElement('style');
  style.textContent = '@keyframes fadeInUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }';
  document.head.appendChild(style);
});
