(() => {
  const es = document.documentElement.lang === 'es';
  const input = document.querySelector('.ac-search input');
  const start = document.querySelector('[data-start]');
  const panel = document.querySelector('[data-library]');
  // Recupera solo la consulta de la biblioteca local y conserva la ruta generada.
  // El fragmento viaja entre páginas del navegador, sin incluirlo en la petición HTTP.
  const fragment = () => new URLSearchParams(location.hash.slice(1));
  const back = document.querySelector('[data-return]');
  if (back && document.referrer) {
    const from = new URL(document.referrer);
    const query = fragment().get('q');
    if (from.origin === location.origin && from.pathname === back.pathname && (from.search || query)) {
      back.hidden = false;
      back.search = from.search;
      if (query) back.hash = new URLSearchParams({ q: query });
      back.textContent = es ? 'Volver a resultados' : 'Back to results';
    }
  }
  if (input)
    document.addEventListener('keydown', (e) => {
      if (
        e.key === '/' &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !e.target.closest('input,select,textarea')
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
  if (panel) {
    const controls = [...panel.querySelectorAll('input,select')];
    const filters = panel.querySelector('.ac-filter-box');
    const active = panel.querySelector('[data-active]');
    const narrow = matchMedia('(max-width: 610px)');
    const adapt = () => { filters.open = !narrow.matches; };
    adapt();
    narrow.addEventListener('change', adapt);
    const entries = [...panel.querySelectorAll('.ac-item')];
    const normalize = (s) =>
      s
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[-_]/g, ' ');
    const terms = entries.map((el) => normalize(el.textContent + ' ' + el.dataset.terms));
    const more = panel.querySelector('[data-more]');
    const status = panel.querySelector('output');
    const batch = 9;
    let limit = batch;
    function update(push = true) {
      const words = normalize(input.value.trim()).split(/\s+/);
      const selected = controls.slice(1).filter((c) => c.value);
      active.textContent = selected.length ? '(' + selected.length + ')' : '';
      let matches = 0;
      entries.forEach((entry, i) => {
        const match =
          words.every((w) => terms[i].includes(w)) &&
          selected.every((c) => entry.dataset[c.name].split(' ').includes(c.value));
        entry.hidden = !match || ++matches > limit;
      });
      more.hidden = matches <= limit;
      status.textContent =
        (es ? 'Resultados' : 'Results') + ' · ' + Math.min(limit, matches) + ' / ' + matches;
      panel.querySelector('[data-none]').hidden = matches > 0;
      if (push) {
        const url = new URL(location.href);
        url.searchParams.delete('q');
        url.hash = input.value ? new URLSearchParams({ q: input.value }) : '';
        for (const c of controls.slice(1))
          c.value ? url.searchParams.set(c.name, c.value) : url.searchParams.delete(c.name);
        if (limit > batch) url.searchParams.set('n', limit);
        else url.searchParams.delete('n');
        history.replaceState(history.state, '', url);
      }
      // El artículo puede ofrecer un regreso con la misma búsqueda, incluso tras recargar.
      for (const entry of entries) entry.hash = input.value ? location.hash : '';
    }
    const params = new URLSearchParams(location.search);
    for (const c of controls) {
      c.value = (c === input ? fragment().get('q') : null) ?? params.get(c.name) ?? '';
      if (c.tagName === 'SELECT' && c.selectedIndex < 0) c.selectedIndex = 0;
    }
    limit = Math.min(entries.length, Math.max(batch, Math.floor(Number(params.get('n'))) || 0));
    panel.addEventListener('input', () => {
      limit = batch;
      update();
    });
    panel.querySelector('[data-clear]').onclick = () => {
      for (const c of controls) c.value = '';
      limit = batch;
      update();
      input.focus();
    };
    more.onclick = () => {
      const count = limit;
      limit = Math.min(limit + batch, entries.length);
      update();
      entries.filter((e) => !e.hidden)[count]?.focus();
    };
    update(params.has('q'));
    addEventListener('hashchange', () => {
      input.value = fragment().get('q') || '';
      update(false);
    });
    addEventListener('pageshow', () => update(false));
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
