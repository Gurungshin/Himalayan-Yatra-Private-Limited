/* =============================================
   HIMALAYAN YATRA — FIT Details Page JS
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
      mainImg.style.opacity = '0.5';
      setTimeout(() => {
        mainImg.src = this.dataset.full;
        mainImg.style.opacity = '1';
      }, 200);
      if(currentImgEl) currentImgEl.textContent = index + 1;
    });
  });

  // ===== GALLERY SHARE BUTTONS =====
  const likeBtn = document.querySelector('.gallery-share-btn[title="Save"]');
  if(likeBtn) {
    likeBtn.addEventListener('click', function() {
      this.classList.toggle('liked');
      const icon = this.querySelector('i');
      icon.className = this.classList.contains('liked') ? 'fas fa-heart' : 'far fa-heart';
    });
  }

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
      const icon = allOpen ? 'fas fa-expand-alt' : 'fas fa-compress-alt';
      const text = allOpen ? ' Expand All' : ' Collapse All';
      this.innerHTML = '<i class="' + icon + '"></i>' + text;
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
      if(target) target.scrollIntoView({ behavior: 'smooth' });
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

  // ===== SCROLL ANIMATIONS =====
  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };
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
    '.highlight-card, .inclusion-card, .acc-card, .similar-tour-card, .itinerary-day, .recog-logo'
  );
  animateElements.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.05}s, transform 0.6s ease ${i * 0.05}s`;
    observer.observe(el);
  });

});
