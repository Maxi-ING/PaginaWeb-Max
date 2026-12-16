import { infoPages, photos, siteInfo } from './content/site-info.mjs';
import { academyIds, academyPage, academyPath } from './academy.mjs';
import { skillMap } from './content/academy/schema.mjs';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { compile } from 'sass';
import { projects } from './content/projects.mjs';
import { areas, courses, topics, levels } from './content/learning.mjs';

const template = readFileSync('index.html', 'utf8');
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const fallback = process.env.VERCEL ? 'https://paginaweb-max.vercel.app' : 'http://localhost:4173';
const origin = new URL(
  process.env.SITE_URL || (domain ? 'https://' + domain : fallback),
).origin;
if (!origin.startsWith('https://') && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin))
  throw Error('SITE_URL must be HTTPS or local');
const urls = [];
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/css', { recursive: true });
for (const dir of ['assets', 'js']) cpSync(dir, 'dist/' + dir, { recursive: true });
writeFileSync('dist/css/main.css', compile('scss/main.scss', { style: 'compressed' }).css);

writeFileSync('dist/css/academy.css', compile('scss/academy.scss', { style: 'compressed' }).css);
const icon = (id) => `<svg class="icon" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const list = (array, render) => array.map(render).join('');
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const route = (id, en) => {
  const home = en ? '/en/' : '/';
  if (academyIds.includes(id)) return academyPath(id, en);
  if (id === 'home') return home;
  if (infoPages[id]) return home + infoPages[id].paths[Number(en)] + '/';
  if (id === 'brief') return home + (en ? 'recruiter/' : 'reclutador/');

  return home + (en ? 'projects/' : 'proyectos/') + id + '/';
};

function render(en, id, project) {
  const t = (es, english) => (en ? english : es);
  const l = (pair) => pair[Number(en)];
  const lang = t('es', 'en'),
    home = route('home', en),
    brief = route('brief', en),
    path = route(id, en);
  const cv = '/assets/Max-Huaman-CV' + t('', '-EN') + '.pdf';
  const view = t('Modo reclutador', 'Recruiter view');
  const portfolio = t('Portafolio', 'Portfolio');
  const ac = academyIds.includes(id) ? academyPage(id, en, { icon, escape, route }) : null;
  const info = infoPages[id];
  const title = info ? l(info.title) + ' | Max Huaman Tocto' : ac
    ? ac.title +
      (id === 'academy' ? ' · Data Analytics & BI' : ' | Academy') +
      ' | Max Huaman Tocto'
    : (project
        ? l(project.title)
        : id === 'brief'
          ? view
          : t('Analista de Datos', 'Data Analyst')) + ' | Max Huaman Tocto';
  const headline = (p) =>
    p.id === 'etl' ? l(p.metric) + ' ' + l(p.label) : t('El ', '') + l(p.metric) + ' ' + l(p.label);
  const description = info
    ? (id === 'privacy'
      ? t('Cómo se gestionan tus preferencias, búsquedas y mensajes en el portafolio y Academy.', 'How preferences, searches and messages are handled on this portfolio and Academy.')
      : t('Fuentes, fotografías y licencias del portafolio de Max Huaman Tocto.', 'Sources, photographs and licenses for Max Huaman Tocto’s portfolio.'))
    : ac
    ? ac.description
    : project
      ? headline(project)
      : id === 'brief'
        ? t(
            'Perfil, formación, proyectos, CV y contacto de Max Huaman en un minuto.',
            'Skills, education, projects, CV and contact details in one minute.',
          )
        : t(
            'Analista de datos en Lima. Explora cómo uso SQL, Power BI, Excel y Python para analizar ventas, retención y calidad de datos.',
            'Data analyst in Lima. Explore how I use SQL, Power BI, Excel and Python to analyze sales, retention and data quality.',
          );
  const pageAssets = ac
    ? '<link rel="stylesheet" href="/css/academy.css">' +
      (ac.interactive ? '<script src="/js/academy.js" defer></script>' : '')
    : id === 'home' ? '<script src="/js/portfolio.js" defer></script>' : '';
  const preview = ac ? 'academy' : project?.id || 'portfolio';
  const localized = en && ['ventas', 'clientes', 'etl'].includes(preview) ? '-en' : '';
  const previewAlt = ac ? 'Academy · Max Huaman Tocto' : project ? l(project.image.title) : 'Max Huaman Tocto · Data Analytics & BI';
  const font = id === 'home' ? '<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/fraunces.woff2" crossorigin>' : '';
  const head = `${font}${pageAssets}<title>${escape(title)}</title>
 <meta name="description" content="${escape(description)}">
 <meta property="og:title" content="${escape(title)}">
 <meta property="og:description" content="${escape(description)}">
 <meta property="og:type" content="${project || id.startsWith('read-') ? 'article' : 'website'}">
 <meta property="og:locale" content="${t('es_PE', 'en_US')}">
 <meta property="og:site_name" content="Max Huaman Tocto">
 <meta property="og:image" content="${origin}/assets/social/${preview}${localized}.jpg">
 <meta property="og:image:alt" content="${escape(previewAlt)}">
 <meta property="og:image:width" content="1200">
 <meta property="og:image:height" content="630">
 <meta property="og:image:type" content="image/jpeg">
 <meta name="twitter:card" content="summary_large_image">
 <meta property="og:url" content="${origin + path}">
 <link rel="canonical" href="${origin + path}">
 <link rel="alternate" hreflang="es" href="${origin + route(id, false)}">
 <link rel="alternate" hreflang="en" href="${origin + route(id, true)}">`;
  const isBrief = id === 'brief';
  const returnHome = isBrief || ac;
  const logo = '<img src="/assets/max.svg" width="43" height="33" alt=""><span>Max HT</span>';
  const brand = returnHome
    ? `<span class="brand">${logo}</span>`
    : `<a href="${home}#inicio" class="brand" aria-label="${t('Max HT · Inicio', 'Max HT · Home')}">${logo}</a>`;
  // Un solo control para cambiar de vista, también cuando el menú está abierto.
  const action = returnHome
    ? `<a class="button head-link" href="${home}">${icon('chevron-left')} ${portfolio}</a>`
    : `<a class="button head-link" href="${brief}">${view} ${icon('arrow-up-right')}</a>`;
  const links = isBrief ? [
    ['#contacto', 'Contacto', 'Contact'],
    ['#resultados', 'Proyectos y formación', 'Projects and training'],
  ] : [
    [home + '#proyectos', 'Proyectos', 'Projects'],
    [home + '#sobre-mi', 'Sobre mí', 'About'],
    [home + '#habilidades', 'Conocimientos', 'Skills'],
    [route('academy', en), 'Academy', 'Academy'],
  ];
  const nav = list(links, ([href, es, english]) => `<a href="${href}">${t(es, english)}</a>`);
  const email = 'htmaximo3904@gmail.com';
  const legal = `<div class="wrap legal">
    <span>© 2026 Max Huaman Tocto · ${t('Contenido propio', 'Original content')}</span>
    ${list(Object.entries(infoPages), ([key, page]) => key === id
      ? `<span aria-current="page">${l(page.title)}</span>`
      : `<a href="${route(key, en)}">${l(page.title)}</a>`)}
  </div>`;
  const album = `<figure class="album" role="group" aria-label="${t('Fotografías ilustrativas de tecnología', 'Illustrative technology photos')}">
    <div class="photo-stage">${list(photos, (p, i) => `<div class="photo" ${i ? 'hidden' : ''}>
      <img loading="lazy" decoding="async" src="/assets/about/${p.id}.webp" width="940" height="${i ? 627 : 670}" alt="${l(p.alt)}">
    </div>`)}</div>
    <div class="print-detail" aria-hidden="true"><img loading="lazy" src="/assets/about/${photos[1].id}.webp" alt="" width="940" height="627"></div>
    <figcaption>
      <button class="enhance" data-prev aria-label="${t('Foto anterior', 'Previous photo')}">${icon('chevron-left')}</button>
      <span aria-live="polite" aria-atomic="true">${list(photos, (p, i) =>
        `<span class="byline" ${i ? 'hidden' : ''}>${i + 1} / ${photos.length} · ${t('Foto de', 'Photo by')} ${p.author}</span>`)}</span>
      <button class="enhance" data-next aria-label="${t('Foto siguiente', 'Next photo')}">${icon('chevron-right')}</button>
    </figcaption>
  </figure>`;
  const contact = `<div class="social" id="contacto" role="group" aria-label="${t('Contacto', 'Contact')}">
    <div class="email">
      <a href="mailto:${email}">${email}</a>
      <button class="enhance" id="copy" aria-label="${t('Copiar correo', 'Copy email')}">${icon('copy')}${icon('check')}</button>
    </div>
    <div class="profiles">
      <a href="https://www.linkedin.com/in/max-huaman-data/" aria-label="LinkedIn" title="LinkedIn">${icon('linkedin')}</a>
      <a href="https://github.com/Maxi-ING" aria-label="GitHub" title="GitHub">${icon('github')}</a>
    </div>
    <span id="notice" role="status"></span>
  </div>`;
  const thanks = ac
    ? t('Gracias por aprender conmigo', 'Thank you for learning with me')
    : t('Gracias por tu tiempo', 'Thank you for your time');
  const message = ac
    ? t('Me alegra que hayas pasado por Academy. Espero que alguno de estos ejemplos te sirva en tu próximo análisis.',
        'I’m glad you stopped by Academy. I hope you find an example here that helps with your next analysis.')
    : project
      ? t('Aprecio que te hayas tomado el tiempo de explorar este proyecto y conocer cómo llegué a mis conclusiones.',
          'I appreciate you taking the time to explore this project and see how I reached my conclusions.')
      : t('Me alegra que hayas llegado hasta aquí. Aprecio que hayas dedicado parte de tu día a conocer mi trabajo.',
          'I’m glad you made it this far. I appreciate you taking a moment out of your day to get to know my work.');
  const caseUrl = (p) => route(p.id, en);
  const more = (href, text) =>
    `<a class="text-link" href="${href}">${text} ${icon('arrow-up-right')}</a>`;
  const related = (ids) =>
    list(ids, (key) => {
      const p = projects.find((x) => x.id === key);
      return more(caseUrl(p), l(p.title));
    });
  const menu = (name, label, items) =>
    `<label>${label}<select name="${name}"><option value="">${t('Todo', 'All')}</option>${list(Object.entries(items), ([key, value]) => `<option value="${key}">${l(value)}</option>`)}</select></label>`;
  const filters = (controls) =>
    `<div class="filters enhance">${controls}<output aria-live="polite"></output></div>`;
  const empty = `<div class="empty" hidden><p>${t('No hay coincidencias con esos filtros.', 'No items match those filters.')}</p><button class="reset text-link">${t('Ver todo', 'Clear filters')} ${icon('arrow-up-right')}</button></div>`;
  const heading = (txt) => `<h2>${txt}<em>.</em></h2>`;
  const imageUrl = (p) => '/assets/projects/' + p.id + '.webp';
  const poster = (p, priority = false) =>
    `<img src="${imageUrl(p)}" width="${p.image.width}" height="${p.image.height}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} alt="${l(p.image.title)}">`;
  // Aplazar imágenes fuera de pantalla y conservar una versión sin JavaScript.
  const delayed = (p) => {
    const image = poster(p);
    return `<template data-poster>${image}</template><noscript>${image}</noscript>`;
  };
  const slides = list(
    projects,
    (p, i) =>
      `<a class="slide" href="${caseUrl(p)}" aria-label="${l(p.title)}" ${i ? 'hidden' : ''}>
       <span class="screen">${i ? delayed(p) : poster(p, true)}</span>
       <span class="screen-label">${l(p.title)} ${icon('arrow-up-right')}</span>
     </a>`,
  );
  const dots = list(
    projects,
    (p, i) => `<button aria-label="${l(p.title)}" aria-pressed="${!i}"></button>`,
  );
  const gallery = `<section class="wrap section" id="proyectos" data-filter>
 <div class="section-top">${heading(t('Proyectos destacados', 'Featured projects'))}${more('https://github.com/Maxi-ING?tab=repositories', t('Ver todo en GitHub', 'All repositories'))}</div>
 ${filters(menu('area', t('Área', 'Area'), { bi: areas.bi, quality: areas.quality, analysis: areas.analysis }))}
 <div class="grid">${list(
   projects,
   (p) => `<article class="project" data-entry data-area="${p.area}">
 <a href="${caseUrl(p)}"><div class="poster">${delayed(p)}</div>
 <div class="caption"><div><p class="stack">${l(areas[p.area])} · ${p.stack}</p><h3>${l(p.title)}</h3></div>${icon('arrow-up-right')}</div>
 <p>${headline(p)}</p></a></article>`,
 )}</div>${empty}</section>`;
  const skills = `<section class="wrap section" id="habilidades" data-filter>
 <div class="section-top">${heading(t('Tecnologías y conocimientos', 'Technology and skills'))}
 <a class="text-link" href="#certificaciones">${t('Formación y certificados', 'Courses and credentials')} ${icon('arrow-down')}</a></div>
 <p class="lead">${t('Explora lo que aplico, lo que estudié y hacia dónde quiero crecer. Abre cada tema para ver un ejemplo.', 'Explore what I use, what I studied and what I plan to learn. Open a topic for an example.')}</p>
 ${filters(menu('area', t('Área', 'Area'), areas) + menu('level', t('Experiencia', 'Experience'), levels) + `<label>${t('Buscar', 'Search')}<input type="search" name="q" placeholder="SQL, DAX, Spark…"></label>`)}
 <div class="topics">${list(
   topics,
   (
     x,
   ) => `<details id="tema-${x.id}" data-entry data-area="${x.areas.join(' ')}" data-level="${x.level}">
 <summary>${icon(x.icon)}<span><small>${l(levels[x.level])}</small>${l(x.title)}</span>${icon('chevron-down')}</summary>
 <div class="inside"><p>${l(x.detail)}</p><div class="refs">${skillMap[x.id] ? more(academyPath('read-' + skillMap[x.id], en), t('Leer en Academy', 'Read in Academy')) : ''}${related(x.cases)}${list(
   x.certs,
   (key) => {
     const course = courses.find((c) => c.id === key);
     return more('#curso-' + key, course.provider + ' · ' + l(course.title));
   },
 )}</div></div></details>`,
 )}</div>${empty}</section>`;
  const training = `<section class="wrap section" id="certificaciones">
 ${heading(t('Formación y certificados', 'Courses and credentials'))}
 <p class="lead">${t('Abre la credencial original para verificar el curso y su emisor.', 'Open the original credential to verify the course and issuer.')}</p>
 <div class="records">${list(
   courses,
   (c) => `<article id="curso-${c.id}">
 <small>${icon('award')} ${c.provider} · ${c.id === 'cisco' ? t('Insignia de curso', 'Course badge') : t('Certificado de finalización', 'Completion certificate')}</small>
 <h3>${l(c.title)}</h3><p>${l(c.detail)}</p>
 <div class="refs">${related(c.cases)}</div>${more(c.url, t('Ver credencial', 'View credential'))}</article>`,
 )}</div></section>`;
  const profile = `<section class="wrap section short"><p class="eyebrow">${view} · Lima, ${t('Perú', 'Peru')}</p>
 <h1>Max Huaman Tocto<span>${t('Analista de Datos', 'Data Analyst')} · BI</span></h1>
 <p class="lead">${t('Estudio Ingeniería de Sistemas e Informática en la Universidad Tecnológica del Perú. Busco prácticas en análisis de datos. Uso SQL, Power BI, Excel y Python para validar ventas y estudiar la recompra de clientes.', 'I study Systems and Computer Engineering at Universidad Tecnológica del Perú. I’m seeking a data analytics internship. I use SQL, Power BI, Excel and Python to validate sales and study repeat purchases.')}</p>
 <div class="cta"><a class="button primary" href="${cv}" download>${icon('download')} ${t('Descargar CV', 'Download CV')}</a>
 ${contact}</div>
 <div class="brief-grid" id="resultados"><div><h2>${t('Resultados destacados', 'Selected results')}</h2>
 ${list(projects, (p) => `<a class="result" href="${caseUrl(p)}"><b>${l(p.title)} ${icon('arrow-up-right')}</b><p>${headline(p)}</p></a>`)}</div>
 <div><h2>${t('Formación complementaria', 'Course credentials')}</h2>${list(courses, (c) => `<a class="result" href="${c.url}"><small>${c.provider} · ${c.id === 'cisco' ? t('Insignia', 'Badge') : t('Curso finalizado', 'Course completed')}</small>${l(c.title)} ${icon('arrow-up-right')}</a>`)}
 </div></div></section>`;

  function report(p) {
    const repo = 'https://github.com/Maxi-ING/' + p.repo + '/';
    const labels = [
      ['Contexto', 'Context'],
      ['Pregunta de negocio', 'Business question'],
      ['Datos y método', 'Data and method'],
      ['Resultados', 'Findings'],
      ['Qué probaría', 'What I would test'],
    ];
    const types = {
      text: 'texto',
      integer: 'entero',
      boolean: 'booleano',
      number: 'número',
      datetime: 'fecha y hora',
    };
    const fields = `<details><summary>${t('Diccionario de datos e indicador', 'Data dictionary and metric')} ${icon('chevron-down')}</summary><div class="inside">
 <dl>${list(p.fields, ([name, type, es, english]) => `<dt>${name} · ${t(types[type] || type, type)}</dt><dd>${t(es, english)}</dd>`)}</dl>
 <h3>${l(p.kpi)}</h3><p>${l(p.kpi.slice(2))}</p></div></details>`;
    const sample = p.change
      ? `<div class="sample">${list([t('Antes', 'Before'), t('Después', 'After')], (label, i) => `<div><small>${label}</small><p>${l(p.change.slice(i * 2))}</p></div>`)}</div>`
      : '';
    return `<article class="wrap section report">
 <div class="split"><div><p class="eyebrow">${p.stack}</p><h1>${l(p.title)}</h1>
 <p class="metric"><strong>${l(p.metric)}</strong> ${l(p.label)}</p></div>
 <figure><a href="${imageUrl(p)}">${poster(p, true)}</a><figcaption>${l(p.image.title)} · <a href="${repo}blob/main/${p.image.source}">${t('Ver original', 'View original')}</a></figcaption></figure></div>
 <div class="case-body"><div>
 ${list(p.steps, (pair, i) => `<section><h2><small>0${i + 1}</small> ${l(labels[i])}</h2><p>${l(pair)}</p>${i === 2 ? sample + fields : ''}</section>`)}
 </div><div class="sources"><h2>${t('Fuentes', 'Sources')}</h2>
 ${more(repo, 'GitHub') + more('https://flower-jasmine-a3b.notion.site/' + p.notion, 'Notion') + more(p.data.startsWith('https') ? p.data : repo + p.data, t('Datos', 'Data')) + more(repo + p.proof, t('Ver evidencia', 'View evidence'))}
 <h2>${t('Técnica en Academy', 'Technique in Academy')}</h2>
 ${more(academyPath('read-' + p.lesson, en), l(p.technique))}
 <h2>${t('Conocimientos', 'Skills')}</h2>
 ${list(
   topics.filter((x) => x.cases.includes(p.id)),
   (x) => more(home + '#tema-' + x.id, l(x.title)),
 )}
 </div></div></article>`;
  }
  const parts = {
    head,
    album,
    legal,
    brand,
    contact,
    thanks,
    message,
    lang,
    nav: ac?.nav || nav,
    action,
    slides,
    dots,
    gallery,
    skills,
    courses: training,
  };
  let html = template;
  if (id !== 'home')
    html = html.replace(
      /<!-- home -->[\s\S]+?<!-- end-home -->/,
      () => info ? siteInfo(id, t, email) : ac?.body || (project ? report(project) : profile),
    );
  html = html
    .replace(/\{\{(\w+)\}\}/g, (_, key) => parts[key])
    .replace(
      /\s+data-en="([^"]+)"\s*>([^<]*)</g,
      (_, english, es) => '>' + t(es.trim(), english) + '<',
    )
    .replace(
      /aria-label="([^"]+)"\s+data-label="([^"]+)"/g,
      (_, es, english) => `aria-label="${t(es, english)}"`,
    )
    .replace('/assets/Max-Huaman-CV.pdf', cv);
  if (en)
    html = html
      .replace('>ES</span', '>EN</span')
      .replace('lang="es" aria-pressed="true"', 'lang="es" aria-pressed="false"')
      .replace('lang="en" aria-pressed="false"', 'lang="en" aria-pressed="true"');
  if (/data-en=|data-label=|undefined|\{\{/.test(html))
    throw Error('Missing translation or field on ' + path);
  urls.push(origin + path);
  mkdirSync('dist' + path, { recursive: true });
  writeFileSync('dist' + path + 'index.html', html);
}
for (const en of [false, true]) {
  render(en, 'home');
  render(en, 'brief');
  for (const id of Object.keys(infoPages)) render(en, id);
  for (const id of academyIds) render(en, id);
  for (const p of projects) render(en, p.id, p);
}
writeFileSync(
  'dist/404.html',
  `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>404 | Max Huaman</title><script src="/js/theme.js"></script><link rel="icon" href="/assets/max.svg"><link rel="stylesheet" href="/css/main.css"><main class="wrap section"><h1>404<span>Página no encontrada</span><span lang="en">Page not found</span></h1><div class="cta"><a class="button primary" href="/">Ir al portafolio</a><a class="button" href="/academy/">Academy</a><a lang="en" class="button" href="/en/">View portfolio in English</a></div></main></html>`,
);
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${list(urls, (url) => `<url><loc>${url}</loc></url>`)}</urlset>`,
);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
console.log(urls.length, 'pages + 404', origin);
