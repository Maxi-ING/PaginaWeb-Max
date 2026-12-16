(() => {
  const es = document.documentElement.lang === 'es';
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
  if (panel) {
    const entries = [...panel.querySelectorAll('.ac-item')];
    const normalize = (s) =>
      s
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[-_]/g, ' ');
    const terms = entries.map((el) => normalize(el.textContent + ' ' + el.dataset.terms));
    function search() {
      const words = normalize(input.value.trim()).split(/\s+/);
      entries.forEach((entry, i) => {
        entry.hidden = !words.every((word) => terms[i].includes(word));
      });
      panel.querySelector('[data-none]').hidden = entries.some((entry) => !entry.hidden);

      const url = new URL(location.href);
      for (const key of ['q', 'n', 'area', 'level', 'tools', 'problem']) url.searchParams.delete(key);
      url.hash = input.value ? new URLSearchParams({ q: input.value }) : '';
      if (url.href !== location.href) history.replaceState(history.state, '', url);
      for (const entry of entries) entry.hash = url.hash;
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
