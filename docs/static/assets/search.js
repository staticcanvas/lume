/** Configures the documentation search against the index next to the published site. */
import { HawkSearch } from './vendor/hawk.mjs';

const trigger = document.querySelector('[data-search-trigger]');
const { searchBase } = trigger.dataset;

new HawkSearch({
  id: 'lume-search',
  index: `${searchBase}pagefind/`,
  pagefindOptions: { baseUrl: searchBase },
  params: { position: 'top-center', offset: { y: '82px' }, breakpoint: 720 },
  headerControls: { density: false },
  onClose: () => trigger.focus(),
  strings: {
    dialogLabel: 'Search documentation',
    inputPlaceholder: 'Search APIs, guides, and examples',
  },
  theme: {
    name: 'lume',
    apply(root) {
      root.dataset.hawkTheme = 'lume';
    },
  },
});

document
  .querySelector('#lume-search input[type="search"]')
  .setAttribute('aria-label', 'Search documentation');
