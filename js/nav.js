// Full-screen menu + sharp page wipes between pages
(function () {
  var wipe = document.createElement('div'); wipe.className = 'wipe'; document.body.appendChild(wipe);
  var came = false; try { came = sessionStorage.getItem('gp-wipe') === '1'; sessionStorage.removeItem('gp-wipe'); } catch (e) {}
  if (came) { wipe.classList.add('cover'); requestAnimationFrame(function () { requestAnimationFrame(function () { wipe.classList.remove('cover'); wipe.classList.add('out'); setTimeout(function () { wipe.className = 'wipe'; }, 700); }); }); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    var h = a.getAttribute('href'); if (!h || h.charAt(0) === '#' || /^(https?:|mailto:|tel:)/.test(h)) return;
    var path = h.split('#')[0]; if (path === '' || a.pathname === location.pathname && h.indexOf('#') > -1) return;
    e.preventDefault(); try { sessionStorage.setItem('gp-wipe', '1'); } catch (x) {}
    wipe.className = 'wipe go'; setTimeout(function () { location.href = h; }, 520);
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) wipe.className = 'wipe'; });

  var btn = document.querySelector('.nav-toggle'), nav = document.querySelector('.nav');
  if (!btn || !nav) return;
  function set(open) { nav.classList.toggle('open', open); document.body.classList.toggle('menu-open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
  btn.addEventListener('click', function () { set(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();
