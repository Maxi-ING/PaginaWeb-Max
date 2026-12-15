document.documentElement.classList.add('js');
try {
  if (localStorage.getItem('max-theme') === 'light') document.documentElement.dataset.theme = 'light';
} catch {
  /* El modo oscuro es el predeterminado. */
}
