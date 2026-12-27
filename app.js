'use strict';

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const make = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
};
const label = (selector, text) => {
  const node = $(selector);
  node.setAttribute('aria-label', text);
  node.title = text;
};
let language = initialLanguage();
let story = false;
let timer;
let printState;
const notify = text => {
  clearTimeout(timer);
  $('#status').textContent = text;
  timer = setTimeout(() => $('#status').textContent = '', 2700);
};

function row(subject, meta, className) {
  const line = make('span', undefined, 'pair ' + className);
  line.append(make('span', subject), make('span', meta, 'meta'));
  return line;
}

function renderRoles(t) {
  const previous = all('.role').map(role => role.open);
  const roles = t.roles.map(([title, , bullets], i) => {
    const role = make('details', undefined, 'role');
    role.id = 'role-' + i;
    role.open = previous[i] ?? (i < 4);
    const location = i === 5 ? t.usa : i === 0 ? t.residence.replace('La Paz', 'Santa Cruz') : t.residence;
    const heading = make('summary');
    heading.append(row(companies[i], location, 'company'), row(title, t.dates[i], 'job'));
    const list = make('ul', undefined, 'responsibilities');
    bullets.forEach(bullet => list.append(make('li', bullet)));
    role.append(heading, list);
    role.addEventListener('toggle', updateExpandButton);
    return role;
  });
  $('#roles').replaceChildren(...roles);
  [...$('#filter').options].forEach((option, i) => option.textContent = t.filters[i]);
  filterRoles();
}

function updateExpandButton() {
  const expanded = all('.role:not([hidden])').every(role => role.open);
  const t = locales[language];
  label('#expand-all', expanded ? t.collapse : t.expand);
  $('#expand-all use').setAttribute('href', expanded ? '#collapse-icon' : '#expand-icon');
}

function filterRoles() {
  const filter = $('#filter');
  all('.role').forEach((role, i) => {
    role.hidden = filter.value !== 'all' && !categories[i].includes(filter.value);
  });
  $('#filter-name').textContent = filter.selectedOptions[0].textContent;
  $('#result-count').textContent = all('.role:not([hidden])').length + ' ' + locales[language].count;
  updateExpandButton();
}

function renderStory(t) {
  const expanded = new Set(all('.story-role[open]').map(node => node.dataset.id));
  $('#timeline').replaceChildren();
  $('#chapters').replaceChildren();
  t.chapters.forEach(([period, title, focus, prose], i) => {
    const id = 'chapter-' + (i + 1);
    const link = make('a', period);
    link.href = '#' + id;
    link.title = title;
    $('#timeline').append(link);
    const chapter = make('article', undefined, 'chapter');
    chapter.id = id;
    chapter.tabIndex = -1;
    const heading = make('h3');
    heading.append(row(title, period, 'company'));
    chapter.append(heading, make('em', focus), make('p', prose));
    for (const j of chapterRoles[i]) {
      const role = make('details', undefined, 'story-role');
      const summary = make('summary', t.roles[j][0] + ' · ' + companies[j]);
      const more = make('a', t.more + ' →');
      more.href = '#role-' + j;
      role.open = expanded.has(String(j));
      role.dataset.id = j;
      role.append(summary, make('p', t.roles[j][1]), more);
      chapter.append(role);
    }
    $('#chapters').append(chapter);
  });
  $('#contributions').replaceChildren(...t.contributions.flatMap(([title,text]) =>
    [make('dt', title), make('dd', text)]));
}

function renderTraining(t) {
  const studies = [0, 2, 1].map(i => {
    const [type, program, date] = t.studies[i];
    const degree = make('article');
    degree.append(row(institutions[i], date, 'company'), make('em', type + ' · ' + program));
    return degree;
  });
  $('#studies').replaceChildren(...studies);
  $('#certificates').replaceChildren(...t.certifications.map(([course, provider, date]) => {
    const li = make('li');
    li.append(row([course, provider].filter(Boolean).join(' · '), date, 'course'));
    return li;
  }));
  $('#project-list').replaceChildren(...[...t.projects].reverse().map(([context,title,description,tags]) => {
    const project = make('article');
    project.append(make('h3', title), make('em', context), make('p', description), make('small', tags));
    return project;
  }));
  const previous = all('.skill').map(node => node.open);
  $('#skill-list').replaceChildren(...t.skillNames.map((name,i) => {
    const detail = make('details', undefined, 'skill');
    detail.open = previous[i] || false;
    detail.append(make('summary', name), make('p', t.skillText[i]));
    return detail;
  }));
}

function render() {
  const t = locales[language];
  document.documentElement.lang = language;
  document.title = 'Rodrigo Alejandro López Flores | ' + t.profession;
  $('meta[name=description]').content = t.intro;
  all('[data-key]').forEach(node => node.textContent = t[node.dataset.key]);
  all('[data-language]').forEach(b => b.setAttribute('aria-pressed', b.dataset.language === language));
  for (const [selector,key] of Object.entries({
    '#print':'printLabel','#more':'options','#filter':'filterLabel','#copy':'copy',
    '#navigation':'nav','#language':'langLabel','#views':'formatLabel','#timeline':'timelineLabel'
  })) {
    const node = $(selector);
    node.setAttribute('aria-label', t[key]);
    if (node.matches('button,select')) node.title = t[key];
  }
  updateDownloads(language);
  renderRoles(t);
  renderStory(t);
  renderTraining(t);
}

function setView(isStory) {
  story = isStory;
  $('#positions').hidden = story;
  $('#story').hidden = !story;
  $('.experience-tools').hidden = story;
  all('.story-only').forEach(node => node.hidden = !story);
  $('#story-view').setAttribute('aria-pressed', story);
  $('#cv-view').setAttribute('aria-pressed', !story);
  document.body.classList.toggle('story-view', story);
}

function chooseView(isStory) {
  setView(isStory);
  const url = new URL(location.href);
  url.hash = isStory ? 'story' : '';
  history.pushState(null, '', url);
  window.scrollTo(0, 0);
}

// Keep old chapter links and links from the narrative to specific positions usable.
function followAnchor() {
  const hash = location.hash;
  const target = document.getElementById(hash.slice(1));
  if (/^#(story|chapter-\d+)$/.test(hash)) {
    setView(true);
  } else if (target?.classList.contains('role')) {
    setView(false);
    if (target.hidden) {
      $('#filter').value = 'all';
      filterRoles();
    }
    target.open = true;
    target.querySelector('summary').focus({preventScroll:true});
  } else if (!hash || hash === '#cv') {
    setView(false);
  }
  if (hash === '#story' || hash === '#headline') window.scrollTo(0, 0);
  else if (target) target.scrollIntoView();
}

function openMenu(open) {
  $('#more').setAttribute('aria-expanded', open);
  $('#other-options').hidden = !open;
}
$('#more').addEventListener('click', () => openMenu($('#other-options').hidden));
document.addEventListener('click', e => {
  if (!e.target.closest('#more')) openMenu(false);
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.downloads')) openMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#other-options').hidden) {
    openMenu(false);
    $('#more').focus();
  }
});

$('#story-view').addEventListener('click', () => chooseView(true));
$('#cv-view').addEventListener('click', () => chooseView(false));
$('#filter').addEventListener('change', filterRoles);
$('#expand-all').addEventListener('click', () => {
  const visible = all('.role:not([hidden])');
  const open = visible.some(role => !role.open);
  visible.forEach(role => role.open = open);
  updateExpandButton();
});
all('[data-language]').forEach(button => button.addEventListener('click', () => {
  if (language === button.dataset.language) return;
  language = button.dataset.language;
  saveLanguage(language);
  render();
  notify(locales[language].changed);
}));
$('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('.email a').textContent);
    notify(locales[language].copied);
  } catch { notify(locales[language].copyError); }
});

function preparePrint() {
  if (printState) return;
  printState = {story, courses:$('#courses').open, roles:all('.role').map(role => [role.hidden, role.open])};
  setView(false);
  $('#courses').open = true;
  all('.role').forEach(role => { role.open = true; role.hidden = false; });
}
function restorePrint() {
  if (!printState) return;
  setView(printState.story);
  $('#courses').open = printState.courses;
  all('.role').forEach((role,i) => [role.hidden, role.open] = printState.roles[i]);
  printState = null;
  updateExpandButton();
}
for (const id of ['#print','#print-alt']) {
  $(id).addEventListener('click', () => { openMenu(false); window.print(); });
}
window.addEventListener('beforeprint', preparePrint);
window.addEventListener('afterprint', restorePrint);
window.addEventListener('hashchange', followAnchor);

function markSection() {
  const current = all('main > section').filter(s => s.getBoundingClientRect().top < 155).pop();
  const atBottom = Math.ceil(innerHeight + scrollY) >= document.documentElement.scrollHeight;
  all('.sections a').forEach(link => {
    const active = atBottom ? link.hash === '#skills' : current && link.hash === '#' + current.id;
    if (active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, {passive:true});
render();
followAnchor();
markSection();
