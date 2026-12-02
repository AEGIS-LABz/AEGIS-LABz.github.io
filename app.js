import { PROJECTS } from './project-index.js';

const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const searchDialog = document.querySelector('.search-dialog');
const searchInput = document.querySelector('#project-search');
const searchResults = document.querySelector('#search-results');
const imageDialog = document.querySelector('.image-dialog');
let lastFocus = null;

function openDialog(dialog) {
  if (!dialog || typeof dialog.showModal !== 'function') return;
  lastFocus = document.activeElement;
  dialog.showModal();
}
function closeDialog(dialog) {
  if (!dialog) return;
  dialog.close();
  if (lastFocus && lastFocus.isConnected) lastFocus.focus();
}
all('[data-close-dialog]').forEach(function (button) {
  button.addEventListener('click', function () { closeDialog(button.closest('dialog')); });
});
all('dialog').forEach(function (dialog) {
  dialog.addEventListener('click', function (event) {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDialog(dialog);
  });
  dialog.addEventListener('close', function () {
    const active = document.activeElement;
    if ((active === document.body || dialog.contains(active)) && lastFocus && lastFocus.isConnected) lastFocus.focus();
  });
});

function renderSearch(query) {
  const term = query.trim().toLowerCase();
  const results = PROJECTS.filter(function (project) {
    return [project.name, project.kind, project.summary, project.stack.join(' '), project.category].join(' ').toLowerCase().includes(term);
  });
  searchResults.replaceChildren();
  if (!results.length) {
    const empty = document.createElement('p');
    empty.className = 'search-empty';
    empty.textContent = 'No matching project. Try a technology, a problem, or clear the search to see all four.';
    searchResults.append(empty);
    return;
  }
  const list = document.createElement('ul');
  list.className = 'search-results-list';
  results.forEach(function (project) {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = '/projects/' + project.slug + '/';
    const name = document.createElement('strong');
    name.textContent = project.name;
    const kind = document.createElement('span');
    kind.textContent = project.kind + ' · ' + project.stack.slice(0, 3).join(' / ');
    link.append(name, kind);
    li.append(link);
    list.append(li);
  });
  searchResults.append(list);
}
if (searchDialog && typeof searchDialog.showModal === 'function') {
  all('[data-search-open]').forEach(function (button) {
    button.hidden = false;
    button.addEventListener('click', function () {
      renderSearch('');
      searchInput.value = '';
      openDialog(searchDialog);
      searchInput.focus();
    });
  });
  searchInput.addEventListener('input', function () { renderSearch(searchInput.value); });
  searchInput.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeDialog(searchDialog);
    }
  });
  document.addEventListener('keydown', function (event) {
    const editing = event.target instanceof HTMLElement && (event.target.matches('input,textarea,select') || event.target.isContentEditable);
    if (!editing && !document.querySelector('dialog[open]') && (event.key === '/' || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k'))) {
      event.preventDefault();
      document.querySelector('[data-search-open]').click();
    }
  });
}
all('[data-lightbox]').forEach(function (link) {
  link.addEventListener('click', function (event) {
    if (!imageDialog || typeof imageDialog.showModal !== 'function' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const img = imageDialog.querySelector('img');
    img.src = link.href;
    img.alt = link.querySelector('img').alt;
    imageDialog.querySelector('p').textContent = link.dataset.caption || '';
    openDialog(imageDialog);
  });
});
all('img').forEach(function (img) {
  function failed() {
    const host = img.closest('.media,.project-visual');
    if (host) host.classList.add('media-failed');
  }
  img.addEventListener('error', failed);
  if (img.complete && !img.naturalWidth && img.getAttribute('src')) failed();
});

all('.project-filters').forEach(function (group) { group.hidden = false; });
all('[data-filter]').forEach(function (button) {
  button.addEventListener('click', function () {
    const filter = button.dataset.filter;
    all('[data-filter]').forEach(function (item) { item.setAttribute('aria-pressed', String(item === button)); });
    let count = 0;
    all('.project-card').forEach(function (card) {
      const show = filter === 'all' || card.dataset.category.split(' ').includes(filter);
      card.hidden = !show;
      if (show) count += 1;
    });
    const status = document.querySelector('.filter-status');
    if (status) status.textContent = 'Showing ' + count + ' project' + (count === 1 ? '.' : 's.');
  });
});

all('.architecture-tabs').forEach(function (tablist) {
  tablist.hidden = false;
  const tabs = all('[role=tab]', tablist);
  function activate(tab, focus) {
    tabs.forEach(function (item) {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(item.getAttribute('aria-controls'));
      if (panel) {
        panel.hidden = !selected;
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', item.id);
      }
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { activate(tab, false); });
    tab.addEventListener('keydown', function (event) {
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      activate(tabs[next], true);
    });
  });
  activate(tabs[0], false);
});

const copy = document.querySelector('#copy-handle');
if (copy) {
  copy.hidden = false;
  copy.addEventListener('click', async function () {
    const feedback = document.querySelector('#copy-status');
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText('AEGIS-LABz');
      copy.textContent = 'Handle copied';
      feedback.textContent = 'AEGIS-LABz copied to your clipboard.';
    } catch {
      copy.textContent = 'Copy GitHub handle';
      feedback.textContent = 'Copy manually: AEGIS-LABz. Your browser did not allow clipboard access.';
    }
  });
}
all('[data-print]').forEach(function (button) {
  button.hidden = false;
  button.addEventListener('click', function () { window.print(); });
});
all('.mobile-menu a').forEach(function (link) {
  link.addEventListener('click', function () { link.closest('details').open = false; });
});

const repoStatus = document.querySelector('#repo-status');
const refresh = document.querySelector('#refresh-repos');
if (repoStatus && refresh) {
  let running = false;
  async function updateRepos() {
    if (running) return;
    running = true;
    refresh.disabled = true;
    refresh.textContent = 'Refreshing…';
    repoStatus.textContent = 'Loading public repository activity…';
    const controller = new AbortController();
    const timer = setTimeout(function () { controller.abort(); }, 8000);
    try {
      const response = await fetch('https://api.github.com/users/AEGIS-LABz/repos?per_page=100&sort=updated&type=owner', { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } });
      if (!response.ok) throw new Error('GitHub is unavailable');
      const repos = await response.json();
      if (!Array.isArray(repos)) throw new Error('Unexpected response');
      let updated = 0;
      all('[data-repo]').forEach(function (row) {
        const repo = repos.find(function (entry) { return entry.full_name && entry.full_name.toLowerCase() === ('AEGIS-LABz/' + row.dataset.repo).toLowerCase(); });
        if (!repo || typeof repo.pushed_at !== 'string') return;
        const date = new Date(repo.pushed_at);
        if (!Number.isFinite(date.getTime())) return;
        const time = row.querySelector('time');
        time.dateTime = repo.pushed_at;
        time.textContent = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
        const language = row.querySelector('.repo-language');
        if (typeof repo.language === 'string') language.textContent = repo.language;
        updated += 1;
      });
      repoStatus.textContent = updated === PROJECTS.length ? 'Updated from GitHub just now' : 'Some live data unavailable. Remaining entries use the snapshot.';
      refresh.textContent = 'Refresh activity';
    } catch {
      repoStatus.textContent = 'Live activity unavailable. Showing the repository snapshot.';
      refresh.textContent = 'Retry activity';
    } finally {
      clearTimeout(timer);
      refresh.disabled = false;
      running = false;
    }
  }
  refresh.hidden = false;
  refresh.addEventListener('click', updateRepos);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      if (entries.some(function (entry) { return entry.isIntersecting; })) {
        observer.disconnect();
        updateRepos();
      }
    }, { rootMargin: '150px' });
    observer.observe(document.querySelector('.activity-section'));
  } else updateRepos();
}
