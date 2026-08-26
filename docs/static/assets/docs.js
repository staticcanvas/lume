/** @fileoverview Documentation-site interactions, search, and Playground controls. */

const root = document.documentElement;
const packageVersion = document.body?.dataset.packageVersion || '0.25.0';

document.querySelectorAll('[data-download-tabs]').forEach((tabs) => {
  const tabList = tabs.querySelector('[role="tablist"]');
  const tabButtons = [...tabs.querySelectorAll('[role="tab"]')];
  const selectTab = (selected, focus = false) => {
    tabButtons.forEach((tab) => {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      if (panel) panel.hidden = !active;
    });
    if (focus) selected.focus();
  };
  tabList?.addEventListener('click', (event) => {
    const selected = event.target.closest('[role="tab"]');
    if (selected) selectTab(selected);
  });
  tabList?.addEventListener('keydown', (event) => {
    const current = tabButtons.indexOf(event.target);
    if (current < 0 || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabButtons.length - 1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + tabButtons.length) % tabButtons.length;
    selectTab(tabButtons[next], true);
  });
});
const storedTheme = localStorage.getItem('lume-docs-theme');
if (storedTheme) root.dataset.theme = storedTheme;

/** Copies a value and briefly reports success on the triggering button. @param {string} value @param {HTMLButtonElement} button @returns {Promise<void>} */
const copy = async (value, button) => {
  try { await navigator.clipboard.writeText(value); } catch { return; }
  const original = button.textContent;
  button.textContent = 'Copied';
  window.setTimeout(() => { button.textContent = original; }, 1200);
};

/** Escapes source text before syntax markup is inserted. @param {string} value @returns {string} */
const escapeCode = (value) => value.replaceAll('<', '&lt;').replaceAll('>', '&gt;');
/** Highlights generated HTML or JavaScript source. @param {string} source @returns {string} */
const highlightSource = (source) => {
  const tokens = [];
  const protect = (value, className) => {
    const index = tokens.push(`<span class="${className}">${value}</span>`) - 1;
    return `\u0000${String.fromCharCode(0xe000 + index)}\u0000`;
  };
  let output = escapeCode(source)
    .replace(/(&lt;!--[\s\S]*?--&gt;)/g, (match) => protect(match, 'syntax-comment'))
    .replace(/(&lt;\/?[a-z][\s\S]*?&gt;)/gi, (match) => protect(match, 'syntax-tag'))
    .replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/g, (match) => protect(match, 'syntax-string'))
    .replace(/\b(import|from|const|new|true|false|class|type|module)\b/g, '<span class="syntax-keyword">$1</span>')
    .replace(/\b(\d+)\b/g, '<span class="syntax-number">$1</span>');
  return output.replace(/\u0000([\ue000-\uf8ff])\u0000/g, (_, marker) => tokens[marker.charCodeAt(0) - 0xe000]);
};
/** Highlights CSS selectors, properties, comments, and values. @param {string} source @returns {string} */
const highlightCss = (source) => escapeCode(source)
  .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="syntax-comment">$1</span>')
  .replace(/([.#]?[a-z][\w-]*|--[\w-]+)(?=\s*\{)/gi, '<span class="syntax-selector">$1</span>')
  .replace(/([\w-]+)(?=\s*:)/g, '<span class="syntax-property">$1</span>')
  .replace(/(#[0-9a-f]{3,8}|\b\d+(?:\.\d+)?(?:px|rem|em|%|s)?\b)/gi, '<span class="syntax-number">$1</span>');
/** Highlights LIRL delimiters without changing the authored text. @param {string} source @returns {string} */
const highlightLirl = (source) => escapeCode(source).replace(
  /\{(\/?)([a-z][a-z0-9-]*(?::[a-z0-9-]+)*)\}/gi,
  (_, slash, token) => {
    const terminator = slash && token.toLowerCase() === 'lme' ? ' syntax-lirl-terminator' : '';
    return `<span class="syntax-lirl-brace">{${slash}</span><span class="syntax-lirl-token${terminator}">${token}</span><span class="syntax-lirl-brace">}</span>`;
  },
);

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

const tocLinks = [...document.querySelectorAll('.doc-toc a[href^="#"]')];
if (tocLinks.length) {
  const tocHeadings = tocLinks
    .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
    .filter(Boolean);
  let activeHeading;
  let scrollFrame;
  const setActiveHeading = (heading) => {
    if (!heading || heading === activeHeading) return;
    activeHeading = heading;
    tocLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${heading.id}`;
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const updateActiveHeading = () => {
    scrollFrame = undefined;
    const marker = 132;
    const current = tocHeadings.reduce((selected, heading) => (
      heading.getBoundingClientRect().top <= marker ? heading : selected
    ), tocHeadings[0]);
    setActiveHeading(current);
  };
  const scheduleTocUpdate = () => {
    if (scrollFrame === undefined) scrollFrame = window.requestAnimationFrame(updateActiveHeading);
  };
  window.addEventListener('scroll', scheduleTocUpdate, { passive: true });
  window.addEventListener('resize', scheduleTocUpdate, { passive: true });
  window.addEventListener('hashchange', scheduleTocUpdate);
  updateActiveHeading();
}

document.querySelectorAll('[data-code-tabs]').forEach((tabset) => {
  const tabs = [...tabset.querySelectorAll('[data-code-tab]')];
  const panels = [...tabset.querySelectorAll('[data-code-panel]')];
  const activate = (tab) => {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.codePanel !== tab.dataset.codeTab;
    });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const nextIndex = event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? tabs.length - 1
          : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      tabs[nextIndex].focus();
      activate(tabs[nextIndex]);
    });
  });
});

document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('lume-docs-theme', root.dataset.theme);
});

const menuButton = document.querySelector('[data-menu-toggle]');
const sidebar = document.querySelector('[data-sidebar]');
let sidebarScrollTimer;
sidebar?.addEventListener('scroll', () => {
  sidebar.classList.add('sidebar-scrolling');
  clearTimeout(sidebarScrollTimer);
  sidebarScrollTimer = setTimeout(() => sidebar.classList.remove('sidebar-scrolling'), 700);
}, { passive: true });
menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  sidebar?.setAttribute('aria-hidden', String(expanded));
});

const searchInput = document.querySelector('#site-search');
const searchResults = document.querySelector('#search-results');
let searchIndex;
let searchMatches = [];
let activeSearchIndex = -1;
/** Normalizes searchable documentation text. @param {unknown} value @returns {string} */
const normalizeSearch = (value) => String(value || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
/** Escapes regex metacharacters in a search term. @param {string} value @returns {string} */
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** Builds a safe highlighted text fragment for search results. @param {string} value @param {string[]} terms @returns {DocumentFragment} */
const highlightSearchText = (value, terms) => {
  const fragment = document.createDocumentFragment();
  const pattern = terms.filter(Boolean).map(escapeRegExp).join('|');
  if (!pattern) { fragment.append(document.createTextNode(value)); return fragment; }
  const matcher = new RegExp(`(${pattern})`, 'gi');
  value.split(matcher).forEach((part) => {
    if (part.match(matcher)) {
      const mark = document.createElement('mark');
      mark.textContent = part;
      fragment.append(mark);
    } else fragment.append(document.createTextNode(part));
  });
  return fragment;
};
/** Scores one indexed documentation item against a normalized query. @param {object} item @param {string} query @param {string[]} terms @returns {number} */
const scoreSearchItem = (item, query, terms) => {
  const title = normalizeSearch(item.title);
  const description = normalizeSearch(item.description);
  const keywords = normalizeSearch((item.keywords || []).join(' '));
  const content = normalizeSearch(item.content);
  const url = normalizeSearch(item.url);
  const haystack = `${title} ${description} ${keywords} ${content} ${url}`;
  if (!terms.every((term) => haystack.includes(term))) return 0;
  let score = 0;
  if (title === query) score += 1000;
  if (title.startsWith(query)) score += 500;
  if (title.includes(query)) score += 300;
  if (url.includes(query)) score += 150;
  terms.forEach((term) => {
    if (title.includes(term)) score += 120;
    if (keywords.includes(term)) score += 90;
    if (description.includes(term)) score += 50;
    if (content.includes(term)) score += 10;
  });
  return score;
};
/** Extracts a short context snippet around the first matching term. @param {object} item @param {string[]} terms @returns {string} */
const searchSnippet = (item, terms) => {
  const source = item.description || item.content || 'Documentation reference';
  const lower = source.toLowerCase();
  const position = terms.map((term) => lower.indexOf(term)).filter((index) => index >= 0).sort((a, b) => a - b)[0] ?? 0;
  const start = Math.max(0, position - 42);
  const end = Math.min(source.length, start + 150);
  return `${start ? '…' : ''}${source.slice(start, end)}${end < source.length ? '…' : ''}`;
};
/** Renders the current search results and updates their ARIA state. @param {object[]} items @param {string[]} terms @returns {void} */
const showResults = (items, terms) => {
  searchMatches = items.slice(0, 8);
  activeSearchIndex = -1;
  searchInput?.removeAttribute('aria-activedescendant');
  const resultNodes = searchMatches.map((item, index) => {
    const link = document.createElement('a');
    link.href = item.url;
    link.id = `search-result-${index}`;
    link.setAttribute('role', 'option');
    link.setAttribute('aria-selected', 'false');
    const title = document.createElement('strong');
    title.append(highlightSearchText(item.title, terms));
    const section = document.createElement('span');
    section.className = 'search-section';
    section.textContent = item.section ? item.section : 'Documentation';
    const snippet = document.createElement('small');
    snippet.append(highlightSearchText(searchSnippet(item, terms), terms));
    link.append(title, section, snippet);
    return link;
  });
  if (!searchMatches.length) {
    const empty = document.createElement('p');
    empty.className = 'search-empty';
    empty.textContent = 'No matching documentation. Try an API name, option, or guide topic.';
    resultNodes.push(empty);
  }
  searchResults.replaceChildren(...resultNodes);
  searchResults.hidden = false;
  searchInput?.setAttribute('aria-expanded', 'true');
};
searchInput?.addEventListener('input', async () => {
  const query = normalizeSearch(searchInput.value);
  const terms = query.split(' ').filter(Boolean);
  if (!terms.length) { searchResults.hidden = true; searchInput.setAttribute('aria-expanded', 'false'); return; }
  searchIndex ||= (await fetch(document.body.dataset.searchIndex).then((response) => response.json())).items;
  showResults(searchIndex.map((item) => ({ item, score: scoreSearchItem(item, query, terms) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item), terms);
});
searchInput?.addEventListener('keydown', (event) => {
  if (!['ArrowDown', 'ArrowUp', 'Enter'].includes(event.key) || searchResults?.hidden) return;
  if (event.key === 'Enter' && activeSearchIndex >= 0) { window.location.href = searchMatches[activeSearchIndex].url; return; }
  if (event.key === 'Enter') return;
  if (!searchMatches.length) return;
  event.preventDefault();
  activeSearchIndex = (activeSearchIndex + (event.key === 'ArrowDown' ? 1 : -1) + searchMatches.length) % searchMatches.length;
  [...searchResults.querySelectorAll('[role="option"]')].forEach((result, index) => {
    const active = index === activeSearchIndex;
    result.setAttribute('aria-selected', String(active));
    if (active) searchInput.setAttribute('aria-activedescendant', result.id);
  });
});
document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchInput?.focus();
    searchInput?.select();
  }
  if (event.key === 'Escape' && searchInput) { searchInput.value = ''; searchResults.hidden = true; searchInput.setAttribute('aria-expanded', 'false'); searchInput.removeAttribute('aria-activedescendant'); searchInput.blur(); }
});
document.addEventListener('click', (event) => {
  if (searchResults && !searchResults.parentElement.contains(event.target)) { searchResults.hidden = true; searchInput?.setAttribute('aria-expanded', 'false'); }
});

document.querySelectorAll('[data-lab-info]').forEach((button) => {
  const source = document.getElementById(button.dataset.labInfo);
  if (!source) return;

  const controlLabel = button.closest('label')?.querySelector('.control-label')?.firstChild?.textContent?.trim()
    || button.closest('.control-check')?.querySelector('label')?.textContent?.trim()
    || 'this setting';
  button.dataset.lume = source.textContent.trim();
  button.dataset.lumeTitle = 'Help';
  button.dataset.lumeAction = 'click';
  button.dataset.lumeDirection = 'right';
  button.dataset.lumeOffset = '8';
  button.dataset.lumeSmart = 'true';
  button.dataset.lumeClass = 'lume-slate';
  button.setAttribute('aria-label', `Help for ${controlLabel}`);
  button.removeAttribute('aria-expanded');
  button.removeAttribute('aria-controls');
  source.remove();
});

if (document.querySelector('[data-lume]')) {
  document.querySelectorAll('.splash-reference-matrix .matrix-trigger').forEach((trigger) => {
    trigger.dataset.lumeDirection = 'auto';
    trigger.dataset.lumePriority = 'top,left,bottom,right';
    trigger.dataset.lumeSmart = 'true';
  });
  import(document.body.dataset.runtimeSrc).then(({ Lume }) => {
    window.lumeInstance = new Lume({ smart: true, offset: 14 });
    window.dispatchEvent(new Event('lume:ready'));
    const formatDemos = [...document.querySelectorAll('[data-format-html]')];
    if (formatDemos.length) {
      formatDemos.forEach((trigger) => {
        trigger.dataset.lumeContent = trigger.dataset.formatHtmlContent || '';
      });
      window.formatHtmlInstance = new Lume({
        selector: '[data-format-html]',
        action: 'click',
        allowHTML: true,
        smart: true,
        offset: 14,
      });
    }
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
    sourceType: themeLab.querySelector('[data-lab-source-type]'),
    action: themeLab.querySelector('[data-lab-action]'),
    align: themeLab.querySelector('[data-lab-align]'),
    tier: themeLab.querySelector('[data-lab-tier]'),
    title: themeLab.querySelector('[data-lab-title]'),
    titleField: themeLab.querySelector('[data-lab-title-field]'),
    text: themeLab.querySelector('[data-lab-text]'),
    theme: themeLab.querySelector('[data-lab-theme]'),
    direction: themeLab.querySelector('[data-lab-direction]'),
    priority: themeLab.querySelector('[data-lab-priority]'),
    motion: themeLab.querySelector('[data-lab-motion]'),
    offset: themeLab.querySelector('[data-lab-offset]'),
    intensity: themeLab.querySelector('[data-lab-intensity]'),
    padding: themeLab.querySelector('[data-lab-padding]'),
    showDelay: themeLab.querySelector('[data-lab-show-delay]'),
    hideDelay: themeLab.querySelector('[data-lab-hide-delay]'),
    icon: themeLab.querySelector('[data-lab-icon]'),
    className: themeLab.querySelector('[data-lab-class]'),
    selector: themeLab.querySelector('[data-lab-selector]'),
    container: themeLab.querySelector('[data-lab-container]'),
    boundary: themeLab.querySelector('[data-lab-boundary]'),
    smart: themeLab.querySelector('[data-lab-smart]'),
    autoInit: themeLab.querySelector('[data-lab-auto-init]'),
    observeMutations: themeLab.querySelector('[data-lab-observe]'),
    metrics: themeLab.querySelector('[data-lab-metrics]'),
    debug: themeLab.querySelector('[data-lab-debug]'),
    html: themeLab.querySelector('[data-lab-html]'),
    htmlCss: themeLab.querySelector('[data-lab-html-css]'),
    htmlCssPane: themeLab.querySelector('[data-lab-html-css-pane]'),
    htmlNote: themeLab.querySelector('[data-lab-html-note]'),
    htmlHighlight: themeLab.querySelector('[data-lab-html-highlight]'),
    cssHighlight: themeLab.querySelector('[data-lab-css-highlight]'),
    contentLabel: themeLab.querySelector('[data-lab-content-label]'),
    listToolbar: themeLab.querySelector('.format-toolbar-list'),
    formatNotes: [...themeLab.querySelectorAll('[data-format-notes]')],
    contentModeButtons: [...themeLab.querySelectorAll('[data-lab-content-mode]')],
    trigger: themeLab.querySelector('[data-lab-trigger]'),
    triggers: [...themeLab.querySelectorAll('[data-lab-trigger]')],
    output: themeLab.querySelector('[data-lab-output]'),
    preview: themeLab.querySelector('.playground-preview'),
    previewStatus: themeLab.querySelector('[data-lab-preview-status]'),
    persistent: themeLab.querySelector('[data-lab-persistent]'),
    formatExample: themeLab.querySelector('[data-lab-format-example]'),
    formatExampleContainer: themeLab.querySelector('[data-lab-format-example-container]'),
    metricsOutput: themeLab.querySelector('[data-lab-metrics-output]'),
    fullscreen: themeLab.querySelector('[data-lab-fullscreen]'),
    reset: themeLab.querySelector('[data-lab-reset]'),
  };
  const defaultTextDescription = `{l}Features{/lme}
{ul}{li}{b}Motion{/lme}{/lme}{li}{b}Positioning{/lme}{/lme}{li}{b}Triggering{/lme}{/lme}{li}{b}Reusable instance nodes{/lme}{/lme}{/lme}
{l}Formatting Tokens{/lme}
{ul}{li}{b}Bold{/lme}, {i}italic{/lme}, {c}code{/lme}, {s}small{/lme}, {l}large{/lme}, and {u}underline{/lme}{/lme}{li}{mark}Highlight{/lme} and {kbd}Ctrl+K{/lme}{/lme}{li}Line breaks use {br} and lists use compact LIRL groups.{/lme}{/lme}{li}Combine inline styles with {sp-blue:b:u:i}pastel emphasis{/lme}{/lme}{/lme}
{l}LIRL{/lme}
{ul}{li}Lume Intermediate Representation Language uses a shared {c}lme{/lme} terminator for formatting groups.{/lme}{li}The toolbar writes compact list groups such as an ordered list with list items.{/lme}{li}Legacy matching closers remain supported for existing content.{/lme}{/lme}
{l}Motion{/lme}
{ul}{li}{c}fade{/lme}{/lme}{li}{c}bounce{/lme}{/lme}{li}{c}...{/lme}{/lme}{/lme}
{l}Positioning{/lme}
{ul}{li}{c}left{/lme}, {c}right{/lme}, {c}top{/lme}, and {c}bottom{/lme}{/lme}{li}Alignment: {c}center{/lme}, {c}left{/lme}, or {c}right{/lme}{/lme}{/lme}
{eyebrow}reference{/lme}{p}Every LIRL structure stays safe text.{/lme}{row}{label}status{/lme}{value}ready{/lme}{chip}AA{/lme}{/lme}{emp}Important notes, feature callouts, and useful context use the square emphasis marker.{/lme}{foot}lume · LIRL example{/lme}`;

  const defaultHtmlDescription = `<div class="user-card">
  <div class="user-card-header">
    <div class="user-avatar">SC</div>
    <div class="user-details">
      <strong class="user-name">StaticCanvas</strong>
      <span class="user-handle">@staticcanvas</span>
    </div>
    <span class="user-badge">PRO</span>
  </div>
  <p class="user-bio">Building lightweight, zero-dependency tools for modern web applications.</p>
  <div class="user-stats">
    <div class="user-stat"><span class="stat-num">12</span><span class="stat-lbl">Projects</span></div>
    <div class="user-stat"><span class="stat-num">99.9%</span><span class="stat-lbl">Uptime</span></div>
    <div class="user-stat"><span class="stat-num">Active</span><span class="stat-lbl">Status</span></div>
  </div>
</div>`;

  const defaultHtmlCss = `.user-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 220px;
  padding: 12px;
  font-family: inherit;
}
.user-card-header {
  display: flex;
  align-items: center;
  gap: 10px;
}
.user-avatar {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--accent, #57e6aa);
  color: #06150e;
  font-weight: 700;
  font-size: 11px;
}
.user-details {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}
.user-name {
  font-size: 13px;
  color: var(--lume-text, inherit);
}
.user-handle {
  font-size: 11px;
  color: var(--muted, #8a99aa);
}
.user-badge {
  margin-left: auto;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--accent-soft, rgba(87, 230, 170, 0.12));
  border: 1px solid var(--accent, #57e6aa);
  color: var(--accent, #57e6aa);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.05em;
}
.user-bio {
  margin: 0;
  font-size: 11.5px;
  line-height: 1.45;
  color: var(--muted, #8a99aa);
}
.user-stats {
  display: flex;
  justify-content: space-between;
  padding-top: 8px;
  border-top: 1px solid var(--line, rgba(255, 255, 255, 0.1));
}
.user-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.stat-num {
  font-size: 12px;
  font-weight: 700;
  color: var(--lume-text, inherit);
}
.stat-lbl {
  font-size: 9px;
  text-transform: uppercase;
  color: var(--faint, #566575);
}`;

  let savedTextContent = defaultTextDescription;
  let savedHtmlContent = defaultHtmlDescription;
  let currentHtmlMode = controls.html.checked;

  if (controls.text.value === 'The selected configuration is applied to this tooltip.') {
    controls.text.value = currentHtmlMode ? defaultHtmlDescription : defaultTextDescription;
    controls.text.defaultValue = defaultTextDescription;
  }
  if (!controls.htmlCss.value.trim() || controls.htmlCss.value.includes('.lume-tooltip strong')) {
    controls.htmlCss.value = defaultHtmlCss;
    controls.htmlCss.defaultValue = defaultHtmlCss;
  }
  const inputControls = [controls.sourceType, controls.action, controls.align, controls.tier, controls.title, controls.text, controls.htmlCss, controls.theme, controls.direction, controls.priority, controls.motion, controls.offset, controls.intensity, controls.padding, controls.showDelay, controls.hideDelay, controls.icon, controls.className, controls.selector, controls.container, controls.boundary, controls.smart, controls.autoInit, controls.observeMutations, controls.metrics, controls.debug, controls.html];
  let metricsController;
  let debugController;
  let metricsModulePromise;
  let debugModulePromise;
  let metricsTimer;
  let persistentPreview = false;
  let persistentTimer;
  const sourceCode = themeLab.querySelector('[data-lab-source]');

  const setContentMode = (htmlMode) => {
    if (currentHtmlMode === htmlMode) return;
    if (currentHtmlMode) {
      savedHtmlContent = controls.text.value;
    } else {
      savedTextContent = controls.text.value;
    }
    currentHtmlMode = htmlMode;
    controls.html.checked = htmlMode;
    controls.text.value = htmlMode ? savedHtmlContent : savedTextContent;
  };

  const syncContentMode = () => {
    const htmlMode = controls.html.checked;
    if (htmlMode !== currentHtmlMode) {
      setContentMode(htmlMode);
    }
    themeLab.classList.toggle('html-mode', htmlMode);
    controls.contentModeButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.labContentMode === (htmlMode ? 'html' : 'text'))));
    if (controls.htmlCssPane) controls.htmlCssPane.hidden = !htmlMode;
    if (controls.htmlNote) controls.htmlNote.hidden = !htmlMode;
    if (controls.contentLabel) controls.contentLabel.textContent = htmlMode ? 'HTML content' : 'Text content';
    controls.formatNotes.forEach((note) => { note.hidden = htmlMode; });
    if (controls.titleField) controls.titleField.hidden = htmlMode;
    if (controls.title) controls.title.disabled = htmlMode;
  };
  controls.contentModeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      setContentMode(button.dataset.labContentMode === 'html');
      updateLab();
    });
  });
  controls.text.addEventListener('input', () => {
    if (controls.html.checked) {
      savedHtmlContent = controls.text.value;
    } else {
      savedTextContent = controls.text.value;
    }
  });
  themeLab.querySelectorAll('[data-syntax-editor] textarea').forEach((textarea) => {
    textarea.addEventListener('scroll', () => {
      const preview = textarea.parentElement.querySelector('pre');
      if (preview) { preview.scrollTop = textarea.scrollTop; preview.scrollLeft = textarea.scrollLeft; }
    });
  });
  let formatTarget = controls.text;
  const rememberFormatTarget = (event) => { formatTarget = event.currentTarget; };
  [controls.title, controls.text].forEach((textarea) => {
    textarea.addEventListener('focus', rememberFormatTarget);
    textarea.addEventListener('select', rememberFormatTarget);
  });
  themeLab.querySelectorAll('[data-format-wrap]').forEach((button) => {
    button.addEventListener('mousedown', (event) => event.preventDefault());
    button.addEventListener('click', () => {
      const target = formatTarget || controls.text;
      const token = button.dataset.formatWrap;
      const start = target.selectionStart ?? target.value.length;
      const end = target.selectionEnd ?? start;
      if (token === 'br') {
        target.setRangeText('{br}', start, end, 'end');
        target.focus();
        target.dispatchEvent(new Event('input', { bubbles: true }));
        return;
      }
      const closeToken = button.dataset.formatClose || 'lme';
      const opening = `{${token}}`;
      const closing = `{/${closeToken}}`;
      const selected = target.value.slice(start, end);
      target.setRangeText(`${opening}${selected}${closing}`, start, end, 'select');
      target.focus();
      target.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });
  const refreshPreview = () => {
    const instance = window.lumeInstance;
    if (!instance) return;
    if (persistentPreview) {
      instance.hide();
      window.setTimeout(() => instance.show(controls.trigger), 0);
      return;
    }
    if (instance.activeEl !== controls.trigger) return;
    const hideDelay = Math.max(0, Number(controls.hideDelay.value) || 0);
    instance.hide();
    window.setTimeout(() => instance.show(controls.trigger), hideDelay + 1);
  };
  const syncPersistentPreview = () => {
    const instance = window.lumeInstance;
    if (controls.persistent) {
      controls.persistent.setAttribute('aria-pressed', String(persistentPreview));
      controls.persistent.textContent = persistentPreview ? 'Hide tooltip' : 'Show tooltip';
    }
    if (!instance) return;
    if (persistentPreview) {
      instance.show(controls.trigger);
      persistentTimer ||= window.setInterval(() => {
        if (persistentPreview && instance.activeEl !== controls.trigger) instance.show(controls.trigger);
      }, 250);
    } else {
      instance.hide();
      if (persistentTimer) window.clearInterval(persistentTimer);
      persistentTimer = undefined;
    }
  };
  const resetLab = () => {
    savedTextContent = defaultTextDescription;
    savedHtmlContent = defaultHtmlDescription;
    currentHtmlMode = false;
    inputControls.forEach((control) => {
      if (control.type === 'checkbox') control.checked = control.defaultChecked;
      else control.value = control.defaultValue;
    });
    controls.text.value = defaultTextDescription;
    controls.htmlCss.value = defaultHtmlCss;
    updateLab();
  };
  const updateFullscreenButton = () => {
    const active = document.fullscreenElement === themeLab;
    if (!controls.fullscreen) return;
    controls.fullscreen.textContent = active ? 'Exit fullscreen' : 'Fullscreen';
    controls.fullscreen.setAttribute('aria-pressed', String(active));
  };
  const renderMetrics = () => {
    if (!metricsController || !controls.metrics.checked) {
      if (controls.metricsOutput) controls.metricsOutput.hidden = true;
      return;
    }
    controls.metricsOutput.hidden = false;
    controls.metricsOutput.textContent = JSON.stringify(metricsController.snapshot(), null, 2);
  };
  const syncOptionalTools = async () => {
    const instance = window.lumeInstance;
    if (!instance) return;
    if (controls.metrics.checked && !metricsController) {
      metricsModulePromise ||= import(document.body.dataset.metricsSrc);
      try {
        const { createLumeMetrics } = await metricsModulePromise;
        if (controls.metrics.checked && instance === window.lumeInstance) {
          metricsController = createLumeMetrics(instance);
          metricsTimer ||= window.setInterval(renderMetrics, 500);
          renderMetrics();
        }
      } catch (error) {
        console.error('Lume metrics failed to load.', error);
      }
    } else if (!controls.metrics.checked && metricsController) {
      metricsController.dispose();
      metricsController = undefined;
      if (metricsTimer) window.clearInterval(metricsTimer);
      metricsTimer = undefined;
      renderMetrics();
    }
    if (controls.debug.checked && !debugController) {
      debugModulePromise ||= import(document.body.dataset.debugSrc);
      try {
        const { createLumeDebug } = await debugModulePromise;
        if (controls.debug.checked && instance === window.lumeInstance) debugController = createLumeDebug(instance, { label: 'Playground', trace: true });
      } catch (error) {
        console.error('Lume debug failed to load.', error);
      }
    } else if (!controls.debug.checked && debugController) {
      debugController.dispose();
      debugController = undefined;
    }
  };
  const updateLab = () => {
    syncContentMode();
    const htmlMode = controls.html.checked;
    controls.preview?.classList.toggle('preview-html-mode', htmlMode);
    if (controls.previewStatus) controls.previewStatus.textContent = htmlMode ? 'Lume instance · HTML · allowHTML' : 'Lume instance · text';
    if (controls.htmlHighlight) controls.htmlHighlight.innerHTML = htmlMode
      ? highlightSource(controls.text.value)
      : highlightLirl(controls.text.value);
    if (controls.cssHighlight) controls.cssHighlight.innerHTML = highlightCss(controls.htmlCss?.value || '');
    if (controls.formatExample) {
      if (htmlMode) controls.formatExample.innerHTML = controls.text.value;
      else if (window.lumeInstance?._parseContent) controls.formatExample.replaceChildren(window.lumeInstance._parseContent(controls.text.value));
      else controls.formatExample.textContent = controls.text.value;
    }
    const contentGrid = themeLab.querySelector('.content-editor-grid');
    const formatToolbar = themeLab.querySelector('.format-toolbar:not(.format-toolbar-list)');
    if (formatToolbar && controls.listToolbar) formatToolbar.after(controls.listToolbar);
    if (controls.listToolbar && controls.formatNotes.length) controls.listToolbar.after(...controls.formatNotes);
    if (contentGrid && controls.formatExampleContainer) {
      contentGrid.after(controls.formatExampleContainer);
    }
    let htmlStyle = themeLab.querySelector('[data-lab-html-style]');
    if (!htmlStyle) { htmlStyle = document.createElement('style'); htmlStyle.dataset.labHtmlStyle = ''; themeLab.append(htmlStyle); }
    htmlStyle.textContent = htmlMode ? `.lume-playground-html { padding: 0; }\n${controls.htmlCss.value}` : '';
    const instance = window.lumeInstance;
    controls.triggers.forEach((trigger) => {
      if (htmlMode) delete trigger.dataset.lumeTitle;
      else trigger.dataset.lumeTitle = controls.title.value;
      if (controls.html.checked) {
        trigger.dataset.lumeContent = controls.text.value;
        delete trigger.dataset.lume;
      } else {
        trigger.dataset.lume = controls.text.value;
        delete trigger.dataset.lumeContent;
      }
      trigger.dataset.lumeDirection = controls.direction.value;
      trigger.dataset.lumePriority = controls.priority.value.trim();
      trigger.dataset.lumeTier = controls.tier.value;
      trigger.dataset.lumeAlign = controls.align.value;
      trigger.dataset.lumeMotion = controls.motion.value;
      trigger.dataset.lumeOffset = controls.offset.value;
      trigger.dataset.lumeIntensity = controls.intensity.value;
      trigger.dataset.lumeAction = controls.action.value;
      trigger.dataset.lumeClass = `${controls.theme.value}${controls.className.value.trim() ? ` ${controls.className.value.trim()}` : ''}${htmlMode ? ' lume-playground-html' : ''}`;
      if (controls.icon.value.trim()) trigger.dataset.lumeIcon = controls.icon.value.trim();
      else delete trigger.dataset.lumeIcon;
    });
    if (instance) {
      instance.options.smart = controls.smart.checked;
      const selector = controls.selector.value.trim() || '[data-lume], [data-lume-content]';
      try {
        document.querySelector(selector);
        instance.options.selector = selector;
      } catch {
        instance.options.selector = '[data-lume], [data-lume-content]';
      }
      instance.options.className = controls.className.value.trim();
      instance.options.tier = controls.tier.value;
      instance.options.icon = controls.icon.value.trim();
      instance.options.align = controls.align.value;
      instance.options.autoInit = controls.autoInit.checked;
      instance.options.observeMutations = controls.observeMutations.checked;
      instance.options.padding = Number(controls.padding.value) || 0;
      instance.options.showDelay = Number(controls.showDelay.value) || 0;
      instance.options.hideDelay = Number(controls.hideDelay.value) || 0;
      instance.options.motionIntensity = Number(controls.intensity.value) || 0;
      instance.options.allowHTML = controls.html.checked;
      const container = controls.container.value === 'preview' ? themeLab.querySelector('.playground-preview') : null;
      const boundary = controls.boundary.value === 'preview' ? themeLab.querySelector('.playground-preview') : null;
      instance.options.container = container;
      instance.options.boundary = boundary;
      if (controls.autoInit.checked) instance.init();
      if (controls.observeMutations.checked && !instance.observer) instance._initObserver();
      if (!controls.observeMutations.checked && instance.observer) {
        instance.observer.disconnect();
        instance.observer = null;
      }
      if (instance.tooltip) (container || document.body).append(instance.tooltip);
    }
    controls.output.textContent = `.${controls.theme.value} · ${controls.tier.value} · ${controls.direction.value}/${controls.align.value} · ${controls.priority.value.trim()} · ${controls.motion.value} · ${controls.action.value} · ${controls.offset.value}px · intensity ${controls.intensity.value}`;
    if (sourceCode) {
  const attributeName = controls.html.checked ? 'data-lume-content' : 'data-lume';
      const attributeValue = controls.text.value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
      const titleValue = controls.title.value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
      const escapedIcon = controls.icon.value.trim().replaceAll('&', '&amp;').replaceAll('"', '&quot;');
      const trigger = `<button\n  ${attributeName}="${attributeValue}"\n${htmlMode ? '' : `  data-lume-title="${titleValue}"\n`}  data-lume-action="${controls.action.value}"\n  data-lume-align="${controls.align.value}"\n  data-lume-tier="${controls.tier.value}"\n  data-lume-class="${controls.theme.value}${controls.className.value.trim() ? ` ${controls.className.value.trim()}` : ''}${htmlMode ? ' lume-playground-html' : ''}"\n  data-lume-direction="${controls.direction.value}"\n  data-lume-priority="${controls.priority.value.trim()}"\n  data-lume-motion="${controls.motion.value}"\n  data-lume-offset="${controls.offset.value}"\n  data-lume-intensity="${controls.intensity.value}"\n${escapedIcon ? `  data-lume-icon="${escapedIcon}"\n` : ''}>\n  ${controls.action.value === 'click' ? 'Click or tap' : 'Hover or focus'}\n</button>`;
      const containerCode = controls.container.value === 'preview' ? "document.querySelector('.playground-preview')" : 'document.body';
      const boundaryCode = controls.boundary.value === 'preview' ? "document.querySelector('.playground-preview')" : 'null';
      const options = `  selector: '${controls.selector.value.trim() || '[data-lume], [data-lume-content]'}',\n  offset: ${Number(controls.offset.value) || 0},\n  smart: ${controls.smart.checked},\n  className: '${controls.className.value.trim()}',\n  motion: '${controls.motion.value}',\n  priority: '${controls.priority.value.trim()}',\n  icon: '${controls.icon.value.trim()}',\n  align: '${controls.align.value}',\n  action: '${controls.action.value}',\n  motionIntensity: ${Number(controls.intensity.value) || 0},\n  showDelay: ${Number(controls.showDelay.value) || 0},\n  hideDelay: ${Number(controls.hideDelay.value) || 0},\n  allowHTML: ${controls.html.checked},\n  container: ${containerCode},\n  boundary: ${boundaryCode},\n  padding: ${Number(controls.padding.value) || 0},\n  autoInit: ${controls.autoInit.checked},\n  observeMutations: ${controls.observeMutations.checked},`;
      const htmlStyles = controls.html.checked && controls.htmlCss.value.trim() ? `<style>\n${controls.htmlCss.value}\n</style>\n` : '';
      const sources = {
        browser: `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@staticcanvas/lume@${packageVersion}/src/lume.css">\n${htmlStyles}${trigger}\n<script src="https://cdn.jsdelivr.net/npm/@staticcanvas/lume@${packageVersion}/dist/lume.js"></script>\n<script>\n  new Lume({\n${options}\n  });\n</script>`,
        esm: `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@staticcanvas/lume@${packageVersion}/src/lume.css">\n${htmlStyles}${trigger}\n<script type="module">\n  import Lume from 'https://cdn.jsdelivr.net/npm/@staticcanvas/lume@${packageVersion}/dist/lume.mjs';\n  new Lume({\n${options}\n  });\n</script>`,
        npm: `npm install @staticcanvas/lume\n\nimport Lume from '@staticcanvas/lume';\nimport '@staticcanvas/lume/css';\n\n${htmlStyles}${trigger}\n\nnew Lume({\n${options}\n});`,
        jsr: `import { Lume } from 'jsr:@staticcanvas/lume';\nimport 'jsr:@staticcanvas/lume/css';\n\n${htmlStyles}${trigger}\n\nnew Lume({\n${options}\n});`,
      };
      const source = sources[controls.sourceType.value] || sources.browser;
      sourceCode.className = controls.sourceType.value === 'npm' || controls.sourceType.value === 'jsr' ? 'language-javascript' : 'language-html';
      sourceCode.textContent = source;
      sourceCode.innerHTML = highlightSource(source);
    }
    void syncOptionalTools();
    refreshPreview();
    if (persistentPreview) syncPersistentPreview();
  };
  inputControls.forEach((control) => {
    control.addEventListener(control.tagName === 'SELECT' || control.type === 'checkbox' ? 'change' : 'input', updateLab);
  });
  controls.reset?.addEventListener('click', resetLab);
  controls.persistent?.addEventListener('click', () => {
    persistentPreview = !persistentPreview;
    syncPersistentPreview();
  });
  controls.fullscreen?.addEventListener('click', async () => {
    if (!document.fullscreenElement) await themeLab.requestFullscreen?.();
    else if (document.fullscreenElement === themeLab) await document.exitFullscreen?.();
  });
  document.addEventListener('fullscreenchange', updateFullscreenButton);
  updateFullscreenButton();
  window.addEventListener('lume:ready', updateLab, { once: true });
  updateLab();
}
