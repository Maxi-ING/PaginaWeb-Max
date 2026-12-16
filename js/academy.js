(() => {
  const es = document.documentElement.lang === 'es';
  // El historial es opcional y se comparte por identificador entre ambos idiomas.
  const deck = document.querySelector('[data-session]');
  const recalls = [...document.querySelectorAll('[data-recall]')];
  const badge = document.querySelector('[data-due]');
  const storeKey = 'max-academy-review-v1';
  const gaps = [0, 1, 3, 7, 14, 30];
  const day = () => {
    const d = new Date();
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  };
  const dateLabel = n => new Date(n * 86400000).toLocaleDateString(es ? 'es-PE' : 'en-US',
    { timeZone: 'UTC', day: 'numeric', month: 'short' });
  let saved = new Map();
  function restoreReviews() {
    try {
      const data = JSON.parse(localStorage.getItem(storeKey) || '{}');
      saved = new Map(Object.entries(data).filter(([key, item]) =>
        /^[a-z0-9-]+$/.test(key) && Number.isInteger(item?.due) && item.due > 0 &&
        item.due <= day() + 31 && Object.hasOwn(gaps, item.level) && Number.isInteger(item.level)));
    } catch { /* Si el navegador bloquea el almacenamiento, se puede seguir practicando. */ }
    updateCount();
  }
  function updateCount() {
    const due = [...saved.values()].filter(entry => entry.due <= day()).length;
    if (badge) badge.textContent = due ? (es ? ' · ' + due + ' para hoy' : ' · ' + due + ' due') : '';
    if (!deck) return;
    const next = Math.min(...[...saved.values()].map(item => item.due));
    deck.querySelector('[data-schedule]').textContent = due
      ? (es ? 'Para hoy · ' : 'Due today · ') + due
      : saved.size ? (es ? 'Próximo repaso · ' : 'Next review · ') + dateLabel(next) : '';
  }
  if (badge || recalls.length) {
    restoreReviews();
    addEventListener('pageshow', restoreReviews);
    addEventListener('storage', restoreReviews);
  }
  const ratings = new Map();
  for (const box of recalls) {
    const key = box.dataset.recall;
    const note = box.querySelector('.review-note');
    const buttons = box.querySelectorAll('[data-grade]');
    for (const button of buttons) button.addEventListener('click', () => {
      const known = button.dataset.grade === 'known';
      const today = day();
      const last = saved.get(key);
      const level = Math.min((last?.level || 0) + 1, gaps.length - 1);
      // Practicar antes de la fecha conserva la próxima cita.
      const plan = !known ? { level: 0, due: today }
        : last?.due > today ? last : { level, due: today + gaps[level] };
      saved.set(key, plan);
      ratings.set(key, known);
      let feedback = known ? (es ? 'Próximo repaso · ' : 'Next review · ') + dateLabel(plan.due)
        : es ? 'Vuelve a intentarlo hoy tras una pausa.' : 'Take a break and try again today.';
      try {
        localStorage.setItem(storeKey, JSON.stringify(Object.fromEntries(saved)));
      } catch {
        feedback = es ? 'El navegador no pudo guardar este repaso.' : 'This review could not be saved in your browser.';
      }
      note.textContent = feedback;
      for (const choice of buttons) choice.setAttribute('aria-pressed', String(choice === button));
      updateCount();
      if (deck) deck.querySelector('[data-next]').textContent = es ? 'Continuar' : 'Continue';
    });
  }
  if (deck) {
    const cards = new Map(recalls.map(box => [box.dataset.recall, box.parentElement]));
    const position = deck.querySelector('[data-position]');
    const end = deck.querySelector('.study-end');
    const next = deck.querySelector('[data-next]');
    const modes = [...deck.querySelectorAll('[data-mode]')];
    const difficulty = key => cards.get(key).dataset.difficulty;
    let queue, index, mode = 'all';
    function round(focus) {
      const target = location.hash.slice(1);
      const chosen = [...cards.keys()].find(key => cards.get(key).id === target);
      if (chosen) mode = difficulty(chosen);
      for (const button of modes) button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
      const keys = [...cards.keys()].filter(key => mode === 'all' || difficulty(key) === mode);
      const due = keys.filter(key => saved.get(key)?.due <= day())
        .sort((a,b) => saved.get(a).due - saved.get(b).due);
      const fresh = keys.filter(key => !saved.has(key));
      const pool = fresh.length ? fresh : keys;
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      if (mode === 'all' && fresh.length) pool.sort((a,b) => difficulty(a) - difficulty(b));
      queue = [...new Set([chosen, ...(due.length ? due : pool)].filter(Boolean))].slice(0, 5);
      ratings.clear();
      index = 0;
      display(focus);
    }
    function display(focus) {
      const active = cards.get(queue[index]);
      for (const card of cards.values()) card.hidden = card !== active;
      end.hidden = Boolean(active);
      next.hidden = !active;
      position.textContent = active ? (es ? 'Pregunta ' : 'Question ') + (index + 1) + ' / ' + queue.length : '';
      if (active) {
        active.querySelector('details').open = false;
        active.querySelector('.review-note').textContent = '';
        for (const btn of active.querySelectorAll('[data-grade]')) btn.removeAttribute('aria-pressed');
        next.textContent = es ? 'Saltar pregunta' : 'Skip question';
      } else {
        const retry = queue.filter(key => ratings.get(key) === false);
        const result = end.querySelector('[data-result]');
        result.textContent = (es ? 'Recordadas · ' : 'Recalled · ') + (ratings.size - retry.length) +
          (es ? ' / Para practicar · ' : ' / Practice again · ') + retry.length +
          (es ? ' / Omitidas · ' : ' / Skipped · ') + (queue.length - ratings.size);
        end.querySelector('[data-retry]').replaceChildren(...retry.map(key =>
          cards.get(key).querySelector('a').cloneNode(true)));
      }
      if (focus) {
        (active || end).querySelector('h2').focus({ preventScroll: true });
        deck.scrollIntoView({ block: 'start' });
      }
    }
    next.onclick = () => {
      index++;
      const target = cards.get(queue[index]);
      history.replaceState(history.state, '', location.pathname + (target ? '#' + target.id : ''));
      display(true);
    };
    const restart = () => {
      history.replaceState(history.state, '', location.pathname);
      round(true);
    };
    for (const button of modes) button.onclick = () => {
      if (mode === button.dataset.mode) return;
      mode = button.dataset.mode;
      restart();
    };
    deck.querySelector('[data-restart]').onclick = restart;
    deck.querySelector('[data-reset]').onclick = () => {
      if (!confirm(es ? '¿Borrar el historial de repaso de este navegador?' : 'Clear review history in this browser?')) return;
      try { localStorage.removeItem(storeKey); } catch {
        alert(es ? 'No se pudo acceder al almacenamiento.' : 'Browser storage was unavailable.');
        return;
      }
      saved.clear();
      mode = 'all';
      updateCount();
      restart();
    };
    addEventListener('hashchange', () => round(true));
    round(false);
  }

  const input = document.querySelector('.ac-search input');
  const start = document.querySelector('[data-start]');
  const panel = document.querySelector('[data-library]');
  // El texto solo se añade al fragmento de la ruta local generada para el idioma actual.
  const fragment = () => new URLSearchParams(location.hash.slice(1));
  const back = document.querySelector('[data-return]');
  const query = fragment().get('q');
  if (back && query) {
    back.hidden = false;
    back.hash = new URLSearchParams({ q: query });
    back.textContent = es ? 'Volver a resultados' : 'Back to results';
  }
  if (input)
    document.addEventListener('keydown', (e) => {
      if (
        e.key === '/' &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !e.target.closest('input,textarea')
      ) {
        e.preventDefault();
        input.focus();
      }
    });
  if (start) {
    const go = () =>
      location.assign(
        start.dataset.start + (input.value.trim() ? '#' + new URLSearchParams({ q: input.value.trim() }) : ''),
      );
    start.querySelector('button').onclick = go;
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing) go();
    });
  }
  const normalize = (s) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[-_]/g, ' ');
  // Busca en el plan completo sin alterar la posición ni las bifurcaciones del mapa.
  const hits = document.querySelector('.road-hits');
  if (hits) {
    const entries = [...document.querySelectorAll('.road-node')].map(node => ({
      href: node.hash,
      label: [...node.querySelectorAll('.road-title b, .road-title strong')].map(el => el.textContent).join(' · '),
      visible: normalize(node.innerText),
      terms: normalize(document.getElementById(node.hash.slice(1)).dataset.search),
    }));
    const list = hits.querySelector('div');
    function findSteps() {
      const query = normalize(input.value.trim());
      hits.hidden = !query;
      list.replaceChildren();
      if (!query) return;
      const terms = query.split(/\s+/);
      const matches = entries.filter(entry => terms.every(word => entry.terms.includes(word)));
      matches.sort((a, b) => Number(b.visible.includes(query)) - Number(a.visible.includes(query)));
      hits.querySelector('p').textContent = matches.length
        ? (es ? 'Pasos encontrados · ' : 'Matching steps · ') + matches.length
        : es ? 'Sin resultados. Prueba otro tema.' : 'No results. Try another topic.';
      for (const { href, label } of matches) {
        const anchor = document.createElement('a');
        anchor.href = href;
        anchor.textContent = label;
        list.append(anchor);
      }
    }
    input.addEventListener('input', findSteps);
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.isComposing) list.firstElementChild?.click();
    });
    addEventListener('pageshow', findSteps);
  }
  const catalog = document.querySelector('[data-topics]');
  if (catalog) {
    const cards = [...catalog.querySelectorAll('.topic-card')];
    const tabs = [...catalog.querySelectorAll('[data-topic]')];
    const more = catalog.querySelector('.topic-more');
    const status = catalog.querySelector('[role="status"]');
    const grid = catalog.querySelector('[data-cards]');
    const titles = new Map(cards.map(card => [card, normalize(card.querySelector('h2').textContent)]));
    const terms = cards.map(card => normalize(card.dataset.terms + ' ' + card.textContent));
    const batch = 9;
    let group = 'all';
    let limit = batch;
    function show(save = true) {
      const query = normalize(input.value.trim()).replace(/[¿?]/g, '')
        .replace(/^(?:que (?:es|significa|hace) |what (?:is|does) )(?:(?:la|un|una|el|a|an|the) )?/, '');
      const words = query.split(/\s+/);
      const matches = cards.filter((card, i) =>
        (group === 'all' || group === card.dataset.group) && words.every(word => terms[i].includes(word)));
      const score = card => titles.get(card) === query ? 2 : Number(titles.get(card).includes(query));
      if (query) matches.sort((a, b) => score(b) - score(a));
      const visible = new Set(matches.slice(0, limit));
      grid.append(...visible);
      for (const card of cards) card.hidden = !visible.has(card);
      for (const tab of tabs) tab.setAttribute('aria-pressed', String(tab.dataset.topic === group));
      more.hidden = matches.length <= limit;
      status.textContent = matches.length === 1 ? (es ? '1 tema' : '1 topic') : matches.length
        ? (es ? visible.size + ' de ' + matches.length + ' temas' : visible.size + ' of ' + matches.length + ' topics')
        : es ? 'Sin coincidencias. Cambia la categoría o la búsqueda.' : 'No matches. Try another category or search.';
      if (save) {
        const params = new URLSearchParams();
        if (group !== 'all') params.set('grupo', group);
        if (input.value.trim()) params.set('q', input.value.trim());
        if (limit > batch) params.set('n', limit);
        const target = new URL(location.href);
        target.hash = params.toString();
        history.replaceState(history.state, '', target);
      }
      return matches;
    }
    function loadTopics() {
      const selected = cards.find(card => '#' + card.id === location.hash);
      if (selected) {
        group = 'all';
        limit = batch;
        input.value = selected.querySelector('h2').textContent;
        show(false);
        selected.scrollIntoView({block: 'start'});
        return;
      }
      const params = fragment();
      const key = params.get('grupo');
      group = tabs.some(tab => tab.dataset.topic === key) ? key : 'all';
      input.value = params.get('q') || '';
      const n = Number(params.get('n'));
      limit = Number.isInteger(n) && n >= batch && n <= cards.length + batch ? n : batch;
      show(false);
    }
    for (const tab of tabs) tab.addEventListener('click', () => {
      group = tab.dataset.topic;
      limit = batch;
      show();
    });
    input.addEventListener('input', () => {
      limit = batch;
      show();
    });
    more.addEventListener('click', () => {
      const start = limit;
      limit += batch;
      const item = show()[start];
      item?.querySelector('a').focus({ preventScroll: true });
      item?.scrollIntoView({ block: 'start' });
    });
    addEventListener('hashchange', loadTopics);
    addEventListener('pageshow', loadTopics);
    loadTopics();
  }
  if (panel) {
    const entries = [...panel.querySelectorAll('.ac-item')];
    const terms = entries.map((el) => normalize(el.textContent + ' ' + el.dataset.terms));
    const results = panel.querySelector('[data-results]');
    const titles = new Map(entries.map(el => [el, normalize(el.querySelector('h2').textContent)]));
    function search() {
      const phrase = normalize(input.value.trim()).replace(/[¿?]/g, '')
        .replace(/^(?:que (?:es|significa|hace) |what (?:is|does) )(?:(?:la|un|una|el|a|an|the) )?/, '');
      const words = phrase.split(/\s+/);
      entries.forEach((entry, i) => {
        entry.hidden = !words.every((word) => terms[i].includes(word));
      });
      const rank = entry => titles.get(entry) === phrase ? 2 : Number(titles.get(entry).includes(phrase));
      results.append(...entries.filter(el => !el.hidden).sort((a,b) => rank(b) - rank(a)));
      panel.querySelector('[data-none]').hidden = entries.some((entry) => !entry.hidden);

      const url = new URL(location.href);
      for (const key of ['q', 'n', 'area', 'level', 'tools', 'problem']) url.searchParams.delete(key);
      url.hash = input.value ? new URLSearchParams({ q: input.value }) : '';
      if (url.href !== location.href) history.replaceState(history.state, '', url);
      for (const entry of entries) if (!entry.hasAttribute("data-concept")) entry.hash = url.hash;
    }
    function restore() {
      input.value = fragment().get('q') ?? new URLSearchParams(location.search).get('q') ?? '';
      search();
    }
    input.addEventListener('input', search);
    addEventListener('hashchange', restore);
    addEventListener('pageshow', restore);
    restore();
  }
  for (const btn of document.querySelectorAll('[data-copy]')) {
    let timer;
    btn.onclick = async () => {
      const code = btn.closest('.ac-code').querySelector('code');
      const label = btn.querySelector('span');
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(code.textContent);
        label.textContent = es ? 'Copiado' : 'Copied';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        label.textContent = es ? 'Copia la selección' : 'Copy selection';
      }
      timer = setTimeout(() => (label.textContent = es ? 'Copiar' : 'Copy'), 2500);
    };
  }
})();
