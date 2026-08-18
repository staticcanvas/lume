---
title: Integration lifecycle
description: Use the instance API when views, routes, or DOM nodes change at runtime.
eyebrow: Guide · Integration
---

## Dynamic nodes

Automatic initialization uses `MutationObserver`. Appending a matching element after construction is enough for Lume to bind it.

```js {title="src/main.js"}
const target = document.createElement('button');
target.dataset.lume = 'Added after initialization';
target.textContent = 'Dynamic trigger';
document.querySelector('#app').append(target);
```

## Manual lifecycle

Use `autoInit: false` when a framework controls rendering, then call `init()` after the view is present. Call `destroy()` when the view is removed.

```js {title="src/view.js"}
const lume = new Lume({ autoInit: false });
lume.init();

// Optional programmatic control.
lume.show(document.querySelector('[data-lume]'));
lume.hide();
lume.destroy();
```

`destroy()` disconnects the observer, removes scroll and resize listeners, removes the tooltip node, and resets bound element state.

## Asynchronous tooltip content

Lume does not perform network requests. Fetch data with the application’s request client, write the result to `data-lume-content`, and call `show()` when the trigger is ready.

### Fetch

```js {title="src/help-tooltip.js"}
const trigger = document.querySelector('[data-help-topic]');
const lume = new Lume();

const response = await fetch('/api/help/topic');
if (!response.ok) throw new Error(`Help request failed: ${response.status}`);

const data = await response.json();
trigger.dataset.lumeTitle = data.title;
trigger.dataset.lumeContent = data.description;
lume.show(trigger);
```

### XMLHttpRequest (AJAX)

```js {title="src/help-tooltip-xhr.js"}
const request = new XMLHttpRequest();
const trigger = document.querySelector('[data-help-topic]');
const lume = new Lume();

request.open('GET', '/api/help/topic');
request.responseType = 'json';
request.addEventListener('load', () => {
  if (request.status < 200 || request.status >= 300) return;
  trigger.dataset.lumeTitle = request.response.title;
  trigger.dataset.lumeContent = request.response.description;
  lume.show(trigger);
});
request.send();
```

### Axios

```js {title="src/help-tooltip-axios.js"}
const trigger = document.querySelector('[data-help-topic]');
const lume = new Lume();

const { data } = await axios.get('/api/help/topic');
trigger.dataset.lumeTitle = data.title;
trigger.dataset.lumeContent = data.description;
lume.show(trigger);
```

`data-lume-content` is rendered as text with optional Lume formatting tokens. Raw HTML is never parsed, so application and server content can remain in the same safe text pipeline.

If an application owns and controls the markup, `allowHTML: true` enables trusted HTML rendering. This mode does not sanitize input and must not be used for untrusted content.
