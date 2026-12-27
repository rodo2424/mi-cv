'use strict';

function initialLanguage() {
  const fromLink = new URL(location.href).searchParams.get('lang');
  if (['es', 'en', 'pt'].includes(fromLink)) {
    try { localStorage.setItem('cv-language', fromLink); } catch {}
    return fromLink;
  }
  try {
    const saved = localStorage.getItem('cv-language');
    if (['es', 'en', 'pt'].includes(saved)) return saved;
  } catch {}
  return 'es';
}

function saveLanguage(lang) {
  try { localStorage.setItem('cv-language', lang); } catch {}
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
}

function updateDownloads(lang) {
  const one = document.getElementById('download-harvard');
  const two = document.getElementById('download-pdf');
  const base = 'Rodrigo-Alejandro-Lopez-Flores-';
  one.href = 'cv-harvard-' + lang + '.pdf';
  one.download = base + 'Harvard-' + lang.toUpperCase() + '.pdf';
  one.hreflang = two.hreflang = lang;
  one.title = locales[lang].downloadHarvard;
  one.setAttribute('aria-label', one.title);
  two.href = 'cv-' + lang + '.pdf';
  two.title = locales[lang].downloadPdf;
  two.setAttribute('aria-label', two.title);
  two.download = base + 'Harvard-2p-' + lang.toUpperCase() + '.pdf';
  document.querySelectorAll('a[href^="cv.html"],a[href^="index.html"]').forEach(a => {
    const url = new URL(a.href);
    url.searchParams.set('lang', lang);
    a.setAttribute('href', url.pathname.split('/').pop() + url.search + url.hash);
  });
}
