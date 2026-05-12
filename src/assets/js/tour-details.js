/* =============================================
   HIMALAYAN YATRA — Tour Details Page JS
   ============================================= */

document.addEventListener('DOMContentLoaded', function() {

  // ===== NAVBAR SCROLL =====
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', function() {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ===== GALLERY THUMBNAILS =====
  const thumbs = document.querySelectorAll('.gallery-thumbs .thumb');
  const mainImg = document.getElementById('mainGalleryImg');
  const currentImgEl = document.getElementById('currentImg');

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', function() {
      thumbs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      mainImg.src = this.dataset.full;
      if(currentImgEl) currentImgEl.textContent = index + 1;
    });
  });

  // ===== READ MORE TOGGLE =====
  const readMoreBtn = document.getElementById('readMoreBtn');
  const readMoreContent = document.getElementById('readMoreContent');
  if(readMoreBtn && readMoreContent) {
    readMoreBtn.addEventListener('click', function() {
      readMoreContent.classList.toggle('show');
      readMoreBtn.classList.toggle('open');
      const span = readMoreBtn.querySelector('span');
      span.textContent = readMoreContent.classList.contains('show') ? 'Read less' : 'Read more';
    });
  }

  // ===== ITINERARY ACCORDION =====
  window.toggleDay = function(header) {
    const day = header.closest('.itinerary-day');
    const wasActive = day.classList.contains('active');
    // Don't close others — allow multiple open
    day.classList.toggle('active');
  };

  // Open Day 1 by default
  const firstDay = document.querySelector('.itinerary-day[data-day="1"]');
  if(firstDay) firstDay.classList.add('active');

  // Expand/Collapse All
  const expandAllBtn = document.getElementById('expandAllBtn');
  if(expandAllBtn) {
    expandAllBtn.addEventListener('click', function() {
      const days = document.querySelectorAll('.itinerary-day');
      const allOpen = [...days].every(d => d.classList.contains('active'));
      days.forEach(d => {
        if(allOpen) d.classList.remove('active');
        else d.classList.add('active');
      });
      const icon = this.querySelector('i');
      const text = allOpen ? ' Expand All' : ' Collapse All';
      icon.className = allOpen ? 'fas fa-expand-alt' : 'fas fa-compress-alt';
      this.innerHTML = '<i class="' + icon.className + '"></i>' + text;
    });
  }

  // ===== ANCHOR NAVIGATION =====
  const anchorLinks = document.querySelectorAll('.anchor-link');
  const sections = [];

  anchorLinks.forEach(link => {
    const target = document.querySelector(link.getAttribute('href'));
    if(target) sections.push({ link, target });
  });

  function updateActiveAnchor() {
    let current = sections[0];
    sections.forEach(s => {
      if(s.target.getBoundingClientRect().top <= 160) current = s;
    });
    anchorLinks.forEach(l => l.classList.remove('active'));
    if(current) current.link.classList.add('active');
  }

  window.addEventListener('scroll', updateActiveAnchor);

  // Smooth scroll for anchor links
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ===== KNOW BEFORE TABS =====
  const knowBtns = document.querySelectorAll('.know-tab-btn');
  const knowPanes = document.querySelectorAll('.know-tab-pane');

  knowBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      knowBtns.forEach(b => b.classList.remove('active'));
      knowPanes.forEach(p => p.classList.remove('active'));
      this.classList.add('active');
      const pane = document.getElementById(this.dataset.tab);
      if(pane) pane.classList.add('active');
    });
  });

  // ===== FAQ ACCORDION =====
  window.toggleFaq = function(question) {
    const faqItem = question.closest('.faq-item');
    const wasActive = faqItem.classList.contains('active');
    // Close all others
    document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('active'));
    if(!wasActive) faqItem.classList.add('active');
  };

  // ===== DEPARTURE DATE FILTERS =====
  const depFilters = document.querySelectorAll('.dep-filter');
  const depRows = document.querySelectorAll('.departure-row');

  depFilters.forEach(filter => {
    filter.addEventListener('click', function() {
      depFilters.forEach(f => f.classList.remove('active'));
      this.classList.add('active');
      const val = this.dataset.filter;

      depRows.forEach(row => {
        if(val === 'all' || row.dataset.month === val) {
          row.style.display = '';
          row.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });

  // ===== SMOOTH SCROLL FOR ALL # LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if(href === '#') return;
      const target = document.querySelector(href);
      if(target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ===== ANIMATION ON SCROLL =====
  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animateElements = document.querySelectorAll(
    '.highlight-card, .inclusion-card, .review-card, .similar-tour-card, .departure-row, .itinerary-day'
  );
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // ===== ADD fadeInUp animation =====
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInUp {
      from { opacity:0; transform:translateY(20px); }
      to { opacity:1; transform:translateY(0); }
    }
  `;
  document.head.appendChild(style);

});
