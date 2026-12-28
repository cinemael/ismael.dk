// Keep normal anchor links as a fallback for new tabs and browsers without JS.
(() => {
  const sections = ['fagligt', 'kreativt'];
  const pending = 'ismael:home-section';
  const home = document.getElementById('fagligt') && document.getElementById('kreativt');

  function reveal(id) {
    const target = document.getElementById(id);
    if (!target) return;
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
    if (id === 'top') {
      window.scrollTo(0, 0);
      document.querySelector('.bar .brand')?.focus({preventScroll:true});
    } else {
      target.scrollIntoView({block:'start'});
      const heading = target.querySelector('h2') || target;
      heading.tabIndex = -1;
      heading.focus({preventScroll:true});
    }
  }

  if (home) {
    let section = location.hash.slice(1);
    try {
      const queued = JSON.parse(sessionStorage.getItem(pending));
      sessionStorage.removeItem(pending);
      if (!section && queued && Date.now() - queued.time < 30000) section = queued.id;
    } catch { /* Storage is optional. */ }
    if (sections.includes(section)) reveal(section);
    window.addEventListener('hashchange', () => {
      const id = location.hash.slice(1);
      if (sections.includes(id)) reveal(id);
    });
  }

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
        event.altKey || event.shiftKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.target || link.hasAttribute('download')) return;
    const href = link.getAttribute('href');
    if (href === '#top') {
      event.preventDefault();
      reveal('top');
      return;
    }
    const id = link.hash.slice(1);
    if (href !== '/#' + id || !sections.includes(id)) return;
    if (home) {
      event.preventDefault();
      reveal(id);
    } else {
      try {
        sessionStorage.setItem(pending, JSON.stringify({id, time:Date.now()}));
      } catch { return; }
      event.preventDefault();
      location.assign('/');
    }
  });
})();
