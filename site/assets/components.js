(() => {
  const input = document.getElementById('component-search');
  if (!input) {
    document.querySelectorAll('.component-article .copy-code').forEach(button => { button.hidden = false; });
    const toc = document.querySelector('.component-toc');
    if (!toc) return;
    const narrow = matchMedia('(max-width:62rem)');
    const label = toc.querySelector('h2');
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.textContent = label.textContent;
    toggle.setAttribute('aria-expanded', 'false');
    label.after(toggle);
    function collapse() {
      toggle.setAttribute('aria-expanded', 'false');
      toc.classList.toggle('collapsed', narrow.matches);
    }
    toggle.addEventListener('click', () => {
      const collapsed = toc.classList.toggle('collapsed');
      toggle.setAttribute('aria-expanded', String(!collapsed));
    });
    toc.addEventListener('click', event => {
      if (event.target.closest('a')) collapse();
    });
    narrow.addEventListener('change', collapse);
    collapse();
    return;
  }

  // Match Builder names and cmdlets with or without punctuation, e.g. Wi-Fi / wifi.
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9+]/g, '');
  const clear = document.querySelector('.docs-search-clear');
  const status = document.querySelector('.docs-search-status');
  const empty = document.querySelector('.docs-empty');
  const groups = [...document.querySelectorAll('.component-group')].map(section => {
    const title = section.querySelector('h2');
    const link = document.querySelector('.docs-topics a[href="#' + title.id + '"]');
    const cards = [...section.querySelectorAll('.component-entry')].map(card => ({
      card, index:normalize([title.textContent, card.textContent, card.dataset.keywords].join(' '))
    }));
    return {section, link, title, cards};
  });

  function filter() {
    const terms = input.value.trim().split(/\s+/).map(normalize).filter(Boolean);
    let total = 0;
    for (const {section, link, cards} of groups) {
      let count = 0;
      for (const {card, index} of cards) {
        card.hidden = !terms.every(term => index.includes(term));
        if (!card.hidden) count++;
      }
      section.hidden = link.hidden = !count;
      link.querySelector('.docs-topic-count').textContent = count;
      total += count;
    }
    empty.hidden = total !== 0;
    status.textContent = terms.length ? total + (total === 1 ? ' guide' : ' guides') : '';
    clear.hidden = !input.value;
    markCategory();
  }

  function markCategory() {
    const active = groups.filter(group => !group.section.hidden);
    let current = active.filter(group => group.title.getBoundingClientRect().top <= 130).pop() || active[0];
    if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
      current = active.find(group => group.link.hash === location.hash && group.title.getBoundingClientRect().top >= 0)
        || active.at(-1);
    }
    for (const group of groups) {
      if (current === group) group.link.setAttribute('aria-current', 'location');
      else group.link.removeAttribute('aria-current');
    }
  }

  function reset() {
    input.value = '';
    filter();
    input.focus();
  }
  clear.addEventListener('click', reset);
  empty.querySelector('button').addEventListener('click', reset);
  input.addEventListener('input', filter);
  document.querySelector('.docs-search').hidden = false;
  window.addEventListener('scroll', markCategory, {passive:true});
  window.addEventListener('hashchange', markCategory);
  window.addEventListener('pageshow', filter);
  filter();
})();
