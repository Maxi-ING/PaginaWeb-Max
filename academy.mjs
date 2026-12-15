import { articles, byId, stages, paths, indicators } from './content/academy/index.mjs';
import { categories, levels, problems, pair } from './content/academy/schema.mjs';
import { sources } from './content/academy/sources.mjs';
import { projects } from './content/projects.mjs';

const pages = {
  academy: ['Academy', 'Academy'],
  biblioteca: ['Biblioteca', 'Library'],
  roadmap: ['Roadmap profesional', 'Career roadmap'],
  glosario: ['Glosario', 'Glossary'],
  kpis: ['Catálogo de KPIs', 'KPI catalog'],
};
const routes = { biblioteca: 'library', glosario: 'glossary', kpis: 'kpis', roadmap: 'roadmap' };
export const academyIds = [
  ...Object.keys(pages),
  ...Object.keys(categories),
  ...articles.map((a) => 'read-' + a.id),
];
export function academyPath(id, en) {
  const prefix = (en ? '/en' : '') + '/academy/';
  if (id === 'academy') return prefix;
  if (id.startsWith('read-')) {
    const a = byId.get(id.slice(5));
    return prefix + a.area + '/' + a.id + '/';
  }
  return prefix + ((en && routes[id]) || id) + '/';
}
const many = (items, render) => items.map(render).join('');
const name = (s) => s.replaceAll('-', ' ');
const glass =
  '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m16 16 5 5"/></svg>';
export function academyPage(id, en, { icon, escape, route }) {
  const lang = Number(en),
    l = (p) => p[lang],
    t = (s, e) => (en ? e : s),
    tr = (s) => l(pair(s));
  const url = (key) => academyPath(key, en);
  const read = (key) => url('read-' + key);
  const article = id.startsWith('read-') ? byId.get(id.slice(5)) : null;
  const title = l(article?.title || pages[id] || categories[id]);
  const group = articles.filter((a) => a.area === id);
  const intro = {
    academy: t(
      'Explora análisis de datos y Business Intelligence con ejemplos, consultas y decisiones de negocio.',
      'Explore data analytics and business intelligence through examples, queries and business decisions.',
    ),
    biblioteca: t(
      'Busca por concepto o combina filtros para resolver una pregunta de negocio.',
      'Search by concept or combine filters to answer a business question.',
    ),
    roadmap: t(
      'Elige un perfil o recorre las áreas en paralelo. Todos comparten criterios de calidad, lectura de datos y comunicación.',
      'Choose a role or explore areas in parallel. Every role shares data quality, interpretation and communication skills.',
    ),
    glosario: t(
      'Consulta una definición y abre su artículo para ver el ejemplo y sus límites.',
      'Look up a definition and open its article for an example and limitations.',
    ),
    kpis: t(
      'Un KPI es un indicador clave para seguir un objetivo. Usa el mismo periodo, moneda y población en cada comparación.',
      'A KPI is a key performance indicator for tracking a goal. Match period, currency and population in each comparison.',
    ),
  };
  const desc =
    article?.intro[lang] || intro[id] || title + ' · ' + group.map((a) => l(a.title)).join(' · ');
  const description = desc.length > 160 ? desc.slice(0, 156).replace(/\s+\S*$/, '') + '…' : desc;
  const link = (href, label) =>
    `<a class="ac-link" href="${href}">${label} ${icon('arrow-up-right')}</a>`;
  const links = (keys) =>
    many(Array.isArray(keys) ? keys : keys.split(' '), (key) => link(read(key), l(byId.get(key).title)));
  const nav =
    many(
      Object.keys(pages),
      (key) =>
        `<a href="${url(key)}"${id === key ? ' aria-current="page"' : ''}>${key === 'roadmap' ? 'Roadmap' : key === 'kpis' ? 'KPIs' : l(pages[key])}</a>`,
    ) + `<a class="mobile-contact" href="${route('home', en)}">${t('Portafolio', 'Portfolio')}</a>`;
  const action = `<a class="button head-link" href="${route('home', en)}">${t('Portafolio', 'Portfolio')} ${icon('arrow-up-right')}</a>`;
  const crumb = `<div class="ac-crumb"><a href="${url('academy')}">Academy</a> / ${article ? `<a data-return href="${url('biblioteca')}">${l(pages.biblioteca)}</a> / ` : ''}${article ? `<a href="${url(article.area)}">${l(categories[article.area])}</a>` : group.length ? link(url('biblioteca'), l(pages.biblioteca)) : title}</div>`;
  const header = `<h1>${title}<em>.</em></h1>`;
  const meta = (a) => `<span class="ac-meta">${l(categories[a.area])} · ${l(levels[a.level])}</span>`;
  const tileHeading = group.length ? 'h2' : 'h3';
  const tiles = (keys) =>
    `<div class="ac-grid">${many(keys, (key) => {
      const a = byId.get(key);
      return `<a class="ac-tile tone-${a.level}" href="${read(key)}"><div><span class="ac-icon">${icon(categories[a.area][2])}</span>${meta(a)}${icon('arrow-up-right')}</div><${tileHeading}>${l(a.title)}</${tileHeading}><p>${l(a.intro)}</p></a>`;
    })}</div>`;
  const search = (hint, landing = false) =>
    `<div class="ac-search enhance">${glass}<input type="search" aria-label="${t('Buscar en Academy', 'Search Academy')}" name="q" placeholder="${hint}" autocomplete="off">${landing ? `<button aria-label="${t('Buscar', 'Search')}">${icon('chevron-right')}</button>` : '<kbd>/</kbd>'}</div>`;
  function home() {
    return `<section class="ac-hero"><div><div class="ac-label"><b></b>${t('Biblioteca de datos', 'Data library')}</div>${header}
    <p>${intro.academy}</p>
    <div data-start="${url('biblioteca')}">${search(t('Buscar SQL, DAX, cohortes…', 'Search SQL, DAX, cohorts…'), true)}</div>
    <div class="ac-quick">${link(url('biblioteca'), t('Ver los ' + articles.length + ' artículos', 'All ' + articles.length + ' articles'))}${link(url('roadmap'), t('Elegir una ruta', 'Explore paths'))}</div></div>
    <img class="ac-art" alt="" width="520" height="360" src="/assets/academy.svg"></section>
    <section class="ac-section"><div class="ac-row"><h2>${t('Lecturas recomendadas', 'Recommended reading')}</h2></div>${tiles(['graficos', 'ventanas', 'databricks'])}</section>
    <section class="ac-section" id="areas"><h2>${t('Explora por área', 'Explore by area')}</h2><div class="ac-grid">${many(Object.entries(categories), ([key, c]) => `<a class="ac-cat" href="${url(key)}">${icon(c[2])}<span>${l(c)}<small>${articles.filter((a) => a.area === key).length} ${t('artículos', 'articles')}</small></span>${icon('chevron-right')}</a>`)}</div></section>
    <section class="ac-section"><h2>${t('De la pregunta al caso', 'From question to case')}</h2><div class="ac-grid">${many(
      [
        ['ventas', 'ventas', '¿Por qué cambia el ticket?|Why does order value change?'],
        ['clientes', 'clientes', '¿Quién vuelve a comprar?|Who buys again?'],
        ['calidad', 'etl', '¿Qué ventas entran al reporte?|Which sales belong in the report?'],
      ],
      ([problem, key, q]) =>
        `<div class="ac-tile"><h3>${tr(q)}</h3>${link(url('biblioteca') + '?problem=' + problem, t('Consultar artículos', 'Browse articles'))}${link(route(key, en), l(projects.find((p) => p.id === key).title))}</div>`,
    )}</div></section>
    <p class="ac-note">${t('Los niveles indican la dificultad de lectura. Consulta la experiencia y formación de Max en el portafolio.', 'Levels describe reading difficulty. See the portfolio for Max’s experience and training.')}</p>`;
  }
  function library() {
    const select = (key, label, entries) =>
      `<label>${label}<select name="${key}"><option value="">${t('Todo', 'All')}</option>${many(entries, ([k, v]) => `<option value="${k}">${v}</option>`)}</select></label>`;
    const options = (obj) => Object.entries(obj).map(([k, v]) => [k, l(v)]);
    const indicatorTerms = (area) => indicators
      .filter(([key]) => key === area)
      .flatMap(([, term]) => ['KPI', 'KPIs', 'indicador', 'indicadores', 'metrics', ...term]);
    const tech = [...new Set(articles.flatMap((a) => a.tools))].sort().map((k) => [k, name(k)]);
    return `<div data-library>${search(t('Buscar un tema o KPI', 'Search a topic or KPI'))}
    <details class="ac-filter-box enhance" open><summary>${t('Filtros', 'Filters')} <span data-active></span>${icon('chevron-down')}</summary><div class="ac-options">${select('area', t('Área', 'Area'), options(categories))}${select('tools', t('Tecnología', 'Technology'), tech)}${select('level', t('Nivel', 'Level'), options(levels))}${select('problem', t('Problema de negocio', 'Business problem'), options(problems))}</div></details>
    <div class="ac-row enhance"><output aria-live="polite"></output><button data-clear>${t('Limpiar filtros', 'Clear filters')}</button></div>
    <div class="ac-kpi-link">${link(url('kpis'), t('Consultar los ' + indicators.length + ' indicadores (KPIs)', 'Browse all ' + indicators.length + ' KPIs'))}</div>
    <p hidden data-none>${t('Sin resultados. Prueba otro término o quita un filtro.', 'No results. Try another term or remove a filter.')}</p>
    ${many(articles, (a) => `<a class="ac-item" href="${read(a.id)}" data-area="${a.area}" data-level="${a.level}" data-tools="${a.tools.join(' ')}" data-problem="${a.problem}" data-terms="${escape([a.id, ...a.title, ...indicatorTerms(a.id), ...a.tools.map(name), l(problems[a.problem]), ...a.steps.map(l), l(a.example), l(a.caution), ...(a.code || [])].join(' ').replaceAll('\n', ' '))}"><div>${meta(a)}<h2>${l(a.title)}</h2><p>${l(a.intro)}</p></div>${icon('chevron-right')}</a>`)}
    <button class="button enhance" data-more>${t('Mostrar más', 'Show more')}</button></div>`;
  }
  function roadmap() {
    return `<section class="ac-section"><h2>${t('Base común', 'Shared foundation')}</h2><p>${t('Empieza por estos cinco temas. Después elige un perfil y sigue sus lecturas en orden para resolver el reto propuesto.', 'Start with these five topics. Then choose a role and follow its readings in order to tackle the suggested task.')}</p><div class="ac-links">${links('roles consultas dispersion faltantes narrativa')}</div>
    <h2>${t('Especialidades', 'Specializations')}</h2>${many(paths, ([role, goal, keys], i) => `<details${i === 0 ? ' open' : ''}><summary>${role}${icon('chevron-down')}</summary><div class="inside"><p>${tr(goal)}</p><div class="ac-links">${links(keys)}</div></div></details>`)}</section>
    <section class="ac-section"><h2>${t('Mapa de conocimientos', 'Knowledge map')}</h2>${many(stages, ([label, keys], i) => `<div class="ac-step"><h3><em>${String(i + 1).padStart(2, '0')}</em> ${tr(label)}</h3><div class="ac-links">${links(keys)}</div></div>`)}</section>`;
  }
  function glossary() {
    const items = [...articles].sort((a, b) => l(a.title).localeCompare(l(b.title), t('es', 'en')));
    const groups = Object.groupBy(items, (a) => l(a.title)[0].normalize('NFD')[0].toUpperCase());
    return `<div class="ac-links">${links('medidas etl rfm almacen')}${link(url('kpis'), l(pages.kpis))}</div><div class="ac-letters">${many(Object.keys(groups), (k) => `<a href="#letter-${k}">${k}</a>`)}</div>${many(Object.entries(groups), ([k, list]) => `<section class="ac-section" id="letter-${k}"><h2>${k}</h2>${many(list, (a) => `<div class="ac-definition">${link(read(a.id), l(a.title))}<p>${l(a.intro)}</p></div>`)}</section>`)}`;
  }
  function kpis() {
    const groups = Object.keys(Object.groupBy(indicators, (x) => x[0]));
    return `<div class="ac-links">${many(groups, (k) => link('#' + k, l(byId.get(k).title)))}</div>${many(
      groups,
      (k) =>
        `<section id="${k}" class="ac-section"><h2>${l(byId.get(k).title)}</h2><div class="ac-grid">${many(
          indicators.filter((row) => row[0] === k),
          ([, term, def, formula, result, note]) =>
            `<div class="ac-tile"><h3>${l(term)}</h3><p>${l(def)}</p><strong>${l(formula)}</strong><em>${l(result)}</em><p>${l(note)}</p></div>`,
        )}</div>${link(read(k), t('Leer el caso', 'Read the case'))}</section>`,
    )}`;
  }
  function lesson(a) {
    const [, , , defaultProject, course] = categories[a.area];
    const project = projects.find((p) => p.lesson === a.id)?.id ||
      ({ clientes: 'clientes', cohortes: 'clientes', etl: 'etl', ventas: 'nexamart' })[a.id] ||
      (a.area === 'negocio' ? null : defaultProject);
    const parts = [
      [
        'how',
        t('Cómo aplicarlo', 'How to apply it'),
        `<ol>${many(a.steps, (s) => `<li>${l(s)}</li>`)}</ol>`,
      ],
      ['case', t('Ejemplo ilustrativo', 'Worked example'), `<p>${l(a.example)}</p>`],
      ['pitfall', t('Qué revisar', 'What to check'), `<p>${l(a.caution)}</p>`],
      [
        'related',
        t('Lecturas relacionadas', 'Related reading'),
        `<div class="ac-links">${links(a.related)}</div>`,
      ],
      [
        'sources',
        t('Fuentes y recursos', 'Sources and resources'),
        `<div class="ac-links">${many(a.refs, (k) => link(sources[k][1], sources[k][0]))}</div>`,
      ],
    ];
    if (a.area === 'negocio')
      parts[1][2] += link(url('kpis') + '#' + a.id, t('Ver fórmulas y ejemplos de KPIs', 'See KPI formulas and examples'));
    if (a.code)
      parts[1][2] += `<div class="ac-code"><div>${a.code[0]}<button class="enhance" data-copy>${icon('copy')}<span aria-live="polite">${t('Copiar', 'Copy')}</span></button></div><pre tabindex="0"><code>${escape(a.code[lang + 1] || a.code[1])}</code></pre></div>${a.result ? `<p>${tr(a.result)}</p>` : ''}`;
    if (a.table)
      parts[1][2] += `<div class="ac-scroll" role="region" aria-label="${t('Tabla de ejemplo', 'Example table')}" tabindex="0"><table><thead><tr>${many(a.table.slice(0, 3), (x) => `<th scope="col">${tr(x)}</th>`)}</tr></thead><tbody>${many(a.table.slice(3), (row) => `<tr>${many(row, (c) => `<td>${tr(c)}</td>`)}</tr>`)}</tbody></table></div>`;
    if (a.flow)
      parts[0][2] += `<div class="ac-flow">${many(a.flow, (s) => `<span>${tr(s)}</span>`)}</div>`;
    if (a.bars)
      parts[1][2] += many(
        a.bars,
        ([label, n]) =>
          `<div class="ac-bar">${tr(label)} <meter aria-label="${tr(label)}" min="0" max="100" value="${n}"></meter>${n}%</div>`,
      );
    if (project || course)
      parts.push([
        'portfolio',
        t('En el portafolio', 'In the portfolio'),
        `<div class="ac-links">${project ? link(route(project, en), l(projects.find((p) => p.id === project).title)) : ''}${course ? link(route('home', en) + '#curso-' + course, t('Formación relacionada', 'Related training')) : ''}</div>`,
      ]);
    const index = many(parts, ([key, label]) => `<a href="#${key}">${label}</a>`);
    return `<div class="ac-layout"><article>${meta(a)}${header}<p class="ac-intro">${l(a.intro)}</p>
    ${a.level ? `<div class="ac-before">${t('Antes de empezar', 'Before you start')} · ${links(a.related[0])}</div>` : ''}
    <details class="ac-toc"><summary>${t('En este artículo', 'In this article')}${icon('chevron-down')}</summary>${index}</details>
    ${many(parts, ([key, label, body]) => `<section id="${key}"><h2>${label}</h2>${body}</section>`)}
    </article><aside aria-label="${t('Índice', 'Contents')}"><strong>${t('En este artículo', 'In this article')}</strong>${index}${link(url('biblioteca'), t('Buscar otro tema', 'Find another topic'))}</aside></div>`;
  }
  const views = { academy: home, biblioteca: library, roadmap, glosario: glossary, kpis };
  const body =
    id === 'academy'
      ? home()
      : crumb +
        (article
          ? lesson(article)
          : header +
            (group.length
              ? `<div class="ac-links">${link(url('biblioteca') + '?area=' + id, t('Filtrar en biblioteca', 'Filter in library'))}${id === 'negocio' ? link(url('kpis'), l(pages.kpis)) : ''}</div>` +
                tiles(group.map((a) => a.id))
              : `<p class="ac-intro">${intro[id]}</p>` + views[id]()));
  return {
    title,
    interactive: Boolean(article || id === 'academy' || id === 'biblioteca'),
    description,
    nav,
    action,
    body: `<div class="wrap ac ${id === 'academy' ? 'ac-home' : ''}">${body}</div>`,
  };
}
