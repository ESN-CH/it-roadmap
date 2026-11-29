/* Progressive enhancements for public, static section documentation.
 * No analytics, accounts, or server-side storage. */
(function () {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const root = new URL(document.body.dataset.siteRoot || './', location.href);
  const prefix = 'esn-ch-help:v1:';
  let storageAvailable = true;
  const transient = new Map();
  function read(key, fallback) {
    if (transient.has(key)) return transient.get(key);
    try { const value = localStorage.getItem(prefix + key); return value === null ? (transient.get(key) ?? fallback) : JSON.parse(value); }
    catch (_) { storageAvailable = false; return transient.get(key) ?? fallback; }
  }
  function write(key, value) {
    transient.set(key, value);
    try { localStorage.setItem(prefix + key, JSON.stringify(value)); }
    catch (_) { storageAvailable = false; }
  }
  function show(el, visible) { if (el) el.hidden = !visible; }
  function text(el, value) { if (el) el.textContent = value; }
  function make(tag, className, value) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (value !== undefined) el.textContent = value;
    return el;
  }
  async function copy(value, status) {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(value);
      text(status, 'Copied to clipboard.');
    } catch (_) {
      // Expose selectable content rather than claiming an unsuccessful copy.
      const field = make('textarea', 'copy-fallback');
      field.readOnly = true; field.value = value; field.setAttribute('aria-label', 'Text to copy manually');
      if (status) {
        status.replaceChildren(document.createTextNode('Automatic copying is unavailable. Copy the text below.'), field);
        field.focus(); field.select();
      }
    }
  }

  // Navigation and actual sticky-header height (including zoom and wrapping).
  const menu = $('#guide-menu');
  const narrow = matchMedia('(max-width: 820px)');
  function syncMenu() { if (menu) menu.open = !narrow.matches; }
  syncMenu();
  if (narrow.addEventListener) narrow.addEventListener('change', syncMenu);
  else if (narrow.addListener) narrow.addListener(syncMenu);
  function measureHeader() {
    const header = $('.top');
    if (header) document.documentElement.style.setProperty('--header-height', Math.ceil(header.getBoundingClientRect().height) + 'px');
  }
  measureHeader();
  if ('ResizeObserver' in window) new ResizeObserver(measureHeader).observe($('.top'));
  else window.addEventListener('resize', measureHeader);

  // Section context: only public identifiers; never imply access was verified.
  const select = $('#section-select');
  const sectionOptions = select ? Array.from(select.options) : [];
  const sections = new Map(sectionOptions.filter(o => o.value).map(o => [o.value, { name: o.textContent.trim(), existing: o.dataset.existingDrive === 'true' }]));
  let section = read('section', '');
  if (!sections.has(section)) section = '';
  if (select) select.value = section;
  const address = (kind, slug = section || 'bern') => {
    const domain = slug + '.esn.ch';
    return ({ domain, members: 'access-members@' + domain, board: 'access-board@' + domain, president: 'president@' + domain })[kind] || '';
  };
  function updateSection() {
    const chosen = sections.get(section);
    $$('.section-context [data-section-address], .article-content [data-section-address]').forEach(el => text(el, address(el.dataset.sectionAddress)));
    text($('#section-context-title'), chosen ? 'ESN ' + chosen.name + ' · section details' : 'Your section details');
    text($('#section-context-intro'), chosen ? 'Here are the addresses you can use with our guides.' : 'Pick your section to find its domain and group addresses.');
    show($('#section-addresses'), Boolean(chosen));
    text($('#section-drive-note'), chosen ? (chosen.existing
      ? 'Your section retains its existing Shared Drive arrangement. Confirm group-to-drive permissions with your local team.'
      : 'A standardized Shared Drive was provisioned for your section. Ask your local manager to confirm your access; provisioning does not prove access is active.') : '');
    text($('#section-selection-note'), storageAvailable ? 'Remembered on this device' : 'This visit only');
    text($('#workspace-launcher-title'), chosen ? 'ESN ' + chosen.name : 'Your section toolkit');
    text($('#workspace-domain'), chosen ? address('domain') : 'Google Workspace for ESN');
    text($('#workspace-section-link'), chosen ? 'Change section' : 'Choose your section');
    show($('#workspace-details-link'), Boolean(chosen));
    text($('#section-change-status'), chosen ? 'Examples updated for ESN ' + chosen.name + '.' : 'Showing general examples.');
    text($('#copy-address-status'), '');
  }
  if (select) select.addEventListener('change', function () {
    section = sections.has(select.value) ? select.value : '';
    write('section', section);
    updateSection(); refreshChecklists();
  });
  $$('[data-copy-address]').forEach(button => button.addEventListener('click', () => copy(address(button.dataset.copyAddress), $('#copy-address-status'))));
  $('a[href="#section-select"],a[href="#onboarding-role"]').forEach(a => a.addEventListener('click', () => { const target = $(a.getAttribute('href')); if (target) target.focus(); }));

  // Reusable checklist states, separate by public section and chosen audience.
  const roleSelect = $('#onboarding-role');
  const validRoles = ['all', 'board', 'member', 'president', 'webmaster', 'hr'];
  let role = read('role', 'all');
  if (!validRoles.includes(role)) role = 'all'; // A legacy combined leader role needs a new explicit choice.
  if (roleSelect) roleSelect.value = role;
  const lists = $$('[data-checklist]');
  function listKey(list) {
    return 'checklist:' + (section || 'general') + ':' + list.dataset.checklist;
  }
  function savedTasks(list) {
    const key = listKey(list);
    let saved = read(key, null);
    if (saved === null && list.dataset.checklist === 'onboarding') {
      // Migrate legacy role-specific selections once. An empty saved array also marks migration complete.
      saved = [...new Set(['all', 'board', 'member', 'leader'].flatMap(oldRole => {
        const old = read(key + ':' + oldRole, []);
        return Array.isArray(old) ? old : [];
      }))];
      write(key, saved);
    }
    return Array.isArray(saved) ? saved : [];
  }
  function entries(list) { return $$('input[type="checkbox"][data-task]', list); }
  function eligible(input, list) {
    if (list.dataset.checklist !== 'onboarding' || role === 'all') return true;
    const roles = (input.dataset.roles || '').split(/\s+/);
    return roles.includes(role);
  }
  function updateProgress(list) {
    const items = entries(list).filter(input => eligible(input, list));
    const done = items.filter(input => input.checked).length;
    const progress = $('progress', list);
    if (progress) { progress.max = Math.max(1, items.length); progress.value = done; }
    text($('[data-progress-label]', list), done + ' of ' + items.length + ' completed' + (items.length && done === items.length ? ' · checklist complete' : ''));
    const reset = $('[data-reset-checklist]', list);
    if (reset) reset.disabled = !done;
    if (list.dataset.checklist === 'onboarding') {
      const complete = items.length > 0 && done === items.length;
      text($('#onboarding-cta-label'), complete ? 'Review onboarding' : done ? 'Continue onboarding' : 'Start onboarding');
      text($('#onboarding-resume-status'), complete ? 'Your checklist is complete on this device.' : done ? done + ' of ' + items.length + ' onboarding tasks completed on this device.' : 'One help centre for all 13 local sections.');
      const next = items.find(input => !input.checked);
      const nextLink = next?.closest('.checklist-item')?.querySelector('a');
      show($('#resume-next'), Boolean(next && nextLink));
      if (next && nextLink) {
        text($('#resume-task'), 'Next: ' + next.closest('label').querySelector('span').textContent.trim());
        const link = $('#resume-guide');
        if (link) link.href = nextLink.href;
      }
    }
    const hint = $('.checklist-hint', list);
    if (!storageAvailable && hint) text(hint, 'Your browser cannot save this checklist between visits. You can copy it to keep a record.');
  }
  function restore(list) {
    const saved = savedTasks(list);
    const checked = new Set(Array.isArray(saved) ? saved : []);
    entries(list).forEach(input => {
      const active = eligible(input, list);
      input.checked = checked.has(input.dataset.task);
      input.disabled = !active;
      show(input.closest('.checklist-item'), active);
    });
    text($('[data-checklist-status]', list), '');
    updateProgress(list);
  }
  const roleLabels = { all: 'All roles', board: 'Other board member', member: 'Volunteer', president: 'President', webmaster: 'Webmaster', hr: 'HR manager' };
  const roleGuides = {
    president: ['/sections/groups/', '/sections/admin/', '/sections/handover/'],
    webmaster: ['/sections/admin/', '/sections/best-practices/', '/sections/handover/'],
    hr: ['/sections/groups/', '/sections/drive/', '/sections/best-practices/'],
    board: ['/sections/account/', '/sections/drive/', '/sections/email/'],
    member: ['/sections/drive/', '/sections/help/']
  };
  function updateRecommendations() {
    text($('#checklist-role-summary'), 'Showing steps for: ' + roleLabels[role] + '.');
    const container = $('#recommended-links');
    if (!container) return;
    container.replaceChildren();
    const routes = roleGuides[role] || [];
    const navLinks = $('[data-guide-url]');
    routes.forEach(route => {
      const guide = navLinks.find(a => a.dataset.guideUrl === route);
      if (!guide) return;
      const link = guide.cloneNode(true);
      link.removeAttribute('aria-current');
      ['data-guide-url', 'data-guide-title', 'data-guide-summary'].forEach(attr => link.removeAttribute(attr));
      link.classList.add('recommended-link');
      container.append(link);
    });
    text($('#recommended-intro'), 'A few useful guides for your role. You can still browse the others below.');
    if (role === 'hr') text($('#recommended-intro'), 'Help volunteers find the files they need. You can manage your Members group without Admin Console access if you have been made a group manager.');
    show($('#recommended-tasks'), container.childElementCount > 0);
  }
  const supportProblem = $('#support-problem');
  let supportDraft = '';
  function updateSupportDraft() {
    if (!supportProblem) return;
    const chosen = sections.get(section);
    const label = supportProblem.selectedOptions[0]?.textContent.trim() || 'Other or not sure';
    const sectionLabel = chosen ? 'ESN ' + chosen.name : '[Your section]';
    const roleLabel = role === 'all' ? '[Your role]' : roleLabels[role];
    const subject = 'ESN IT support: ' + label;
    const body = [
      'Hello National IT,', '', 'Section: ' + sectionLabel, 'Role: ' + roleLabel,
      'Problem: ' + label, 'Affected ESN address: [fill in privately]',
      'Account type: [managed ESN / personal Google account]',
      'Task attempted and approximate time: [fill in]',
      'Redacted error message: [fill in]',
      'Checks already tried: [fill in]', '', 'Thank you!'
    ].join('\n');
    supportDraft = 'To: webmaster@esn.ch\nSubject: ' + subject + '\n\n' + body;
    const email = $('#support-email');
    if (email) email.href = 'mailto:webmaster@esn.ch?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    text($('#support-context'), 'Draft for ' + sectionLabel + ' · ' + roleLabel);
    text($('#support-copy-status'), '');
  }
  if (supportProblem) {
    supportProblem.addEventListener('change', updateSupportDraft);
    $('#support-copy')?.addEventListener('click', () => copy(supportDraft, $('#support-copy-status')));
    $('[data-problem-link]').forEach(link => link.addEventListener('click', () => {
      const value = link.dataset.problemLink;
      if (Array.from(supportProblem.options).some(option => option.value === value)) supportProblem.value = value;
      updateSupportDraft();
    }));
    // Direct links to a troubleshooting item reveal that answer, even on compact screens.
    function revealProblem() {
      const id = location.hash.slice(1);
      if (!/^problem-[a-z0-9-]+$/.test(id)) return;
      const details = document.getElementById(id);
      if (details && details.tagName === 'DETAILS') details.open = true;
    }
    window.addEventListener('hashchange', revealProblem);
    revealProblem();
    let printStates = [];
    window.addEventListener('beforeprint', () => {
      printStates = $('.problem-item').map(item => [item, item.open]);
      printStates.forEach(([item]) => { item.open = true; });
    });
    window.addEventListener('afterprint', () => { printStates.forEach(([item, open]) => { item.open = open; }); printStates = []; });
  }
  function refreshChecklists() { lists.forEach(restore); updateRecommendations(); updateSupportDraft(); }
  function save(list) {
    write(listKey(list), entries(list).filter(input => input.checked).map(input => input.dataset.task));
    updateProgress(list);
  }
  lists.forEach(list => {
    entries(list).forEach(input => input.addEventListener('change', () => save(list)));
    const copyButton = $('[data-copy-checklist]', list);
    if (copyButton) copyButton.addEventListener('click', () => {
      const label = list.getAttribute('aria-label') || 'Checklist';
      const name = sections.get(section)?.name;
      const items = entries(list).filter(input => eligible(input, list)).map(input => '- [' + (input.checked ? 'x' : ' ') + '] ' + input.closest('label').querySelector('span').textContent.trim());
      copy(label + (name ? ' — ESN ' + name : '') + '\n' + items.join('\n'), $('[data-checklist-status]', list));
    });
    const reset = $('[data-reset-checklist]', list);
    if (reset) reset.addEventListener('click', () => {
      if (!window.confirm('Clear the visible tasks for this checklist and selected section?')) return;
      entries(list).filter(input => eligible(input, list)).forEach(input => { input.checked = false; });
      save(list); text($('[data-checklist-status]', list), 'Checklist reset.');
    });
  });
  if (roleSelect) roleSelect.addEventListener('change', () => {
    role = validRoles.includes(roleSelect.value) ? roleSelect.value : 'all';
    write('role', role); refreshChecklists();
  });

  // Article table of contents, stable anchors and contextual link copying.
  const article = $('.article-content');
  const toc = $('[data-toc]');
  if (article) {
    const headings = $$('h2,h3', article).filter(h => !h.closest('.section-context'));
    const seen = new Set($$('[id]').map(el => el.id));
    headings.forEach((heading, index) => {
      if (!heading.id) {
        const base = heading.textContent.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'topic-' + (index + 1);
        let id = base, suffix = 2;
        while (seen.has(id)) id = base + '-' + suffix++;
        heading.id = id; seen.add(id);
      }
      const link = make('a', 'heading-link', '#');
      link.href = '#' + encodeURIComponent(heading.id);
      link.setAttribute('aria-label', 'Link to ' + heading.textContent.trim());
      heading.append(' ', link);
    });
    if (toc && headings.length > 1) {
      const links = $('#toc-links');
      const pairs = headings.map(heading => {
        const a = make('a', heading.tagName === 'H3' ? 'toc-sub' : '', heading.textContent.replace(/\s*#\s*$/, '').trim());
        a.href = '#' + encodeURIComponent(heading.id);
        links.append(a);
        a.addEventListener('click', () => {
          if (matchMedia('(max-width: 1199px)').matches) $('#toc-menu').open = false;
        });
        return [heading, a];
      });
      show(toc, true);
      toc.closest('.article-grid').classList.add('has-toc');
      const compact = matchMedia('(max-width: 1199px)');
      const syncToc = () => { $('#toc-menu').open = !compact.matches; };
      syncToc();
      if (compact.addEventListener) compact.addEventListener('change', syncToc);
      else if (compact.addListener) compact.addListener(syncToc);
      let scheduled = false;
      function highlight() {
        scheduled = false;
        const offset = ($('.top')?.getBoundingClientRect().height || 0) + 48;
        let active = pairs[0][1];
        pairs.forEach(([h, a]) => { if (h.getBoundingClientRect().top <= offset) active = a; });
        pairs.forEach(([, a]) => { if (a === active) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
      }
      window.addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(highlight); } }, { passive: true });
      highlight();
    }
    // Keep semantic tables intact. Only focus a scroll region when it overflows.
    $$('table', article).forEach((table, index) => {
      const wrapper = make('div', 'table-scroll');
      wrapper.setAttribute('role', 'region');
      wrapper.setAttribute('aria-label', 'Table ' + (index + 1) + ' — scroll horizontally if needed');
      table.before(wrapper); wrapper.append(table);
      function checkOverflow() { if (wrapper.scrollWidth > wrapper.clientWidth + 1) wrapper.tabIndex = 0; else wrapper.removeAttribute('tabindex'); }
      checkOverflow();
      if ('ResizeObserver' in window) new ResizeObserver(checkOverflow).observe(wrapper);
      else window.addEventListener('resize', checkOverflow);
    });
  }

  // Local full-text search with a title/summary fallback when index retrieval fails.
  const dialog = $('#search-dialog'), searchInput = $('#search-input'), searchStatus = $('#search-status'), searchResults = $('#search-results'), trigger = $('#open-search');
  if (dialog && searchInput && trigger && typeof dialog.showModal === 'function') {
    show(trigger, true);
    const shortcut = $('kbd', trigger);
    if (shortcut && /Mac|iPhone|iPad/.test(navigator.platform || '')) text(shortcut, '⌘ K');
    const fallback = $$('[data-guide-url]').map(a => ({ title: a.dataset.guideTitle, summary: a.dataset.guideSummary, url: a.dataset.guideUrl, body: '' }));
    const allowed = new Set(fallback.map(item => item.url));
    let index = fallback, phase = 'idle', opener = null;
    function normalize(value) {
      return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/\b(?:2fa|2sv|mfa|(?:2|two)[- ]step verification|(?:2|two)[- ]factor authentication|multi[- ]factor authentication)\b/g, '2sv')
        .replace(/\b(?:sign[ -]?in|log[ -]?in|login)\b/g, 'signin')
        .replace(/[^a-z0-9@.]+/g, ' ').trim();
    }
    function routeFor(url, anchor) {
      const target = new URL(url.replace(/^\//, ''), root);
      if (anchor) target.hash = anchor;
      return target.href;
    }
    // Highlight literal query terms using text nodes, never untrusted HTML.
    function highlighted(tag, value, terms) {
      const node = make(tag, '', '');
      const raw = String(value || '');
      const matches = terms.filter(term => term.length >= 2).sort((a,b) => b.length-a.length);
      if (!matches.length) { node.textContent = raw; return node; }
      const escape = term => term.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&');
      const pattern = new RegExp(matches.map(escape).join('|'), 'gi');
      let offset = 0;
      for (const match of raw.matchAll(pattern)) {
        node.append(document.createTextNode(raw.slice(offset, match.index)), make('mark', '', match[0]));
        offset = match.index + match[0].length;
      }
      node.append(document.createTextNode(raw.slice(offset)));
      return node;
    }
    let topics = [], headingPhase = 'idle';
    function renderSearch() {
      const query = normalize(searchInput.value);
      const words = query.split(/\s+/).filter(Boolean);
      const rawTerms = searchInput.value.trim().split(/\s+/).filter(Boolean);
      const candidates = words.length ? [...topics, ...index] : index;
      const matches = candidates.map(item => {
        const title = normalize(item.title), summary = normalize(item.summary), body = normalize(item.body), guide = normalize(item.guideTitle);
        if (!words.every(word => (title + ' ' + summary + ' ' + body + ' ' + guide + ' ' + normalize(item.audience)).includes(word))) return null;
        const score = words.reduce((sum, word) => sum + (title.includes(word) ? 12 : 0) + (summary.includes(word) ? 4 : 0) + (body.includes(word) ? 2 : 0) + (guide.includes(word) ? 1 : 0), 0) + (item.anchor && words.some(word => title.includes(word)) ? 4 : 0);
        return { item, score };
      }).filter(Boolean).sort((a, b) => b.score - a.score);
      const focused = searchResults.contains(document.activeElement) ? document.activeElement.getAttribute('href') : null;
      searchResults.replaceChildren();
      const shown = query ? matches.slice(0, 12) : matches.filter(x => x.item.url !== '/').slice(0, 6);
      shown.forEach(({ item }) => {
        const li = make('li'), a = make('a', 'search-result');
        a.href = routeFor(item.url, item.anchor);
        a.addEventListener('click', event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          const target = new URL(a.href);
          if (target.pathname === location.pathname && target.hash) { opener = null; dialog.close(); }
        });
        a.append(highlighted('strong', item.title, rawTerms));
        if (item.guideTitle) a.append(make('span', 'search-guide-label', item.guideTitle));
        if (item.summary) a.append(highlighted('span', item.summary, rawTerms));
        if (query && item.body) {
          const clean = String(item.body).replace(/\{%[\s\S]*?%\}/g, '').replace(/\s+/g, ' ').trim();
          const lower = clean.toLowerCase();
          const positions = rawTerms.map(term => lower.indexOf(term.toLowerCase())).filter(pos => pos >= 0);
          const pos = positions.length ? Math.min(...positions) : 0;
          const from = Math.max(0, pos - 55), to = Math.min(clean.length, pos + 120);
          const snippet = highlighted('small', (from ? '…' : '') + clean.slice(from,to) + (to < clean.length ? '…' : ''), rawTerms);
          snippet.className = 'search-snippet';
          if (clean) a.append(snippet);
        }
        li.append(a); searchResults.append(li);
      });
      if (focused && dialog.open) {
        const same = $$('a', searchResults).find(a => a.getAttribute('href') === focused);
        (same || searchInput).focus();
      }
      const base = query ? (matches.length ? matches.length + (matches.length === 1 ? ' matching result' : ' matching results') + (matches.length > 12 ? ' · showing 12' : '') : 'No matches. Try a shorter term, such as Drive, password or handover.') : 'Browse guides or type a topic to search.';
      text(searchStatus, base + (phase === 'loading' || (query && headingPhase === 'loading') ? ' Loading search details…' : phase === 'fallback' || headingPhase === 'partial' ? ' Some search details are unavailable; guide links still work.' : ''));
    }
    async function loadIndex() {
      if (phase === 'ready' || phase === 'loading') return;
      phase = 'loading'; renderSearch();
      try {
        const response = await fetch(new URL('search-index.json', root), { credentials: 'same-origin' });
        if (!response.ok) throw new Error('Search index unavailable');
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error('Invalid index');
        index = data.filter(item => item && allowed.has(item.url) && typeof item.title === 'string');
        if (index.length !== fallback.length) throw new Error('Incomplete index');
        phase = 'ready';
      } catch (_) { index = fallback; phase = 'fallback'; }
      renderSearch();
    }
    // Load actual rendered guide headings on first typed search, not guessed Markdown slugs.
    // Same-origin public pages only. Page-level search remains usable if a request fails.
    async function loadTopics() {
      if (headingPhase !== 'idle') return;
      headingPhase = 'loading'; renderSearch();
      const results = await Promise.allSettled(fallback.map(async guide => {
        const response = await fetch(routeFor(guide.url), { credentials: 'same-origin' });
        if (!response.ok) throw new Error('Guide unavailable');
        const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
        const article = doc.querySelector('.article-content');
        if (!article) throw new Error('Guide content unavailable');
        article.querySelectorAll('.section-context,.recommended-tasks,[data-search-ignore],script,style').forEach(el => el.remove());
        const headings = Array.from(article.querySelectorAll('h2[id],h3[id],details.problem-item[id] > summary'));
        return headings.map((heading, i) => {
          const detail = heading.closest('details.problem-item');
          const id = detail ? detail.id : heading.id;
          const range = doc.createRange();
          if (!detail) {
            range.setStartAfter(heading);
            if (headings[i+1]) range.setEndBefore(headings[i+1]); else range.setEnd(article, article.childNodes.length);
          }
          const body = detail ? detail.textContent : range.cloneContents().textContent;
          return { title: heading.textContent.trim(), guideTitle: guide.title, url: guide.url, anchor: id, body: body.replace(/\s+/g,' ').trim() };
        }).filter(topic => topic.title && topic.anchor);
      }));
      topics = results.flatMap(result => result.status === 'fulfilled' ? result.value : []);
      headingPhase = results.every(result => result.status === 'fulfilled') ? 'ready' : 'partial';
      renderSearch();
    }
    function openSearch() {
      if (dialog.open) return;
      opener = document.activeElement;
      show(dialog, true); dialog.showModal();
      searchInput.focus(); searchInput.select();
      renderSearch(); loadIndex(); if (searchInput.value.trim()) loadTopics();
    }
    trigger.addEventListener('click', openSearch);
    $('#close-search').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => { show(dialog, false); if (opener instanceof HTMLElement && opener.isConnected) opener.focus(); });
    dialog.addEventListener('click', e => { if (e.target === dialog) { const rect = dialog.getBoundingClientRect(); if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close(); } });
    searchInput.addEventListener('input', () => { renderSearch(); if (searchInput.value.trim()) loadTopics(); });
    dialog.addEventListener('keydown', e => {
      const links = $('a', searchResults);
      const current = links.indexOf(document.activeElement);
      if (document.activeElement !== searchInput && current < 0) return;
      if (e.key === 'ArrowDown' && links.length) {
        e.preventDefault(); links[Math.min(current + 1, links.length - 1)].focus();
      } else if (e.key === 'ArrowUp' && current >= 0) {
        e.preventDefault(); (current === 0 ? searchInput : links[current-1]).focus();
      } else if (e.key === 'Enter' && document.activeElement === searchInput && links.length && searchInput.value.trim()) {
        e.preventDefault(); links[0].click();
      }
    });
    document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); } });
  }
  // Reveal only enhancements that were initialized; no-JS users retain all guides.
  $$('[data-enhance]').forEach(el => { if (el !== trigger) show(el, true); });
  updateSection(); refreshChecklists();
})();
