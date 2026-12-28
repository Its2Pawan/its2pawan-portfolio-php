// Scroll reveals + mobile menu + dark-section nav contrast.
// Content stays visible without JS: .js gate in CSS.
(function () {
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- Mobile menu toggle: aria-expanded, Escape close, tap-outside close --- */
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    var setOpen = function (open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { menu.hidden = false; requestAnimationFrame(function () { menu.classList.add('open'); }); }
      else { menu.classList.remove('open'); setTimeout(function () { if (!menu.classList.contains('open')) menu.hidden = true; }, 260); }
    };
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('click', function (e) {
      if (btn.getAttribute('aria-expanded') === 'true' && !menu.contains(e.target) && !btn.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setOpen(false); btn.focus(); }
    });
  }

  /* --- Nav dark glass over #world / #stack (WCAG AA contrast) --- */
  var nav = document.querySelector('header.glass-nav');
  var darkSecs = document.querySelectorAll('#world, #stack');
  if (nav && darkSecs.length && 'IntersectionObserver' in window) {
    var darkCount = 0, seen = new WeakMap();
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var was = seen.get(e.target) || false;
        if (e.isIntersecting && !was) { darkCount++; seen.set(e.target, true); }
        if (!e.isIntersecting && was) { darkCount--; seen.set(e.target, false); }
      });
      nav.classList.toggle('on-dark', darkCount > 0);
    }, { rootMargin: '-64px 0px -85% 0px', threshold: 0 });
    darkSecs.forEach(function (s) { navIo.observe(s); });
  }

  /* --- Scroll reveals: fast, low threshold, same-row stagger --- */
  if (reduced) return;
  document.documentElement.classList.add('js');
  var els = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  // stagger only within the same parent grid/row group, capped
  var groups = new Map();
  els.forEach(function (el) {
    var parent = el.parentElement;
    var i = groups.get(parent) || 0;
    groups.set(parent, i + 1);
    if (parent && (parent.classList.contains('grid') || parent.classList.contains('bento') ||
        parent.classList.contains('links') || parent.classList.contains('chips'))) {
      el.style.transitionDelay = Math.min(i % 4, 3) * 60 + 'ms';
    }
  });
  var show = function (el) { el.classList.add('in'); };
  // elements already above/near viewport on load: trigger immediately
  els = els.filter(function (el) {
    if (el.getBoundingClientRect().top < innerHeight * 1.05) { show(el); return false; }
    return true;
  });
  if (!('IntersectionObserver' in window)) { els.forEach(show); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px 8% 0px' });
  els.forEach(function (el) { io.observe(el); });
})();
