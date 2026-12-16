'use strict';

const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const menu = $('#menu');
const language = $('#language');
const nav = $('#links');
const options = $('#languages');
const header = $('header');
const actions = $('.actions');
const mobile = matchMedia('(max-width: 800px)');

// Al compactarse, la barra mantiene la misma reserva de espacio en la página.
function updateBar() {
  header.classList.toggle('compact', scrollY > 48);
}
updateBar();
addEventListener('scroll', updateBar, { passive: true });
addEventListener('pageshow', updateBar);

// El HTML en español también funciona con JavaScript desactivado.
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

function toggleLanguages(open) {
  language.setAttribute('aria-expanded', String(open));
  options.hidden = !open;
}

// Un solo juego de controles y un orden de tabulación acorde a cada ancho.
const preferences = document.createElement('div');
preferences.className = 'preferences';
preferences.append($('#theme'), $('.language'));
function arrangeControls() {
  toggleMenu(false);
  toggleLanguages(false);
  if (mobile.matches) nav.append(preferences);
  else actions.prepend(preferences);
}
arrangeControls();
mobile.addEventListener('change', arrangeControls);

menu.addEventListener('click', () => {
  toggleMenu(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus({ preventScroll: true });
});
language.addEventListener('click', () => toggleLanguages(options.hidden));
all('#languages button').forEach((button) =>
  button.addEventListener('click', () => {
    const target = document.querySelector('link[hreflang="' + button.lang + '"]');
    try {
      localStorage.setItem('max-lang', button.lang);
    } catch {
      /* Almacenamiento desactivado. */
    }
    if (button.lang !== root.lang)
      location.assign(new URL(target.href).pathname + location.search + location.hash);
    toggleLanguages(false);
    language.focus();
  }),
);
try {
  if (location.pathname === '/' && !location.hash && localStorage.getItem('max-lang') === 'en')
    location.replace('/en/' + location.search);
} catch {
  /* Preferencia opcional */
}

document.addEventListener('click', (event) => {
  if (!event.target.closest('.language')) toggleLanguages(false);
  if (!event.target.closest('#menu, .preferences')) toggleMenu(false);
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
  } else if (nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const anchors = all('nav a').filter(
  (link) =>
    link.pathname === location.pathname && link.hash && link.hash !== '#contacto' &&
    document.getElementById(link.hash.slice(1)),
);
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
if (sections.length) {
  addEventListener('scroll', markSection, { passive: true });
  addEventListener('resize', markSection);
  markSection();
}

let reset;
$('#copy')?.addEventListener('click', async () => {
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
  $('meta[name="theme-color"]').content = light ? '#f9f6ed' : '#15232d';
}
syncTheme();
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  syncTheme();
  root.dispatchEvent(new Event('themechange'));
  try {
    localStorage.setItem('max-theme', root.dataset.theme);
  } catch {
    /* La selección se mantiene durante esta visita. */
  }
});
