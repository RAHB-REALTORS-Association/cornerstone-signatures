(() => {
  const byId = (id) => document.getElementById(id);
  const search = byId('directorySearch');
  const officeFilter = byId('officeFilter');
  const teamFilter = byId('teamFilter');
  const rows = byId('directoryRows');
  const table = rows.closest('table');
  const status = byId('directoryStatus');
  let staff = [];

  function el(tag, attributes = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attributes)) {
      if (value == null || value === false) continue;
      if (key === 'class') node.className = value; else node.setAttribute(key, value);
    }
    node.append(...children.filter((child) => child != null && child !== ''));
    return node;
  }

  function applyTheme(dark) {
    document.body.classList.toggle('dark-mode', dark);
    byId('themeToggle').querySelector('.theme-icon').textContent = dark ? '☀️' : '🌙';
  }

  function avatar(person) {
    if (person.photo) return el('img', { class: 'directory-avatar', src: person.photo, alt: '' });
    const initials = `${person.firstName?.[0] || ''}${person.lastName?.[0] || ''}`.toUpperCase() || '?';
    return el('span', { class: 'directory-avatar', 'aria-hidden': 'true' }, initials);
  }

  function telHref(number) {
    const digits = number.replace(/^tel:/i, '').replace(/[^\d+]/g, '');
    return digits ? `tel:${digits}` : null;
  }

  function cell(label, ...content) {
    return el('td', { 'data-label': label }, ...(content.some(Boolean) ? content : [el('span', { class: 'muted' }, '—')]));
  }

  function row(person) {
    const name = el('div', { class: 'person' }, avatar(person), el('span', {},
      el('strong', {}, person.displayName),
      person.title ? el('small', {}, person.title) : null,
      el('small', {}, el('a', { href: `mailto:${person.email}` }, person.email)),
    ));
    const phone = person.phone && telHref(person.phone) ? el('a', { href: telHref(person.phone) }, person.phone) : person.phone;
    return el('tr', {},
      el('td', { class: 'name-cell' }, name),
      cell('Team', person.department),
      cell('Office', person.officeLocation),
      cell('Ext.', person.extension ? el('strong', { class: 'extension' }, person.extension) : ''),
      cell('Phone', phone),
    );
  }

  function render() {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches = staff.filter((person) => {
      if (officeFilter.value && person.officeLocation !== officeFilter.value) return false;
      if (teamFilter.value && person.department !== teamFilter.value) return false;
      const haystack = [person.displayName, person.title, person.department, person.officeLocation, person.email, person.extension, person.phone].join(' ').toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
    rows.replaceChildren(...matches.map(row));
    table.hidden = !matches.length;
    status.textContent = matches.length === staff.length
      ? `${staff.length} ${staff.length === 1 ? 'person' : 'people'}`
      : `${matches.length} of ${staff.length} people`;
    if (!matches.length) status.textContent = staff.length ? 'Nobody matches those filters.' : 'No staff are listed yet.';
  }

  function fillOptions(select, values) {
    select.append(...[...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b)).map((value) => new Option(value, value)));
    select.closest('.form-group').hidden = select.options.length <= 2;
  }

  async function load() {
    const response = await fetch('/api/directory', { credentials: 'same-origin' });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.error?.message || 'Could not load the staff directory.');
    staff = body.staff;
    document.title = `Staff directory — ${body.organizationName}`;
    byId('directoryTitle').textContent = `${body.organizationName} staff directory`;
    if (body.lastSyncedAt) {
      const synced = new Date(`${body.lastSyncedAt.replace(' ', 'T')}Z`);
      if (!Number.isNaN(synced.getTime())) byId('directoryDescription').textContent = `Find a colleague's extension, team, office, and contact details. Last updated ${synced.toLocaleString()}.`;
    }
    fillOptions(officeFilter, staff.map((person) => person.officeLocation));
    fillOptions(teamFilter, staff.map((person) => person.department));
    const params = new URLSearchParams(location.search);
    search.value = params.get('q') || '';
    render();
  }

  for (const control of [search, officeFilter, teamFilter]) control.addEventListener(control === search ? 'input' : 'change', render);
  applyTheme(localStorage.getItem('cornerstone-signatures:theme') === 'dark');
  byId('themeToggle').addEventListener('click', () => {
    const dark = !document.body.classList.contains('dark-mode');
    localStorage.setItem('cornerstone-signatures:theme', dark ? 'dark' : 'light');
    applyTheme(dark);
  });
  load().catch((error) => { status.textContent = error.message; });
})();
