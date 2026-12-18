/* Mock-only mobile drawer for pages that don't load stars.js (home). */
(function () {
  var btn = document.getElementById('nav-hamburger');
  var nav = document.querySelector('body > nav');
  var ul = document.querySelector('.nav-links');
  if (!btn || !nav || !ul || document.getElementById('mobile-nav')) return;
  var m = document.createElement('div');
  m.id = 'mobile-nav'; m.className = 'mobile-nav';
  m.innerHTML = '<ul>' + ul.innerHTML + '</ul>';
  nav.insertAdjacentElement('afterend', m);
  function toggle(f) {
    var o = typeof f === 'boolean' ? f : !m.classList.contains('open');
    m.classList.toggle('open', o); btn.classList.toggle('open', o); btn.setAttribute('aria-expanded', o);
  }
  btn.addEventListener('click', function (e) { e.stopPropagation(); toggle(); });
  m.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { toggle(false); }); });
  document.addEventListener('click', function (e) { if (!btn.contains(e.target) && !m.contains(e.target)) toggle(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
})();
