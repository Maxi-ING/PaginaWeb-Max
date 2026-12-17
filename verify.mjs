import { infoPages, photos } from './content/site-info.mjs';
import { topics as topicCards, groups as topicGroups } from './content/academy/topics.mjs';
import { academyIds } from './academy.mjs';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { toolGroups } from './content/tools.mjs';
import { projects } from './content/projects.mjs';
import { topics, courses, areas, levels } from './content/learning.mjs';

const read = (path) => readFileSync('dist/' + path, 'utf8');
const files = readdirSync('dist', { recursive: true }).filter((x) => x.endsWith('index.html'));
assert.equal(files.length, 2 * (2 + projects.length + academyIds.length + Object.keys(infoPages).length));
const sitemap = read('sitemap.xml');
const routes = new Set();
let links = 0;
for (const file of files) {
  const html = read(file);
  const path = '/' + file.slice(0, -10);
  const lang = path.startsWith('/en/') ? 'en' : 'es';
  assert.ok(html.includes(`<html lang="${lang}">`), file);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, file);
  assert.doesNotMatch(html, /undefined|\{\{|\bdata-en=|\bdata-label=/);
  assert.doesNotMatch(html, /<select\b|data-filter|data-clear|data-more|[?&](area|level|problem|tools)=/, file);
  if (html.includes('data-library')) {
    assert.equal(html.match(/class="ac-item"/g).length, topicCards.length);
    assert.equal(html.match(/type="search"/g).length, 1);
  }
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(ids.length, new Set(ids).size, 'Duplicate ID on ' + path);
  const url = html.match(/rel="canonical" href="([^"]+)"/)[1];
  assert.equal(new URL(url).pathname, path);

  // Evita que el menú compacto añada otra salida al cambiar de vista.
  const home = lang === 'en' ? '/en/' : '/';
  const brief = lang === 'en' ? '/en/recruiter/' : '/reclutador/';
  const header = html.match(/<header>[\s\S]*?<\/header>/)[0];
  const footer = html.match(/<footer>[\s\S]*?<\/footer>/)[0];
  const targets = (block) =>
    [...block.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map((m) => new URL(m[1], url).href);
  const navigation = targets(header);
  assert.equal(new Set(navigation).size, navigation.length, file);
  const destination = path === brief || path.includes('/academy/') ? home : brief;
  const switches = targets(html).filter((href) => {
    const link = new URL(href);
    return link.origin === new URL(url).origin && link.pathname === destination &&
      (!link.hash || link.hash === '#inicio');
  });
  assert.equal(switches.length, 1, 'View switch on ' + path);
  assert.ok(navigation.includes(switches[0]), file);
  assert.match(footer, lang === 'en' ? /Thank you for/ : /Gracias por/, file);
  assert.match(footer, /class="signature"/, file);
  const notices = Object.values(infoPages).map((page) => home + page.paths[Number(lang === 'en')] + '/');
  assert.deepEqual(targets(footer), ['#arriba', ...notices.filter((dest) => dest !== path)]
    .map((dest) => new URL(dest, url).href), file);
  assert.ok(footer.includes('© 2026 Max Huaman Tocto'), file);
  if (path === home) {
    assert.equal(header.match(/<nav[^>]*>([\s\S]+?)<\/nav>/)[1].match(/<a /g).length, 4);
    assert.ok(html.indexOf('id="sobre-mi"') < html.indexOf('id="habilidades"'));
    assert.equal(html.match(/class="photo"/g).length, photos.length);
    for (const p of photos) assert.ok(html.includes(p.author) && html.includes('/assets/about/' + p.id + '.webp'));
    assert.match(html, /href="#certificaciones"/);
  }
  if (path === notices[1]) for (const p of photos) assert.ok(html.includes(p.url));
  if (path === home || path === brief) {
    const contact = html.match(/<div class="social" id="contacto"[\s\S]*?id="notice"/)?.[0];
    assert.ok(contact, file);
    assert.match(contact, /id="copy"/, file);
    assert.match(contact, /href="mailto:/, file);
    assert.ok(targets(contact).includes('https://www.linkedin.com/in/max-huaman-data/'), file);
    assert.ok(targets(contact).includes('https://github.com/Maxi-ING'), file);
  }
  assert.ok(sitemap.includes('<loc>' + url + '</loc>'));
  assert.ok(!routes.has(url));
  routes.add(url);
  assert.ok(html.includes('property="og:image"'));
  assert.equal(html.match(/hreflang=/g).length, 2);
  for (const [, target] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const dest = new URL(target, url);
    assert.ok(
      ['https:', 'mailto:'].includes(dest.protocol) || dest.origin === new URL(url).origin,
      target,
    );
    if (dest.origin !== new URL(url).origin) continue;
    const name = dest.pathname.slice(1) + (dest.pathname.endsWith('/') ? 'index.html' : '');
    assert.ok(existsSync('dist/' + name), file + ' → ' + name);
    if (dest.hash)
      assert.ok(read(name).includes('id="' + dest.hash.slice(1) + '"'), path + ' → ' + target);
    links++;
  }
  for (const [, set] of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const entry of set.split(',')) {
      const asset = entry.trim().split(' ')[0];
      assert.ok(existsSync('dist' + asset), asset);
    }
  }
  if (path === '/' || path === '/en/') {
    assert.equal(html.match(/<details /g).length, topics.length + courses.length);
    const intro = html.match(/<div class="intro">([\s\S]*?)<div class="cta">/)[1];
    assert.match(intro, /^\s*<h1 id="nombre">/);
    assert.match(intro, lang === 'es' ? /Busco prácticas/ : /internship/);
    const controls = html.match(/<div class="dots">([\s\S]*?)<\/div>/)[1];
    const buttons = [...controls.matchAll(/<button aria-label="([^"]+)" aria-pressed="(true|false)">(\d+)<\/button>/g)];
    assert.equal(buttons.length, projects.length);
    buttons.forEach(([, label, pressed, number], i) => {
      assert.equal(Number(number), i + 1);
      assert.ok(label.startsWith(number) && label.includes(projects[i].title[Number(lang === 'en')]));
      assert.equal(pressed, String(i === 0));
    });
    const tools = toolGroups.flatMap(group => group.tools);
    assert.equal(new Set(tools.map(([name]) => name)).size, tools.length);
    const band = html.match(/<section class="tools"[\s\S]*?<\/section>/)[0];
    assert.equal(band.match(/class="tool-row"/g).length, toolGroups.length);
    assert.equal(band.match(/<li>/g).length, tools.length);
    assert.doesNotMatch(band, /data-pause|data-expand|tool-track|#i-check|checked|En proyectos o cursos|Used in projects or courses/);
    for (const { id, title, tools: entries } of toolGroups) {
      assert.ok(entries.length && band.includes(`aria-labelledby="group-${id}"`));
      assert.ok(band.includes(title[Number(lang === 'en')]));
    }
    const platforms = toolGroups.find(g => g.id === 'cloud').tools;
    for (const key of ['Databricks', 'Apache Spark', 'Snowflake'])
      assert.ok(platforms.some(([name]) => name === key));
    assert.equal(band.match(/class="tool-chip"/g).length, tools.length);
    assert.equal(band.match(/class="tool-goal"/g).length, tools.length);
    for (const [, target] of band.matchAll(/aria-controls="([^"]+)"/g)) assert.ok(ids.includes(target));
    for (const [name, symbol, color, goal, lesson] of tools) {
      assert.ok(goal.length === 2 && goal.every(s => s.trim()));
      assert.ok(band.includes(goal[Number(lang === 'en')]), name);
      if (lesson) assert.ok(band.includes('/automatizacion/' + lesson + '/'));
      const label = symbol === 'm' ? (lang === 'en' ? 'M language' : 'Lenguaje M') : name;
      const marker = `href="/assets/tools.svg#${symbol}"/></svg>${label}`;
      assert.ok(band.includes(marker), name);
      assert.match(color, /^[0-9a-f]{6}$/);
    }
    assert.equal(html.match(/type="search"/g).length, 1);
    assert.equal(html.match(/class="issuer /g).length, new Set(courses.map(c => c.provider)).size);
    for (const course of courses) assert.ok(ids.includes('curso-' + course.id));
    assert.equal(html.match(/class="project"/g).length, projects.length);
    for (const c of courses) assert.ok(html.includes(c.url));
  }
  if (['/', '/en/', '/reclutador/', '/en/recruiter/'].includes(path))
    assert.ok(html.includes('Max-Huaman-CV' + (lang === 'en' ? '-EN' : '') + '.pdf'));
}
for (const topic of topics) {
  assert.ok(levels[topic.level]);
  assert.ok(topic.areas.every((k) => areas[k]));
  if (topic.level === 0) assert.ok(topic.cases.length);
  if (topic.level === 1) assert.ok(topic.certs.length);
}
for (const project of projects) {
  assert.equal(project.steps.length, 5);
  for (const [i, prefix] of ['', 'en/'].entries()) {
    const detail = read(prefix + (i ? 'projects/' : 'proyectos/') + project.id + '/index.html');
    const purpose = project.purpose[i];
    for (const listing of [read(prefix + 'index.html'), read(prefix + (i ? 'recruiter/' : 'reclutador/') + 'index.html')]) {
      assert.ok(listing.includes(purpose), project.id);
      assert.ok(!listing.includes(project.metric[i]), project.id);
    }
    assert.ok(detail.includes('<p class="purpose">' + purpose + '</p>'), project.id);
    assert.ok(detail.includes('<strong>' + project.metric[i] + '</strong> ' + project.label[i]), project.id);
    for (const step of project.steps) assert.ok(detail.includes(step[i]), project.id);
  }
  for (const pair of [project.title, project.purpose, project.metric, project.label, ...project.steps])
    assert.ok(pair.length === 2 && pair.every(Boolean));
}
assert.ok(read('404.html').includes('noindex'));
console.log(routes.size, 'routes and', links, 'local references verified');

import { phases, rows, steps, stepFor, review } from './content/academy/roadmap.mjs';
import { articles, byId, indicators, paths } from './content/academy/index.mjs';
import {
  categories,
  levels as difficulties,
  problems,
  skillMap,
} from './content/academy/schema.mjs';
import { sources } from './content/academy/sources.mjs';
assert.equal(articles.length, byId.size);
assert.equal(academyIds.length, new Set(academyIds).size);
const bilingual = (pair) =>
  assert.ok(pair.length === 2 && pair.every((s) => s.trim()), String(pair));
assert.equal(new Set(topicCards.map(item => item.id)).size, topicCards.length);
assert.equal(topicCards.filter(item => item.formula).length, indicators.length);
for (const a of articles) assert.ok(topicCards.some(item => item.id === a.id), a.id);
for (const item of topicCards) {
  assert.ok(topicGroups[item.group], item.id);
  if (item.reading) assert.ok(byId.has(item.reading));
  for (const value of [item.title, item.definition, item.example]) bilingual(value);
}
for (const [i, prefix] of ['', 'en/'].entries()) {
  const path = prefix + 'academy/' + (i ? 'topics' : 'temas') + '/';
  const catalog = read(path + 'index.html');
  assert.equal(catalog.match(/class="topic-card"/g).length, topicCards.length);
  assert.match(catalog, /key performance indicator/i);
  for (const key of ['kpi', 'minto', 'data-analyst', 'business-analyst', 'bi-analyst', 'data-engineer', 'data-scientist'])
    assert.ok(catalog.includes('id="tema-' + key + '"'), key);
  for (const file of files.filter(f => f.startsWith(prefix + 'academy/'))) {
    const nav = read(file).match(/<nav[^>]*>([\s\S]*?)<\/nav>/)[1];
    assert.ok(nav.includes('href="/' + path + '"'), file);
    assert.ok(!nav.includes('/academy/kpis/'), file);
  }
  const formulas = read(prefix + 'academy/kpis/index.html');
  for (const [, label] of indicators) assert.ok(formulas.includes(label[i]));
}
console.log(topicCards.length, 'topics,', Object.keys(topicGroups).length, 'categories per language');
assert.equal(phases.length, 4);
// Each reading, tool and case has one primary home. Branches are alternatives,
// so a prerequisite must be earlier within the same step or in a shared row.
const ordered = list => list.slice().sort();
assert.deepEqual(ordered(steps.flatMap(s => s.readings)), ordered([...byId.keys()]));
const catalog = toolGroups.flatMap(g => g.tools);
assert.deepEqual(ordered(steps.flatMap(s => s.tools)), ordered(catalog.map(t => t[0])));
assert.deepEqual(ordered(steps.map(s => s.project).filter(Boolean)), ordered(projects.map(p => p.id)));
const rank = item => rows.findIndex(row => row.includes(item));
assert.equal(rank(stepFor.get('power-apps')) + 1, rank(stepFor.get('power-automate')));
for (const step of steps) {
  for (const text of [step.goal, step.practice]) bilingual(text.split('|'));
  for (const key of review[step.id] || []) {
    assert.ok(stepFor.has(key) && rank(stepFor.get(key)) < rank(step), 'Review for ' + step.id);
  }
  for (const [i, id] of step.readings.entries()) {
    const a = byId.get(id);
    if (!a.level) continue;
    const prev = stepFor.get(a.related[0]);
    assert.ok(prev === step ? step.readings.indexOf(a.related[0]) < i :
      rank(prev) < rank(step) && rows[rank(prev)].length === 1, 'Prerequisite for ' + id);
  }
}
for (const [lang, prefix] of ['', 'en/'].entries()) {
  const page = read(prefix + 'academy/roadmap/index.html');
  assert.equal(page.match(/class="road-node"/g).length, steps.length);
  assert.equal(page.match(/class="road-guide"/g).length, steps.length);
  for (const phase of phases) {
    assert.ok(page.includes('id="' + phase.id + '"'));
    assert.ok(page.includes(phase.goal.split('|')[lang]));
    for (const item of phase.rows.flat()) {
      const block = page.split('id="paso-' + item.id + '"')[1].split('</section>')[0];
      assert.ok(page.includes('href="#paso-' + item.id + '"'));
      assert.ok(block.includes(item.goal.split('|')[lang]) && block.includes(item.practice.split('|')[lang]));
      for (const key of item.tools) assert.ok(block.includes(catalog.find(t => t[0] === key)[3][lang]), key);
      for (const key of item.readings) {
        const path = prefix + 'academy/' + byId.get(key).area + '/' + key + '/';
        assert.ok(block.includes('href="/' + path + '"'), key);
        assert.ok(read(path + 'index.html').includes('/roadmap/#paso-' + item.id + '"'), key);
      }
    }
  }
  for (const id of ['power-apps', 'power-automate']) {
    assert.ok(page.includes('/automatizacion/' + id + '/'));
    assert.ok(read(prefix + 'academy/index.html').includes('/automatizacion/' + id + '/'));
  }
}
for (const key of Object.keys(categories))
  assert.ok(
    articles.some((a) => a.area === key),
    key,
  );
for (const a of articles) {
  assert.match(a.id, /^[a-z0-9-]+$/);
  assert.ok(categories[a.area] && difficulties[a.level] && problems[a.problem], a.id);
  assert.ok(a.steps.length >= 2 && a.related.length >= 2 && a.refs.length, a.id);
  for (const pair of [a.title, a.intro, ...a.steps, a.example, a.caution]) bilingual(pair);
  for (const key of a.refs) assert.equal(new URL(sources[key][1]).protocol, 'https:');
  for (const key of a.related) assert.ok(byId.has(key) && key !== a.id, key);
  const visited = new Set();
  let start = a;
  while (start.level) {
    assert.ok(!visited.has(start.id), 'Circular prerequisite: ' + start.id);
    visited.add(start.id);
    start = byId.get(start.related[0]);
  }
}
for (const key of Object.values(skillMap)) assert.ok(byId.has(key), key);
for (const { role, goal, stages, task } of paths) {
  const seen = new Set();
  assert.equal(stages.length, 3, role);
  const copy = [goal, task.question, task.answer];
  for (const [title, objective, keys] of stages) {
    assert.equal(keys.split(' ').length, 4, role);
    copy.push(title, objective);
  }
  for (const text of copy) bilingual(text.split('|'));
  for (const key of [...stages.flatMap(([, , keys]) => keys.split(' ')), task.reading]) {
    const article = byId.get(key);
    assert.ok(!seen.has(key) && article && (!article.level || seen.has(article.related[0])), role + ' · ' + key);
    seen.add(key);
  }
  for (const [lang, prefix] of ['', 'en/'].entries()) {
    const page = read(prefix + 'academy/roadmap/index.html');
    const block = page.split('<strong>' + role + '</strong>')[1].split('<details class="career">')[0];
    for (const text of copy) assert.ok(block.includes(text.split('|')[lang]), role);
    for (const key of seen) assert.ok(block.includes('href="/' + prefix + 'academy/' + byId.get(key).area + '/' + key + '/"'), key);
  }
}
for (const [key, ...values] of indicators) {
  assert.equal(byId.get(key).area, 'negocio');
  assert.equal(values.length, 5);
  values.forEach(bilingual);
}
console.log(articles.length, 'articles,', paths.length, 'paths,', indicators.length, 'KPIs');

// La imagen social no usa src y queda fuera de las comprobaciones de enlaces.
for (const file of files) {
  const html = read(file);
  const meta = (property) => html.match(new RegExp(`property="${property}" content="([^"]+)"`))?.[1];
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)[1];
  assert.equal(meta('og:url'), canonical, file);
  assert.ok(meta('og:title') && meta('og:description') && meta('og:image:alt'), file);
  const image = new URL(meta('og:image'));
  assert.equal(image.origin, new URL(canonical).origin);
  assert.match(image.pathname, /^\/assets\/social\/[a-z-]+\.jpg$/);
  assert.ok(readFileSync('dist' + image.pathname).readUInt16BE() === 0xffd8, file);
  assert.doesNotMatch(html, /<script(?! src=)|\son\w+=|\sstyle="/i, file);
  const isHome = ['index.html', 'en/index.html'].includes(file);
  assert.equal(html.includes('/js/portfolio.js'), isHome, file);
  if (!file.includes('academy/')) assert.doesNotMatch(html, /\/(js|css)\/academy\./);
  const headings = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  for (const [i, level] of headings.entries())
    assert.ok(level <= (headings[i - 1] || 0) + 1, 'Heading order on ' + file);
  for (const [, lang, href] of html.matchAll(/hreflang="(es|en)" href="([^"]+)"/g)) {
    const other = read(new URL(href).pathname.slice(1) + 'index.html');
    assert.ok(other.includes(`<html lang="${lang}">`) && other.includes(`href="${canonical}"`), file);
  }
}
for (const project of projects) {
  assert.ok(byId.has(project.lesson));
  bilingual(project.technique);
}
for (const lang of ['academy/biblioteca/', 'en/academy/library/']) {
  const library = read(lang + 'index.html');
  for (const [, labels] of indicators)
    assert.ok(labels.every((label) => library.includes(label)), labels.join(' / '));
}

// Una pregunta por ficha y enlaces válidos en ambos sentidos, en los dos idiomas.
import { practice } from './content/academy/practice.mjs';
assert.deepEqual(Object.keys(practice).sort(), topicCards.map(t => t.id).sort());
for (const [key, entry] of Object.entries(practice)) {
  if (byId.has(key)) bilingual(entry.summary);
  for (const text of [entry.question, entry.answer]) {
    bilingual(text);
    assert.notEqual(text[0], text[1], key);
  }
}
for (const [i, prefix] of ['', 'en/'].entries()) {
  const root = prefix + 'academy/';
  const page = name => read(root + name + '/index.html');
  const deck = page(i ? 'review' : 'repaso');
  const catalog = page(i ? 'topics' : 'temas');
  const glossary = page(i ? 'glossary' : 'glosario');
  assert.equal(glossary.match(/class="ac-definition"/g).length, topicCards.length);
  assert.equal(deck.match(/data-recall=/g).length, topicCards.length);
  assert.equal(new Set(Object.values(practice).map(p => p.question[i])).size, topicCards.length);
  assert.equal(page('kpis').match(/#quiz-metric-/g).length, indicators.length);
  assert.equal(page('roadmap').match(/#quiz-/g).length, steps.length);
  for (const { id } of topicCards) {
    const entry = practice[id];
    assert.ok(catalog.includes('#quiz-' + id + '"'), id);
    const card = deck.split('id="quiz-' + id + '"')[1].split('</article>')[0];
    assert.ok(card.includes('data-difficulty="' + (byId.get(id)?.level ?? 0) + '"'), id);
    assert.ok(card.includes(entry.question[i]) && card.includes(entry.answer[i]), id);
    assert.ok(card.indexOf('<details>') > card.indexOf(entry.question[i]), id);
    assert.ok(card.indexOf(entry.answer[i]) > card.indexOf('</summary>'), id);
    if (!byId.has(id)) continue;
    const lesson = page(byId.get(id).area + '/' + id);
    assert.ok(lesson.includes(entry.summary[i]) && lesson.includes(entry.question[i]) &&
      lesson.includes(entry.answer[i]) && lesson.includes('href="#practice"'), id);
  }
}
console.log('Review cards, reading summaries and exercises checked in both languages');
