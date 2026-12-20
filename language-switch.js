/* EN is the default. Explicit links and same-language navigation work without storage. */
(function () {
  'use strict';
  const locale = document.documentElement.lang.toLowerCase().startsWith('es') ? 'es' : 'en';
  const file = location.pathname.split('/').pop() || 'index.html';
  const root = locale === 'es' ? '../' : '';
  const route = { en: root + file, es: root + 'es/' + file };
  const key = 'fitness-case-study-language';
  const params = new URLSearchParams(location.search);
  const explicit = ['en', 'es'].includes(params.get('lang')) ? params.get('lang') : null;
  let saved = null;
  try {
    if (explicit) localStorage.setItem(key, explicit);
    else if (locale === 'es') localStorage.setItem(key, 'es');
    saved = localStorage.getItem(key);
  } catch (_) { /* Directory links remain usable when storage is disabled. */ }
  if (!explicit && locale === 'en' && saved === 'es') {
    location.replace(route.es + location.search + location.hash);
    return;
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-portfolio-lang]').forEach(function (link) {
      const target = link.getAttribute('data-portfolio-lang');
      if (!route[target]) return;
      const targetParams = new URLSearchParams(location.search);
      targetParams.set('lang', target);
      link.href = route[target] + '?' + targetParams.toString() + location.hash;
      if (target === locale) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      link.addEventListener('click', function () {
        try { localStorage.setItem(key, target); } catch (_) { /* Link still works. */ }
      });
    });
  });
})();
