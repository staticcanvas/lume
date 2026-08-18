const root = document.documentElement;
const storedTheme = localStorage.getItem('lume-docs-theme');
if (storedTheme) root.dataset.theme = storedTheme;

const copy = async (value, button) => {
  try { await navigator.clipboard.writeText(value); } catch { return; }
  const original = button.textContent;
  button.textContent = 'Copied';
  window.setTimeout(() => { button.textContent = original; }, 1200);
};

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', () => copy(button.dataset.copy, button));
});

document.querySelectorAll('pre').forEach((pre) => {
  if (pre.querySelector('.copy-button')) return;
  const button = document.createElement('button');
  button.className = 'copy-button';
  button.type = 'button';
  button.textContent = 'Copy';
  button.addEventListener('click', () => copy(pre.querySelector('code')?.textContent || '', button));
  pre.classList.add('copy-wrap');
  pre.append(button);
});

document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('lume-docs-theme', root.dataset.theme);
});

const menuButton = document.querySelector('[data-menu-toggle]');
const sidebar = document.querySelector('[data-sidebar]');
menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  sidebar?.setAttribute('aria-hidden', String(expanded));
});

const searchInput = document.querySelector('#site-search');
const searchResults = document.querySelector('#search-results');
let searchIndex;
const showResults = (items) => {
  searchResults.replaceChildren(...items.slice(0, 6).map((item) => {
    const link = document.createElement('a');
    link.href = item.url;
    link.setAttribute('role', 'option');
    link.innerHTML = `${item.title}<small>${item.description || 'Documentation reference'}</small>`;
    return link;
  }));
  searchResults.hidden = items.length === 0;
};
searchInput?.addEventListener('input', async () => {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) { searchResults.hidden = true; return; }
  searchIndex ||= (await fetch(document.body.dataset.searchIndex).then((response) => response.json())).items;
  showResults(searchIndex.filter((item) => `${item.title} ${item.description} ${item.content}`.toLowerCase().includes(query)));
});
document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchInput?.focus();
    searchInput?.select();
  }
  if (event.key === 'Escape' && searchInput) { searchInput.value = ''; searchResults.hidden = true; searchInput.blur(); }
});
document.addEventListener('click', (event) => {
  if (searchResults && !searchResults.parentElement.contains(event.target)) searchResults.hidden = true;
});

if (document.querySelector('[data-lume]')) {
  import(document.body.dataset.runtimeSrc).then(({ Lume }) => {
    window.lumeInstance = new Lume({ smart: true, offset: 12 });
    const demo = document.querySelector('[data-demo-runtime]');
    if (!demo) return;
    let counter = 1;
    const shelf = document.querySelector('[data-dynamic-shelf]');
    document.querySelector('[data-add-node]')?.addEventListener('click', () => {
      const tag = document.createElement('span');
      tag.className = 'dynamic-tag';
      tag.dataset.lume = `Dynamically registered node #${counter} without manual binding.`;
      tag.dataset.lumeTitle = `Dynamic element #${counter}`;
      tag.textContent = `Dynamic #${counter}`;
      shelf?.append(tag); counter += 1;
    });
    document.querySelector('[data-clear-nodes]')?.addEventListener('click', () => { if (shelf) shelf.replaceChildren(); });
  }).catch((error) => console.error('Lume runtime failed to load.', error));
}

const themeLab = document.querySelector('[data-theme-lab]');
if (themeLab) {
  const controls = {
    theme: themeLab.querySelector('[data-lab-theme]'),
    direction: themeLab.querySelector('[data-lab-direction]'),
    motion: themeLab.querySelector('[data-lab-motion]'),
    offset: themeLab.querySelector('[data-lab-offset]'),
    text: themeLab.querySelector('[data-lab-text]'),
    trigger: themeLab.querySelector('[data-lab-trigger]'),
    output: themeLab.querySelector('[data-lab-output]'),
  };
  const refreshPreview = () => {
    const instance = window.lumeInstance;
    if (!instance || instance.activeEl !== controls.trigger) return;
    instance.hide();
    window.requestAnimationFrame(() => instance.show(controls.trigger));
  };
  const updateLab = () => {
    controls.trigger.dataset.lumeClass = controls.theme.value;
    controls.trigger.dataset.lumeDirection = controls.direction.value;
    controls.trigger.dataset.lumeMotion = controls.motion.value;
    controls.trigger.dataset.lumeOffset = controls.offset.value;
    controls.trigger.dataset.lume = controls.text.value;
    controls.output.textContent = `.${controls.theme.value} · ${controls.direction.value} · ${controls.motion.value} · ${controls.offset.value}px`;
    const markup = themeLab.querySelector('[data-lab-markup]');
    if (markup) {
      markup.textContent = `<button data-lume="${controls.text.value}" data-lume-class="${controls.theme.value}" data-lume-direction="${controls.direction.value}" data-lume-motion="${controls.motion.value}" data-lume-offset="${controls.offset.value}">\n  Hover or focus\n</button>`;
    }
    refreshPreview();
  };
  Object.values(controls).slice(0, 5).forEach((control) => {
    control.addEventListener(control.tagName === 'SELECT' ? 'change' : 'input', updateLab);
  });
  updateLab();
}
