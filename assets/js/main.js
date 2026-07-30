(function () {
  'use strict';

  // --- 1. Mobile Menu Interactivity & Accessibility ---
  var menuBtn = document.getElementById('mobile-menu-btn');
  var menu = document.getElementById('mobile-menu');

  function openMenu() {
    if (!menu || !menuBtn) return;
    menu.classList.remove('hidden');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Fechar menu');
  }

  function closeMenu() {
    if (!menu || !menuBtn) return;
    menu.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menu');
  }

  function toggleMenu() {
    if (!menu) return;
    var isHidden = menu.classList.contains('hidden');
    if (isHidden) {
      openMenu();
    } else {
      closeMenu();
    }
  }

  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleMenu();
    });

    // Close menu when clicking links
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });

    // Close on Escape key press
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
        closeMenu();
      }
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!menu.classList.contains('hidden') && !menu.contains(e.target) && !menuBtn.contains(e.target)) {
        closeMenu();
      }
    });
  }

  // --- 2. Reveal Observer (Scroll Animations) ---
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(function (el) { observer.observe(el); });

    // Safety net: force reveal after delay if IntersectionObserver is throttled
    setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }, 1500);
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // --- 3. Animated Statistics Counters ---
  var counters = document.querySelectorAll('[data-counter]');
  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-counter'), 10);
    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1400;
    var start = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      el.textContent = prefix + Math.floor(progress * target) + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = prefix + target + suffix;
      }
    }
    requestAnimationFrame(step);
  }

  if (counters.length) {
    if ('IntersectionObserver' in window) {
      var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });

      counters.forEach(function (el) { counterObserver.observe(el); });

      // Safety net: show final numbers if observer fails
      setTimeout(function () {
        counters.forEach(function (el) {
          var target = el.getAttribute('data-counter');
          var prefix = el.getAttribute('data-prefix') || '';
          var suffix = el.getAttribute('data-suffix') || '';
          if (el.textContent === prefix + '0' + suffix) {
            el.textContent = prefix + target + suffix;
          }
        });
      }, 2500);
    } else {
      counters.forEach(function (el) { animateCounter(el); });
    }
  }

  // --- 4. Dynamic Header Scroll Style (dark/transparent -> white/frosted) ---
  var header = document.getElementById('main-header') || document.querySelector('header');
  var brandIntensi = document.getElementById('brand-intensi');
  var brandHome = document.getElementById('brand-home');
  var brandSubtitle = document.getElementById('brand-subtitle');
  var headerMenuBtn = document.getElementById('mobile-menu-btn');
  var isScrolled = false;

  // ScrollSpy state used by both the header-scroll handler and the section observer below.
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-link');
  var activeSectionId = null;

  function updateNavLinkColors() {
    navLinks.forEach(function (link) {
      var isDesktopHeaderLink = !!link.closest('header nav[aria-label="Navegação Principal"]');
      var inactiveClass = isDesktopHeaderLink && isScrolled ? 'text-graphite/80' : 'text-white/90';
      var activeClass = isDesktopHeaderLink && isScrolled ? 'text-brand' : 'text-sage';

      link.classList.remove('text-sage', 'text-brand', 'text-white/90', 'text-graphite/80', 'font-semibold');

      var href = link.getAttribute('href');
      if (href === '#' + activeSectionId) {
        link.classList.add(activeClass, 'font-semibold');
      } else if (isDesktopHeaderLink) {
        link.classList.add(inactiveClass);
      }

      if (isDesktopHeaderLink) {
        link.classList.toggle('hover:text-white', !isScrolled);
        link.classList.toggle('hover:text-brand', isScrolled);
      }
    });
  }

  if (header) {
    var handleHeaderScroll = function () {
      var shouldBeScrolled = window.scrollY > 20;
      if (shouldBeScrolled === isScrolled) return;
      isScrolled = shouldBeScrolled;

      if (isScrolled) {
        header.classList.add('header-scrolled');
        header.classList.remove('bg-gradient-to-b', 'from-black/35', 'to-transparent');
        if (brandIntensi) brandIntensi.classList.replace('text-white', 'text-graphite');
        if (brandHome) brandHome.classList.replace('text-sage', 'text-brand');
        if (brandSubtitle) brandSubtitle.classList.replace('text-white/70', 'text-brand/70');
        if (headerMenuBtn) headerMenuBtn.classList.replace('text-white', 'text-graphite');
      } else {
        header.classList.remove('header-scrolled');
        header.classList.add('bg-gradient-to-b', 'from-black/35', 'to-transparent');
        if (brandIntensi) brandIntensi.classList.replace('text-graphite', 'text-white');
        if (brandHome) brandHome.classList.replace('text-brand', 'text-sage');
        if (brandSubtitle) brandSubtitle.classList.replace('text-brand/70', 'text-white/70');
        if (headerMenuBtn) headerMenuBtn.classList.replace('text-graphite', 'text-white');
      }

      updateNavLinkColors();
    };

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();
  }

  // --- 5. ScrollSpy Navigation Highlighting ---
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    var spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          activeSectionId = entry.target.getAttribute('id');
          updateNavLinkColors();
        }
      });
    }, { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' });

    sections.forEach(function (sec) { spyObserver.observe(sec); });
  }

})();
