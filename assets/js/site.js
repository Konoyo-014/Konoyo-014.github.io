(function () {
  'use strict';

  var root = document.documentElement;

  /* Theme toggle */
  var themeToggle = document.getElementById('theme-toggle');
  function applyTheme(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    root.dataset.theme = next;
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', next === 'dark' ? '#0b1120' : '#f8fafc');
    }
  }

  applyTheme(root.dataset.theme || 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        /* ignore storage restrictions */
      }
    });
  }

  /* Mobile navigation drawer */
  var navToggle = document.getElementById('nav-toggle');
  var mobileNav = document.getElementById('mobile-nav');
  function setMobileNavOpen(isOpen) {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    mobileNav.hidden = !isOpen;
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      setMobileNavOpen(!expanded);
    });

    mobileNav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setMobileNavOpen(false);
      }
    });

    document.addEventListener('click', function (event) {
      if (!mobileNav.hidden && !event.target.closest('#site-header')) {
        setMobileNavOpen(false);
      }
    });
  }

  /* Scroll-spy for top navigation */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav__link[href^="#"]'));
  var trackedSections = navLinks
    .map(function (link) {
      var id = link.getAttribute('href').slice(1);
      return document.getElementById(id);
    })
    .filter(Boolean);
  var spyTicking = false;

  function updateScrollSpy() {
    spyTicking = false;
    if (trackedSections.length === 0) return;

    var headerEl = document.getElementById('site-header');
    var offset = (headerEl ? headerEl.offsetHeight : 60) + 48;
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    var activeId = '';

    if (atBottom) {
      activeId = trackedSections[trackedSections.length - 1].id;
    } else {
      for (var i = 0; i < trackedSections.length; i++) {
        var rect = trackedSections[i].getBoundingClientRect();
        if (rect.top <= offset) {
          activeId = trackedSections[i].id;
        }
      }
    }

    var activeHref = activeId ? '#' + activeId : '';
    navLinks.forEach(function (link) {
      link.classList.toggle('is-active', activeHref !== '' && link.getAttribute('href') === activeHref);
    });
  }

  function requestScrollSpy() {
    if (spyTicking) return;
    spyTicking = true;
    window.requestAnimationFrame(updateScrollSpy);
  }

  if (trackedSections.length > 0) {
    window.addEventListener('scroll', requestScrollSpy, { passive: true });
    window.addEventListener('resize', requestScrollSpy, { passive: true });
    updateScrollSpy();
  }

  /* Copy email buttons */
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } finally {
      document.body.removeChild(ta);
    }
  }

  document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
    var labelEl = btn.querySelector('.copy-label');
    var originalText = labelEl ? labelEl.textContent : '';
    var resetTimer = null;

    btn.addEventListener('click', function () {
      var email = btn.getAttribute('data-copy-email');
      if (!email) return;

      var done = function () {
        btn.classList.add('is-copied');
        if (labelEl) labelEl.textContent = 'Copied';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(function () {
          btn.classList.remove('is-copied');
          if (labelEl) labelEl.textContent = originalText;
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, function () {
          fallbackCopy(email);
          done();
        });
      } else {
        fallbackCopy(email);
        done();
      }
    });
  });

  /* News expand/collapse */
  var newsToggle = document.getElementById('news-toggle');
  var newsList = document.getElementById('news-list');
  if (newsToggle && newsList) {
    var totalNews = newsToggle.getAttribute('data-total') || '';
    newsToggle.addEventListener('click', function () {
      var collapsed = newsList.classList.toggle('news-list--collapsed');
      newsToggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      newsToggle.textContent = collapsed ? 'Show all ' + totalNews + ' updates' : 'Show fewer';
      requestScrollSpy();
    });
  }

  /* Publication category filter */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('[data-pub-filter]'));
  var pubCards = Array.prototype.slice.call(document.querySelectorAll('#pub-list .pub-card'));
  if (filterButtons.length > 0 && pubCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-pub-filter');
        filterButtons.forEach(function (b) {
          var isActive = b === btn;
          b.classList.toggle('is-active', isActive);
          b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
        pubCards.forEach(function (card) {
          var match = filter === 'all' || card.getAttribute('data-category') === filter;
          card.hidden = !match;
        });
        requestScrollSpy();
      });
    });
  }

  /* Accessible figure lightbox */
  var lightbox = document.getElementById('figure-lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = lightbox ? lightbox.querySelector('.lightbox__close') : null;
  var lastFocused = null;

  var backgroundRegions = Array.prototype.slice.call(
    document.querySelectorAll('.site-header, .page-shell, .site-footer')
  );

  function setBackgroundInert(isInert) {
    backgroundRegions.forEach(function (el) {
      el.inert = isInert;
    });
  }

  function openLightbox(trigger) {
    if (!lightbox || !lightboxImg) return;
    lastFocused = trigger;
    lightboxImg.src = trigger.getAttribute('data-lightbox-src') || '';
    lightboxImg.alt = trigger.getAttribute('data-lightbox-alt') || '';
    if (lightboxCaption) {
      lightboxCaption.textContent = trigger.getAttribute('data-lightbox-caption') || '';
    }
    lightbox.hidden = false;
    document.body.classList.add('has-lightbox');
    setBackgroundInert(true);
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove('has-lightbox');
    setBackgroundInert(false);
    if (lightboxImg) lightboxImg.src = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
      lastFocused = null;
    }
  }

  document.querySelectorAll('.pub-thumb-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openLightbox(btn);
    });
  });

  if (lightbox) {
    lightbox.querySelectorAll('[data-lightbox-close]').forEach(function (el) {
      el.addEventListener('click', closeLightbox);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeLightbox();
      setMobileNavOpen(false);
    }
  });

  /* Live Google Scholar citation counts */
  var repo = document.body.getAttribute('data-scholar-repo');
  if (repo && 'fetch' in window) {
    var endpoints = [
      'https://raw.githubusercontent.com/' + repo + '/google-scholar-stats/gs_data.json',
      'https://cdn.jsdelivr.net/gh/' + repo + '@google-scholar-stats/gs_data.json'
    ];

    function applyScholarData(data) {
      if (!data) return;
      if (typeof data.citedby === 'number' && data.citedby > 0) {
        document.querySelectorAll('[data-scholar-total]').forEach(function (el) {
          var isSidebar = el.classList.contains('scholar-pill');
          el.textContent = isSidebar ? String(data.citedby) : data.citedby + ' citations';
          el.hidden = false;
        });
      }
      if (data.publications) {
        document.querySelectorAll('[data-scholar-id]').forEach(function (el) {
          var pubId = el.getAttribute('data-scholar-id');
          var entry = data.publications[pubId];
          if (entry && typeof entry.num_citations === 'number' && entry.num_citations > 0) {
            el.textContent = entry.num_citations + (entry.num_citations === 1 ? ' citation' : ' citations');
            el.hidden = false;
          }
        });
      }
    }

    function tryFetch(index) {
      if (index >= endpoints.length) return;
      fetch(endpoints[index])
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(applyScholarData)
        .catch(function () {
          tryFetch(index + 1);
        });
    }

    tryFetch(0);
  }
})();
