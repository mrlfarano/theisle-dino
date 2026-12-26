const $ = (selector) => document.querySelector(selector);
const icons = {
  trash: '<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
  link: '<path d="m9 15 6-6m-4-2 3-3a5 5 0 0 1 7 7l-3 3m-5 3-3 3a5 5 0 0 1-7-7l3-3"/>',
  check: '<path d="m4 12 5 5L20 6" stroke-width="2.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  compare: '<path d="M12 2v20M9 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h5M15 5h5a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5"/>',
  track:
    '<path fill="currentColor" stroke="none" d="M12 1c2 2 2 6 2.5 8.7 2.7-1.5 4.2-5.2 8-6-1 4-3.3 6.3-4.6 9.4-1.1 2.9.5 4.1-1.6 7.1-1.9 2.6-6.7 2.9-8.8.1-1.7-2.3-.3-4.1-1.5-7.1C5 10.7 2 8 1 4c3.3.6 5.9 4.3 8.3 5.8C10 6.5 10 3 12 1Z"/>',
  dna: '<g transform="rotate(35 12 12)"><path d="M6 1c0 13 12 9 12 22M18 1c0 13-12 9-12 22M6.5 4h11M8 8h8M6.5 20h11M8 16h8"/></g>',
  bookmark: '<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/>',
  grid: '<g fill="currentColor" stroke="none"><rect x="2" y="2" width="8.5" height="8.5" rx="1.5"/><rect x="13.5" y="2" width="8.5" height="8.5" rx="1.5"/><rect x="2" y="13.5" width="8.5" height="8.5" rx="1.5"/><rect x="13.5" y="13.5" width="8.5" height="8.5" rx="1.5"/></g>',
  list: '<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5" stroke-width="2.2"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  sort: '<path d="M3 6h13M3 11h9M3 16h5m10-6v11m-4-4 4 4 4-4"/>',
  herbivore:
    '<path fill="currentColor" stroke="none" d="M3.9 17.8C-.5 6 11.4 5.5 21 2c.5 11.5-3.1 20.2-14.4 17.2 1.7-3.9 6.4-8.4 10.1-11.5C9 11.6 5 17.5 3 22l-2-1z"/>',
  carnivore:
    '<path d="M10 15 6 19c-.2 3.7-5.2 2.8-4.1-.4.2-.7.6-1.2 1.6-1.4-.1-2.5 2.4-3.1 3.6-1.8L10 12"/><path fill="currentColor" d="M8 11C9 4 13 1 18 3c5 2 5.8 8.3.7 11.9-2 1.4-7.5 2.6-9.5.5C8 14.3 7.6 13 8 11Z"/><path d="M12.5 8.3q1.1-2.2 3.7-2" stroke="#fffefa"/>',
  omnivore:
    '<path fill="currentColor" stroke="none" d="M11 21C4 21 1 15 1 9c6 .2 10 2 11 9C10 15 7 13 5 12c3 2.5 5 5 6 9M9 9Q12 3 22 2c1 12-2 16-9 18 1-7 4-10 6-13-3.2 2.3-5 4.2-6.5 7A10 10 0 0 0 9 9Z"/>',
  weight:
    '<circle cx="12" cy="5" r="3"/><path d="M7 8h10q1.6 0 2 2l2 9q.3 2-2 2H5q-2.3 0-2-2l2-9q.4-2 2-2Z"/>',
  speed:
    '<path d="M3 19a10.2 10.2 0 1 1 18 0H3Zm9-5 5-6M5 12l-2-1m6-3L8 6"/><circle cx="12" cy="14" r="1.1"/>',
  bite: '<path d="M4 5q8-4 16-1c1 7-4 15-14 18 3.2-4 3.2-11-2-17Z"/><path d="M6 9q5-2 13-1"/>',
  hidden:
    '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3m-5 5v2"/>',
};
const icon = (key) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`;
document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));

const entries = $('#entries');
const search = $('#search');
const modal = $('#detail');
const comparison = $('#comparison');
const comparisonScroll = $('.comparison-scroll');
const comparisonHead = $('#comparison thead tr');
const addDinosaur = $('#add-dinosaur');
const copyLink = $('#copy-link');
const manualLink = $('#manual-link');
const comparisonPrefix = '#compare=';
const buildPrefix = '#builds=';
const buildHead = $('#build-head');
const addBuild = $('#add-build');
let buildColumns = null;
let editingColumn;
let copyTimer;
const compared = [];
const editor = $('#mutation-editor');
const builds = new Map();
const emptyBuild = [null, null, null];
const buildFor = (d) => builds.get(d.id) || emptyBuild;
const mutationSlots = $('#mutation-slots');
const savedBuilds = $('#saved-builds');
const buildName = $('#build-name');
const buildStatus = $('#build-status');
const libraryKey = (d) => `isle-atlas:builds:${d.id}`;
let editing, growthBySlot, library;
const tray = $('#comparison-tray');
const picks = $('#picks');
const sort = $('#sort');
const restriction = $('#restriction');
const storageKey = 'isle-atlas:saved';
const saved = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]'));
const pages = { dinosaurs: 'Dinosaur Index', mutations: 'Mutation Index', saved: 'Saved Entries' };
const diets = ['carnivore', 'herbivore', 'omnivore'];
const number = (value) => value.toLocaleString('en-US');
const capitalize = (text) => text[0].toUpperCase() + text.slice(1);
const byName = (a, b) => a.name.localeCompare(b.name, 'en');
let dinosaurs, mutations, mutationSource, page, filter, visible, current;

function collection() {
  if (page === 'saved') return [...dinosaurs, ...mutations].filter((item) => saved.has(item.id));
  return page === 'dinosaurs' ? dinosaurs : mutations;
}

function group(item) {
  if (page === 'saved') return item.diet ? 'dinosaurs' : 'mutations';
  return item.diet || (item.hidden ? 'hidden' : 'standard');
}

function renderFilters(items) {
  const kinds =
    page === 'dinosaurs'
      ? diets
      : page === 'mutations'
        ? ['standard', 'hidden']
        : ['dinosaurs', 'mutations'];
  const buttons = ['all', ...kinds];
  $('#filters').innerHTML = buttons
    .map((key) => {
      const total = key === 'all' ? items.length : items.filter((item) => group(item) === key).length;
      const label = capitalize(key) + (diets.includes(key) ? 's' : '');
      return `<button class="${key}" data-filter="${key}" aria-pressed="${key === filter}">${icons[key] ? icon(key) : ''}${label}<small>${total}</small></button>`;
    })
    .join('');
}

function displayPage() {
  const hash = location.hash.slice(1);
  page = Object.hasOwn(pages, hash) ? hash : 'dinosaurs';
  editor.close();
  comparison.close();
  modal.close();
  buildColumns = null;
  const sharedBuilds = location.hash.startsWith(buildPrefix);
  const shared = location.hash.startsWith(comparisonPrefix);
  if (sharedBuilds) {
    const params = new URLSearchParams(hash);
    const species = dinosaurs.find((d) => d.id === params.get('builds'));
    const slots = params.getAll('slots');
    if (species && slots.length >= 2) {
      buildColumns = slots.map((value) => ({
        species, build: resolveBuild(species, value.split(',', emptyBuild.length)),
      }));
    } else history.replaceState(null, '', '#dinosaurs');
  } else if (shared) {
    const params = new URLSearchParams(hash);
    const ids = params.get('compare').split(',');
    const roster = new Map(dinosaurs.map((d) => [d.id, d]));
    compared.length = 0;
    for (const id of new Set(ids)) {
      const species = roster.get(id);
      if (!species) continue;
      compared.push(species);
      setBuild(species, (params.get(id) || '').split(',', emptyBuild.length));
    }
    if (compared.length < 2) history.replaceState(null, '', '#dinosaurs');
  }
  $('#link-warning').hidden = sharedBuilds ? !!buildColumns : !shared || compared.length >= 2;
  $('#compare').hidden = page !== 'dinosaurs';
  document.title = `Isle Atlas — ${pages[page]}`;
  $('#title').textContent = pages[page];
  document.querySelectorAll('nav a:not(.brand)').forEach((link) => {
    if (link.hash === `#${page}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  search.placeholder = `Search ${page === 'saved' ? 'saved entries' : page}…`;
  search.setAttribute('aria-label', search.placeholder.slice(0, -1));
  search.value = '';
  restriction.hidden = page !== 'mutations';
  restriction.value = '';
  filter = 'all';
  sort.innerHTML =
    '<option value="az">Name A–Z</option><option value="za">Name Z–A</option>' +
    (page === 'dinosaurs'
      ? '<option value="weight">Heaviest</option><option value="speed">Fastest</option><option value="bite">Strongest bite</option>'
      : '');
  renderFilters(collection());
  render();
  window.scrollTo(0, 0);
  if (buildColumns) showBuildComparison();
  else if (shared && compared.length >= 2) showComparison();
}

function saveLabel(item) {
  return saved.has(item.id) ? `Remove ${item.name} from saved` : `Save ${item.name}`;
}

function updateCount() {
  $('#count').textContent = saved.size;
  $('#count').hidden = !saved.size;
}

function toggleSave(item) {
  if (saved.has(item.id)) saved.delete(item.id);
  else saved.add(item.id);
  localStorage.setItem(storageKey, JSON.stringify([...saved]));
  updateCount();
  for (const button of document.querySelectorAll(
    `[data-id="${item.id}"] .save, dialog [data-action="save"]`,
  )) {
    button.setAttribute('aria-pressed', saved.has(item.id));
    button.setAttribute('aria-label', saveLabel(item));
  }
  if (page === 'saved' && !modal.open) displaySaved();
}

function displaySaved() {
  renderFilters(collection());
  render();
}

function range(value, format = String) {
  if (!value) return 'Not listed';
  const { min, max, approximate } = value;
  if (max === null) return `${format(min)}+`;
  if (max === min) return `${approximate ? '≈ ' : ''}${format(min)}`;
  return `${format(min)}–${format(max)}`;
}

function duration(minutes) {
  return [Math.floor(minutes / 60) && `${Math.floor(minutes / 60)}h`, minutes % 60 && `${minutes % 60}m`]
    .filter(Boolean)
    .join(' ');
}

const dietLabel = (d) => `<span class="diet ${d.diet}">${icon(d.diet)}${d.diet}</span>`;
const mutationLabel = (m) =>
  `<span class="type">${icon(m.hidden ? 'hidden' : 'dna')}${m.hidden ? 'Hidden' : 'Standard'}</span>`;
const amount = (m) => (m.value === null ? '' : m.value + (m.unit === 'percent' ? '%' : ''));
const slots = (m) =>
  m.slots ? `${m.slots.length > 1 ? 'Slots' : 'Slot'} ${m.slots.join(', ')}` : 'Slots not listed';
const cardHeading = (item) =>
  `<h2><button class="open" aria-haspopup="dialog">${item.name}</button></h2>`;

// The T-Rex profile uses a Pteranodon as its background.
const speciesImage = (d) => d.id === 't-rex' ? d.images.portrait : d.images.background;

function dinosaurCard(d) {
  return `<div class="photo"><img loading="lazy" alt="" src="${speciesImage(d)}"></div>
    <div class="card-body">${dietLabel(d)}${cardHeading(d)}
      <div class="stats">
        <span class="stat" title="Weight"><span class="sr-only">Weight </span>${icon('weight')}${number(d.weightKg)} <span class="unit">kg</span></span>
        <span class="stat" title="Top speed"><span class="sr-only">Top speed </span>${icon('speed')}${d.speedKmh.max} <span class="unit">km/h</span></span>
        <span class="stat" title="Bite force"><span class="sr-only">Bite force </span>${icon('bite')}${range(d.biteForce)}</span>
      </div>
    </div>
    <button class="pick" aria-label="Compare ${d.name}" title="Compare ${d.name}">
      <span>${icon('compare')}Compare</span><span>${icon('check')}Selected</span>
    </button>`;
}

function mutationCard(m) {
  return `<div class="card-body">${mutationLabel(m)}${cardHeading(m)}<p>${m.effect}</p>
    <div class="stats"><span>${m.restriction || 'All species'}</span><span>${amount(m) || slots(m)}</span></div></div>`;
}

const sorts = {
  az: byName,
  za: (a, b) => byName(b, a),
  weight: (a, b) => b.weightKg - a.weightKg,
  speed: (a, b) => b.speedKmh.max - a.speedKmh.max,
  bite: (a, b) => b.biteForce.max - a.biteForce.max,
};
function render() {
  const query = search.value.trim().toLowerCase();
  visible = collection()
    .filter((item) => {
      if (filter !== 'all' && group(item) !== filter) return false;
      if (restriction.value && (item.restriction || 'Unrestricted') !== restriction.value) return false;
      const fields = [
        item.name,
        item.nameDe,
        item.diet,
        item.effect,
        item.unlock?.condition,
        item.restriction,
      ];
      return !query || fields.some((field) => field?.toLowerCase().includes(query));
    })
    .sort(sorts[sort.value]);
  $('#results').textContent = `${visible.length} entries`;
  entries.innerHTML = visible
    .map(
      (item) => `
    <article data-id="${item.id}" class="card ${item.diet ? 'dinosaur' : item.hidden ? 'mutation hidden' : 'mutation'}">
      ${item.diet ? dinosaurCard(item) : mutationCard(item)}
      <button class="save" aria-label="${saveLabel(item)}" aria-pressed="${saved.has(item.id)}">${icon('bookmark')}</button>
    </article>`,
    )
    .join('');
  syncSelection();
  $('#empty').hidden = visible.length > 0;
  if (!visible.length) {
    const noneSaved = page === 'saved' && !saved.size;
    $('#empty h2').textContent = noneSaved ? 'Nothing saved yet' : 'No matches';
    $('#empty p').textContent = noneSaved
      ? 'Bookmark dinosaurs and mutations to find them here.'
      : 'Try a different search or clear the filters.';
    $('#empty button').hidden = noneSaved;
  }
}

function syncSelection() {
  const count = compared.length;
  const selected = new Set(compared.map((d) => d.id));
  for (const button of entries.querySelectorAll('.pick')) {
    button.setAttribute('aria-pressed', selected.has(button.closest('article').dataset.id));
  }
  $('#compare').disabled = count === 1;
  tray.hidden = !count || page === 'mutations' || filter === 'mutations';
  if (tray.hidden) return;
  picks.innerHTML = compared.map((d) =>
    `<button data-id="${d.id}" aria-label="Deselect ${d.name}">
      <img src="${speciesImage(d)}" alt="">${d.name}${icon('close')}
    </button>`,
  ).join('');
  $('#compare-picks').disabled = count < 2;
  $('#compare-picks').textContent = count === 1 ? 'Pick one more' : `Compare (${count})`;
}

function togglePick(item) {
  const index = compared.indexOf(item);
  if (index < 0) compared.push(item);
  else compared.splice(index, 1);
  syncSelection();
  if (index < 0) picks.scrollLeft = picks.scrollWidth;
}

function facts(pairs) {
  return `<dl>${pairs
    .filter(([, v]) => v != null)
    .map(([key, v]) => `<div><dt>${key}</dt><dd>${v}</dd></div>`)
    .join('')}</dl>`;
}

function extraStats(stats) {
  return (
    '<ul>' +
    Object.entries(stats)
      .map(([key, value]) => {
        const label = capitalize(
          key
            .replace(/([A-Z]|\d+)/g, ' $1')
            .replace('Kmh', 'km/h')
            .replace('Kg', 'kg')
            .replace('Percent', '%')
            .trim(),
        );
        const description =
          typeof value !== 'object' ? value : 'min' in value ? range(value) : extraStats(value);
        return `<li><strong>${label}:</strong> ${description}</li>`;
      })
      .join('') +
    '</ul>'
  );
}

function eligible(d, m, slot) {
  const diet = m.restriction?.toLowerCase();
  return (!diets.includes(diet) || d.diet === diet) && (!m.slots || m.slots.includes(slot));
}

function resolveBuild(d, ids) {
  const build = [...emptyBuild];
  for (const [index, id] of ids.entries()) {
    if (!id || index >= build.length) continue;
    const mutation = mutations.find((m) => m.id === id);
    if (mutation && eligible(d, mutation, index + 1) && !build.includes(mutation)) {
      build[index] = mutation;
    }
  }
  return build;
}

function setBuild(d, ids) {
  const build = resolveBuild(d, ids);
  if (build.some(Boolean)) builds.set(d.id, build);
  else builds.delete(d.id);
}

const modifiers = {
  'accelerated-prey-drive': 'Damage to low-health targets',
  'cellular-regeneration': 'Health recovery',
  'congenital-hypoalgesia': 'Damage from larger species',
  'efficient-digestion': 'Food consumption',
  'epidermal-fibrosis': 'Bleed resistance',
  'featherweight': 'Track fading speed',
  hemomania: 'Damage to bleeding targets',
  hydrodynamic: 'Swim speed',
  'hydro-regenerative': 'Health recovery in rain',
  'increased-inspiratory-capacity': 'Oxygen capacity',
  'infrasound-communication': 'Chat noise',
  nocturnal: 'Night speed & recovery',
  osteosclerosis: 'Fracture resistance',
  'photosynthetic-regeneration': 'Daytime stamina recovery',
  'photosynthetic-tissue': 'Day speed & recovery',
  'submerged-optical-retention': 'Underwater visibility',
  'sustained-hydration': 'Water consumption',
  truculency: 'Kick dislodge chance',
};
const reductions = new Set([
  'congenital-hypoalgesia', 'efficient-digestion', 'infrasound-communication', 'sustained-hydration',
]);

function effectText(m) {
  if (modifiers[m.id]) return `${modifiers[m.id]} ${reductions.has(m.id) ? '−' : '+'}${amount(m)}`;
  if (m.value == null) return m.effect;
  return `${m.effect} (${amount(m)}${m.unit ? '' : ', unit unspecified'})`;
}

// Only project effects with a matching baseline. Each condition is independent.
const projections = [
  ['nocturnal', 'Night run speed', (d) => d.speedKmh, ' km/h'],
  ['photosynthetic-tissue', 'Day run speed', (d) => d.speedKmh, ' km/h'],
  ['accelerated-prey-drive', 'Bite vs. low health', (d) => d.biteForce, ''],
  ['hemomania', 'Bite vs. bleeding', (d) => d.biteForce, ''],
  ['hydrodynamic', 'Surface swim speed', (d) => d.additionalStats.surface?.speedKmh, ' km/h'],
  ['hydrodynamic', 'Underwater speed', (d) => d.additionalStats.underwater?.speedKmh, ' km/h'],
  ['increased-inspiratory-capacity', 'Breath duration', (d) => d.additionalStats.underwaterBreathSeconds, ' s'],
];

function profileColumn(species) {
  return { species, build: buildFor(species) };
}

function activeProjections(columns) {
  return projections.filter(([id, , base]) =>
    columns.some(({ species, build }) => base(species) != null && build.some((m) => m?.id === id)),
  );
}

function estimateNote(active) {
  if (!active.length) return '';
  const bite = active.some(([id]) => id === 'hemomania' || id === 'accelerated-prey-drive');
  return 'Estimates apply each bonus separately.' +
    (bite ? ' Bite estimates use bite force as a proxy, not actual damage.' : '');
}

function estimatedStats(d, active, build) {
  return active.map(([id, label, base, unit]) => {
    const value = base(d);
    if (value == null) return [label, 'Not listed'];
    const bounds = typeof value === 'number' ? { min: value, max: value } : value;
    const initial = range(bounds) + unit;
    const mutation = build.find((m) => m?.id === id);
    if (!mutation) return [label, initial, bounds.max];
    const adjusted = (n) => Number((n * (1 + mutation.value / 100)).toFixed(2));
    const result = range(bounds, adjusted) + unit;
    return [
      label,
      `<span class="adjusted">${result}</span><small class="baseline">Base ${initial} · +${amount(mutation)}</small>`,
      adjusted(bounds.max),
    ];
  });
}

function mutationControl(d, build = buildFor(d), column = null) {
  const chosen = build.filter(Boolean);
  const selections = chosen.map((m) =>
    `<li><strong>${m.name}</strong><span>${effectText(m)}</span></li>`,
  ).join('');
  const label = column === null ? d.name : `${d.name} build ${column + 1}`;
  return `<button class="edit-build" data-species="${d.id}" aria-haspopup="dialog" aria-label="Edit mutations for ${label}">
    ${icon('dna')} Mutations <span>${chosen.length}/3</span>${icon('right')}</button>
    ${column === null ? `<button class="compare-builds" data-species="${d.id}" aria-label="Compare builds for ${d.name}">${icon('compare')}Compare builds</button>` : ''}
    ${chosen.length ? `<ul class="effects">${selections}</ul>` : ''}`;
}

function readLibrary(d) {
  return JSON.parse(localStorage.getItem(libraryKey(d))) || { active: null, items: [] };
}

function storeLibrary(items, active) {
  const next = { items, active };
  try {
    if (items.length) localStorage.setItem(libraryKey(editing), JSON.stringify(next));
    else localStorage.removeItem(libraryKey(editing));
  } catch (error) {
    if (error.name !== 'QuotaExceededError' && error.name !== 'SecurityError') throw error;
    buildStatus.textContent = 'Could not save changes. Check browser storage settings and free space.';
    return false;
  }
  library = next;
  return true;
}

function editingBuild() {
  return editingColumn ? editingColumn.build : buildFor(editing);
}

function applySlots(ids, name = '') {
  if (editingColumn) {
    editingColumn.build = resolveBuild(editing, ids);
    editingColumn.name = name;
  } else setBuild(editing, ids);
}

function matchesSlots(item, build) {
  return item.slots.every((id, i) => id === (build[i]?.id || ''));
}

function selectedPreset(items, build, preferred) {
  const named = items.find((item) => item.name === preferred);
  return named && matchesSlots(named, build) ? named : items.find((item) => matchesSlots(item, build));
}

function matchingBuild() {
  const name = buildName.value.trim().toLowerCase();
  return library.items.find((item) => item.name.toLowerCase() === name);
}

function updateSaveButton() {
  const existing = matchingBuild();
  const button = $('#save-build');
  button.textContent = existing ? 'Update build' : 'Save build';
  button.disabled = !buildName.value.trim() || !editingBuild().some(Boolean);
}

function showLibrary(name, message) {
  $('#build-library').hidden = !library.items.length;
  savedBuilds.replaceChildren(new Option('Load a saved build…', ''));
  savedBuilds.options[0].disabled = true;
  for (const item of library.items) savedBuilds.add(new Option(item.name, item.name));
  savedBuilds.value = name;
  $('#delete-build').disabled = !name;
  buildName.value = name;
  buildStatus.textContent = message;
  updateSaveButton();
}

function saveBuild(event) {
  event.preventDefault();
  const name = buildName.value.trim();
  const existing = matchingBuild();
  if (existing && existing.name !== savedBuilds.value && !confirm(`Replace “${existing.name}” for ${editing.name}?`)) return;
  const entry = { name, slots: editingBuild().map((m) => m?.id || '') };
  const items = existing
    ? library.items.map((item) => item === existing ? entry : item)
    : [...library.items, entry];
  if (storeLibrary(items, editingColumn ? library.active : name)) {
    if (editingColumn) editingColumn.name = name;
    showLibrary(name, existing ? 'Build updated in this browser.' : 'Build saved in this browser.');
  }
}

function loadSavedBuild() {
  const item = library.items.find((item) => item.name === savedBuilds.value);
  if (!editingColumn && !storeLibrary(library.items, item.name)) {
    savedBuilds.value = '';
    $('#delete-build').disabled = true;
    return;
  }
  applySlots(item.slots, item.name);
  showLibrary(item.name, 'Build loaded. Change the name to save a copy.');
  updateEditor();
}

function deleteBuild() {
  const name = savedBuilds.value;
  if (!confirm(`Delete “${name}” for ${editing.name}?`)) return;
  const items = library.items.filter((item) => item.name !== name);
  if (storeLibrary(items, name === library.active ? null : library.active)) {
    showLibrary('', 'Build deleted. The current slots are still available to edit.');
  }
}

function openEditor(d, column = null) {
  editing = d;
  editingColumn = column;
  library = readLibrary(d);
  const active = column
    ? selectedPreset(library.items, column.build, column.name)
    : library.items.find((item) => item.name === library.active && matchesSlots(item, buildFor(d)));
  showLibrary(active?.name || '', active ? 'Change the name to save a copy.' : 'Builds are saved in this browser.');
  $('#editor-name').textContent = column ? `${d.name} · Build ${buildColumns.indexOf(column) + 1}` : `${d.name} mutations`;
  mutationSlots.innerHTML = emptyBuild.map((_, index) => {
    const slot = index + 1;
    const options = mutations.filter((m) => eligible(d, m, slot));
    const groups = [false, true].map((hidden) => {
      const items = options.filter((m) => m.hidden === hidden).map((m) => {
        const restriction = m.restriction && !diets.includes(m.restriction.toLowerCase()) ? ` · ${m.restriction}` : '';
        return `<option value="${m.id}">${m.name}${restriction}${m.slots ? '' : ' · slot unknown'}</option>`;
      });
      return items.length ? `<optgroup label="${hidden ? 'Requires unlock' : 'Standard'}">${items.join('')}</optgroup>` : '';
    });
    return `<div class="slot">
      <label for="slot-${slot}">Slot ${slot} <span>${growthBySlot[slot]}% growth</span></label>
      <select id="slot-${slot}" aria-describedby="effect-${slot}"><option value="">No mutation</option>${groups.join('')}</select>
      <div id="effect-${slot}"></div></div>`;
  }).join('');
  updateEditor();
  editor.showModal();
  editor.scrollTop = 0;
}

function updateEditor() {
  if (comparison.open) syncComparisonUrl();
  const build = editingBuild();
  $('#reset-mutations').disabled = !build.some(Boolean);
  mutationSlots.querySelectorAll('select').forEach((select, i) => {
    const m = build[i];
    select.value = m?.id || '';
    for (const option of select.options) {
      option.disabled = !option.selected && build.some((other) => other?.id === option.value);
    }
    const tags = [m?.restriction, m && !m.slots && 'Slot not confirmed'].filter(Boolean);
    select.nextElementSibling.innerHTML = m ? `
      <strong>${effectText(m)}</strong>
      ${modifiers[m.id] ? `<p>${m.effect}</p>` : ''}
      ${tags.length ? `<small>${tags.join(' · ')}</small>` : ''}
      ${m.unlock ? `<small>Unlock${m.unlock.speculative ? ' (unconfirmed)' : ''}: ${m.unlock.condition}</small>` : ''}` : '';
  });
  const active = activeProjections([{ species: editing, build }]);
  $('#mutation-preview').innerHTML = active.length
    ? `<h3>Estimated stats</h3>${facts(estimatedStats(editing, active, build))}<small>${estimateNote(active)}</small>`
    : 'Effects without a known base value or formula are shown as modifiers, not added to base stats.';
}

// Label, display value, maximum for ranking, and lower bound when the maximum is unknown.
function dinosaurStats(d, active, build = buildFor(d)) {
  return [
    ...estimatedStats(d, active, build),
    ['Weight', `${number(d.weightKg)} kg`, d.weightKg],
    ['Run speed', `${range(d.speedKmh)} km/h`, d.speedKmh.max],
    ['Bite force', range(d.biteForce), d.biteForce.max],
    ['Pack limit', d.packLimit + (d.packLimitIsLowerBound ? '+' : ''), d.packLimitIsLowerBound ? null : d.packLimit, d.packLimit],
    ['Growth time', range(d.growthMinutes, duration), d.growthMinutes?.max, d.growthMinutes?.min],
    ['Eggs per nest', d.eggsPerNest ?? 'Not listed', d.eggsPerNest],
    ['Prime Elder weight', d.primeElderWeightKg && `${number(d.primeElderWeightKg)} kg`, d.primeElderWeightKg],
  ];
}

function dinosaurNotes(d) {
  const condition = d.growthMinutes?.minCondition;
  return `${condition ? `<small>Minimum growth time requires a ${condition}.</small>` : ''}
    ${Object.keys(d.additionalStats).length ? `<details><summary>Additional stats</summary>${extraStats(d.additionalStats)}</details>` : ''}
    ${(d.notes || []).map((note) => `<small>${note}</small>`).join('')}`;
}

function updateColumnControls() {
  const { scrollWidth, clientWidth, scrollLeft } = comparisonScroll;
  const end = scrollWidth - clientWidth;
  $('#column-controls').hidden = end <= 1;
  $('#column-controls [data-icon="left"]').disabled = scrollLeft <= 1;
  $('#column-controls [data-icon="right"]').disabled = scrollLeft >= end - 1;
}

function renderBuildHead() {
  const species = buildColumns[0].species;
  const { items } = readLibrary(species);
  $('#build-species').textContent = species.name;
  $('.build-photo').style.backgroundImage = `url("${speciesImage(species)}")`;
  const current = buildFor(species);
  const customProfile = current.some(Boolean) && !selectedPreset(items, current);
  buildHead.innerHTML = '<th scope="col">Mutation build</th>';
  buildColumns.forEach((column, i) => {
    const cell = document.createElement('th');
    cell.scope = 'col';
    cell.innerHTML = `<div class="build-heading">Build ${i + 1}
      <button aria-label="Remove build ${i + 1}" ${buildColumns.length === 2 ? 'hidden' : ''}>${icon('close')}</button>
      </div><select aria-label="Choose build ${i + 1} for ${species.name}"></select>`;
    const picker = cell.querySelector('select');
    const preset = selectedPreset(items, column.build, column.name);
    const profile = customProfile && column.build === current;
    const custom = column.build.some(Boolean) && !profile && !preset;
    if (custom) picker.add(new Option('Custom build', 'custom'));
    picker.add(new Option('No mutations', 'base'));
    if (customProfile) picker.add(new Option('Profile build', 'profile'));
    items.forEach((item, index) => picker.add(new Option(item.name, String(index))));
    picker.add(new Option('Edit mutations…', 'edit'));
    const selected = preset ? String(items.indexOf(preset)) : profile ? 'profile' : custom ? 'custom' : 'base';
    picker.value = selected;
    picker.onchange = () => {
      if (picker.value === 'edit') {
        picker.value = selected;
        return openEditor(species, column);
      }
      const item = items[picker.value];
      column.build = item ? resolveBuild(species, item.slots)
        : picker.value === 'profile' ? current : emptyBuild;
      column.name = item?.name;
      renderComparison();
      buildHead.cells[i + 1].querySelector('select').focus({ preventScroll: true });
    };
    buildHead.append(cell);
  });
}

function renderComparisonHead() {
  const count = buildColumns ? buildColumns.length : compared.length;
  comparison.style.setProperty('--columns', count);
  $('#column-count').textContent = `${count} selected`;
  $('#comparison-title').textContent = buildColumns ? 'Compare builds' : 'Compare dinosaurs';
  comparisonHead.hidden = $('.add-dinosaur').hidden = !!buildColumns;
  buildHead.hidden = addBuild.hidden = $('#build-intro').hidden = !buildColumns;
  if (buildColumns) return renderBuildHead();
  buildHead.replaceChildren();
  while (comparisonHead.cells.length > compared.length + 1) comparisonHead.deleteCell(-1);
  const selected = new Set(compared.map((d) => d.id));
  addDinosaur.value = '';
  addDinosaur.disabled = compared.length === dinosaurs.length;
  for (const option of addDinosaur.options) {
    if (option.value) option.disabled = option.hidden = selected.has(option.value);
  }

  // Reuse the controls so changing a selection keeps keyboard focus and scroll position.
  compared.forEach((d, i) => {
    let cell = comparisonHead.cells[i + 1];
    if (!cell) {
      cell = document.createElement('th');
      cell.scope = 'col';
      cell.innerHTML = `<div class="comparison-photo"><img alt=""><button>${icon('close')}</button></div>
        <select aria-label="${['First dinosaur', 'Second dinosaur'][i] || `Dinosaur ${i + 1}`}"></select>`;
      const picker = cell.querySelector('select');
      for (const species of dinosaurs) picker.add(new Option(species.name, species.id));
      comparisonHead.append(cell);
    }
    const picker = cell.querySelector('select');
    picker.value = d.id;
    for (const option of picker.options) {
      option.disabled = option.value !== d.id && selected.has(option.value);
    }
    const image = cell.querySelector('img');
    if (image.getAttribute('src') !== speciesImage(d)) image.src = speciesImage(d);
    const remove = cell.querySelector('button');
    remove.hidden = compared.length === 2;
    remove.setAttribute('aria-label', `Remove ${d.name} from comparison`);
  });
}

function resetCopyStatus() {
  clearTimeout(copyTimer);
  manualLink.hidden = true;
  $('#copy-status').textContent = '';
  copyLink.innerHTML = `${icon('link')}<span>Copy link</span>`;
}

async function copyComparisonLink() {
  const url = new URL(location.href);
  url.search = '';
  const copied = await navigator.clipboard?.writeText(url.href).then(() => true, () => false);
  if (!comparison.open || location.hash !== url.hash) return;
  resetCopyStatus();
  if (!copied) {
    manualLink.hidden = false;
    const field = manualLink.querySelector('input');
    field.value = url.href;
    field.focus();
    field.select();
    return;
  }
  copyLink.innerHTML = `${icon('check')}<span>Copied!</span>`;
  $('#copy-status').textContent = 'Comparison link copied';
  copyTimer = setTimeout(resetCopyStatus, 2000);
}

function syncComparisonUrl() {
  let hash;
  if (buildColumns) {
    hash = buildPrefix + buildColumns[0].species.id;
    for (const { build } of buildColumns) hash += `&slots=${build.map((m) => m?.id).join(',')}`;
  } else {
    hash = comparisonPrefix + compared.map((d) => d.id).join(',');
    for (const d of compared) {
      const build = builds.get(d.id);
      if (build) hash += `&${d.id}=${build.map((m) => m?.id).join(',')}`;
    }
  }
  if (location.hash !== hash) history.replaceState(null, '', hash);
}

function renderComparison() {
  syncComparisonUrl();
  $('#link-warning').hidden = true;
  resetCopyStatus();
  renderComparisonHead();
  const entries = buildColumns || compared.map(profileColumn);
  const active = activeProjections(entries);
  $('#comparison-estimates').textContent = active.length ? ` ${estimateNote(active)}` : '';
  const columns = entries.map(({ species, build }) => dinosaurStats(species, active, build));
  const rows = columns[0].map(([label], i) => {
    const stats = columns.map((column) => column[i]);
    if (stats.every(([, value]) => value == null)) return '';
    const maxima = stats.map(([, , max]) => max).filter(Number.isFinite);
    const highest = Math.max(...maxima);
    const blocked = stats.some(([, , max, min]) => max == null && min >= highest);
    const highlight = !blocked && maxima.some((value) => value < highest);
    const cells = stats.map(([, value, max]) =>
      `<td class="${highlight && max === highest ? 'higher' : ''}">${value ?? 'Not listed'}</td>`,
    );
    return `<tr><th scope="row">${label}</th>${cells.join('')}</tr>`;
  });
  const controls = entries.map(({ species, build }, i) =>
    `<td>${mutationControl(species, build, buildColumns ? i : null)}</td>`,
  );
  const dietRow = buildColumns ? '' : `<tr><th scope="row">Diet</th>${compared.map((d) => `<td>${dietLabel(d)}</td>`).join('')}</tr>`;
  const notesRow = buildColumns ? '' : `<tr class="comparison-notes"><th scope="row">Details</th>${compared.map((d) => `<td>${dinosaurNotes(d)}</td>`).join('')}</tr>`;
  comparison.querySelector('tbody').innerHTML = `<tr class="build-row"><th scope="row">Mutations</th>${controls.join('')}</tr>
    ${dietRow}${rows.join('')}${notesRow}`;
}

function nextBuildColumn(species) {
  const { items } = readLibrary(species);
  const unused = items.find((item) => !buildColumns.some(({ build }) => matchesSlots(item, build)));
  return { species, build: unused ? resolveBuild(species, unused.slots) : emptyBuild, name: unused?.name };
}

function showBuildComparison(species) {
  $('#back-comparison').hidden = !comparison.open || !species;
  if (species) {
    buildColumns = [profileColumn(species)];
    buildColumns.push(nextBuildColumn(species));
  }
  renderComparison();
  if (!comparison.open) comparison.showModal();
  comparisonScroll.scrollTo(0, 0);
  buildHead.cells[1].querySelector('select').focus({ preventScroll: true });
}

function showComparison(first) {
  if (first) {
    const index = compared.indexOf(first);
    if (index === -1) compared.unshift(first);
    else [compared[0], compared[index]] = [first, compared[0]];
  }
  if (!compared.length) compared.push(visible[0] || dinosaurs[0]);
  if (compared.length === 1) {
    const other = (d) => d.diet && d !== compared[0];
    compared.push(visible.find(other) || dinosaurs.find(other));
  }
  renderComparison();
  comparison.showModal();
  comparisonScroll.scrollTo(0, 0);
}

function dinosaurDetails(d) {
  const active = activeProjections([profileColumn(d)]);
  return `<img src="${d.images.portraitDe || d.images.portrait}" alt="${d.name}">
    <div class="info">${dietLabel(d)}<h2 id="detail-title">${d.name}</h2>
    ${mutationControl(d)}
    ${facts(dinosaurStats(d, active))}
    ${active.length ? `<small>${estimateNote(active)}</small>` : ''}
    ${dinosaurNotes(d)}
    <a href="${d.sources.en.url}" target="_blank" rel="noopener">Species guide ↗</a></div>`;
}

function mutationDetails(m) {
  return `<div class="info mutation ${m.hidden ? 'hidden' : ''}">${mutationLabel(m)}<h2 id="detail-title">${m.name}</h2>
    <p>${m.effect}</p>${facts([
      ['Availability', m.restriction || 'All species'],
      ['Mutation slots', slots(m)],
      ['Effect value', amount(m) || null],
    ])}
    ${m.unlock ? `<h3>How to unlock${m.unlock.speculative ? ' (unconfirmed)' : ''}</h3><p>${m.unlock.condition}</p>` : ''}
    ${m.balanceChange ? `<small>Balance change: ${m.balanceChange.change} in ${m.balanceChange.version}</small>` : ''}
    <details><summary>German description</summary><div lang="de"><p><strong>${m.nameDe}</strong></p><p>${m.effectDe}</p>${m.unlock ? `<p>${m.unlock.conditionDe}</p>` : ''}</div></details>
    <a href="${mutationSource}" target="_blank" rel="noopener">Mutation guide ↗</a></div>`;
}

function showDetail(item) {
  current = item;
  $('[data-action="compare"]').hidden = !item.diet;
  $('#contents').innerHTML = item.diet ? dinosaurDetails(item) : mutationDetails(item);
  const button = $('[data-action="save"]');
  button.setAttribute('aria-label', saveLabel(item));
  button.setAttribute('aria-pressed', saved.has(item.id));
  $('[data-action="previous"]').disabled = $('[data-action="next"]').disabled = visible.length < 2;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}

function step(offset) {
  showDetail(visible[(visible.indexOf(current) + offset + visible.length) % visible.length]);
}

function connectControls() {
  window.addEventListener('hashchange', displayPage);
  $('#compare').onclick = $('#compare-picks').onclick = () => showComparison();
  copyLink.onclick = copyComparisonLink;
  $('#build-form').onsubmit = saveBuild;
  savedBuilds.onchange = loadSavedBuild;
  $('#delete-build').onclick = deleteBuild;
  buildName.oninput = () => {
    updateSaveButton();
    buildStatus.textContent = matchingBuild() ? 'Updating replaces the saved slots.' : 'Builds are saved in this browser.';
  };
  mutationSlots.onchange = () => {
    const choices = [...mutationSlots.querySelectorAll('select')].map((select) => select.value);
    applySlots(choices);
    savedBuilds.value = '';
    $('#delete-build').disabled = true;
    buildStatus.textContent = editingColumn ? 'Done applies changes to this column only.' : 'Unsaved changes. Done applies them for this visit.';
    updateSaveButton();
    updateEditor();
  };
  $('#reset-mutations').onclick = () => {
    if (!editingColumn && library.active && !storeLibrary(library.items, null)) return;
    applySlots([]);
    showLibrary('', 'Slots cleared. Saved builds are unchanged.');
    updateEditor();
  };
  editor.onclick = (event) => {
    if (event.target === editor || event.target.closest('#finish-mutations, .detail-bar button')) editor.close();
  };
  editor.onclose = () => {
    if (!editingColumn && modal.open && current === editing) $('#contents').innerHTML = dinosaurDetails(current);
    if (comparison.open) renderComparison();
    const parent = comparison.open ? comparison : modal;
    const button = editingColumn && buildColumns
      ? comparison.querySelectorAll('.edit-build')[buildColumns.indexOf(editingColumn)]
      : parent.querySelector(`.edit-build[data-species="${editing.id}"]`);
    button?.focus({ preventScroll: true });
    editingColumn = null;
  };
  comparison.onclose = () => {
    if (comparison.open) return;
    buildColumns = null;
    if (location.hash.startsWith(comparisonPrefix) || location.hash.startsWith(buildPrefix)) {
      history.replaceState(null, '', `#${page}`);
    }
    syncSelection();
  };
  $('#clear-picks').onclick = () => {
    compared.length = 0;
    syncSelection();
  };
  picks.onclick = (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const index = compared.findIndex((d) => d.id === button.dataset.id);
    togglePick(compared[index]);
    if (compared.length) picks.children[Math.min(index, compared.length - 1)].focus();
  };
  const comparisonResize = new ResizeObserver(updateColumnControls);
  comparisonResize.observe(comparisonScroll);
  comparisonResize.observe(comparisonHead);
  comparisonScroll.onscroll = updateColumnControls;
  $('#column-controls').onclick = (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const direction = button.dataset.icon === 'left' ? -1 : 1;
    const head = buildColumns ? buildHead : comparisonHead;
    comparisonScroll.scrollBy(direction * head.cells[1].getBoundingClientRect().width, 0);
  };
  $('#back-comparison').onclick = () => {
    buildColumns = null;
    renderComparison();
    comparisonScroll.scrollTo(0, 0);
    comparisonHead.cells[1].querySelector('select').focus();
  };
  addBuild.onclick = () => {
    buildColumns.push(nextBuildColumn(buildColumns[0].species));
    renderComparison();
    comparisonScroll.scrollTo(comparisonScroll.scrollWidth, 0);
    buildHead.lastElementChild.querySelector('select').focus({ preventScroll: true });
  };
  buildHead.onclick = (event) => {
    const remove = event.target.closest('button');
    if (!remove) return;
    const index = remove.closest('th').cellIndex;
    buildColumns.splice(index - 1, 1);
    renderComparison();
    buildHead.cells[Math.min(index, buildColumns.length)].querySelector('select').focus();
  };
  comparison.onchange = ({ target }) => {
    if (buildColumns) return;
    const species = dinosaurs.find((d) => d.id === target.value);
    if (target === addDinosaur) compared.push(species);
    else compared[target.closest('th').cellIndex - 1] = species;
    renderComparison();
    if (target === addDinosaur) {
      comparisonScroll.scrollTo(comparisonScroll.scrollWidth, 0);
      if (addDinosaur.disabled) comparisonHead.lastElementChild.querySelector('button').focus();
    }
  };
  comparison.onclick = (event) => {
    const control = event.target.closest('.edit-build, .compare-builds');
    if (control) {
      const i = control.closest('td').cellIndex - 1;
      if (buildColumns) return openEditor(buildColumns[i].species, buildColumns[i]);
      if (control.matches('.compare-builds')) return showBuildComparison(compared[i]);
      return openEditor(compared[i]);
    }
    if (event.target === comparison || event.target.closest('#close-comparison')) comparison.close();
    const remove = event.target.closest('.comparison-photo button');
    if (!remove) return;
    const index = remove.closest('th').cellIndex;
    compared.splice(index - 1, 1);
    renderComparison();
    comparisonHead.cells[Math.min(index, compared.length)].querySelector('select').focus();
  };
  search.addEventListener('input', render);
  sort.onchange = restriction.onchange = render;
  $('#filters').onclick = (event) => {
    const selected = event.target.closest('button');
    if (!selected) return;
    filter = selected.dataset.filter;
    $('#filters [aria-pressed=true]').setAttribute('aria-pressed', false);
    selected.setAttribute('aria-pressed', true);
    render();
  };
  $('.layouts').onclick = (event) => {
    const selected = event.target.closest('button');
    if (!selected) return;
    $('.layouts [aria-pressed=true]').setAttribute('aria-pressed', false);
    selected.setAttribute('aria-pressed', true);
    entries.classList.toggle('list', selected.dataset.layout === 'list');
  };
  $('#empty button').onclick = displayPage;
  entries.onclick = (event) => {
    const card = event.target.closest('article');
    if (!card) return;
    const item = visible.find((entry) => entry.id === card.dataset.id);
    if (event.target.closest('.save')) toggleSave(item);
    else if (event.target.closest('.pick')) togglePick(item);
    else showDetail(item);
  };
  modal.onclick = (event) => {
    if (event.target.closest('.edit-build')) return openEditor(current);
    if (event.target.closest('.compare-builds')) return showBuildComparison(current);
    const action = event.target.closest('button')?.dataset.action;
    if (action === 'previous') step(-1);
    if (action === 'next') step(1);
    if (action === 'compare') showComparison(current);
    if (action === 'save') toggleSave(current);
    if (action === 'close' || event.target === modal) modal.close();
  };
  modal.onclose = () => {
    if (page === 'saved' && visible.some((item) => !saved.has(item.id))) displaySaved();
  };
  document.addEventListener('keydown', (e) => {
    if (editor.open || comparison.open) return;
    if (modal.open) {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    } else if (e.key === '/' && e.target !== search && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      search.focus();
    }
  });
}

async function load(name) {
  const response = await fetch(`${name}.json`);
  if (!response.ok) throw new Error(`${name}: ${response.status}`);
  return response.json();
}

async function start() {
  const [species, traits] = await Promise.all([load('dinosaurs'), load('mutations')]);
  dinosaurs = species.dinosaurs.sort(byName);
  mutations = traits.mutations;
  growthBySlot = traits.slotGrowthPercent;
  mutationSource = traits.source.url;
  for (const d of dinosaurs) {
    addDinosaur.add(new Option(d.name, d.id));
    const { items, active } = readLibrary(d);
    const preset = items.find((item) => item.name === active);
    if (preset) setBuild(d, preset.slots);
  }
  restriction.add(new Option('Restrictions', ''));
  restriction.add(new Option('Unrestricted', 'Unrestricted'));
  for (const value of new Set(mutations.map((item) => item.restriction).filter(Boolean))) {
    restriction.add(new Option(value, value));
  }
  updateCount();
  connectControls();
  displayPage();
}

start().catch((error) => {
  console.error(error);
  $('.toolbar').hidden = true;
  entries.textContent = 'Could not load the field guide. Serve this directory over HTTP and reload.';
});
