'use strict';

const $ = id => document.getElementById(id);
const pageSize = 50;
const format = new Intl.NumberFormat();
const base = new URL('./', location.href);
const panel = document.querySelector('.dataset');
const catalog = new Map();
const links = new Map();
let selected = null;
let controller;
let table = null;
let matches = null;
let page = 1;
let filterTimer;

function localUrl(path) {
  if (typeof path !== 'string' || !path.trim()) return null;
  try {
    const url = new URL(path, base);
    return url.origin === base.origin && url.protocol === base.protocol &&
      url.pathname.startsWith(base.pathname) ? url.href : null;
  } catch {
    return null;
  }
}

function sourceUrl(path) {
  try {
    const url = new URL(path);
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

async function readJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('Dataset request failed');
  return response.json();
}

function setLink(id, url) {
  const link = $(id);
  link.hidden = !url;
  if (url) link.href = url;
  else link.removeAttribute('href');
}

function say(message) {
  $('message').textContent = message;
  $('message').hidden = !message;
}

function heading(entry) {
  $('table-title').textContent = entry?.title || 'Dataset viewer';
  document.title = entry ? entry.title + ' · GTA VI Dataset Library' : 'GTA VI Dataset Library · Whiteshark';
  for (const [id, value] of [['table-group', entry?.group], ['description', entry?.description]]) {
    $(id).textContent = value || '';
    $(id).hidden = !value;
  }
  setLink('raw', localUrl(entry?.download));
  setLink('source', sourceUrl(entry?.source));
  $('dataset-links').hidden = $('raw').hidden && $('source').hidden;
  for (const [id, link] of links) {
    if (id === entry?.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

function catalogNav() {
  const groups = new Map();
  for (const entry of catalog.values()) {
    if (!groups.has(entry.group)) groups.set(entry.group, []);
    groups.get(entry.group).push(entry);
  }
  const nav = document.createDocumentFragment();
  for (const [label, entries] of groups) {
    const group = element('section', undefined, 'nav-group');
    group.append(element('h3', label));
    const list = element('ul');
    for (const entry of entries) {
      const row = element('li');
      const link = element('a');
      link.href = '#' + encodeURIComponent(entry.id);
      link.append(element('span', entry.title));
      if (Number.isSafeInteger(entry.count) && entry.count >= 0) {
        link.append(element('span', format.format(entry.count), 'nav-count'));
      }
      links.set(entry.id, link);
      row.append(link);
      list.append(row);
    }
    group.append(list);
    nav.append(group);
  }
  $('catalog').replaceChildren(nav);
}

function hashId() {
  try {
    return decodeURIComponent(location.hash.slice(1));
  } catch {
    return null;
  }
}

async function openTable() {
  const id = hashId();
  const entry = id === '' ? catalog.values().next().value : catalog.get(id);
  if (entry && entry.id === selected) return;
  controller?.abort();
  controller = new AbortController();
  const { signal } = controller;
  selected = entry?.id ?? null;
  clearTimeout(filterTimer);
  table = matches = null;
  page = 1;
  $('filter').value = '';
  $('columns').replaceChildren();
  $('rows').replaceChildren();
  $('controls').hidden = $('table-wrap').hidden = $('pager').hidden = true;
  heading(entry);
  panel.setAttribute('aria-busy', String(Boolean(entry)));
  if (!entry) {
    say('Dataset not found. Choose a table from the catalog.');
    return;
  }
  say('Loading table…');
  try {
    const data = await readJson(localUrl(entry.file), signal);
    if (signal.aborted) return;
    if (!Array.isArray(data?.columns) || !data.columns.length ||
        !data.columns.every(column => typeof column === 'string') ||
        !Array.isArray(data.rows) || !data.rows.every(row => Array.isArray(row) &&
          row.length === data.columns.length && row.every(cell => typeof cell === 'string'))) {
      throw new Error('Unexpected dataset shape');
    }
    table = data;
    const header = element('tr');
    for (const title of data.columns) {
      const column = element('th', title);
      column.scope = 'col';
      header.append(column);
    }
    $('columns').replaceChildren(header);
    $('controls').hidden = false;
    render();
  } catch {
    if (signal.aborted) return;
    say('This table could not be loaded. Choose another dataset or try again.');
    const retry = element('button', 'Retry', 'retry');
    retry.addEventListener('click', () => { selected = null; openTable(); });
    $('message').append(' ', retry);
  } finally {
    if (!signal.aborted) panel.setAttribute('aria-busy', 'false');
  }
}

function cell(value) {
  const td = element('td');
  if (value.length < 100 && !value.includes('\n')) {
    td.textContent = value;
    return td;
  }
  const more = element('details', undefined, 'cell-detail');
  const firstLine = value.split('\n', 1)[0].trim();
  const preview = firstLine.slice(0, 76);
  const title = element('summary', preview ? preview + '…' : 'Expand value');
  more.append(title, element('div', value, 'full-value'));
  td.append(more);
  return td;
}

function render() {
  if (!table) return;
  const count = matches?.length ?? table.rows.length;
  const pages = Math.max(1, Math.ceil(count / pageSize));
  page = Math.max(1, Math.min(page, pages));
  const start = (page - 1) * pageSize;
  const end = Math.min(start + pageSize, count);
  const fragment = document.createDocumentFragment();
  for (let i = start; i < end; i++) {
    const row = element('tr');
    for (const value of table.rows[matches ? matches[i] : i]) row.append(cell(value));
    fragment.append(row);
  }
  $('rows').replaceChildren(fragment);
  $('table-wrap').hidden = !count;
  $('pager').hidden = pages <= 1;
  $('range').textContent = count > 1
    ? format.format(start + 1) + '–' + format.format(end) + ' of ' + format.format(count) + ' rows'
    : count === 1 ? '1 row' : '0 rows';
  $('page').value = page;
  $('page').max = pages;
  $('page-total').textContent = 'of ' + format.format(pages);
  $('prev').disabled = page === 1;
  $('next').disabled = page === pages;
  say(count ? '' : table.rows.length ? 'No rows match this filter.' : 'This dataset contains no rows.');
}

$('filter').addEventListener('input', () => {
  clearTimeout(filterTimer);
  filterTimer = setTimeout(() => {
    if (!table) return;
    const query = $('filter').value.trim().toLowerCase();
    matches = query ? [] : null;
    if (matches) table.rows.forEach((row, i) => {
      if (row.some(value => value.toLowerCase().includes(query))) matches.push(i);
    });
    page = 1;
    render();
  }, 150);
});

$('prev').addEventListener('click', () => { page--; render(); });
$('next').addEventListener('click', () => { page++; render(); });
$('page').addEventListener('change', () => {
  if (Number.isSafeInteger($('page').valueAsNumber)) page = $('page').valueAsNumber;
  render();
});

readJson(new URL('index.json', base)).then(entries => {
  if (!Array.isArray(entries)) throw new Error('Unexpected catalog');
  for (const entry of entries) {
    if (!entry || !['id', 'title', 'group'].every(key => typeof entry[key] === 'string' && entry[key].trim()) ||
        !localUrl(entry.file) || catalog.has(entry.id)) throw new Error('Invalid catalog entry');
    catalog.set(entry.id, entry);
  }
  if (!catalog.size) throw new Error('Empty catalog');
  catalogNav();
  $('catalog-status').textContent = format.format(catalog.size) + ' reference tables';
  window.addEventListener('hashchange', openTable);
  openTable();
}).catch(() => {
  $('catalog-status').textContent = 'Catalog unavailable';
  panel.setAttribute('aria-busy', 'false');
  say('The dataset catalog could not be loaded.');
});
