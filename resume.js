'use strict';

// The preview, browser print dialog and exported PDFs share the same two sheets.
// Interactive filters and collapsed roles never affect the printed document.
function renderResume(language) {
  const t = locales[language];
  const paper = document.getElementById('resume');
  const $ = selector => paper.querySelector(selector);
  if (!paper.querySelector('.sheet')) {
    paper.innerHTML = `
    <div class="sheet primary">
      <header class="identity">
        <h1>Rodrigo Alejandro López Flores</h1>
        <p class="specialty" data-key="profession"></p>
        <div class="contact-line">
          <span data-key="residence">La Paz, Bolivia</span>
          <a href="tel:+59165562192">+591 65562192</a>
          <a href="mailto:rodrilopez2498@gmail.com">rodrilopez2498@gmail.com</a>
        </div>
        <div class="contact-line">
          <a href="https://www.linkedin.com/in/rodrigoalejandrol%C3%B3pezflores24" rel="noopener noreferrer">linkedin.com/in/rodrigoalejandrolópezflores24</a>
          <a href="https://rodo2424.github.io/mi-cv/">rodo2424.github.io/mi-cv/</a>
        </div>
        <p class="availability" data-key="availability"></p>
        <a class="qr-link" href="https://rodo2424.github.io/mi-cv/"><img src="assets/cv-qr.svg" width="96" height="96" alt="QR"></a>
      </header>
      <section>
        <h2 data-key="summaryTitle"></h2>
        <p data-key="profileSummary"></p>
      </section>
      <section class="tools-list">
        <h2 data-key="appliedSkills"></h2>
        <p data-key="appliedText"></p>
        <p data-key="technicalText"></p>
      </section>
      <section>
        <h2 data-key="recentExperience"></h2>
        <div id="resume-roles"></div>
      </section>
    </div>
    <div class="sheet continuation">
      <section>
        <h2 data-key="projectsTitle"></h2>
        <div id="resume-projects"></div>
      </section>
      <section>
        <h2 data-key="earlierExperience"></h2>
        <div id="earlier-roles"></div>
      </section>
      <section>
        <h2 data-key="education"></h2>
        <div id="resume-studies"></div>
        <p class="training"><strong data-key="supplementaryTitle"></strong> · <span data-key="supplementaryTraining"></span></p>
      </section>
      <section>
        <h2 data-key="certificationsTitle"></h2>
        <ul id="resume-certificates"></ul>
      </section>
      <section>
        <h2 data-key="languageTitle"></h2>
        <p class="fluency" data-key="languages"></p>
      </section>
    </div>
    `;
  }
  paper.querySelectorAll('[data-key]').forEach(node => node.textContent = t[node.dataset.key]);
  $('.qr-link img').alt = t.qrTitle;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function line(left, right, style) {
    const line = element('div', undefined, style + ' entry-line');
    line.append(element('span', left));
    if (right) line.append(element('span', right, 'when'));
    return line;
  }

  function experience(t, i) {
    const [position, summary, bullets] = t.roles[i];
    const role = element('article');
    const recent = i < 4;
    const city = (i === 0 ? 'Santa Cruz' : 'La Paz') + (language === 'pt' ? ', Bolívia' : ', Bolivia');
    role.append(line(companies[i], recent ? city : t.dates[i], 'employer'));
    role.append(line(position, recent ? t.dates[i] : '', 'position'));
    if (recent) {
      const list = element('ul');
      bullets.forEach(text => list.append(element('li', text)));
      role.append(list);
    } else {
      role.append(element('p', summary));
    }
    return role;
  }

  $('#resume-roles').replaceChildren(...[0,1,2,3].map(i => experience(t,i)));
  $('#earlier-roles').replaceChildren(...[4,5,6].map(i => experience(t,i)));
  $('#resume-projects').replaceChildren(...[...t.projects].reverse().map(([context,title,description]) => {
    const project = element('article');
    const [institution, period] = context.split(' · ');
    project.append(element('h3',title),line(institution,period,'position'),element('p',description));
    return project;
  }));
  $('#resume-studies').replaceChildren(...[0,2,1].map(i => {
    const [,course,date] = t.studies[i];
    const study = element('article');
    study.append(line(institutions[i],date,'employer'),element('em',course));
    return study;
  }));
  $('#resume-certificates').replaceChildren(...t.applicationCertifications.map(([course,issuer,date]) => {
    const item = element('li');
    item.append(line([course,issuer].filter(Boolean).join(' · '),date,'certificate'));
    return item;
  }));
}

// The interactive page has its own navigation and calls renderResume on each change.
if (document.querySelector('main#resume')) {
  const $ = selector => document.querySelector(selector);
  let language = initialLanguage();
  let timer;
  function render() {
    const t = locales[language];
    document.documentElement.lang = language;
    document.title = 'Rodrigo Alejandro López Flores | ' + t.resumeTitle;
    $('meta[name=description]').content = t.profileSummary;
    document.querySelectorAll('nav [data-key], .skip').forEach(node => node.textContent = t[node.dataset.key]);
    document.querySelectorAll('[data-language]').forEach(button =>
      button.setAttribute('aria-pressed', String(button.dataset.language === language)));
    $('#navigation').setAttribute('aria-label', t.nav);
    $('#language').setAttribute('aria-label', t.langLabel);
    $('#print').setAttribute('aria-label', t.printLabel);
    $('#print').title = t.printLabel;
    renderResume(language);
    updateDownloads(language);
  }

  document.querySelectorAll('[data-language]').forEach(button => {
    button.addEventListener('click', () => {
      if (button.dataset.language === language) return;
      language = button.dataset.language;
      saveLanguage(language);
      render();
      clearTimeout(timer);
      $('#status').textContent = locales[language].changed;
      timer = setTimeout(() => $('#status').textContent = '', 2200);
    });
  });
  $('#print').addEventListener('click', () => window.print());
  render();
}
