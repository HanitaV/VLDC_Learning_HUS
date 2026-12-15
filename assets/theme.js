(() => {
  if (window !== parent && new URLSearchParams(location.search).has('reader')) {
    document.documentElement.classList.add('reading-frame');
  }
  const key = 'vldc_hus_theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  function apply() {
    const dark = choice ? choice === 'dark' : system.matches;
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    for (const button of document.querySelectorAll('[data-action="toggle-theme"]')) {
      button.textContent = dark ? '☀ Sáng' : '☾ Tối';
      button.setAttribute('aria-label', dark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối');
    }
  }
  apply();
  document.addEventListener('DOMContentLoaded', apply);
  document.addEventListener('click', event => {
    if (!event.target.closest('[data-action="toggle-theme"]')) return;
    choice = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(key, choice); } catch {}
    apply();
  });
  system.addEventListener('change', apply);
  window.addEventListener('pageshow', () => {
    try { choice = localStorage.getItem(key); } catch {}
    apply();
  });
  window.addEventListener('storage', event => {
    if (event.key === key) {
      choice = event.newValue;
      apply();
    }
  });
})();
