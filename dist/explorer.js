const guideById = new Map(guides.map(guide => [guide.id, guide]));
const exampleById = new Map(examples.map(example => [example.id, example]));
const examplePath = 'examples/visualization_type/';
const labels = { Chart: 'Visualization type', Component: 'Reusable component' };
const exampleGroups = [
  { id: 'acs', title: 'American Community Survey (ACS S2701)' },
  { id: 'cbp', title: 'County Business Patterns (CBP)' }
];

const search = document.querySelector('#search');
const reset = document.querySelector('#reset');
const topicButtons = [...document.querySelectorAll('[data-topic]')];
const tagOptions = document.querySelector('#tag-options');
const resultCount = document.querySelector('#result-count');
const resultList = document.querySelector('#guide-results');
const guideDetail = document.querySelector('#guide-detail');
const exampleOptions = document.querySelector('#example-options');
const exampleDetail = document.querySelector('#example-detail');
const iconContent = document.querySelector('#mini-mark-content').innerHTML;
const state = { topic: 'all', tag: '', guide: guides[0].id, example: examples[0].id, language: 'Python' };
let codeRequest;

function icon(name) {
  return '<span class="mini-mark" data-icon="' + name + '" aria-hidden="true">' + iconContent + '</span>';
}

document.querySelectorAll('.mini-mark').forEach(mark => { mark.innerHTML = iconContent; });
tagOptions.innerHTML = tags.map(tag => '<button type="button" data-tag="' + tag + '" aria-pressed="false">' + tag + '</button>').join('');
const tagButtons = [...tagOptions.querySelectorAll('button')];

function filteredGuides() {
  const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return guides.filter(guide => {
    const text = [guide.title, guide.summary, labels[guide.kind], ...guide.tags].join(' ').toLowerCase();
    return (state.topic === 'all' || guide.kind === state.topic)
      && (!state.tag || guide.tags.includes(state.tag))
      && words.every(word => text.includes(word));
  });
}

function clearFilters() {
  state.topic = 'all';
  state.tag = '';
  search.value = '';
}

function renderGuide(guide) {
  if (!guide) {
    guideDetail.innerHTML = '<h2 id="guide-title">No guide selected</h2><p class="summary">Clear a filter or try another search to find a guide.</p>';
    return;
  }
  const related = guide.related.map(([id, reason]) => {
    const target = guideById.get(id);
    return '<li><a href="#guide/' + id + '">' + target.title + '</a><p>' + reason + '</p></li>';
  }).join('');
  const details = visualizationGuidance[guide.id];
  const use = details?.use ?? '<p>' + guide.use + '</p>';
  const checks = details?.checks ?? '<ul class="checks">'
    + guide.checks.map(check => '<li>' + check + '</li>').join('') + '</ul>';
  const chips = guide.tags.map(tag => '<span class="label-chip">' + tag + '</span>').join('');
  const guideExamples = examples.filter(example => example.guide === guide.id).map(example => `
    <div class="example-link">
      <a href="#example/${example.id}">Open the ${example.dataset === 'cbp' ? 'CBP' : 'ACS'} example</a>
      <span>R and Python</span>
    </div>`).join('');
  guideDetail.innerHTML = `
    <a class="back-results" href="#results">Back to guidance library</a>
    <p class="detail-kind">${icon(guide.icon)} ${labels[guide.kind]}</p>
    <h2 id="guide-title" tabindex="-1">${guide.title}</h2>
    <p class="summary">${guide.summary}</p>
    <div class="label-row">${chips}</div>
    <section class="guide-block"><h3>When to use it</h3><div class="guidance-copy">${use}</div></section>
    <section class="guide-block"><h3>Design checks</h3><div class="guidance-copy">${checks}</div></section>
    <section class="guide-block"><h3>Related guidance</h3><ul class="related">${related}</ul></section>
    ${guideExamples}
    <a class="guide-source" href="${sourceBase + guide.path}">Read full draft on GitHub</a>`;
}

function renderBrowse(requestedGuide) {
  let matches = filteredGuides();
  if (requestedGuide && !matches.some(guide => guide.id === requestedGuide)) {
    clearFilters();
    matches = filteredGuides();
  }
  const selected = matches.find(guide => guide.id === (requestedGuide || state.guide)) ?? matches[0];
  state.guide = selected?.id ?? '';
  topicButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.topic === state.topic)));
  tagButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.tag === state.tag)));
  reset.disabled = state.topic === 'all' && !state.tag && !search.value;
  const count = matches.length + (matches.length === 1 ? ' guide' : ' guides');
  if (resultCount.textContent !== count) resultCount.textContent = count;
  resultList.innerHTML = matches.length
    ? matches.map(guide => `
        <li><a class="guide-option" href="#guide/${guide.id}" ${guide === selected ? 'aria-current="location"' : ''}>
          ${icon(guide.icon)}<span><strong>${guide.title}</strong><small>${guide.summary}</small></span>
        </a></li>`).join('')
    : '<li class="empty-results">No guides match your filters.</li>';
  renderGuide(selected);
}

function updateFilters() {
  renderBrowse();
  if (location.hash.startsWith('#guide/')) {
    const hash = state.guide ? '#guide/' + state.guide : '#browse';
    if (hash !== location.hash) history.replaceState(null, '', hash);
  }
}

topicButtons.forEach(button => button.addEventListener('click', () => {
  state.topic = button.dataset.topic;
  updateFilters();
}));
tagOptions.addEventListener('click', event => {
  const button = event.target.closest('[data-tag]');
  if (!button) return;
  state.tag = state.tag === button.dataset.tag ? '' : button.dataset.tag;
  updateFilters();
});
search.addEventListener('input', updateFilters);
reset.addEventListener('click', () => {
  clearFilters();
  updateFilters();
  search.focus();
});

function acsTable(example) {
  if (example.id === 'slope') return {
    headers: ['Jurisdiction', 'Uninsured 2015–2019 (%)', 'Uninsured 2020–2024 (%)', 'Change (pp)'],
    rows: s2701ChangeRows
  };
  const showInsured = example.id === 'stacked';
  return {
    headers: ['Jurisdiction', ...(showInsured ? ['Insured (%)'] : []), 'Uninsured (%)', '90% margin of error (pp)'],
    rows: s2701Rows.map(([place, insured, uninsured, margin]) =>
      showInsured ? [place, insured, uninsured, '±' + margin] : [place, uninsured, '±' + margin])
  };
}

function dataTable({ headers, rows }, caption, note) {
  const headingCells = headers.map(field => '<th scope="col">' + field + '</th>').join('');
  const bodyRows = rows.map(([place, ...values]) =>
    '<tr><th scope="row">' + place + '</th>' + values.map(value => '<td>' + value + '</td>').join('') + '</tr>'
  ).join('');
  return `
    <div class="table-scroll" tabindex="0" role="region" aria-label="Example data table">
      <table>
        <caption>${caption}</caption>
        <thead><tr>${headingCells}</tr></thead>
        <tbody>${bodyRows}</tbody>
      </table>
    </div>
    ${note ? '<p class="small-note">' + note + '</p>' : ''}`;
}

function renderExample(example) {
  const isTable = !example.image;
  const isCbp = example.dataset === 'cbp';
  const years = example.years ?? [2024];
  const period = years.length === 2 ? '2015–2019 and 2020–2024' : '2020–2024';
  const citation = isCbp
    ? years.join(' and ') + ' County Business Patterns'
    : period + ' ACS 5-Year Estimates, Subject Table S2701';
  const scope = isCbp
    ? 'Total for all covered sectors, legal forms, and establishment sizes (NAICS 00, LFO 001, and EMPSZES 001).'
    : 'Universe: civilian noninstitutionalized population.';
  const table = dataTable(example.table ?? acsTable(example), citation, isCbp ? '' : 'The unit pp is percentage points.');
  const output = isTable
    ? `<div class="guide-block">${table}</div>
       ${isCbp ? '<p class="small-note">U.S. Census Bureau. ' + scope + '</p>' : ''}
       <ul class="source-links" aria-label="Generated table files">
         <li><a id="table-html">Open generated HTML table</a></li>
         <li><a id="table-csv" download>Download generated table CSV</a></li>
       </ul>`
    : `<figure class="chart">
         <img id="example-image" alt="${example.alt}">
         <figcaption><strong id="chart-language"></strong> · U.S. Census Bureau, ${citation}. ${scope}</figcaption>
       </figure>
       <details><summary>View chart data as a table</summary>${table}</details>`;
  const censusLinks = years.map(year => {
    const url = isCbp ? 'https://api.census.gov/data/' + year + '/cbp.html'
      : 'https://data.census.gov/table/ACSST5Y' + year + '.S2701';
    return `<li><a href="${url}">View ${year} Census ${isCbp ? 'dataset' : 'source table'}</a></li>`;
  }).join('');
  const csvLinks = isCbp
    ? `<a href="${examplePath}data/${example.dataFile}" download>Download validated source CSV</a>`
    : years.map(year => `
        <a href="${examplePath}data/ACSST5Y${year}.S2701-Data.csv" download>Download ${year} source CSV</a>`).join('');
  const bundle = isCbp ? 'cbp-examples.zip' : 'acs-s2701-examples.zip';
  exampleOptions.innerHTML = exampleGroups.map(group => {
    const links = examples.filter(item => (item.dataset ?? 'acs') === group.id).map(item => `
      <a href="#example/${item.id}" ${example === item ? 'aria-current="location"' : ''}>${item.kind}</a>`).join('');
    return `<div role="group" aria-labelledby="example-group-${group.id}">
      <h2 id="example-group-${group.id}">${group.title}</h2><div class="switcher">${links}</div>
    </div>`;
  }).join('');
  exampleDetail.innerHTML = `
    <div class="example-grid">
      <section class="example-panel">
        <p class="example-kind">${example.kind}</p>
        <h2 id="example-title" tabindex="-1">${example.title}</h2>
        <p>${example.summary}</p>
        ${output}
        <p class="small-note">${example.note}</p>
        <ul class="source-links">
          <li><a href="#guide/${example.guide}">Open visualization guidance</a></li>
          ${censusLinks}
        </ul>
      </section>
      <section class="example-panel" aria-labelledby="source-code-heading">
        <h3 id="source-code-heading">Source code</h3>
        <div class="code-toolbar" role="group" aria-label="Programming language">
          <button class="pill-button" type="button" data-language="Python">Python</button>
          <button class="pill-button" type="button" data-language="R">R</button>
        </div>
        <pre class="code-block" tabindex="0" role="region" aria-label="Source code preview"><code id="source-code"></code></pre>
        <p class="code-status" id="code-status" role="status"></p>
        <div class="action-row">
          <button class="pill-button" type="button" id="copy-code" disabled>Copy code</button>
          <a class="pill-button" id="download-code" download>Download script</a>
          <a id="view-source">View source on GitHub</a>
        </div>
        <div class="guide-block">
          <h3>Run this example</h3>
          <p id="requirements"></p>
          <code class="command" id="run-command"></code>
          <div class="action-row">
            <a class="pill-button primary" href="examples/${bundle}" download>Download scripts and data</a>
            ${csvLinks}
            ${isCbp ? '<a href="examples/cbp-validation-summary.csv" download>Download validation summary</a>' : ''}
          </div>
        </div>
      </section>
    </div>`;
  exampleDetail.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => {
    if (button.dataset.language === state.language) return;
    state.language = button.dataset.language;
    loadCode(example);
  }));
  loadCode(example);
}

async function loadCode(example) {
  codeRequest?.abort();
  codeRequest = new AbortController();
  const { signal } = codeRequest;
  const python = state.language === 'Python';
  const file = example.file + (python ? '.py' : '.R');
  const isTable = !example.image;
  const output = examplePath + 'assets/' + (example.image ?? example.output ?? 'Table1') + (python ? '' : '_R');
  if (isTable) {
    document.querySelector('#table-html').href = output + '.html';
    document.querySelector('#table-csv').href = output + '.csv';
  } else {
    document.querySelector('#example-image').src = output + '.png';
    document.querySelector('#chart-language').textContent = state.language + ' output';
  }
  const code = document.querySelector('#source-code');
  const status = document.querySelector('#code-status');
  const copy = document.querySelector('#copy-code');
  const download = document.querySelector('#download-code');

  exampleDetail.querySelectorAll('[data-language]').forEach(button =>
    button.setAttribute('aria-pressed', String(button.dataset.language === state.language)));
  code.textContent = '';
  status.textContent = 'Loading ' + state.language + ' source…';
  copy.disabled = true;
  copy.onclick = null;
  download.href = examplePath + 'code/' + file;
  const codeSource = example.dataset === 'cbp' ? cbpSourceBase : sourceBase;
  document.querySelector('#view-source').href = codeSource + 'visualization_type/code/' + file;
  const requirements = python ? 'Install pandas' + (isTable ? '.' : ' and matplotlib.')
    : example.rPackages ? 'Install the R packages ' + example.rPackages.join(' and ') + '.' : 'Use base R.';
  document.querySelector('#requirements').textContent =
    'Unzip the bundle. ' + requirements + ' Run from the unzipped project directory.';
  document.querySelector('#run-command').textContent = (python ? 'python' : 'Rscript') + ' visualization_type/code/' + file;

  try {
    const response = await fetch(download.href, { signal });
    if (!response.ok) throw new Error('Script unavailable');
    const source = await response.text();
    if (signal.aborted) return;
    code.textContent = source;
    code.parentElement.scrollTop = 0;
    code.parentElement.scrollLeft = 0;
    status.textContent = state.language + ' source loaded.';
    copy.disabled = false;
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(source);
        if (!signal.aborted) status.textContent = 'Code copied.';
      } catch {
        if (!signal.aborted) status.textContent = 'Clipboard unavailable. Select the code or use Download script.';
      }
    };
  } catch {
    if (!signal.aborted) status.textContent = 'Code preview unavailable. Try Download script or view the source on GitHub.';
  }
}

function renderRoute(moveFocus) {
  const route = location.hash.slice(1);
  const [base, id] = route.split('/');
  const view = base === 'connections' ? 'connections'
    : base === 'examples' || base === 'example' ? 'examples'
    : 'browse';

  document.querySelectorAll('[data-view]').forEach(section => { section.hidden = section.id !== view; });
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.dataset.nav === view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  let heading = '#' + view + '-heading';
  if (view === 'browse') {
    const requestedGuide = base === 'guide' && guideById.has(id) ? id : undefined;
    renderBrowse(requestedGuide);
    if (requestedGuide) heading = '#guide-title';
    if (base === 'results') heading = '#results-heading';
  }
  if (view === 'examples') {
    if (exampleById.has(id)) state.example = id;
    renderExample(exampleById.get(state.example));
    if (base === 'example') heading = '#example-title';
  }
  if (moveFocus) document.querySelector(heading).focus();
}

window.addEventListener('hashchange', () => renderRoute(true));
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (link.getAttribute('href') === location.hash) {
    event.preventDefault();
    renderRoute(true);
  }
});
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#main').focus();
});
renderRoute(false);
