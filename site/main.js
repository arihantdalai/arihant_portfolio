(() => {
  const control = document.querySelector('.project-controls');
  const gallery = document.querySelector('.project-gallery');
  const tabs = [];
  const cards = gallery ? [...gallery.querySelectorAll('.project')] : [];
  const short = ['Wireless IDS', 'Network monitoring', 'SOC lab'];
  if (control && cards.length === 3) {
    control.setAttribute('role', 'tablist');
    let active = -1;
    const select = (i, focus = false) => {
      if (active === i) { if(focus) tabs[i].focus(); return; }
      active = i;
      tabs.forEach((tab, n) => {
        tab.tabIndex = n === i ? 0 : -1;
        tab.setAttribute('aria-selected', String(n === i));
        cards[n].hidden = n !== i;
      });
      if (focus) tabs[i].focus();
    };
    cards.forEach((card, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'project-tab-' + i;
      btn.setAttribute('role','tab');
      btn.setAttribute('aria-controls','project-panel-' + i);
      btn.append(short[i]);
      btn.onclick = () => { gallery.dispatchEvent(new CustomEvent('gallery:manual')); select(i); };
      btn.addEventListener('keydown', e => {
        let next = i;
        if(e.key === 'ArrowLeft') next = (i + cards.length - 1) % cards.length;
        else if(e.key === 'ArrowRight') next = (i + 1) % cards.length;
        else if(e.key === 'Home') next = 0;
        else if(e.key === 'End') next = cards.length - 1;
        else return;
        e.preventDefault();
        gallery.dispatchEvent(new CustomEvent('gallery:manual'));
        select(next, true);
      });
      card.id = 'project-panel-' + i;
      card.setAttribute('role','tabpanel');
      card.setAttribute('aria-labelledby',btn.id);
      control.append(btn);
      tabs.push(btn);
    });
    control.hidden = false;
    gallery.addEventListener('gallery:scroll', ({detail}) => { if(Number.isInteger(detail) && detail>=0 && detail<cards.length) select(detail); });
    select(0);
  }
  for (const copy of document.querySelectorAll('[data-copy]')) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      const row = copy.closest('section');
      const status = row.querySelector('.copy-status');
      try {
        await navigator.clipboard.writeText(copy.dataset.copy);
        status.textContent = 'Copied.';
      } catch {
        const selection = window.getSelection();
        if (selection) {
          const range = document.createRange();
          range.selectNodeContents(row.querySelector('.copy-value'));
          selection.removeAllRanges();
          selection.addRange(range);
        }
        status.textContent = 'Copy the selected text using your device’s copy command.';
      }
    });
  }
  const entryNodes = [...document.querySelectorAll('[data-entrance]')];
  if (entryNodes.length && 'IntersectionObserver' in window && window.matchMedia) {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const seen = new WeakSet();
    let entrances;
    const show = node => {
      seen.add(node);
      entrances?.unobserve(node);
      node.classList.replace('entry-wait', 'entry-shown');
    };
    const setup = () => {
      entrances?.disconnect();
      if (reduced.matches) {
        entryNodes.forEach(node => node.classList.remove('entry-wait', 'entry-shown'));
        return;
      }
      entrances = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) show(entry.target);
      }, {rootMargin:'0px 0px -7% 0px'});
      entryNodes.forEach(node => {
        if (seen.has(node)) return;
        if (node.getBoundingClientRect().bottom <= 0) { seen.add(node); return; }
        node.classList.add('entry-wait');
        entrances.observe(node);
        node.addEventListener('focusin', () => show(node), {once:true});
      });
    };
    reduced.addEventListener?.('change', setup);
    setup();
  }
  const bar = document.querySelector('.site-header');
  const menu = bar?.querySelector('.menu-toggle');
  const menuNav = bar?.querySelector('nav');
  if (menu && menuNav) {
    bar.classList.add('nav-ready');
    menu.hidden = false;
    const setOpen = open => {
      menu.setAttribute('aria-expanded', String(open));
      menu.textContent = open ? 'Close' : 'Menu';
    };
    menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') === 'false'));
    bar.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        menu.focus();
      }
    });
    document.addEventListener('click', event => {
      if (!bar.contains(event.target)) setOpen(false);
    });
    menuNav.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
      if (menu.getAttribute('aria-expanded') === 'true') setOpen(false);
      if (link.origin === location.origin && link.pathname === location.pathname && link.hash) {
        const target = document.getElementById(link.hash.slice(1));
        const heading = target?.querySelector('h1,h2');
        if (heading) {
          event.preventDefault();
          if (location.hash !== link.hash) history.pushState(null, '', link.hash);
          heading.tabIndex = -1;
          heading.focus({preventScroll:true});
          target.scrollIntoView({block:'start'});
        }
      }
    });
  }
  const hero = document.querySelector('.lunar-hero');
  if (!hero || !bar || !('IntersectionObserver' in window)) return;
  const nav = [...bar.querySelectorAll('nav a')];
  const sections = nav.map(a => document.querySelector(a.hash)).filter(Boolean);
  const sectionObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) {
      nav.forEach(a => {
        if (a.hash === '#' + entry.target.id) a.setAttribute('aria-current','location');
        else a.removeAttribute('aria-current');
      });
    }
  }, {rootMargin:'-25% 0px -52% 0px'});
  sections.forEach(s => sectionObserver.observe(s));
  const heroTrack = document.querySelector('.hero-track');
  if (heroTrack) {
    const resetNav = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) nav.forEach(a => a.removeAttribute('aria-current'));
    }, {rootMargin:'-30% 0px -67% 0px'});
    resetNav.observe(heroTrack);
  }
})();
