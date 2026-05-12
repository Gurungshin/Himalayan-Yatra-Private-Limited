/* Himalayan Yatra — FIT Tours Listing JS */
document.addEventListener('DOMContentLoaded', function() {

  // Navbar scroll
  var nav = document.getElementById('mainNav');
  window.addEventListener('scroll', function() {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Quick Filter Tags
  var qfTags = document.querySelectorAll('.qf-tag');
  var cards = document.querySelectorAll('.tour-card');
  qfTags.forEach(function(tag) {
    tag.addEventListener('click', function() {
      qfTags.forEach(function(t) { t.classList.remove('active'); });
      this.classList.add('active');
      var filter = this.dataset.filter;
      var visibleCount = 0;
      cards.forEach(function(card) {
        if (filter === 'all' || card.dataset.theme.includes(filter)) {
          card.style.display = '';
          card.style.animation = 'fadeInUp 0.4s ease forwards';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });
      document.querySelector('.results-num').textContent = visibleCount;
    });
  });

  // View Toggle (List / Grid)
  var viewBtns = document.querySelectorAll('.view-btn');
  var cardsList = document.getElementById('tourCardsList');
  viewBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      viewBtns.forEach(function(b) { b.classList.remove('active'); });
      this.classList.add('active');
      if (this.dataset.view === 'grid') {
        cardsList.classList.add('grid-view');
      } else {
        cardsList.classList.remove('grid-view');
      }
    });
  });

  // Wishlist Toggle
  document.querySelectorAll('.tc-wishlist').forEach(function(btn) {
    btn.addEventListener('click', function() {
      this.classList.toggle('liked');
      var icon = this.querySelector('i');
      if (this.classList.contains('liked')) {
        icon.className = 'fas fa-heart';
      } else {
        icon.className = 'far fa-heart';
      }
    });
  });

  // Mobile Filter Toggle
  var mobileFilterBtn = document.getElementById('mobileFilterBtn');
  var sidebar = document.getElementById('sidebarFilters');
  var overlay = document.getElementById('mobileFilterOverlay');
  
  if (mobileFilterBtn) {
    mobileFilterBtn.addEventListener('click', function() {
      sidebar.classList.toggle('show');
      overlay.classList.toggle('show');
    });
  }
  if (overlay) {
    overlay.addEventListener('click', function() {
      sidebar.classList.remove('show');
      overlay.classList.remove('show');
    });
  }

  // Sort functionality
  var sortSelect = document.getElementById('sortBy');
  if (sortSelect) {
    sortSelect.addEventListener('change', function() {
      var cardsArr = Array.from(cards);
      var container = document.getElementById('tourCardsList');
      
      cardsArr.sort(function(a, b) {
        switch(sortSelect.value) {
          case 'price-low': return parseInt(a.dataset.price) - parseInt(b.dataset.price);
          case 'price-high': return parseInt(b.dataset.price) - parseInt(a.dataset.price);
          case 'duration-short': return parseInt(a.dataset.duration) - parseInt(b.dataset.duration);
          case 'duration-long': return parseInt(b.dataset.duration) - parseInt(a.dataset.duration);
          default: return 0;
        }
      });
      
      cardsArr.forEach(function(card) {
        container.appendChild(card);
        card.style.animation = 'fadeInUp 0.4s ease forwards';
      });
    });
  }

  // Scroll animation
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.tour-card, .expert-cta-card').forEach(function(el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Add animation keyframe
  var style = document.createElement('style');
  style.textContent = '@keyframes fadeInUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}';
  document.head.appendChild(style);

});