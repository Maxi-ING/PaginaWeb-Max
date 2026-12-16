'use strict';

// main.js inicializa los selectores y la raíz antes de este script diferido.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function loadPoster(parent) {
  const template = parent.querySelector('template[data-poster]');
  if (template) template.replaceWith(template.content);
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      loadPoster(entry.target);
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '160px' });
  all('.poster').forEach((poster) => observer.observe(poster));
} else all('.poster').forEach(loadPoster);

// Ambos carruseles son manuales. Cada uno limita eventos y estado a su contenedor.
function carousel(box, items, stage, previous, next, onChange) {
  let index = 0;
  function show(value) {
    index = (value + items.length) % items.length;
    loadPoster(items[index]);
    items.forEach((item, i) => {
      item.hidden = i !== index;
      item.classList.toggle('changed', i === index);
    });
    onChange(index);
  }
  previous.onclick = () => show(index - 1);
  next.onclick = () => show(index + 1);
  const dots = [...box.querySelectorAll('.dots button')];
  dots.forEach((dot, i) => dot.onclick = () => show(i));
  box.addEventListener('keydown', (event) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    show(index + (event.key === 'ArrowRight' ? 1 : -1));
    dots[index]?.focus({ preventScroll: true });
  });
  let start, swiped = false;
  stage.addEventListener('click', (event) => {
    if (swiped && event.detail) event.preventDefault();
    swiped = false;
  });
  stage.addEventListener('pointerdown', (event) => {
    swiped = false;
    if (event.isPrimary && event.pointerType === 'touch') {
      start = [event.clientX, event.clientY];
      // No capturar el toque de un enlace, para conservar el clic al tocarlo.
      if (!event.target.closest('a')) stage.setPointerCapture(event.pointerId);
    }
  });
  stage.addEventListener('pointercancel', () => { start = null; });
  stage.addEventListener('pointerup', (event) => {
    if (!start || !event.isPrimary) return;
    const dx = event.clientX - start[0], dy = event.clientY - start[1];
    start = null;
    if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.5)) {
      swiped = true;
      show(index + (dx < 0 ? 1 : -1));
    }
  });
}
const dots = all('.dots button');
carousel($('.showcase'), all('.slide'), $('.stage'), $('#prev'), $('#next'), (index) => {
  dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === index)));
  $('.controls .sr').textContent = dots[index].getAttribute('aria-label');
});
const photos = all('.photo');
carousel($('.album'), photos, $('.photo-stage'), $('[data-prev]'), $('[data-next]'), (index) => {
  all('.byline').forEach((label, i) => label.hidden = i !== index);
  $('.print-detail img').src = photos[(index + 1) % photos.length].querySelector('img').src;
});

// La página siempre es legible sin JS y sin esperar al observador.
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const visible = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      visible.unobserve(entry.target);
    }
  }, { threshold: 0.06 });
  all('.section-top, .story-copy, .album, #certificaciones > h2').forEach(el => visible.observe(el));
}

// El fondo se actualiza al cambiar de tema o de tamaño.
const canvas = $('canvas');
function drawWave() {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  const ratio = Math.min(devicePixelRatio, 2);
  canvas.width = w * ratio;
  canvas.height = h * ratio;
  ctx.scale(ratio, ratio);
  const small = w <= 800;
  ctx.fillStyle = getComputedStyle(root).getPropertyValue('--accent').trim();
  const gap = small ? 6 : 8;
  const columns = Math.ceil(w / gap);
  const lines = small ? 23 : 36;
  const depth = small ? h * 0.16 : h * 0.32;
  for (let line = 0; line < lines; line++) {
    const v = line / lines;
    for (let col = 0; col <= columns; col++) {
      const u = col / columns;
      const wave = Math.sin(8 * u + v * 2.6 - 0.3) * 0.47 + Math.cos(u * 13 - v * 2) * 0.23;
      const x = w * u;
      const y = h * (small ? 0.79 : 0.67) + depth * (wave + (v - 0.5) * 0.95);
      const visibility = small ? 0.58 : Math.max(0, Math.min(1, (u - 0.423) * 5.0));
      const alpha = (0.18 + 0.46 * Math.pow(1 - v, 2)) * visibility;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(x, y, small ? 0.73 : 0.94, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
root.addEventListener('themechange', drawWave);
if (canvas && 'ResizeObserver' in window) new ResizeObserver(drawWave).observe(canvas);
else drawWave();

const simplify = (value) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
const skillSearch = $('#habilidades input');
const topics = all('.topics details');
function searchSkills() {
  const words = simplify(skillSearch.value).split(/\s+/);
  for (const topic of topics) {
    const terms = simplify(topic.textContent);
    topic.hidden = !words.every((word) => terms.includes(word));
  }
  $('#habilidades .empty').hidden = topics.some((topic) => !topic.hidden);
}
skillSearch.addEventListener('input', searchSkills);
addEventListener('pageshow', searchSkills);

function revealTopic() {
  const topic = document.getElementById(location.hash.slice(1));
  if (!topic?.matches('details')) return;
  if (topic.hidden) {
    skillSearch.value = '';
    searchSkills();
  }
  topic.open = true;
  topic.scrollIntoView({ block: 'start' });
}
addEventListener('hashchange', revealTopic);
revealTopic();

// Las copias solo cierran el bucle visual. El lector de pantalla recibe una lista por grupo.
const tools = $('.tools');
const pause = $('[data-pause]');
const expand = $('[data-expand]');
for (const track of all('.tool-track')) {
  const copy = track.firstElementChild.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  copy.inert = true;
  track.append(copy);
}
function showTools() {
  const expanded = expand.getAttribute('aria-expanded') === 'true';
  const scrolling = !reducedMotion.matches && !expanded;
  tools.classList.toggle('scrolling', scrolling);
  pause.hidden = !scrolling;
  expand.hidden = reducedMotion.matches;
}
expand.onclick = () => {
  const expanded = expand.getAttribute('aria-expanded') !== 'true';
  expand.setAttribute('aria-expanded', String(expanded));
  expand.textContent = expanded ? expand.dataset.collapse : expand.dataset.expand;
  showTools();
};
pause.onclick = () => {
  const paused = tools.classList.toggle('paused');
  pause.textContent = paused ? pause.dataset.play : pause.dataset.pause;
};
reducedMotion.addEventListener('change', showTools);
showTools();
