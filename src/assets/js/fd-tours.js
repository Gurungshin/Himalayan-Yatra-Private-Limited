/* =============================================
   HIMALAYAN YATRA — FD Tours Listing JS
   ============================================= */
document.addEventListener('DOMContentLoaded', function() {

  // Navbar scroll
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 50));

  // Month filter tags
  const mfTags = document.querySelectorAll('.mf-tag');
  const fdCards = document.querySelectorAll('.fd-card');
  mfTags.forEach(tag => {
    tag.addEventListener('click', function() {
      mfTags.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      const val = this.dataset.filter;
      fdCards.forEach(card => {
        const months = card.dataset.month || '';
        if (val === 'all' || months.includes(val)) {
          card.style.display = '';
          card.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // View toggle (list/grid)
  const viewBtns = document.querySelectorAll('.view-btn');
  const cardsList = document.getElementById('fdCardsList');
  viewBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      viewBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      if (this.dataset.view === 'grid') cardsList.classList.add('grid-view');
      else cardsList.classList.remove('grid-view');
    });
  });

  // Mobile filter toggle
  const filterBtn = document.getElementById('mobileFilterBtn');
  const sidebar = document.getElementById('sidebarFilters');
  const overlay = document.getElementById('mobileFilterOverlay');
  if (filterBtn && sidebar && overlay) {
    filterBtn.addEventListener('click', () => { sidebar.classList.add('show'); overlay.classList.add('show'); });
    overlay.addEventListener('click', () => { sidebar.classList.remove('show'); overlay.classList.remove('show'); });
  }

  // Wishlist toggle
  document.querySelectorAll('.fdc-wishlist').forEach(btn => {
    btn.addEventListener('click', function() {
      const icon = this.querySelector('i');
      icon.classList.toggle('far');
      icon.classList.toggle('fas');
      icon.classList.toggle('text-danger');
    });
  });

  // Scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fd-card, .recog-logo').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
    observer.observe(el);
  });

  // fadeInUp keyframe
  const style = document.createElement('style');
  style.textContent = '@keyframes fadeInUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }';
  document.head.appendChild(style);
});
