'use strict';

const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const menu = $('#menu');
const language = $('#language');
const nav = $('#links');
const options = $('#languages');
root.classList.add('js');

// El HTML en español también funciona con JavaScript desactivado.
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

function toggleLanguages(open) {
  language.setAttribute('aria-expanded', String(open));
  options.hidden = !open;
}

function selectLanguage(lang) {
  const english = lang === 'en';
  root.lang = lang;
  document.title = 'Max Huaman Tocto | ' + (english ? 'Data Analyst' : 'Analista de Datos');
  all('[data-en]').forEach((el) => {
    el.dataset.es ??= el.textContent;
    el.textContent = el.dataset[lang];
  });
  all('[data-label]').forEach((el) => {
    el.dataset.original ??= el.getAttribute('aria-label');
    el.setAttribute('aria-label', english ? el.dataset.label : el.dataset.original);
  });
  all('#languages button').forEach((el) => el.setAttribute('aria-pressed', String(lang === el.lang)));
  $('#language span').textContent = lang.toUpperCase();
  $('#cv').href = english ? 'assets/Max-Huaman-CV-EN.pdf' : 'assets/Max-Huaman-CV.pdf';
  $('#notice').textContent = '';
}

menu.addEventListener('click', () => {
  toggleMenu(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus({ preventScroll: true });
});
language.addEventListener('click', () => toggleLanguages(options.hidden));
all('#languages button').forEach((button) =>
  button.addEventListener('click', () => {
    selectLanguage(button.lang);
    try {
      localStorage.setItem('max-lang', button.lang);
    } catch {
      /* Almacenamiento desactivado. */
    }
    toggleLanguages(false);
    language.focus();
  }),
);
try {
  if (localStorage.getItem('max-lang') === 'en') selectLanguage('en');
} catch {
  /* Se conserva el idioma del documento. */
}

document.addEventListener('click', (event) => {
  if (!event.target.closest('.language')) toggleLanguages(false);
  if (!event.target.closest('#menu')) toggleMenu(false);
});
document.addEventListener('focusin', (event) => {
  if (!event.target.closest('.language')) toggleLanguages(false);
  if (!event.target.closest('#menu, nav')) toggleMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (!options.hidden) {
    toggleLanguages(false);
    language.focus();
  }
  if (nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const anchors = all('nav a');
const sections = anchors.map((link) => $(link.hash));
function markSection() {
  const current = sections.findLastIndex(
    (section) => section.getBoundingClientRect().top <= innerHeight * 0.34,
  );
  const index = scrollY + innerHeight >= root.scrollHeight - 3 ? sections.length - 1 : current;
  anchors.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', markSection, { passive: true });
addEventListener('resize', markSection);
markSection();

// La navegación es manual para que el lector pueda examinar cada gráfico.
const slides = all('.slide');
const dots = all('.dots button');
const stage = $('.stage');
let index = 0;
function showSlide(next) {
  index = (next + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.hidden = i !== index;
    slide.classList.toggle('changed', i === index);
    dots[i].setAttribute('aria-pressed', String(i === index));
  });
  $('.controls .sr').textContent = dots[index].getAttribute('aria-label');
}
$('#prev').addEventListener('click', () => showSlide(index - 1));
$('#next').addEventListener('click', () => showSlide(index + 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));
$('.showcase').addEventListener('keydown', (event) => {
  if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
  event.preventDefault();
  showSlide(index + (event.key === 'ArrowRight' ? 1 : -1));
  dots[index].focus({ preventScroll: true });
});
let start;
stage.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch') start = [e.clientX, e.clientY];
});
stage.addEventListener('pointercancel', () => {
  start = null;
});
stage.addEventListener('pointerup', (e) => {
  if (!start) return;
  const dx = e.clientX - start[0],
    dy = e.clientY - start[1];
  start = null;
  if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.5)) {
    showSlide(index + (dx < 0 ? 1 : -1));
  }
});
stage.addEventListener('pointermove', (event) => {
  if (reducedMotion.matches || event.pointerType !== 'mouse') return;
  const box = stage.getBoundingClientRect();
  stage.style.setProperty('--ry', ((event.clientX - box.left) / box.width - 0.5) * 9 + 'deg');
  stage.style.setProperty('--rx', (0.5 - (event.clientY - box.top) / box.height) * 7 + 'deg');
});
stage.addEventListener('pointerleave', () => {
  stage.style.removeProperty('--rx');
  stage.style.removeProperty('--ry');
});

// Cada enlace conserva el destino de GitHub si el navegador no admite dialog.
all('[data-case]').forEach((link) =>
  link.addEventListener('click', (event) => {
    const dialog = document.getElementById(link.dataset.case);
    if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    dialog.scrollTop = 0;
  }),
);
all('dialog').forEach((dialog) =>
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  }),
);

let reset;
$('#copy').addEventListener('click', async () => {
  const email = $('.email a');
  const message = $('#notice');
  const es = root.lang === 'es';
  clearTimeout(reset);
  try {
    await navigator.clipboard.writeText(email.textContent.trim());
    $('#copy').classList.add('done');
    message.textContent = es ? 'Correo copiado' : 'Email copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email.firstChild);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    message.textContent = es ? 'Copia el correo seleccionado.' : 'Copy the selected email address.';
  }
  reset = setTimeout(() => {
    $('#copy').classList.remove('done');
    message.textContent = '';
  }, 3200);
});

const themeButton = $('#theme');
function syncTheme() {
  const light = root.dataset.theme === 'light';
  themeButton.setAttribute('aria-pressed', String(light));
  $('meta[name="theme-color"]').content = light ? '#ffffff' : '#021f31';
}
syncTheme();
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  syncTheme();
  drawWave();
  try {
    localStorage.setItem('max-theme', root.dataset.theme);
  } catch {
    /* La selección se mantiene durante esta visita. */
  }
});

// El fondo se actualiza al cambiar de tema o de tamaño.
const canvas = $('canvas');
function drawWave() {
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
if ('ResizeObserver' in window) new ResizeObserver(drawWave).observe(canvas);
else drawWave();
