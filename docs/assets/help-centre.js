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


  // Theme preference: follow the operating system until the visitor chooses a mode.
  const themeToggle = $('#theme-toggle');
  const themeToggleLabel = $('#theme-toggle-label');
  const themeMeta = $('#theme-color-meta');
  const systemTheme = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  let themePreference = read('theme', null);
  if (themePreference !== 'dark' && themePreference !== 'light') themePreference = null;
  function applyTheme(theme, persist) {
    const selected = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = selected;
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', 'Switch to ' + (selected === 'dark' ? 'light' : 'dark') + ' mode');
    }
    text(themeToggleLabel, selected === 'dark' ? 'Light mode' : 'Dark mode');
    if (themeMeta) themeMeta.content = selected === 'dark' ? '#0C1520' : '#FCFBF8';
    if (persist) {
      themePreference = selected;
      write('theme', selected);
    }
  }
  applyTheme(themePreference === 'dark' || themePreference === 'light' ? themePreference : (systemTheme && systemTheme.matches ? 'dark' : 'light'), false);
  if (systemTheme) {
    const syncSystemTheme = event => { if (!themePreference) applyTheme(event.matches ? 'dark' : 'light', false); };
    if (systemTheme.addEventListener) systemTheme.addEventListener('change', syncSystemTheme);
    else if (systemTheme.addListener) systemTheme.addListener(syncSystemTheme);
  }
  if (themeToggle) themeToggle.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true));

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

  // Section and position context: preferences are public, browser-local guidance only.
  const select = $('#section-select');
  const roleSelect = $('#onboarding-role');
  const sectionOptions = select ? Array.from(select.options) : [];
  const sections = new Map(sectionOptions.filter(o => o.value).map(o => [o.value, { name: o.textContent.trim(), domain: o.dataset.domain, driveStatus: o.dataset.driveStatus, mailStatus: o.dataset.mailStatus, onboardingStatus: o.dataset.onboardingStatus }]));
  const validRoles = ['', 'all', 'president', 'vice-president', 'treasurer', 'hr', 'local-representative', 'event-manager', 'communications-manager', 'buddy-system', 'webmaster', 'board', 'member'];
  const roleLabels = {
    '': 'Choose your position', all: 'All guides', president: 'President', 'vice-president': 'Vice-President',
    treasurer: 'Treasurer', hr: 'HR Manager', 'local-representative': 'Local Representative',
    'event-manager': 'Event Manager', 'communications-manager': 'Communications Manager',
    'buddy-system': 'Buddy System Coordinator', webmaster: 'Webmaster',
    board: 'Other board / support role', member: 'Volunteer / member'
  };
  const roleGroups = {
    president: 'president', 'vice-president': 'board', treasurer: 'board', hr: 'hr',
    'local-representative': 'board', 'event-manager': 'board', 'communications-manager': 'board',
    'buddy-system': 'board', webmaster: 'webmaster', board: 'board', member: 'member', all: 'all', '': 'all'
  };
  let section = read('section', '');
  if (!sections.has(section)) section = '';
  let role = read('role', '');
  if (!validRoles.includes(role)) role = '';
  if (select) select.value = section;
  if (roleSelect) roleSelect.value = role;
  const roleGroup = () => roleGroups[role] || 'all';
  const address = (kind, sectionKey = section) => {
    const domain = sections.get(sectionKey)?.domain || 'bern.esn.ch';
    return ({ domain, members: 'access-members@' + domain, board: 'access-board@' + domain, president: 'president@' + domain })[kind] || '';
  };
  function selectedSectionName() {
    const chosen = sections.get(section);
    return chosen ? 'ESN ' + chosen.name : 'your section';
  }
  function accountGuidance() {
    if (roleGroup() === 'member') return 'Your personal Google account';
    if (roleGroup() === 'all') return 'Your ESN role account if you are on the board, or your personal Google account if you are a volunteer';
    return 'The ESN Google account provisioned for your position';
  }
  function accessGuidance() {
    const group = roleGroup();
    if (group === 'member') return 'Ask a local Members group manager to add your personal Google account.';
    if (group === 'president' || group === 'hr' || group === 'webmaster') return 'You can manage volunteer access only if you have the Manager role in the Members group. National IT manages Board group membership.';
    if (group === 'board') return 'Your provisioned board account should receive Board group access. Ask a local manager to add volunteers to Members Access.';
    return 'Board accounts use Board Access; volunteers use their personal Google accounts through Members Access.';
  }
  function driveGuidance() {
    const chosen = sections.get(section);
    if (!chosen) return 'Choose your section to see its Drive arrangement.';
    if (chosen.driveStatus === 'preserved') return 'Your section’s existing Shared Drive arrangement was retained. Ask your local team which drive to use and whether the access groups are connected.';
    if (chosen.driveStatus === 'existing-unverified') return 'The existing Lausanne Drive arrangement has not been mapped conclusively to EPF Lausanne and Uni Lausanne. Ask your local team which drive serves your section and whether its access groups are connected.';
    return 'A new standardized Shared Drive has been provisioned for your section. Ask a local manager to confirm your membership and access.';
  }
  function onboardingGuidance() {
    const status = sections.get(section)?.onboardingStatus;
    if (status === 'both-active') return 'Account onboarding (31 Dec 2026): both the president and webmaster role accounts have signed in. Other accounts may still need activation.';
    if (status === 'one-active') return 'Account onboarding (31 Dec 2026): one of the president or webmaster role accounts has signed in. The other still needs activation.';
    if (status === 'neither-active') return 'Account onboarding (31 Dec 2026): neither the president nor webmaster role account has signed in yet. Ask National IT for help getting started.';
    return 'Account onboarding status has not been verified.';
  }
  function mailGuidance() {
    const status = sections.get(section)?.mailStatus;
    if (status === 'gmail-live') return 'Gmail: national IT reported the cutover completed for this section on 25 Dec 2026. Historical mail reconciliation and final checks may still be pending.';
    if (status === 'preparing') return 'Email migration: preparation is in progress. Mail was still routed to KoS at the last check (31 Dec 2026). Keep using the old service until the switch is announced.';
    return 'Email: no Google cutover has been confirmed for this section here. Keep using your current service until National IT announces a change.';
  }
  const gmailLive = () => sections.get(section)?.mailStatus === 'gmail-live';
  function updateHomeSummary() {
    const ready = Boolean(section && role);
    show($('#personalized-summary'), ready);
    if (!ready) return;
    text($('#personalized-title'), selectedSectionName() + (role === 'all' ? ' · overview' : ' · ' + roleLabels[role] + ' workspace'));
    text($('#personalized-summary-copy'), 'Here is the account and access setup to keep in mind as you work through the guides.');
    text($('#personalized-account'), accountGuidance() + (roleGroup() === 'member' ? '' : '. If the account for your position is missing, ask your president or National IT.'));
    text($('#personalized-drive'), driveGuidance());
    text($('#personalized-access'), accessGuidance());
    text($('#personalized-email'), mailGuidance());
    text($('#personalized-caveat'), 'Your section and position tailor these instructions only. This page cannot verify your account, group membership or permissions.');
  }
  function guidanceFor(page, group) {
    const chosen = sections.get(section);
    const driveNote = chosen
      ? driveGuidance()
      : 'Choose your section above to see its exact group addresses and Drive arrangement.';
    let intro = '';
    let points = [];
    let note = 'Your selected position helps tailor this advice; it does not grant access or confirm permissions.';
    if (page === '/sections/account/') {
      intro = group === 'member'
        ? 'Use your own Google account for section files. You do not need to create a shared ESN board login.'
        : 'Use the ESN Google account created for your board position. If you have not received its invitation, ask your president or National IT rather than creating a duplicate.';
      points = group === 'member'
        ? ['Give your local group manager the Google account address you want to use.', 'Keep your Google password private.']
        : ['Choose a strong, unique password.', 'Turn on 2-Step Verification. Google requires it for administrators.'];
    } else if (page === '/sections/drive/') {
      intro = group === 'member'
        ? 'Open Drive with your personal Google account — the one your section added to Members Access.'
        : 'Open Drive with the ESN account created for your board position, not a personal account.';
      points = ['If the drive is missing, check the account shown in Google Drive before asking for access.', driveNote];
    } else if (page === '/sections/groups/') {
      if (group === 'president' || group === 'hr' || group === 'webmaster') {
        intro = 'Your job may include helping volunteers get access, but Google Groups must show you as a Manager of the Members Access group first.';
        points = ['Add or remove approved volunteers only in the Members group.', 'Do not change the Board group or make a group public; National IT manages Board membership.'];
      } else {
        intro = 'You do not need to manage Google Groups to get access to section files. Ask your local president, HR manager or webmaster to help.';
        points = ['Volunteers should be added to Members Access using their personal Google account.', 'Board Access is reserved for approved ESN role accounts and is managed by National IT.'];
      }
    } else if (page === '/sections/admin/') {
      if (group === 'president' || group === 'webmaster') {
        intro = 'You may be assigned a Section Administrator role, but National IT must grant and confirm it. Two-step verification is required before administrator access works.';
        points = ['Your delegated role is limited to your section and existing users.', 'It does not let you create or rename accounts, change Board group membership or manage global Workspace settings.'];
        note = 'Being a president or webmaster does not automatically grant Admin Console rights. If you need them, contact National IT after setting up 2SV.';
      } else if (group === 'hr') {
        intro = 'For routine volunteer access, you need the Manager role in the Members Google Group — not Admin Console access.';
        points = ['Google Groups management and Workspace administration are separate permissions.', 'Escalate account creation, renaming and administrator changes to National IT.'];
        note = 'Your position does not automatically grant either permission; ask National IT or the group owner to confirm the access you need.';
      } else {
        intro = 'This is a technical reference for presidents and webmasters who have been assigned delegated administrator rights.';
        points = ['You do not need Admin Console access to use your own Shared Drive.', 'Ask your local group manager for volunteer access or contact National IT if an account needs changing.'];
      }
    } else if (page === '/sections/email/') {
      intro = gmailLive() ? 'Your section uses Gmail. Sign in with your ESN role account if you have one.' : 'Confirm your section’s email service with National IT before switching to Gmail.';
      points = gmailLive() ? ['Test incoming and outgoing email.', 'Keep old mailbox access until National IT confirms historical migration is complete.'] : ['Google account activation does not itself change mail delivery.', 'Coordinate mail and DNS changes with National IT.'];
    } else if (page === '/sections/best-practices/') {
      const responsibility = group === 'president' ? 'Coordinate approved role holders and make sure access reviews happen at board transitions.'
        : group === 'hr' ? 'Keep the volunteer lifecycle up to date: who joins, changes role and leaves.'
        : group === 'webmaster' ? 'Keep website, hosting and integration ownership documented, and coordinate provider-level changes with National IT.'
        : group === 'member' ? 'Use your own Google identity, keep shared files in the section drive and only access the personal information needed for your role.'
        : 'Keep section work in shared storage, use your own authorized account and avoid shared passwords.';
      intro = responsibility;
      points = ['Use the Members and Board groups for their intended audiences.', 'Keep personal information in appropriately restricted storage and review access when roles change.'];
    } else if (page === '/sections/handover/') {
      const handover = group === 'president' ? 'Coordinate the approved incoming role list and request account, group or administrator changes from National IT.'
        : group === 'hr' ? 'Review who is still an active volunteer and coordinate Members group changes with the designated manager.'
        : group === 'webmaster' ? 'Document website, hosting, domain-related tasks and integrations; coordinate provider access with National IT.'
        : group === 'member' ? 'Return access you no longer need and leave section files in shared storage rather than personal accounts.'
        : 'Prepare the files, open tasks and service knowledge the next holder will need. Do not pass passwords or recovery codes in a handover document.';
      intro = handover;
      points = ['The ESN role account belongs to the position, not the person.', 'Change credentials and recovery methods securely; never share passwords or 2SV codes.'];
    } else if (page === '/sections/training/') {
      intro = group === 'president' || group === 'hr' || group === 'webmaster'
        ? 'The planned onboarding workshop is intended for people coordinating accounts, access and section IT. A date has not been confirmed yet.'
        : 'You can use the self-guided exercises even if you are not attending a local admin workshop.';
      points = ['Use test accounts and non-sensitive files for practice.', 'Do not change real group, Drive or account permissions just to try an exercise.'];
    } else if (page === '/sections/help/') {
      intro = 'Use the support template to tell National IT which section and position are affected, what you tried and the redacted error message.';
      points = ['Never include passwords, setup links, backup codes or verification codes.', 'For private account or access issues, contact webmaster@esn.ch rather than posting personal details publicly.'];
    }
    if (group === 'hr') note = 'Google Groups Manager rights are separate from Workspace administrator permissions. ' + note;
    if (page === '/sections/drive/' && chosen) note = driveNote + ' ' + note;
    return { intro, points, note };
  }
  function updateRoleGuidance() {
    const panel = $('#role-guidance');
    if (!panel) return;
    const group = roleGroup();
    if (!role || group === 'all') { show(panel, false); return; }
    const page = document.body.dataset.pageUrl || '';
    const advice = guidanceFor(page, group);
    if (!advice.intro) { show(panel, false); return; }
    text($('#role-guidance-title'), 'For ' + roleLabels[role] + (section ? ' at ' + selectedSectionName() : ''));
    text($('#role-guidance-copy'), advice.intro);
    const list = $('#role-guidance-points');
    if (list) {
      list.replaceChildren();
      advice.points.forEach(item => list.append(make('li', '', item)));
    }
    text($('#role-guidance-note'), advice.note);
    show(panel, true);
  }
  function updateSection() {
    const chosen = sections.get(section);
    show($('#section-details'), Boolean(chosen));
    show($('#section-addresses'), Boolean(chosen));
    $$('.section-context [data-section-address], .article-content [data-section-address]').forEach(el => text(el, address(el.dataset.sectionAddress)));
    text($('#section-context-title'), chosen ? selectedSectionName() + ' at a glance' : 'Your section details');
    text($('#section-context-intro'), chosen ? 'Use these details when following the steps in this guide.' : 'Choose your section above to see its domain and access groups.');
    text($('#section-drive-note'), chosen ? driveGuidance() : '');
    text($('#section-onboarding-note'), chosen ? onboardingGuidance() : '');
    text($('#section-email-note'), chosen ? mailGuidance() : '');
    text($('#workspace-launcher-title'), chosen ? selectedSectionName() : 'Your section toolkit');
    text($('#workspace-domain'), chosen ? address('domain') : 'Google Workspace for ESN');
    text($('#workspace-role-hint'), roleGroup() === 'member'
      ? 'Use your personal Google account for section files.'
      : roleGroup() === 'all' ? 'Choose the account that matches your position.'
      : 'Sign in with the ESN account created for your position.');
    text($('#workspace-section-link'), chosen ? 'Change section' : 'Choose your section');
    show($('#workspace-details-link'), Boolean(chosen));
    text($('#section-change-status'), chosen ? 'Examples updated for ' + selectedSectionName() + '.' : 'Showing general examples.');
    text($('#profile-title'), chosen && role && role !== 'all' ? 'Your guide for ' + selectedSectionName() : chosen ? 'Your ' + selectedSectionName() + ' guide' : 'Make this your ESN guide');
    text($('#profile-description'), chosen && role && role !== 'all'
      ? 'Showing guidance for ' + roleLabels[role] + '. Change either selection whenever your role or section changes.'
      : chosen && role === 'all' ? 'Showing all guides for ' + selectedSectionName() + '. Choose your position whenever you want a more focused view.'
      : chosen ? selectedSectionName() + ' selected. Choose your position to tailor the steps and account guidance.'
      : role ? roleLabels[role] + ' selected. Choose your section for the right domain, groups and Drive details.'
      : 'Choose your section and position. We will bring the most useful steps to the front.');
    text($('#profile-save-note'), storageAvailable ? 'Saved in this browser only' : 'This visit only — browser storage is unavailable');
    text($('#home-hero-title'), chosen ? 'Your ' + selectedSectionName() + ' guide' : 'Your section, connected.');
    text($('#home-hero-lead'), chosen && role && role !== 'all'
      ? 'A practical guide to the accounts, files and tools used by ' + selectedSectionName() + ', with the steps most relevant to your position.'
      : chosen && role === 'all' ? 'Showing the full help centre for ' + selectedSectionName() + '. Choose your position above whenever you want a more focused set of steps.'
      : chosen ? 'You are viewing the help centre for ' + selectedSectionName() + '. Choose your position above to make the next steps more relevant.'
      : role ? 'Showing guidance for ' + roleLabels[role] + '. Choose your section above for accurate account, group and Drive details.'
      : 'New to ESN’s digital tools, or just looking for a quick answer? Choose your section and position to make these guides yours.');
    $('[data-migration-only]:not(.checklist-item)').forEach(el => show(el, !gmailLive()));
    updateHomeSummary();
    updateRoleGuidance();
  }
  if (select) select.addEventListener('change', function () {
    section = sections.has(select.value) ? select.value : '';
    write('section', section);
    updateSection(); refreshChecklists();
  });
  if (roleSelect) roleSelect.addEventListener('change', function () {
    role = validRoles.includes(roleSelect.value) ? roleSelect.value : '';
    write('role', role);
    updateSection(); refreshChecklists();
  });
  const applyProfile = $('#profile-apply');
  if (applyProfile) applyProfile.addEventListener('click', function () {
    if (!section) {
      text($('#profile-description'), 'Choose your section first so we can show the right addresses and Drive arrangement.');
      select?.focus();
      return;
    }
    if (!role) {
      text($('#profile-description'), 'Choose your position so we can tailor your next steps.');
      roleSelect?.focus();
      return;
    }
    const target = document.body.dataset.pageUrl === '/'
      ? ($('#recommended-tasks:not([hidden])') || $('#choose-a-task'))
      : ($('#role-guidance:not([hidden])') || $('#main'));
    if (target) {
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      if (target.focus) { if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
    }
  });
  $$('[data-copy-address]').forEach(button => button.addEventListener('click', () => copy(address(button.dataset.copyAddress), $('#copy-address-status'))));
  $$('a[href="#section-select"],a[href="#onboarding-role"],a[href="#profile-settings"],a[href="#section-details"]').forEach(a => a.addEventListener('click', () => {
    const target = $(a.getAttribute('href'));
    if (target) target.focus();
  }));

  // Reusable checklist states, separate by public section and chosen audience.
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
    if (gmailLive() && input.closest('[data-migration-only]')) return false;
    const group = roleGroup();
    if (list.dataset.checklist !== 'onboarding' || group === 'all') return true;
    const roles = (input.dataset.roles || '').split(/\s+/);
    return roles.includes(group) || roles.includes(role);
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
  const roleGuides = {
    president: ['/sections/groups/', '/sections/admin/', '/sections/handover/'],
    webmaster: ['/sections/admin/', '/sections/best-practices/', '/sections/handover/'],
    hr: ['/sections/groups/', '/sections/drive/', '/sections/best-practices/'],
    board: ['/sections/account/', '/sections/drive/', '/sections/email/'],
    member: ['/sections/drive/', '/sections/help/']
  };
  function updateRecommendations() {
    text($('#checklist-role-summary'), role && role !== 'all' ? 'Showing steps for: ' + roleLabels[role] + '.' : 'Showing all onboarding steps.');
    const container = $('#recommended-links');
    if (!container) return;
    container.replaceChildren();
    const group = roleGroup();
    const routes = roleGuides[group] || [];
    const navLinks = $$('[data-guide-url]');
    routes.forEach(route => {
      const guide = navLinks.find(a => a.dataset.guideUrl === route);
      if (!guide) return;
      const link = guide.cloneNode(true);
      link.removeAttribute('aria-current');
      ['data-guide-url', 'data-guide-title', 'data-guide-summary'].forEach(attr => link.removeAttribute(attr));
      link.classList.add('recommended-link');
      container.append(link);
    });
    const sectionText = section ? ' for ' + selectedSectionName() : '';
    text($('#recommended-intro'), role === 'all'
      ? 'Showing the full guide library' + sectionText + '. Choose a position if you would like a shorter, more focused list.'
      : role ? 'A good place to start as ' + roleLabels[role] + sectionText + '. You can still browse every guide below.'
      : 'Choose a position above to see a shorter list of guides that match what you do.');
    if (group === 'hr') text($('#recommended-intro'), 'As HR Manager' + sectionText + ', help volunteers find the files they need. You can manage the Members group if you have been made a Google Groups Manager.');
    show($('#recommended-tasks'), Boolean(role && group !== 'all' && container.childElementCount > 0));
  }
  const supportProblem = $('#support-problem');
  let supportDraft = '';
  function updateSupportDraft() {
    if (!supportProblem) return;
    const chosen = sections.get(section);
    const label = supportProblem.selectedOptions[0]?.textContent.trim() || 'Other or not sure';
    const sectionLabel = chosen ? 'ESN ' + chosen.name : '[Your section]';
    const roleLabel = role === 'all' ? '[Position not selected]' : role ? roleLabels[role] : '[Choose your position]';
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
    $$('[data-problem-link]').forEach(link => link.addEventListener('click', () => {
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
      printStates = $$('.problem-item').map(item => [item, item.open]);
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
      const links = $$('a', searchResults);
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
  // Reveal enhancements only after their initial state has been populated successfully.
  $('[data-enhance]').forEach(el => { if (el !== trigger) show(el, true); });
  updateSection();
  refreshChecklists();
})();
