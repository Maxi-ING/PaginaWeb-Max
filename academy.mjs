import { practice } from './content/academy/practice.mjs';
import { topics, groups } from './content/academy/topics.mjs';
import { phases, rows, steps, stepFor, review } from './content/academy/roadmap.mjs';
import { toolGroups, logoMark } from './content/tools.mjs';
const toolIndex = new Map(toolGroups.flatMap(group => group.tools).map(tool => [tool[0], tool]));
import { articles, byId, paths, indicators } from './content/academy/index.mjs';
import { categories, levels, problems, pair } from './content/academy/schema.mjs';
import { sources } from './content/academy/sources.mjs';
import { projects } from './content/projects.mjs';

const topicIndex = new Map(topics.map(item => [item.id, item]));
const pages = {
  repaso: ['Repaso activo', 'Active review'],
  academy: ['Academy', 'Academy'],
  biblioteca: ['Biblioteca', 'Library'],
  roadmap: ['Ruta del analista de datos', 'Data analyst roadmap'],
  glosario: ['Glosario', 'Glossary'],
  temas: ['Temas', 'Topics'],
  kpis: ['Fórmulas de KPIs', 'KPI formulas'],
};
const routes = { repaso: 'review', biblioteca: 'library', glosario: 'glossary', temas: 'topics', kpis: 'kpis', roadmap: 'roadmap' };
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
    repaso: t(
      'Intenta responder sin mirar tus notas. Explica por qué y luego compara tu respuesta con la solución.',
      'Try to answer without looking at your notes. Explain why, then compare your answer with the solution.',
    ),
    academy: t(
      'Aquí reúno mis apuntes de análisis de datos. Puedes buscar un tema o seguir la ruta desde el principio.',
      'These are my data analysis notes. Look up a topic or follow the roadmap from the beginning.',
    ),
    biblioteca: t(
      'Busca un concepto, una herramienta o una pregunta de negocio.',
      'Search for a concept, tool or business question.',
    ),
    roadmap: t(
      'Abre un paso para ver qué estudiar y practicar. Cuando el camino se divida, elige una opción.',
      'Open a step to see what to study and practice. When the path splits, choose one option.',
    ),
    glosario: t(
      'Elige una letra y abre un término para ver su ejemplo. Antes de leer la definición, intenta explicarlo con tus palabras.',
      'Choose a letter and open a term to see an example. Before reading its definition, try explaining it in your own words.',
    ),
    temas: t('Conceptos de análisis de datos explicados con ejemplos de negocio.', 'Data analytics concepts explained through business examples.'),
    kpis: t(
      'Un KPI (Key Performance Indicator) mide el avance hacia un objetivo. Usa el mismo periodo, moneda y población en cada comparación.',
      'A key performance indicator (KPI) tracks progress toward a goal. Match period, currency and population in each comparison.',
    ),
  };
  const desc =
    article?.intro[lang] || intro[id] || title + ' · ' + group.map((a) => l(a.title)).join(' · ');
  const description = desc.length > 160 ? desc.slice(0, 156).replace(/\s+\S*$/, '') + '…' : desc;
  const link = (href, label) =>
    `<a class="ac-link" href="${href}">${label}${href.startsWith('https://') ? icon('arrow-up-right') : ''}</a>`;
  const links = (keys) =>
    many(Array.isArray(keys) ? keys : keys.split(' '), (key) => link(read(key), l(byId.get(key).title)));
  const nav = many(
    Object.keys(pages).filter(key => key !== 'kpis' && key !== 'repaso'),
    (key) =>
      `<a href="${url(key)}"${(id === 'kpis' ? 'temas' : id) === key ? ' aria-current="page"' : ''}>${key === 'roadmap' ? 'Roadmap' : l(pages[key])}</a>`,
  );
  const crumb = id === 'kpis'
    ? `<div class="ac-crumb"><a href="${url('temas')}">${icon('chevron-left')}${t('Volver a Temas', 'Back to Topics')}</a></div>`
    : article
    ? `<div class="ac-crumb"><a data-return hidden href="${url('biblioteca')}">${l(pages.biblioteca)}</a><a href="${url(article.area)}">${icon('chevron-left')}${l(categories[article.area])}</a></div>`
    : '';
  const header = `<h1>${title}</h1>`;
  const meta = (a) => `<span class="ac-meta">${l(categories[a.area])} · ${l(levels[a.level])}</span>`;
  const brief = key => l(practice[key].summary || topicIndex.get(key).definition);
  const reference = key => byId.has(key) ? read(key) : url('temas') + '#tema-' + key;
  const drill = key => link(url('repaso') + '#quiz-' + key,
    t('Practicar', 'Practice') + '<span class="sr"> · ' + l(topicIndex.get(key).title) + '</span>');
  const session = () => link(url('repaso'), t('Repaso activo', 'Active review') + '<span data-due></span>');
  function question(key, inSession = false) {
    const item = practice[key];
    const label = l(topicIndex.get(key).title);
    return `<div class="recall" data-recall="${key}">
      ${inSession ? `<h2 tabindex="-1">${l(item.question)}</h2>` : `<p>${l(item.question)}</p>`}
      <details><summary>${t('Ver solución', 'Show solution')}${icon('chevron-down')}</summary>
        <div class="inside"><p>${l(item.answer)}</p>
          ${inSession ? link(reference(key), label) : ''}
          <div class="rate enhance">
            <button type="button" data-grade="again">${t('Necesito practicar', 'Practice again')}</button>
            <button type="button" data-grade="known">${t('Lo recordé', 'I remembered')}</button>
          </div>
          <p class="review-note" role="status"></p>
        </div>
      </details>
    </div>`;
  }
  function study() {
    return `<div class="study" data-session>
      <div class="study-level enhance" role="group" aria-label="${t('Nivel de repaso', 'Review level')}">
        <button type="button" data-mode="all" aria-pressed="true">${t('Mi repaso', 'My review')}</button>
        ${many(levels, (name, i) => `<button type="button" data-mode="${i}" aria-pressed="false">${l(name)}</button>`)}
      </div>
      <div class="study-meta enhance"><span data-position></span><span data-schedule></span></div>
      ${many(topics, item => `<article id="quiz-${item.id}" data-difficulty="${byId.get(item.id)?.level ?? 0}">${question(item.id, true)}</article>`)}
      <div class="study-end" hidden><h2 tabindex="-1">${t('Fin del repaso', 'Review complete')}</h2>
        <p data-result></p><div class="ac-links" data-retry></div>
        <button type="button" data-restart>${t('Otra ronda', 'Another round')}</button></div>
      <div class="study-nav enhance">
        <button type="button" data-next>${t('Saltar pregunta', 'Skip question')}</button>
      </div>
      <div class="ac-links">${link(url('temas'), t('Elegir un tema', 'Choose a topic'))}
        ${link(url('roadmap'), t('Estudiar en orden', 'Study in order'))}</div>
      <details class="enhance"><summary>${t('Cómo funciona el repaso', 'How review works')}${icon('chevron-down')}</summary>
        <div class="inside"><p>${t('Cada ronda incluye hasta cinco preguntas. Mi repaso prioriza los temas pendientes y empieza por los más sencillos cuando no hay pendientes. También puedes elegir un nivel. Desde una ficha, la ronda empieza por la pregunta elegida.', 'Each round includes up to five questions. My review prioritizes due topics and starts with the easiest new topics when none are due. You can also choose a level. You can also start from any topic card.')}</p>
          <p>${t('Si necesitas practicar, vuelve a intentarlo hoy. Si lo recuerdas, los intervalos sugeridos son 1, 3, 7, 14 y 30 días. Son orientativos. Repetir antes de tiempo no alarga el plazo.', 'If you need practice, try again today. Successful reviews use suggested gaps of 1, 3, 7, 14 and 30 days. These are guidelines. Early practice does not extend the interval.')}</p>
          <p>${t('Al valorar una respuesta, este navegador guarda el tema, el intervalo y la fecha de repaso. Se comparten entre idiomas en este dispositivo.', 'When you rate your answer, this browser stores the topic, interval and review date. They are shared between languages on this device.')}</p>
          <button type="button" data-reset>${t('Borrar mis repasos', 'Clear review history')}</button>
        </div>
      </details>
    </div>`;
  }
  const tileHeading = group.length ? 'h2' : 'h3';
  const tiles = (keys) =>
    `<div class="ac-grid">${many(keys, (key) => {
      const a = byId.get(key);
      return `<a class="ac-tile tone-${a.level}" href="${read(key)}"><div><span class="ac-icon">${icon(categories[a.area][2])}</span>${meta(a)}</div><${tileHeading}>${l(a.title)}</${tileHeading}><p>${brief(key)}</p></a>`;
    })}</div>`;
  const search = (hint, landing = false) =>
    `<div class="ac-search enhance">${glass}<input type="search" aria-label="${t('Buscar en Academy', 'Search Academy')}" name="q" placeholder="${hint}" autocomplete="off">${landing ? `<button aria-label="${t('Buscar', 'Search')}">${icon('chevron-right')}</button>` : '<kbd>/</kbd>'}</div>`;
  function home() {
    return `<section class="ac-hero"><div>${header}
    <p>${intro.academy}</p>
    <div data-start="${url('biblioteca')}">${search(t('Buscar SQL, KPI, Minto…', 'Search SQL, KPI, Minto…'), true)}</div>
    <div class="ac-quick">${session()}<a class="ac-link" href="#ruta">${t('Ver ruta', 'View path')}</a><a class="ac-link" href="#areas">${t('Explorar por área', 'Explore by area')}</a></div></div>
    <img class="ac-art" alt="" width="520" height="360" src="/assets/academy.svg"></section>
    <section class="ac-section" id="ruta">
      <div class="ac-row"><h2>${l(pages.roadmap)}</h2>${link(url('roadmap'), t('Abrir mapa completo', 'Open full roadmap'))}</div>
      <div class="road-preview">${many(phases, (phase) => `<a class="lane" href="${url('roadmap')}#${phase.id}">
        <h3>${tr(phase.title)}</h3><p>${tr(phase.goal)}</p></a>`)}</div>
    </section>
    <section class="ac-section"><div class="ac-row"><h2>${t('Lecturas recomendadas', 'Recommended reading')}</h2></div>${tiles(['eda', 'power-apps', 'power-automate'])}</section>
    <section class="ac-section" id="areas"><h2>${t('Explora por área', 'Explore by area')}</h2><div class="ac-grid">${many(Object.entries(categories), ([key, c]) => `<a class="ac-cat" href="${url(key)}">${icon(c[2])}<span>${l(c)}<small>${articles.filter((a) => a.area === key).length} ${t('artículos', 'articles')}</small></span>${icon('chevron-right')}</a>`)}</div></section>
    <section class="ac-section"><h2>${t('De la pregunta al caso', 'From question to case')}</h2><div class="ac-grid">${many(
      [
        ['ventas', 'ventas', '¿Por qué cambia el ticket?|Why does order value change?'],
        ['rfm', 'clientes', '¿Quién vuelve a comprar?|Who buys again?'],
        ['power-query', 'etl', '¿Qué ventas entran al reporte?|Which sales belong in the report?'],
      ],
      ([topic, key, q]) =>
        `<div class="ac-tile"><h3>${tr(q)}</h3>${link(read(topic), t('Leer la técnica', 'Read the method'))}${link(route(key, en), l(projects.find((p) => p.id === key).title))}</div>`,
    )}</div></section>
    <p class="ac-note">${t('Los niveles indican la dificultad de lectura. Consulta la experiencia y formación de Max en el portafolio.', 'Levels describe reading difficulty. See the portfolio for Max’s experience and training.')}</p>`;
  }
  function library() {
    const indicatorTerms = (area) => indicators
      .filter(([key]) => key === area)
      .flatMap(([, term]) => ['KPI', 'KPIs', 'indicador', 'indicadores', 'metrics', ...term]);
    return `<div data-library>${search(t('Buscar un tema o KPI', 'Search a topic or KPI'))}
    <div class="ac-kpi-link ac-links">${session()}${link(url('kpis'), t('Consultar los ' + indicators.length + ' indicadores (KPIs)', 'Browse all ' + indicators.length + ' KPIs'))}</div>
    <p hidden data-none>${t('Sin resultados. Prueba otro término.', 'No results. Try another term.')}</p>
    <div data-results>
    ${many(topics.filter(item => !byId.has(item.id)), item =>
      `<a class="ac-item" href="${reference(item.id)}" data-concept data-terms="${escape([...item.title, ...item.definition, ...(item.formula || []), ...item.example, item.id === 'data-analyst' ? 'data analist' : ''].join(' '))}"><div><span class="ac-meta">${tr(groups[item.group][0])}</span><h2>${l(item.title)}</h2><p>${brief(item.id)}</p></div>${icon('chevron-right')}</a>`)}
    ${many(articles, (a) => `<a class="ac-item" href="${read(a.id)}" data-terms="${escape([a.id, ...a.title, ...a.intro, ...practice[a.id].summary, ...indicatorTerms(a.id), ...a.tools.map(name), l(problems[a.problem]), ...a.steps.map(l), l(a.example), l(a.caution), ...(a.code || [])].join(' ').replaceAll('\n', ' '))}"><div>${meta(a)}<h2>${l(a.title)}</h2><p>${brief(a.id)}</p></div>${icon('chevron-right')}</a>`)}</div>
</div>`;
  }
  function careerPath({ role, goal, stages, task }) {
    return `<details class="career">
      <summary><strong>${role}</strong><span>${tr(goal)}</span>${icon('chevron-down')}</summary>
      <div class="career-stages">
        ${many(stages, ([title, objective, keys], i) => `<section>
          <h3><span>${t('Etapa', 'Stage')} ${i + 1}</span>${tr(title)}</h3>
          <p>${tr(objective)}</p>
          <ol>${many(keys.split(' '), key => `<li>${links(key)}</li>`)}</ol>
        </section>`)}
      </div>
      <div class="career-case">
        <div><h3>${t('Caso práctico', 'Practice case')}</h3>
          ${links(task.reading)}</div>
        <div><p>${tr(task.question)}</p>
          <details><summary>${t('Solución del caso', 'Case solution')}${icon('chevron-down')}</summary>
            <p>${tr(task.answer)}</p>
          </details>
        </div>
      </div>
    </details>`;
  }
  function roadmap() {
    const toolLabel = key => key === 'M' ? t('Lenguaje M', 'M language') : key;
    const mark = key => {
      const [, symbol, color] = toolIndex.get(key);
      return logoMark(symbol, color);
    };
    const number = i => String(i + 1).padStart(2, '0');
    const position = item => rows.findIndex(row => row.includes(item));
    const code = item => {
      const i = position(item);
      return number(i) + (rows[i].length === 1 ? '' : rows[i][0] === item ? 'A' : 'B');
    };
    const node = item => {
      const label = tr(item.title);
      const primary = item.tools.find(key => key === label);
      const other = item.tools.filter(key => key !== primary);
      return `<a class="road-node" id="map-${item.id}" href="#paso-${item.id}">
        <span class="road-title"><b>${code(item)}</b>${primary ? mark(primary) : ''}<strong>${label}</strong></span>
        <span class="road-goal">${tr(item.goal)}</span>
        ${other.length ? `<span class="road-tools">${many(other, key => `<span>${mark(key)}${toolLabel(key)}</span>`)}</span>` : ''}
      </a>`;
    };
    const lane = (phase, index) => `<section class="lane" id="${phase.id}">
      <div class="phase-head"><h2><span>${t('Fase', 'Phase')} ${index + 1}</span>${tr(phase.title)}</h2><p>${tr(phase.goal)}</p></div>
      <ol role="list">${many(phase.rows, row => `<li${row.length > 1 ? ' class="fork"' : ''}>${many(row, node)}</li>`)}</ol>
    </section>`;
    const jump = item => `<a href="#paso-${item.id}">${code(item)} · ${tr(item.title)}</a>`;
    const directions = (items, caption) => !items ? '' :
      `<div><strong>${caption}</strong>${many(items, jump)}</div>`;
    const guide = item => {
      const i = position(item);
      const phase = phases.find(p => p.rows.includes(rows[i]));
      const project = projects.find(p => p.id === item.project);
      const reminders = (review[item.id] || []).map(key => stepFor.get(key));
      const prerequisites = item.readings.flatMap(key => {
        const a = byId.get(key);
        const previous = a.level && stepFor.get(a.related[0]);
        return previous && previous !== item ? [previous] : [];
      });
      const earlier = [...new Set([...reminders, ...prerequisites])].sort((a, b) => position(a) - position(b));
      const terms = [item.title, item.goal, ...item.tools.map(toolLabel), ...item.tools,
        ...item.readings.flatMap(key => [...byId.get(key).title]),
        ...(project?.title || []), ...(item.id === 'ciencia' ? ['machine learning aprendizaje automático'] : []),
        ...(item.id === 'power-apps' ? ['Power Platform'] : [])];
      return `<section class="road-guide" tabindex="-1" id="paso-${item.id}" data-search="${escape(terms.join(' '))}">
        <div class="guide-top"><span>${tr(phase.title)} · ${t('Paso', 'Step')} ${code(item)}</span>
          <a href="#map-${item.id}">${t('Volver al mapa', 'Back to map')}${icon('arrow-up')}</a></div>
        <h2>${tr(item.title)}</h2><p>${tr(item.goal)}</p>
        <div class="guide-grid">
          <div><h3>${t('Lecturas en orden', 'Reading order')}</h3>
            <ol>${many(item.readings, key => `<li>${link(read(key), l(byId.get(key).title))}</li>`)}</ol>
            ${project ? link(route(item.project, en), t('Caso · ', 'Case · ') + l(project.title)) : ''}
            ${item.readings.some(key => byId.get(key).area === 'negocio') ? link(url('kpis'), t('Consultar fórmulas de KPIs', 'View KPI formulas')) : ''}
            ${earlier.length ? `<div class="road-review">${directions(earlier, t('Para repasar', 'Review first'))}</div>` : ''}
          </div>
          ${item.tools.length ? `<div><h3>${t('Herramientas', 'Tools')}</h3><dl>${many(item.tools, key =>
            `<dt>${mark(key)}${toolLabel(key)}</dt><dd>${l(toolIndex.get(key)[3])}</dd>`)}</dl></div>` : ''}
          <div class="road-task"><h3>${t('Antes de avanzar', 'Before moving on')}</h3><p>${tr(item.practice)}</p>${drill(item.readings.includes(item.id) ? item.id : item.readings[0])}</div>
        </div>
        <div role="navigation" class="guide-nav" aria-label="${t('Recorrido', 'Step navigation')} ${code(item)}">
          ${directions(rows[i - 1], t('Anterior', 'Previous'))}
          ${i === rows.length - 1 ? link('#perfiles', t('Explorar perfiles', 'Explore careers')) :
            directions(rows[i + 1], rows[i + 1].length > 1 ? t('Elige una opción', 'Choose an option') : t('Siguiente', 'Next'))}
        </div>
      </section>`;
    };
    return `<div class="map-controls">
      <div class="map-stats">${rows.length} ${t('pasos', 'steps')} · ${toolIndex.size} ${t('herramientas', 'tools')} · ${articles.length} ${t('lecturas', 'readings')}</div>
      <div class="road-shortcuts">${link('#paso-' + steps[0].id, t('Empezar', 'Start here'))}
      ${link('#perfiles', t('Rutas por perfil', 'Career paths'))}</div>
      <div class="map-find enhance">${search(t('Buscar herramienta o tema', 'Find a tool or topic'))}</div>
    </div>
    <div class="road-hits" hidden><p role="status"></p><div></div></div>
    <div class="phase-links">${many(phases, phase => `<a href="#${phase.id}">${tr(phase.title)}</a>`)}</div>
    <div class="roadmap">${many(phases, lane)}</div>
    <div id="temas">${many(steps, guide)}</div>
    <section class="ac-section" id="perfiles"><h2>${t('Rutas por perfil', 'Career paths')}</h2>
    <p>${t('Elige un perfil y sigue las tres etapas en orden. Al final, intenta resolver el caso antes de ver la solución.', 'Choose a role and follow the three stages in order. Try the practice case before opening the solution.')}</p>
    ${many(paths, careerPath)}</section>`;
  }
  function glossary() {
    const items = [...topics].sort((a, b) => l(a.title).localeCompare(l(b.title), t('es', 'en')));
    const groups = Object.groupBy(items, (a) => l(a.title)[0].normalize('NFD')[0].toUpperCase());
    return `<div class="ac-links">${session()}${link(url('temas'), l(pages.temas))}${link(url('kpis'), l(pages.kpis))}</div><div class="ac-letters">${many(Object.keys(groups), (k) => `<a href="#letter-${k}">${k}</a>`)}</div>${many(Object.entries(groups), ([k, list]) => `<section class="ac-section" id="letter-${k}"><h2>${k}</h2>${many(list, (a) => `<div class="ac-definition">${link(reference(a.id), l(a.title))}<p>${brief(a.id)}</p></div>`)}</section>`)}`;
  }
  function topicsPage() {
    const groupName = key => tr(groups[key][0]);
    const labels = { all: t('Todos', 'All'), ...Object.fromEntries(Object.keys(groups).map(k => [k, groupName(k)])) };
    const icons = {
      roles: 'award', business: 'globe', metrics: 'chart-no-axes-combined', methods: 'workflow',
      data: 'database', bi: 'powerbi', stats: 'chart-no-axes-combined', ai: 'code-xml',
    };
    const card = item => {
      const { id, group, title, definition, example, formula, reading, area } = item;
      const terms = [...title, ...(practice[id].summary || []), ...definition, ...pair(groups[group][0]), ...(formula || [])];
      if (group === 'metrics') terms.push('indicador indicadores KPI KPIs metrics');
      if (group === 'roles') terms.push('roles perfiles profesiones');
      if (id === 'bi-analyst') terms.push('Business Intelligence Analyst');
      if (id === 'data-analyst') terms.push('data analist');
      if (reading) terms.push(...byId.get(reading).tools);
      const target = reading ? read(reading) : url('kpis') + (area ? '#' + area : '');
      const action = id === 'kpi' ? t('Ver las ' + indicators.length + ' fórmulas', 'View all ' + indicators.length + ' formulas') :
        area ? t('Cómo interpretarlo', 'How to interpret it') :
        group === 'roles' ? t('Ver en contexto', 'See in context') : t('Profundizar', 'Learn more');
      return `<article class="topic-card" id="tema-${id}" data-group="${group}" data-terms="${escape(terms.join(' '))}">
        <div class="topic-type">${icon(icons[group])}${groupName(group)}</div>
        <h2>${l(title)}</h2>
        <p>${l(definition)}</p>
        ${formula ? `<strong>${l(formula)}</strong>` : ''}
        <div class="topic-example"><h3>${t('Ejemplo', 'Example')}</h3><p>${l(example)}</p></div>
        <div class="topic-actions">${link(target, action + '<span class="sr"> · ' + l(title) + '</span>')}${drill(id)}</div>
      </article>`;
    };
    return `<div class="topic-head">
      <div>${header}<p>${intro.temas}</p></div>
      ${search(t('Buscar KPI, Minto, Data Analyst…', 'Find KPI, Minto, Data Analyst…'))}
    </div>
    <div class="topic-catalog" data-topics>
      <div class="topic-tabs enhance" role="group" aria-label="${t('Filtrar por categoría', 'Filter by category')}">
        ${many(Object.entries(labels), ([key, value]) => `<button type="button" aria-pressed="${key === 'all'}" data-topic="${key}">${value}</button>`)}
      </div>
      <div class="topic-info">${session()}<span role="status">${topics.length} ${t('temas', 'topics')}</span>
        ${link(url('kpis'), t('Fórmulas de KPIs', 'KPI formulas'))}</div>
      <div class="ac-grid" data-cards>${many(topics, card)}</div>
      <button type="button" class="topic-more enhance" hidden>${t('Ver más temas', 'Show more topics')}${icon('chevron-down')}</button>
    </div>`;
  }
  function kpis() {
    const metricKeys = new Map(topics.filter(item => item.formula).map(item => [item.title, item.id]));
    const groups = Object.keys(Object.groupBy(indicators, (x) => x[0]));
    return `<div class="ac-links">${many(groups, (k) => link('#' + k, l(byId.get(k).title)))}</div>${many(
      groups,
      (k) =>
        `<section id="${k}" class="ac-section"><h2>${l(byId.get(k).title)}</h2><div class="ac-grid">${many(
          indicators.filter((row) => row[0] === k),
          ([, term, def, formula, result, note]) =>
            `<div class="ac-tile"><h3>${l(term)}</h3><p>${l(def)}</p><strong>${l(formula)}</strong><em>${l(result)}</em><p>${l(note)}</p>${drill(metricKeys.get(term))}</div>`,
        )}</div>${link(read(k), t('Leer el caso', 'Read the case'))}</section>`,
    )}`;
  }
  function lesson(a) {
    const [, , , defaultProject, course] = categories[a.area];
    const project = projects.find((p) => p.lesson === a.id)?.id ||
      ({ eda: 'clientes', clientes: 'clientes', cohortes: 'clientes', etl: 'etl', ventas: 'nexamart' })[a.id] ||
      (a.area === 'negocio' ? null : defaultProject);
    const parts = [
      [
        'how',
        t('Cómo aplicarlo', 'How to apply it'),
        `<p>${l(a.intro)}</p><ol>${many(a.steps, (s) => `<li>${l(s)}</li>`)}</ol>`,
      ],
      ['case', t('Ejemplo resuelto', 'Worked example'), `<p>${l(a.example)}</p>`],
      ['pitfall', t('Qué revisar', 'What to check'), `<p>${l(a.caution)}</p>`],
      [
        'related',
        t('Lecturas relacionadas', 'Related reading'),
        `<div class="ac-links">${links(a.level ? a.related.slice(1) : a.related)}</div>`,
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
    parts.splice(3, 0, ['practice', t('Prueba sin mirar', 'Test your recall'),
      question(a.id) + session()]);
    const step = stepFor.get(a.id);
    const next = step.readings[step.readings.indexOf(a.id) + 1];
    const resume = `<div class="ac-links road-resume">
      ${link(url('roadmap') + '#paso-' + step.id, t('Volver a la ruta', 'Back to roadmap') + ' · ' + tr(step.title))}
      ${next ? link(read(next), t('Siguiente lectura', 'Next reading') + ' · ' + l(byId.get(next).title)) : ''}
    </div>`;
    const index = many(parts, ([key, label]) => `<a href="#${key}">${label}</a>`);
    return `<div class="ac-layout"><article>${meta(a)}${header}<p class="ac-intro">${brief(a.id)}</p>
    <div class="ac-links lesson-jump">${link('#case', t('Ver ejemplo', 'See example'))}${link('#practice', t('Practicar', 'Practice'))}</div>
    ${a.level ? `<div class="ac-before">${t('Antes de empezar', 'Before you start')} · ${links(a.related[0])}</div>` : ''}
    <details class="ac-toc"><summary>${t('En este artículo', 'In this article')}${icon('chevron-down')}</summary>${index}</details>
    ${many(parts, ([key, label, body]) => `<section id="${key}"><h2>${label}</h2>${body}</section>`)}
    ${resume}</article><aside aria-label="${t('Índice', 'Contents')}"><strong>${t('En este artículo', 'In this article')}</strong>${index}</aside></div>`;
  }
  const views = { repaso: study, academy: home, biblioteca: library, roadmap, glosario: glossary, kpis };
  const body =
    id === 'temas' ? topicsPage() : id === 'academy'
      ? home()
      : crumb +
        (article
          ? lesson(article)
          : header +
            (group.length
              ? (id === 'negocio' ? `<div class="ac-links">${link(url('kpis'), l(pages.kpis))}</div>` : '') +
                tiles(group.map((a) => a.id))
              : `<p class="ac-intro">${intro[id]}</p>` + views[id]()));
  return {
    title,
    interactive: Boolean(article || id === 'repaso' || id === 'academy' || id === 'biblioteca' || id === 'roadmap' || id === 'temas'),
    description,
    nav,
    body: `<div class="wrap ac ${id === 'academy' ? 'ac-home' : id === 'roadmap' ? 'ac-road' : id === 'temas' ? 'ac-topics' : ''}">${body}</div>`,
  };
}
