/* kinetic text, image parallax and the full-bleed zoom on the home page */
(function () {
  'use strict';
  var kin = document.querySelector('[data-kin]'), sp = [].slice.call(document.querySelectorAll('[data-sp]')), z = document.querySelector('[data-zoom]');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var tick = false, vh = window.innerHeight;
  function prog(el) { var r = el.getBoundingClientRect(); return (vh - r.top) / (vh + r.height); }
  function frame() {
    tick = false;
    if (kin) { var p = prog(kin.parentNode); kin.style.transform = 'translate3d(' + (-p * 38 + 6).toFixed(2) + '%,0,0)'; }
    sp.forEach(function (im) { var box = im.parentNode, p = prog(box) - 0.5; im.style.transform = 'translate3d(0,' + (p * -90).toFixed(1) + 'px,0)'; });
    if (z) { var q = Math.min(Math.max(prog(z.parentNode), 0), 1); z.style.transform = 'scale(' + (1.22 - 0.2 * q).toFixed(3) + ')'; }
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(frame); } }, { passive: true });
  window.addEventListener('resize', function () { vh = window.innerHeight; frame(); });
  frame();
})();
