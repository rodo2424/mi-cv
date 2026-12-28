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
  const download = document.getElementById('download-pdf');
  download.href = 'cv-' + lang + '.pdf';
  download.download = 'Rodrigo-Alejandro-Lopez-Flores-Harvard-' + lang.toUpperCase() + '.pdf';
  download.hreflang = lang;
  download.title = locales[lang].downloadPdf;
  download.setAttribute('aria-label', download.title);
  document.querySelectorAll('a[href^="cv.html"],a[href^="index.html"]').forEach(a => {
    const url = new URL(a.href);
    url.searchParams.set('lang', lang);
    a.setAttribute('href', url.pathname.split('/').pop() + url.search + url.hash);
  });
}
