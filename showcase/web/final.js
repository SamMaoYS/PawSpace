const el = id => document.getElementById(id);
const make = (tag, text) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
};
function link(label, href) {
  const a = make('a', label);
  a.href = href;
  return a;
}
function photo(src, alt) {
  const img = make('img');
  img.src = src;
  img.alt = alt;
  return img;
}
function figure(frame) {
  const fig = make('figure');
  const field = make('div');
  field.className = 'photo-field';
  if (frame.model) {
    field.classList.add('model-field');
    const viewer = make('model-viewer');
    viewer.setAttribute('src', frame.model);
    viewer.setAttribute('poster', frame.src);
    viewer.setAttribute('alt', frame.alt);
    viewer.setAttribute('loading', 'eager');
    viewer.setAttribute('reveal', 'auto');
    viewer.setAttribute('camera-orbit', '25deg 34deg auto');
    viewer.setAttribute('interaction-prompt', 'none');
    viewer.setAttribute('auto-rotate-delay', '0');
    viewer.setAttribute('rotation-per-second', '8deg');
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) viewer.setAttribute('auto-rotate', '');
    viewer.addEventListener('error', () => field.replaceChildren(photo(frame.src, frame.alt)), {once: true});
    field.append(viewer);
  } else {
    field.append(photo(frame.src, frame.alt));
  }
  for (const [x, y, label] of frame.pins || []) {
    const pin = make('span', label);
    pin.className = 'pin';
    pin.style.left = x + '%';
    pin.style.top = y + '%';
    field.append(pin);
  }
  for (const [x, y, value, color] of frame.marks || []) {
    const mark = make('span', value);
    mark.className = 'measure-tag ' + color;
    mark.style.left = x + '%';
    mark.style.top = y + '%';
    field.append(mark);
  }
  fig.append(field, make('figcaption', frame.label));
  return fig;
}
function extLink(label, href) {
  const a = link(label, href);
  if (/^https?:/.test(href)) {
    a.target = '_blank';
    a.rel = 'noreferrer';
  }
  return a;
}
function marketTable() {
  const wrap = make('div');
  wrap.className = 'market-wrap';

  const metaBar = make('div');
  metaBar.className = 'market-meta';
  for (const [k, v] of [['Pricing region', 'United States (USD)'], ['Checked', 'November 29, 2026'], ['Scope', '4 tools · 4 criteria']]) {
    const pill = make('span');
    pill.className = 'meta-pill';
    pill.append(make('span', k + ': '), make('strong', v));
    metaBar.append(pill);
  }

  const scroll = make('div');
  scroll.className = 'market-scroll';

  const table = make('table');
  table.className = 'market-table';
  table.setAttribute('aria-label', 'Comparison of IKEA Kreativ, Planner 5D, magicplan and PawSpace');

  const thead = make('thead');
  const hrow = make('tr');
  const corner = make('th', 'Dimension');
  corner.scope = 'col';
  corner.className = 'dim-col';
  hrow.append(corner);

  for (const p of products) {
    const th = make('th');
    th.scope = 'col';
    if (p.isOurs) th.className = 'ours';
    const thumb = make('div');
    thumb.className = p.isOurs ? 'market-thumb is-logo' : 'market-thumb';
    thumb.append(photo(p.img, p.name + ' visual'));
    const title = make('strong', p.name);
    const tag = make('span', p.tag || '');
    tag.className = 'market-tag';
    th.append(thumb, title, tag);
    hrow.append(th);
  }
  thead.append(hrow);

  const tbody = make('tbody');
  const dims = [
    ['Pricing\n(US, USD)', 'pricing'],
    ['Room\nscanning', 'scanning'],
    ['Spatial\nediting', 'editing'],
    ['Pet layout\n& routes', 'petCheck'],
    ['Sources', 'sources']
  ];

  for (const [label, key] of dims) {
    const tr = make('tr');
    if (key === 'sources') tr.className = 'source-row';
    const th = make('th');
    th.scope = 'row';
    th.textContent = label;
    tr.append(th);

    for (const p of products) {
      const td = make('td');
      if (p.isOurs) td.className = 'ours';
      if (key === 'petCheck') {
        const badge = make('span', p.petBadge);
        badge.className = p.petStatus === 'yes' ? 'status-pill yes' : 'status-pill no';
        td.append(badge, make('p', p.petCheck));
      } else if (key === 'sources') {
        const links = make('div');
        links.className = 'table-sources';
        links.append(extLink(p.urlLabel || 'Pricing & info', p.url), extLink(p.creditLabel || 'Image source', p.credit));
        td.append(links);
      } else if (Array.isArray(p[key])) {
        const [lead, rest] = p[key];
        const strong = make('strong', lead);
        strong.className = 'cell-lead';
        td.append(strong, document.createTextNode(rest));
      } else {
        td.textContent = p[key];
      }
      tr.append(td);
    }
    tbody.append(tr);
  }

  table.append(thead, tbody);
  scroll.append(table);

  const foot = make('p', 'Sources: Official US websites & US App Store (checked November 29, 2026). Based on published docs & our live cases; no cross-tool speed/accuracy benchmark yet. *Dual models, 4-zone sizing & route checks are live; automated door alerts & plain-language AI prompts are next phase.');
  foot.className = 'market-note';

  wrap.append(metaBar, scroll, foot);
  return wrap;
}
function showVisual(step) {
  const media = el('media');
  media.replaceChildren();
  media.className = '';
  if (step.video) {
    const video = make('video');
    video.muted = true;
    video.autoplay = true;
    video.playsInline = true;
    video.loop = true;
    [video.src, video.poster] = step.video;
    video.setAttribute('aria-label', step.title);
    media.append(video);
    video.play().catch(() => { if (video.isConnected) video.controls = true; });
  } else if (step.kind === 'market') {
    media.className = 'market-stage';
    media.append(marketTable());
  } else {
    media.className = 'frames count-' + step.frames.length;
    media.append(...step.frames.map(figure));
  }
  const dialogue = el('dialogue');
  dialogue.replaceChildren();
  if (step.question) {
    for (const [label, text] of [['Resident', step.question], ['Example AI reply', step.reply]]) {
      const line = make('div');
      line.append(make('strong', label), make('span', text));
      dialogue.append(line);
    }
  }
  const existingPillars = document.querySelector('.pillars-strip');
  if (existingPillars) existingPillars.remove();
  if (step.pillars && step.pillars.length) {
    const strip = make('div');
    strip.className = 'pillars-strip';
    for (const [title, desc] of step.pillars) {
      const card = make('div');
      card.className = 'pillar-card';
      card.append(make('strong', title), make('span', desc));
      strip.append(card);
    }
    dialogue.after(strip);
  }
}
function currentSlide() {
  const hash = location.hash.slice(1);
  const id = ({'chair-test': 'pet-layout', 'chair-choice': 'pet-routes'})[hash] || hash;
  return Math.max(0, stops.findIndex(s => s.id === id));
}
let page = 0;
function draw() {
  page = currentSlide();
  const s = stops[page];
  el('eyebrow').textContent = s.kicker;
  el('title').textContent = s.title;
  el('body').textContent = s.body;
  el('evidence').replaceChildren();
  if (s.note) el('evidence').append(link(s.note, 'index.html#full-survey'));
  if (s.kind === 'market') el('evidence').textContent = 'US pricing (USD) · checked Nov 29, 2026 · Official docs & US App Store';
  const cadNav = el('cad-views');
  cadNav.hidden = !s.tab;
  if (s.tab) {
    cadNav.replaceChildren(...stops.filter(stop => stop.tab).map(stop => {
      const a = link(stop.tab, '#' + stop.id);
      if (stop === s) a.setAttribute('aria-current', 'step');
      return a;
    }));
    el('evidence').append(link('Play recording visuals · 3:00 · silent', 'assets/final/cad-walkthrough.mp4'));
  }
  el('metrics').replaceChildren();
  for (const [label, value] of s.facts || []) {
    const item = make('div');
    item.append(make('dt', label), make('dd', value));
    el('metrics').append(item);
  }
  el('status').textContent = (page + 1) + ' / ' + stops.length + '  ·  ' + s.time;
  el('prev').disabled = page === 0;
  el('next').disabled = page === stops.length - 1;
  el('cue').textContent = s.action;
  el('talk').textContent = s.talk;
  el('bridge').textContent = s.bridge;
  Array.from(el('chapters').children).forEach((a, i) => {
    if (i === s.chapter) a.setAttribute('aria-current', 'step');
    else a.removeAttribute('aria-current');
  });
  showVisual(s);
  document.querySelector("main").dataset.step = s.id;
  document.title = s.title + ' · PawSpace';
}
function move(delta) {
  const next = stops[currentSlide() + delta];
  if (next) location.hash = next.id;
}
chapters.forEach((name, i) => el('chapters').append(link(name, '#' + stops.find(s => s.chapter === i).id)));
el('prev').onclick = () => move(-1);
el('next').onclick = () => move(1);
el('notes-toggle').onclick = () => {
  const notes = el('notes');
  notes.hidden = !notes.hidden;
  el('notes-toggle').setAttribute('aria-expanded', String(!notes.hidden));
};
window.addEventListener('hashchange', () => { draw(); window.scrollTo(0, 0); });
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target.closest('video,input,textarea,select')) return;
  if (['ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown'].includes(event.key)) {
    event.preventDefault();
    move(['ArrowLeft', 'PageUp'].includes(event.key) ? -1 : 1);
  }
});
draw();
