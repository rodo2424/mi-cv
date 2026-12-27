'use strict';

let language = initialLanguage();
let timer;
const $ = selector => document.querySelector(selector);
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
  const city = i === 0 ? 'Santa Cruz, Bolivia' : 'La Paz, Bolivia';
  role.append(line(companies[i], recent ? city : t.dates[i], 'employer'));
  role.append(line(position, recent ? t.dates[i] : '', 'position'));
  if (recent) {
    const list = element('ul');
    const ordered = [...bullets];
    // Lead with nationwide delivery reporting, retaining every original bullet.
    if (i === 0) [ordered[0], ordered[1]] = [ordered[1], ordered[0]];
    ordered.forEach(text => list.append(element('li', text)));
    role.append(list);
  } else {
    role.append(element('p', summary));
  }
  return role;
}

function render() {
  const t = locales[language];
  document.documentElement.lang = language;
  document.title = 'Rodrigo Alejandro López Flores | ' + t.resumeTitle;
  $('meta[name=description]').content = t.profileSummary;
  document.querySelectorAll('[data-key]').forEach(node => node.textContent = t[node.dataset.key]);
  document.querySelectorAll('[data-language]').forEach(button =>
    button.setAttribute('aria-pressed', String(button.dataset.language === language)));
  $('#navigation').setAttribute('aria-label', t.nav);
  $('#language').setAttribute('aria-label', t.langLabel);
  $('#print').setAttribute('aria-label', t.printLabel);
  $('#print').title = t.printLabel;
  $('.qr-link img').alt = t.qrTitle;
  updateDownloads(language);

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
