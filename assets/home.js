const el = selector => document.querySelector(selector);
const reader = el('#reader');
const chapter = el('#chapter');
const topic = el('#topic');
const question = el('#question');
const modes = [...document.querySelectorAll('[data-kind]')];
const [start, mode, initialGroup, initialId] = location.hash.slice(1).split('/');
let index = catalog[start - 1] ? start - 1 : 0;
let kind = mode === 'lt' ? 'lt' : 'prob';
let groups, active = '', frame, ready = false;

function button(parent, label, click, cls = '') {
  const b = document.createElement('button');
  b.innerHTML = label;
  b.className = cls;
  b.onclick = click;
  parent.append(b);
  return b;
}

const chapters = catalog.map(({name}, i) => {
  if (i === 0 || i === 7) {
    el('#chapters').insertAdjacentHTML('beforeend',
      '<small>' + (i ? 'Phần II · Nhiệt học' : 'Phần I · Cơ học') + '</small>');
  }
  const n = String(i + 1).padStart(2,'0');
  const b = button(el('#chapters'), '<b>' + n + '</b>' + name, () => reset(i, kind));
  chapter.add(new Option(n + ' · ' + b.textContent.slice(2), i));
  return b;
});

function sync() {
  if (ready) frame.contentWindow.postMessage({
    type:'study', id:active, theme:document.documentElement.dataset.theme
  }, '*');
}
window.addEventListener('message', event => {
  if (!frame || event.source !== frame.contentWindow) return;
  if (event.data === 'next-unit' && active.startsWith('lecture-')) {
    const n = Number(active.slice(8));
    if (lectures[index][n]) choose('lecture-' + (n + 1));
    return;
  }
  if (event.data !== 'study-ready') return;
  ready = true;
  sync();
});
new MutationObserver(sync).observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']});

function display(src, title) {
  if (!src && frame?.getAttribute('src') === 'lessons/' + catalog[index].file + '?reader=1') {
    frame.hidden = true;
    sync();
    return;
  }
  if (!src || frame?.getAttribute('src') !== src) {
    ready = false;
    reader.replaceChildren();
    frame = null;
    if (!src) return;
    frame = document.createElement('iframe');
    frame.src = src;
    frame.allow = 'fullscreen';
    reader.append(frame);
  }
  frame.hidden = false;
  frame.title = title;
  sync();
}

function choose(id) {
  active = id;
  const group = groups.findIndex(g => g.some(r => r[0] === id));
  const lecture = id.startsWith('lecture-');
  topic.value = lecture ? id : group;
  if (kind === 'lt') {
    el('#units').hidden = !lecture;
    el('#open-lecture').setAttribute('aria-expanded', lecture);
    el('#review').hidden = lecture;
    el('#open-review').setAttribute('aria-expanded', !lecture);
  }
  const rows = groups[group] || [];
  question.replaceChildren();
  for (const [key,,title] of rows) {
    const item = new Option('',key);
    item.innerHTML = 'Bài ' + key.split('-').slice(1).join('.') + ' · ' + title;
    question.add(item);
  }
  question.value = id;
  question.hidden = rows.length < 2;
  for (const b of el('#outline').querySelectorAll('[data-id]')) {
    b.setAttribute('aria-pressed', b.dataset.id === id);
  }
  for (const b of el('#outline').querySelectorAll('[data-group]')) {
    const open = Number(b.dataset.group) === group;
    b.setAttribute('aria-expanded', open);
    b.nextElementSibling.hidden = !open;
  }
  const selected = el('#outline [aria-pressed="true"]');
  if (selected) selected.scrollIntoView({block:'nearest'});
  el('#full').setAttribute('aria-pressed', id === 'full');
  history.replaceState(null, '', '#' + [index + 1,kind,group + 1,id].join('/'));
  display(id ? 'lessons/' + catalog[index].file + '?reader=1' : '', lecture ? 'Bài giảng chương' : id === 'full' ? 'Toàn chương' : 'Câu ' + id.split('-').slice(1).join('.'));
}

function reset(i, type) {
  index = i;
  kind = type;
  chapter.selectedIndex = i;
  chapters.forEach((b,j) => b.setAttribute('aria-pressed', j === i));
  modes.forEach(b => b.setAttribute('aria-pressed', b.dataset.kind === type));
  const outline = el('#outline');
  outline.replaceChildren();
  outline.scrollTop = 0;
  const theory = type === 'lt';
  topic.replaceChildren(new Option(theory ? 'Chọn bài giảng hoặc câu hỏi' : 'Chọn dạng bài', '-1'));
  let review = outline;
  let options = topic;
  if (theory) {
    const open = button(outline, 'Bài giảng chương', () => choose(active.startsWith('lecture-') ? '' : 'lecture-1'));
    open.id = 'open-lecture';
    const units = document.createElement('div');
    units.id = 'units';
    outline.append(units);
    const lessons = document.createElement('optgroup');
    lessons.label = 'Bài giảng chương';
    topic.append(lessons);
    lectures[i].forEach(({title}, n) => {
      const key = 'lecture-' + (n + 1);
      button(units, '<b>' + (n + 1) + '</b>' + title, () => choose(key)).dataset.id = key;
      lessons.append(new Option((n + 1) + '. ' + title, key));
    });
    button(outline, 'Câu hỏi ôn tập', () => choose('')).id = 'open-review';
    review = document.createElement('div');
    review.id = 'review';
    outline.append(review);
    options = document.createElement('optgroup');
    options.label = 'Câu hỏi ôn tập';
    topic.append(options);
  }
  const map = new Map();
  for (const row of catalog[i].rows) {
    if (!row[0].startsWith(type)) continue;
    const key = theory ? row[0] : row[1];
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(row);
  }
  groups = [...map.values()];
  groups.forEach((rows,j) => {
    const [first, label] = rows[0];
    options.append(new Option(theory ? 'Câu ' + first.split('-').slice(1).join('.') + ' · ' + label : label,j));
    let list = review;
    if (!theory) {
      const b = button(outline, label, () => choose(rows.some(r => r[0] === active) ? '' : first));
      b.dataset.group = j;
      list = document.createElement('div');
      list.className = 'children';
      outline.append(list);
    }
    for (const [id,,title,star] of rows) {
      const code = (theory ? 'Câu ' : 'Bài ') + id.split('-').slice(1).join('.');
      const b = button(list, '<span>' + code + (star ? ' ★' : '') + '</span>' + title, () => choose(id), 'item');
      b.dataset.id = id;
    }
  });
  choose('');
}

chapter.onchange = () => reset(chapter.selectedIndex, kind);
modes.forEach(b => b.onclick = () => reset(index, b.dataset.kind));
topic.onchange = () => choose(topic.value.startsWith('lecture-') ? topic.value : groups[topic.value]?.[0][0] || '');
question.onchange = () => choose(question.value);
el('#full').onclick = () => choose(active === 'full' ? '' : 'full');
for (const link of document.querySelectorAll('nav a')) {
  link.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    el('details').open = false;
    choose('');
    active = 'full';
    display(link.getAttribute('href') + '?reader=1', link.textContent);
  };
}
document.addEventListener('click', event => {
  const pop = el('#disclaimer-popover');
  if (pop?.open && !pop.contains(event.target)) pop.open = false;
});
(() => {
  const NOTICE_KEY = 'vldc_hus_notice_v1';
  const dialog = el('#welcome-notice');
  if (!dialog) return;
  const dismiss = () => {
    try { localStorage.setItem(NOTICE_KEY, '1'); } catch {}
    if (dialog.open) dialog.close();
  };
  dialog.querySelectorAll('[data-close-notice]').forEach(btn => btn.addEventListener('click', dismiss));
  dialog.addEventListener('cancel', dismiss);
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dismiss();
  });
  el('#open-welcome-notice')?.addEventListener('click', () => {
    const pop = el('#disclaimer-popover');
    if (pop) pop.open = false;
    dialog.showModal();
  });
  let seen = false;
  try { seen = localStorage.getItem(NOTICE_KEY) === '1'; } catch {}
  if (!seen) dialog.showModal();
})();
reset(index, kind);
if (kind === 'lt' && lectures[index].some((_,n) => initialId === 'lecture-' + (n+1))) choose(initialId);
else if (initialId === 'full' || groups.flat().some(row => row[0] === initialId)) choose(initialId);
else if (groups[initialGroup - 1]) choose(groups[initialGroup - 1][0][0]);
