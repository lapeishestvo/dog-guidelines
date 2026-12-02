const initial = [
  [0, 'Welsh Corgi Cardigan', 'United Kingdom', 'Medium', '11–17', 'High', 'Medium'],
  [1, 'Pembroke Welsh Corgi', 'United Kingdom', 'Medium', '10–14', 'High', 'Medium'],
  [2, 'Border Collie', 'United Kingdom', 'Medium', '14–20', 'High', 'Medium'],
  [3, 'Labrador Retriever', 'United Kingdom', 'Large', '25–36', 'High', 'Short'],
  [4, 'Golden Retriever', 'United Kingdom', 'Large', '25–34', 'High', 'Long'],
  [5, 'Beagle', 'United Kingdom', 'Medium', '9–14', 'High', 'Short'],
  [6, 'Dachshund', 'Germany', 'Small', '7–14', 'Moderate', 'Short'],
  [7, 'Shiba Inu', 'Japan', 'Medium', '8–11', 'Moderate', 'Medium'],
  [8, 'Akita Inu', 'Japan', 'Large', '25–40', 'Moderate', 'Medium'],
  [9, 'Siberian Husky', 'United States', 'Medium', '16–28', 'High', 'Medium'],
  [10, 'Samoyed', 'Russia', 'Medium', '16–30', 'High', 'Long'],
  [11, 'Australian Shepherd', 'United States', 'Medium', '18–29', 'High', 'Medium'],
  [12, 'German Shepherd', 'Germany', 'Large', '22–40', 'High', 'Medium'],
  [17, 'Pug', 'China', 'Small', '6–8', 'Low', 'Short']
].map(([id, name, country, size, weight, activity, coat]) => ({id, name, country, size, weight, activity, coat}));

const sizes = ['Small', 'Medium', 'Large'];
const activityIcons = {Low: '🥖', Moderate: '🐾', High: '🚀'};
const activityLevels = ['Low', 'Moderate', 'High'];
const filterConfig = {
  country: {label: 'Country'},
  size: {label: 'Size', options: sizes},
  activity: {label: 'Activity level', options: activityLevels},
  coat: {label: 'Coat'}
};
const numericSort = {
  size: breed => sizes.indexOf(breed.size),
  weight: breed => Number.parseInt(breed.weight, 10),
  activity: breed => activityLevels.indexOf(breed.activity)
};
const loadingExamples = [
  {id: 'fast', table: 'Load fast', item: 'Fast'},
  {id: 'just-after-loader', table: 'Load just after loader', item: 'Just after loader'},
  {id: 'slow', table: 'Load slow', item: 'Slow'},
  {id: 'failure', table: 'Request fails', item: 'Request fails'}
];
function loadingExamplesFor(surface) {
  return loadingExamples.map(({id, [surface]: label}) => {
    const {delay, fails} = loadingScenarios[id];
    const duration = delay >= 1000 ? `${delay / 1000} s` : `${delay} ms`;
    return [id, fails ? label : `${label} · ${duration}`];
  });
}
const searchInputDelay = 300;
const resultsFadeOutDuration = 120;
const filterResetDuration = 200;
const tableQueryTimeline = {
  fastDescription: 'When the response arrives, fade out the previous results and fade in the new results. Update the count as the new results appear.',
  waitDescription: `If the request is still pending after ${loadingTiming.loaderDelay} ms, dim the existing rows, block interaction with them and fade in the loader.`,
  loadedDescription: `Fade out the loader over ${loadingTiming.fadeDuration} ms and fade out the previous results. Then fade in the new results and update the count.`,
  failedDescription: 'Fade out any visible loader, then replace the rows with the error state and Reload action.'
};
const guides = {
  filters: {
    title: 'Filters',
    tableControls: 'filters',
    intro: 'Help people narrow a table down to the records that matter. Keep the available filters easy to find and the current selection visible.',
    timeline: {
      ...tableQueryTimeline,
      label: 'Filter request sequence',
      startTitle: 'Update the selection',
      startDescription: 'Update the checkbox and chip immediately. Keep the dropdown open and send the request.',
      resultTitle: 'Show filtered results'
    },
    responseLabel: 'Filter response',
    instruction: 'Choose a filter response, then change a filter to simulate a request.',
    notice: 'The table changes, but its columns stay in place. Selected filters remain visible until you clear them.',
    next: 'search'
  },
  search: {
    title: 'Search',
    tableControls: 'search',
    intro: 'Search by breed, country, size or coat. Wait for a pause in typing before sending a request.',
    timeline: {
      ...tableQueryTimeline,
      label: 'Search request sequence',
      inputStep: 'Keep the query visible as the user types. Each change restarts the delay.',
      startTitle: 'Send the search request',
      startDescription: `Start the request after ${searchInputDelay} ms without typing. Keep the previous results visible while waiting.`,
      resultTitle: 'Show search results'
    },
    responseLabel: 'Search response',
    instruction: 'Choose a search response, then type a query such as “Corgi” or “Japan”.',
    notice: 'The query stays in the search field. If nothing matches, show the empty state. Clearing the query removes the search restriction.',
    next: 'loading'
  },
  sorting: {
    title: 'Sorting',
    hidden: true,
    intro: 'Let people change the order of records without changing which records are shown. Make the active sort direction visible in the column header.',
    rules: [
      ['Sort from the column header', 'Click Breed to sort alphabetically. The sort icon marks the active column and direction.'],
      ['Use a predictable cycle', 'The header cycles through ascending, descending and the original order. Reset example restores the original order too.'],
      ['Reorder, don’t remove', 'Sorting changes the order of rows. It keeps the same columns, data and number of records.']
    ],
    instruction: 'Click the Breed column heading repeatedly, or jump directly to a sort state below.',
    scenarios: [['all', 'Original order'], ['ascending', 'Ascending A–Z'], ['descending', 'Descending Z–A']],
    notice: 'Watch the sort icon next to Breed and the first row. The number of results stays the same.',
    next: 'loading'
  },
  loading: {
    title: 'Table loading',
    tableControls: 'none',
    breadcrumbTitle: 'Loading',
    intro: 'Show that the table is waiting for data, keep its structure stable, and offer a clear next step if the request fails.',
    timeline: {
      label: 'Table loading sequence',
      startTitle: 'Show table structure',
      startDescription: 'Show the page title and table header while the rows load.',
      fastDescription: 'On success, reveal the rows from top to bottom.',
      loadedDescription: `Fade out the loader over ${loadingTiming.fadeDuration} ms, then reveal the rows from top to bottom.`
    },
    instruction: 'Press a button to simulate a table request.',
    requests: loadingExamplesFor('table'),
    notice: `The page title and table header stay visible. A pending request shows a loader after ${loadingTiming.loaderDelay} ms. After a simulated failure, Reload retries the request.`,
    next: 'item-page-loading'
  },
  'item-page-loading': {
    title: 'Item page loading',
    category: 'Item page',
    breadcrumbTitle: 'Loading',
    intro: `Open an item page immediately after a row is selected. Give fast requests ${loadingTiming.loaderDelay} ms to finish before showing a loader, then resolve to content or an error.`,
    timeline: {
      label: 'Item page loading sequence',
      startTitle: 'Navigate immediately',
      startDescription: 'Leave the list as soon as a row is selected. Leave the content area empty while the request starts.'
    },
    instruction: 'Choose a loading scenario, then click a breed in the table. The selected scenario runs only after you open a row. Reset example returns to the table.',
    scenarios: loadingExamplesFor('item'),
    notice: `The item page opens before its data arrives. The first ${loadingTiming.loaderDelay} ms are blank; only a slow request shows the loader. On success, the loader fades out for ${loadingTiming.fadeDuration} ms before the profile appears.`,
    next: 'filters'
  }
};
const $ = selector => document.querySelector(selector);
const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let currentGuide = 'filters';
let activeFilters = {};
let appliedFilters = {};
let appliedQuery = '';
let requestedQuery = '';
let searchTimer;
let resultSwapTimer;
let filterReset;
let filterRowsSlide;
let tableResponse = 'fast';
let retainTableBody = false;
let openFilter;
let sortField = 'name', sortDirection = 0, selectedScenario = 'all';
const filterControls = $('#filterControls');
const searchInput = $('#search');
const clearSearch = $('#clearSearch');
const tableResponseScenarios = $('#tableResponseScenarios');
const tableExample = $('#tableExample');
const tableStage = $('#tableStage');
tableStage.style.setProperty('--results-fade-out', `${resultsFadeOutDuration}ms`);
tableStage.style.setProperty('--filter-reset-duration', `${filterResetDuration}ms`);
const tableRows = $('#rows');
const filterSummary = $('#filterSummary');
const clearFilters = $('#clearFilters');
const sortHeader = $('#sortHeader');
const sortButtons = [...sortHeader.querySelectorAll('[data-sort]')];
const filterMarkup = Object.entries(filterConfig).map(([field, {label, options}]) => {
  const values = options ?? [...new Set(initial.map(breed => breed[field]))].sort();
  const menuId = `${field}FilterMenu`;
  return `<div class="filter-wrap">
    <button type="button" class="chip" data-filter="${field}" aria-expanded="false" aria-controls="${menuId}">
      <span>${label}</span><img src="assets/table-filter-chevron.svg" width="16" height="16" alt="">
    </button>
    <div id="${menuId}" class="filter-menu" role="group" aria-label="${label}" hidden>
      <div class="filter-menu-heading">
        <span data-filter-count>Selected 0 out of ${values.length}</span>
        <button type="button" data-filter-action>Select all</button>
      </div>
      <div class="filter-options">
        ${values.map(value => `<label class="filter-option">
          <span>${escapeHtml(value)}</span><input type="checkbox" data-filter-value value="${escapeHtml(value)}">
        </label>`).join('')}
      </div>
    </div>
  </div>`;
});
filterControls.insertAdjacentHTML('afterbegin', filterMarkup.join(''));
const filterChips = [...filterControls.querySelectorAll('[data-filter]')];
const tableLoading = createLoadingState(tableStage, {
  onChange: updateTableLoading,
  onReload() { retainTableBody = false; }
});

function updateTableLoading(phase, previousPhase) {
  clearTimeout(resultSwapTimer);
  resultSwapTimer = undefined;
  const isQueryGuide = Boolean(guides[currentGuide].responseLabel);
  tableStage.classList.remove('results-entering');
  tableStage.classList.toggle('results-leaving', isQueryGuide && retainTableBody && phase === 'fading');

  if (phase !== 'success') {
    if (phase === 'idle' || phase === 'error') {
      finishFilterReset();
      cancelFilterRowsSlide();
    }
    render();
    return;
  }
  if ((isQueryGuide || filterReset) && retainTableBody && previousPhase === 'pending'
    && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    tableStage.setAttribute('aria-busy', 'true');
    if (filterReset?.summaryTimer === undefined) fadeOutTableResults();
    return;
  }
  showTableResults(isQueryGuide);
  if (currentGuide === 'loading') revealTableRows();
}

function fadeOutTableResults() {
  tableStage.classList.add('results-leaving');
  resultSwapTimer = setTimeout(() => showTableResults(true), resultsFadeOutDuration);
}

function showTableResults(fadeIn) {
  resultSwapTimer = undefined;
  finishFilterReset();
  appliedFilters = {...activeFilters};
  appliedQuery = requestedQuery;
  tableStage.classList.remove('results-leaving');
  tableStage.classList.toggle('results-entering', fadeIn);
  tableStage.setAttribute('aria-busy', 'false');
  render();
}

function finishFilterReset() {
  clearTimeout(filterReset?.summaryTimer);
  filterReset = undefined;
}

function cancelFilterRowsSlide() {
  filterRowsSlide?.cancel();
  filterRowsSlide = undefined;
}

function hideFilterSummary() {
  filterReset.summaryTimer = undefined;
  const summaryHeight = filterSummary.getBoundingClientRect().height;
  render();
  if (summaryHeight > 0 && tableRows.animate) {
    filterRowsSlide = tableRows.animate(
      {translate: [`0 ${summaryHeight}px`, '0 0']},
      {duration: filterResetDuration, easing: 'ease-out'}
    );
  }
  if (tableLoading.phase === 'success') fadeOutTableResults();
}

function matchingBreeds() {
  const filters = Object.entries(appliedFilters);
  const records = initial.filter(breed =>
    filters.every(([field, values]) => values.includes(breed[field]))
    && (!appliedQuery || [breed.name, breed.country, breed.size, breed.coat].some(value => value.toLocaleLowerCase('en').includes(appliedQuery)))
  );
  if (sortDirection) {
    const asNumber = numericSort[sortField];
    const compare = asNumber
      ? (a, b) => asNumber(a) - asNumber(b)
      : (a, b) => a[sortField].localeCompare(b[sortField], 'en');
    records.sort((a, b) => sortDirection * compare(a, b));
  }
  return records;
}
function breedRow(breed) {
  const name = escapeHtml(breed.name);
  const breedCell = currentGuide === 'item-page-loading'
    ? `<a class="item-row-link" href="#/item-page-loading/breed/${breed.id}">${name}</a>`
    : name;
  return `<tr><td title="${name}">${breedCell}</td><td>${escapeHtml(breed.country)}</td><td>${breed.size}</td><td>${breed.weight}</td>
    <td><span class="badge" data-activity="${breed.activity}"><span aria-hidden="true">${activityIcons[breed.activity]}</span> ${breed.activity}</span></td>
    <td>${breed.coat}</td></tr>`;
}
function filterMenu(button) {
  return document.getElementById(button.getAttribute('aria-controls'));
}
function closeFilterMenu() {
  if (!openFilter) return;
  filterMenu(openFilter).hidden = true;
  openFilter.setAttribute('aria-expanded', 'false');
  openFilter = undefined;
}
function renderFilters() {
  for (const button of filterChips) {
    const field = button.dataset.filter;
    const selected = activeFilters[field] ?? [];
    const label = filterConfig[field].label;
    const count = selected.length;
    const menu = filterMenu(button);
    const options = menu.querySelectorAll('[data-filter-value]');
    button.querySelector('span').textContent = count ? `${label} · ${count}` : label;
    button.classList.toggle('active', count > 0);
    menu.querySelector('[data-filter-count]').textContent = `Selected ${count} out of ${options.length}`;
    menu.querySelector('[data-filter-action]').textContent = count ? 'Reset filter' : 'Select all';
    options.forEach(option => {
      option.checked = selected.includes(option.value);
    });
  }
}
function applyFilter(field, values) {
  if (values.length) activeFilters[field] = values;
  else delete activeFilters[field];
  clearPreset();
  requestBreeds('filters');
}
function requestBreeds(guideId) {
  if (!tableLoading.busy) retainTableBody = !tableLoading.failed;
  const scenario = currentGuide === guideId ? tableResponse : 'fast';
  tableLoading.start(scenario, {keepVisibleLoader: true});
}
function queueSearch(composing) {
  clearSearch.hidden = currentGuide !== 'search' || searchInput.value === '';
  clearTimeout(searchTimer);
  clearPreset();
  requestedQuery = appliedQuery;
  if (tableLoading.busy || tableLoading.failed || resultSwapTimer !== undefined || filterReset) tableLoading.reset();
  if (composing) return;
  searchTimer = setTimeout(() => {
    requestedQuery = searchInput.value.trim().toLocaleLowerCase('en');
    requestBreeds('search');
  }, searchInputDelay);
}
function renderSort() {
  for (const button of sortButtons) {
    const selected = button.dataset.sort === sortField;
    const isSorted = selected && sortDirection !== 0;
    const heading = button.parentElement;
    if (isSorted) heading.setAttribute('aria-sort', sortDirection === 1 ? 'ascending' : 'descending');
    else heading.removeAttribute('aria-sort');
    button.classList.toggle('active', selected);
    button.querySelector('img').src = selected ? 'assets/table-sort-bars.svg' : 'assets/table-sort-chevron.svg';
  }
}
function revealTableRows() {
  [...tableRows.rows].forEach((row, index) => {
    row.style.setProperty('--row-reveal-delay', `${index * 25}ms`);
    row.classList.add('reveal-row');
  });
}
function render() {
  const records = matchingBreeds();
  const loading = tableLoading.busy;
  const error = tableLoading.failed;
  const showRows = !error && (!loading || retainTableBody);
  const showFilterLoader = loading && retainTableBody && tableLoading.phase !== 'pending';
  const hasActiveFilters = Object.keys(activeFilters).length > 0;
  const showFilterSummary = showRows && Object.keys(appliedFilters).length > 0
    && (!filterReset || filterReset.summaryTimer !== undefined);
  const requestStatus = loading ? 'Loading breeds…' : error ? 'Request failed' : '';
  tableStage.classList.toggle('filter-refresh', showFilterLoader);
  tableStage.classList.toggle('filter-reset', Boolean(filterReset));
  tableRows.innerHTML = showRows ? records.map(breedRow).join('') : '';
  tableRows.inert = showFilterLoader || Boolean(filterReset);
  $('#empty').hidden = !showRows || records.length > 0 || currentGuide === 'filters';
  $('#empty').inert = showFilterLoader;
  renderFilters();
  renderSort();
  if (showFilterSummary && filterSummary.hidden) cancelFilterRowsSlide();
  filterSummary.hidden = !showFilterSummary;
  filterSummary.classList.toggle('filter-summary-leaving', showFilterSummary && !hasActiveFilters && !filterReset);
  clearFilters.disabled = !hasActiveFilters;
  $('#filteredCount').textContent = `${records.length} ${records.length === 1 ? 'breed' : 'breeds'}`;
  $('#resultCount').classList.toggle('sr-only', showFilterSummary);
  $('#resultCount').textContent = (!showRows || showFilterLoader ? requestStatus : '') || `${records.length} of ${initial.length} breeds`;
  const sortDescription = sortDirection === 1
    ? (sortField === 'name' ? 'Ascending · A–Z' : 'Ascending')
    : (sortField === 'name' ? 'Descending · Z–A' : 'Descending');
  $('#demoState').textContent = currentGuide === 'sorting' ? (sortDirection ? sortDescription : 'Original order') : 'Interactive example';
  document.querySelectorAll('input[name=example-scenario]').forEach(input => { input.checked = input.value === selectedScenario; });
  tableResponseScenarios.querySelectorAll('input').forEach(input => { input.checked = input.value === tableResponse; });
}
function clearPreset() {
  if (currentGuide !== 'item-page-loading') selectedScenario = '';
}
function clearExampleState() {
  clearTimeout(searchTimer);
  activeFilters = {};
  appliedFilters = {};
  appliedQuery = '';
  requestedQuery = '';
  tableResponse = 'fast';
  retainTableBody = false;
  sortField = 'name';
  sortDirection = 0;
  selectedScenario = 'all';
  searchInput.value = '';
  clearSearch.hidden = true;
  closeFilterMenu();
  $('.table-wrap').scrollTop = 0;
}
function resetExample() {
  clearExampleState();
  if (currentGuide === 'item-page-loading') {
    window.itemPageDemo.setMode('fast');
    selectedScenario = 'fast';
    window.itemPageDemo.reset();
    if (location.hash.includes('/breed/')) location.hash = '#/item-page-loading';
  }
  tableLoading.reset();
}
function applyScenario(id) {
  if (currentGuide === 'item-page-loading') {
    selectedScenario = id;
    window.itemPageDemo.setMode(id);
    window.itemPageDemo.reset();
    render();
    if (location.hash.includes('/breed/')) location.hash = '#/item-page-loading';
    return;
  }
  clearExampleState();
  selectedScenario = id;
  if (id === 'ascending') sortDirection = 1;
  if (id === 'descending') sortDirection = -1;
  tableLoading.reset();
}

function scenarioOptions(options, name) {
  return options.map(([id,label],index) => `${index ? '<img class="scenario-divider" src="assets/scenario-divider.svg" width="8" height="40" alt="">' : ''}<label class="scenario"><input type="radio" name="${name}" value="${id}"><span>${label}</span></label>`).join('');
}

function guideTimeline(timeline) {
  const {loaderDelay, fadeInDuration, fadeDuration} = loadingTiming;
  const {
    label, inputStep, startTitle, startDescription,
    resultTitle = 'Display the content',
    fastDescription,
    waitDescription = `If the response has not arrived after ${loaderDelay} ms, fade in a loader over ${fadeInDuration} ms.`,
    loadedDescription = `Fade out a visible loader over ${fadeDuration} ms, then display the content.`,
    failedDescription = 'On failure, show the error message and Reload action.'
  } = timeline;
  const steps = [
    ['start', '0 ms', startTitle, startDescription],
    ['fast', 'Success', resultTitle, fastDescription, `Before ${loaderDelay} ms. `],
    ['wait', `${loaderDelay} ms`, 'Show the loader', waitDescription],
    ['complete', 'Success', `Fade out the loader and ${resultTitle.toLowerCase()}`, loadedDescription],
    ['error', '3&nbsp;000&nbsp;ms<br>or error', 'Show the error message', failedDescription]
  ];
  if (inputStep) steps.unshift(['input', 'Typing', 'Type a query', inputStep]);
  return `<ol class="guide-timeline" role="list" aria-label="${label}">
    ${steps.map(([step, time, title, description, context]) => {
      const success = time === 'Success';
      const marker = step === 'error' ? 'timeline-error.png?v=2'
        : success ? 'timeline-success.png?v=2' : 'timeline-point.svg';
      return `<li class="guide-timeline-step${success ? ' timeline-success' : ''}" data-step="${step}">
        <span class="guide-timeline-time${success ? ' sr-only' : ''}">${time}${context ? `. ${context}` : ''}</span>
        <span class="guide-timeline-track" aria-hidden="true">
          ${step !== 'error' ? '<span class="guide-timeline-line"></span>' : ''}
          ${success ? `<img class="guide-timeline-branch" src="assets/timeline-branch-${step}.svg" width="24" height="33" alt="">` : ''}
          <img class="guide-timeline-point" src="assets/${marker}" width="16" height="16" alt="">
        </span>
        <div class="guide-timeline-event">
          <h3>${title}</h3>
          ${description ? `<p>${description}</p>` : ''}
        </div>
      </li>`;
    }).join('')}
  </ol>`;
}

function showGuide(focusTitle = false) {
  const route = location.hash.replace(/^#\/?/, '').split('/')[0];
  const previousGuide = currentGuide;
  const knownGuide = Object.hasOwn(guides, route);
  const hiddenGuide = knownGuide && guides[route].hidden;
  currentGuide = knownGuide && !hiddenGuide ? route : 'filters';
  if (hiddenGuide) history.replaceState(null, '', '#/filters');
  const guide = guides[currentGuide];
  const isTableLoading = currentGuide === 'loading';
  const isItemLoading = currentGuide === 'item-page-loading';
  document.title = `${guide.title} · Guidelines`;
  $('#guideTitle').textContent = guide.title;
  $('#breadcrumbCategory').textContent = guide.category || 'Table';
  $('#exampleHeading').textContent = 'Interactive example';
  $('#breadcrumbCurrent').textContent = guide.breadcrumbTitle || guide.title;
  $('#guideIntro').textContent = guide.intro;
  const {timeline, rules} = guide;
  $('#guideTimeline').hidden = !timeline;
  $('#guideTimeline').innerHTML = timeline ? guideTimeline(timeline) : '';
  $('#guideRules').hidden = !rules;
  $('#guideRules').innerHTML = rules ? rules.map(([title,description]) => `<section class="rule"><h3>${title}</h3><p>${description}</p></section>`).join('') : '';
  $('#exampleInstruction').textContent = guide.instruction;
  $('#notice').textContent = guide.notice;
  const scenarios = $('#scenarios');
  scenarios.hidden = !guide.scenarios;
  scenarios.innerHTML = guide.scenarios ? scenarioOptions(guide.scenarios, 'example-scenario') : '';
  $('#resetExample').hidden = isTableLoading;
  $('#tableRequests').hidden = !isTableLoading;
  tableResponseScenarios.hidden = !guide.responseLabel;
  if (guide.responseLabel) tableResponseScenarios.setAttribute('aria-label', guide.responseLabel);
  const {tableControls} = guide;
  if (tableControls) tableExample.dataset.tableControls = tableControls;
  else delete tableExample.dataset.tableControls;
  filterControls.hidden = Boolean(tableControls && tableControls !== 'filters');
  searchInput.closest('.search').hidden = Boolean(tableControls && tableControls !== 'search');
  $('.demo-footer').classList.toggle('sr-only', Boolean(tableControls));
  $('#demoState').hidden = Boolean(tableControls);
  if (isTableLoading) {
    $('#tableRequests').innerHTML = guide.requests.map(([id, label]) => `<button type="button" class="table-load-button" data-table-request="${id}">${label}</button>`).join('');
  }
  document.querySelectorAll('#guideNav a').forEach(link => {
    const guideId = link.hash.slice(2);
    link.hidden = Boolean(guides[guideId]?.hidden);
    if (guideId === currentGuide) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  const resetTable = !focusTitle || previousGuide !== currentGuide;
  if (resetTable) clearExampleState();
  else closeFilterMenu();
  window.itemPageDemo.reset();
  $('#itemTrace').hidden = !isItemLoading;
  if (isItemLoading) selectedScenario = window.itemPageDemo.mode;
  if (resetTable) {
    tableLoading.reset();
    if (tableControls) revealTableRows();
  } else render();
  if (isItemLoading) {
    const match = location.hash.match(/\/breed\/(\d+)$/);
    if (match) {
      const breed = initial.find(b => b.id === Number(match[1]));
      if (breed) window.itemPageDemo.open(breed);
    }
  }
  if (focusTitle && previousGuide !== currentGuide) {
    $('#guideTitle').focus({preventScroll:true}); window.scrollTo({top:0,behavior:'instant'});
  } else if (focusTitle && isItemLoading) {
    const focusTarget = location.hash.includes('/breed/') ? $('#itemViewport') : $('#rows a');
    if (focusTarget) focusTarget.focus({preventScroll:true});
  }
}
$('#rows').addEventListener('click', event => {
  if (currentGuide !== 'item-page-loading' || event.target.closest('a')) return;
  const row = event.target.closest('tr');
  if (row) { const link = row.querySelector('a'); if (link) location.hash = link.hash; }
});
filterControls.addEventListener('click', event => {
  const chip = event.target.closest('[data-filter]');
  if (chip) {
    const wasOpen = chip === openFilter;
    closeFilterMenu();
    if (!wasOpen) {
      openFilter = chip;
      const menu = filterMenu(chip);
      menu.hidden = false;
      chip.setAttribute('aria-expanded', 'true');
      menu.querySelector('[data-filter-action]').focus({preventScroll: true});
    }
    return;
  }

  const action = event.target.closest('[data-filter-action]');
  if (!action || !openFilter) return;
  const field = openFilter.dataset.filter;
  const menu = filterMenu(openFilter);
  const values = activeFilters[field]
    ? []
    : Array.from(menu.querySelectorAll('[data-filter-value]'), option => option.value);
  applyFilter(field, values);
});
filterControls.addEventListener('change', event => {
  if (!openFilter || !event.target.matches('[data-filter-value]')) return;
  const menu = filterMenu(openFilter);
  const values = Array.from(menu.querySelectorAll('[data-filter-value]:checked'), option => option.value);
  applyFilter(openFilter.dataset.filter, values);
});
document.addEventListener('click', event => {
  if (!event.target.closest('.filter-wrap')) closeFilterMenu();
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !openFilter) return;
  const chip = openFilter;
  closeFilterMenu();
  chip.focus();
});
searchInput.addEventListener('compositionstart', () => queueSearch(true));
searchInput.addEventListener('compositionend', () => queueSearch(false));
searchInput.addEventListener('input', event => queueSearch(event.isComposing));
sortHeader.addEventListener('click', event => {
  const button = event.target.closest('[data-sort]');
  if (!button) return;
  const field = button.dataset.sort;
  if (sortField !== field || sortDirection === 0) {
    sortField = field;
    sortDirection = 1;
  } else if (sortDirection === 1) {
    sortDirection = -1;
  } else {
    sortField = 'name';
    sortDirection = 0;
  }
  clearPreset();
  if (currentGuide === 'sorting' && sortField === 'name') {
    selectedScenario = sortDirection === 0 ? 'all' : sortDirection === 1 ? 'ascending' : 'descending';
  }
  render();
});
clearFilters.onclick = () => {
  const chip = filterChips.find(button => activeFilters[button.dataset.filter]);
  if (!chip) return;
  cancelFilterRowsSlide();
  filterReset = {};
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    filterReset.summaryTimer = setTimeout(hideFilterSummary, filterResetDuration);
  }
  activeFilters = {};
  clearPreset();
  requestBreeds('filters');
  chip.focus();
};
clearSearch.onclick = () => {
  searchInput.value = '';
  searchInput.focus();
  queueSearch(false);
};
$('#emptyReset').onclick = resetExample;
$('#resetExample').onclick = resetExample;
$('#scenarios').onchange = event => { if (event.target.name === 'example-scenario') applyScenario(event.target.value); };
tableResponseScenarios.innerHTML = scenarioOptions(loadingExamplesFor('item'), 'table-response');
tableResponseScenarios.onchange = event => { tableResponse = event.target.value; };
$('#tableRequests').onclick = event => {
  const button = event.target.closest('[data-table-request]');
  if (!button) return;
  retainTableBody = false;
  tableLoading.start(button.dataset.tableRequest);
};
window.addEventListener('hashchange', () => showGuide(true));
// A fresh visit starts at the list, even if the previous example was an item.
if (/^#\/item-page-loading\/breed\//.test(location.hash)) {
  history.replaceState(null, '', '#/item-page-loading');
}
showGuide();
