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
function productCard(product) {
  const card = make('figure');
  const field = make('div');
  field.className = 'product-image';
  field.append(photo(product.img, product.name + ' product image'));
  const caption = make('figcaption');
  caption.append(make('strong', product.name), make('p', product.label), make('small', product.price));
  const sources = make('div');
  sources.className = 'sources';
  sources.append(link('Image source', product.credit), link('Features and pricing', product.url));
  caption.append(sources);
  card.append(field, caption);
  return card;
}
function showReplica(media, views) {
  const controls = make('div');
  controls.className = 'replica-controls';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Compare the scan and two cat bed placements');
  const frames = make('div');
  frames.id = 'replica-frames';
  const reading = el('replica-reading');
  function select(index) {
    const view = views[index];
    Array.from(controls.children).forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
    });
    frames.className = 'frames count-' + view.frames.length;
    frames.replaceChildren(...view.frames.map(figure));
    reading.replaceChildren(make('h2', view.heading), make('p', view.detail));
  }
  views.forEach((view, i) => {
    const button = make('button', view.button);
    button.type = 'button';
    button.setAttribute('aria-controls', 'replica-frames replica-reading');
    button.onclick = () => select(i);
    controls.append(button);
  });
  media.append(controls, frames);
  select(0);
}
function showVisual(step) {
  const media = el('media');
  media.replaceChildren();
  media.className = '';
  el('replica-reading').hidden = !step.views;
  if (step.views) {
    showReplica(media, step.views);
  } else if (step.video) {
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
    media.className = 'products';
    media.append(...products.map(productCard));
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
  if (s.kind === 'market') el('evidence').textContent = 'US pricing in USD · checked November 29, 2026';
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
