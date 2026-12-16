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
for (const panel of all('[data-filter]')) {
  const controls = [...panel.querySelectorAll('select')];
  const entries = [...panel.querySelectorAll('[data-entry]')];
  const search = panel.querySelector('input');
  const count = panel.querySelector('output');
  function apply() {
    const query = simplify(search?.value || '');
    let n = 0;
    for (const entry of entries) {
      entry.hidden =
        (query && !simplify(entry.textContent).includes(query)) ||
        controls.some((c) => c.value && !entry.dataset[c.name].split(' ').includes(c.value));
      if (!entry.hidden) n++;
    }
    count.textContent =
      (root.lang === 'es' ? 'Resultados' : 'Results') + ' · ' + n + ' / ' + entries.length;
    panel.querySelector('.empty').hidden = n > 0;
  }
  panel.addEventListener('change', apply);
  search?.addEventListener('input', apply);
  addEventListener('pageshow', apply);
  panel.querySelector('.reset').onclick = () => {
    controls.forEach((c) => (c.value = ''));
    if (search) search.value = '';
    apply();
    controls[0].focus();
  };
  apply();
}
function revealTopic() {
  const topic = document.getElementById(location.hash.slice(1));
  if (!topic?.matches('details')) return;
  if (topic.hidden) topic.closest('[data-filter]').querySelector('.reset').click();
  topic.open = true;
  topic.scrollIntoView({ block: 'start' });
}
addEventListener('hashchange', revealTopic);
revealTopic();
