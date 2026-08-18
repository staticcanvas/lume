/**
 * Optional Lume console diagnostics using StaticCanvas Logcad.
 * @module @staticcanvas/lume/debug
 * @license MIT
 */

import logcad from '@staticcanvas/logcad';

/**
 * Attaches opt-in console diagnostics to a Lume instance.
 *
 * @param {import('./lume.js').Lume} lume - Lume instance to inspect.
 * @param {{ enabled?: boolean, label?: string, trace?: boolean }} [options] - Debug options.
 * @returns {{ enabled: boolean, setEnabled: (value: boolean) => void, dispose: () => void }} Debug controller.
 */
export function createLumeDebug(lume, options = {}) {
  if (!lume || typeof lume.show !== 'function') {
    throw new TypeError('createLumeDebug requires a Lume instance.');
  }

  const label = options.label || 'Lume';
  const trace = options.trace === true;
  const originals = new Map();
  let enabled = options.enabled !== false;
  let disposed = false;

  const write = (action, message, detail) => {
    if (!enabled || typeof logcad?.logd !== 'function') return;
    logcad.logd({
      name: `StaticCanvas/${label}`,
      color: '#07120d',
      bg: '#57e6aa',
      logname: '⊖ Lume debug',
      logcolor: '#57e6aa',
      logbg: '#07120d',
    }, action, message, detail || null, trace);
  };

  const wrap = (name, handler) => {
    const original = lume[name];
    if (typeof original !== 'function') return;
    originals.set(name, original);
    lume[name] = function debugWrapper(...args) {
      return handler.call(this, original, args);
    };
  };

  wrap('show', (original, args) => {
    const [element] = args;
    write('show', 'show()', {
      element: element?.tagName?.toLowerCase(),
      title: element?.getAttribute?.('data-lume-title') || undefined,
      direction: element?.getAttribute?.('data-lume-direction') || 'top',
    });
    return original.apply(lume, args);
  });
  wrap('hide', (original, args) => {
    write('hide', 'hide()', { active: lume.activeEl?.tagName?.toLowerCase() });
    return original.apply(lume, args);
  });
  wrap('reposition', (original, args) => {
    const result = original.apply(lume, args);
    write('position', 'reposition()', {
      direction: lume.tooltip?.className?.match(/lume-dir-\w+/)?.[0],
      x: lume.tooltip?.style?.getPropertyValue('--lume-x'),
      y: lume.tooltip?.style?.getPropertyValue('--lume-y'),
    });
    return result;
  });
  wrap('destroy', (original, args) => {
    write('destroy', 'destroy()', { message: 'listeners and tooltip node removed' });
    return original.apply(lume, args);
  });

  write('attach', 'debugging enabled', { options: lume.options });

  const setEnabled = (value) => {
    enabled = Boolean(value);
    write('state', enabled ? 'debugging enabled' : 'debugging disabled');
  };
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    for (const [name, original] of originals) lume[name] = original;
    if (enabled) write('detach', 'debugging detached');
  };

  return { get enabled() { return enabled; }, setEnabled, dispose };
}

export default createLumeDebug;
