/**
 * Optional Lume instrumentation for development and performance checks.
 * @module @staticcanvas/lume/metrics
 * @license MIT
 */

/** @returns {number} A monotonic timestamp when available. */
const defaultNow = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

/**
 * Calculates a rounded average while avoiding division by zero.
 * @param {number} total Accumulated duration.
 * @param {number} count Number of samples.
 * @returns {number} Rounded average duration.
 */
const average = (total, count) => (count ? Number((total / count).toFixed(2)) : 0);

/**
 * Attaches lightweight counters and timing measurements to a Lume instance.
 * The returned controller is opt-in and has no effect until called.
 *
 * @param {import('./lume.js').Lume} lume - Lume instance to measure.
 * @param {{ now?: () => number }} [options] - Optional clock, useful for tests.
 * @returns {{ snapshot: () => object, reset: () => void, dispose: () => void }} Metrics controller.
 */
export function createLumeMetrics(lume, options = {}) {
  if (!lume || typeof lume.show !== 'function') {
    throw new TypeError('createLumeMetrics requires a Lume instance.');
  }

  const now = typeof options.now === 'function' ? options.now : defaultNow;
  const originals = new Map();
  const starts = new WeakMap();
  let disposed = false;
  let state;

  /** Resets all counters and starts a new measurement interval. @returns {void} */
  const reset = () => {
    state = {
      startedAt: now(),
      showRequests: 0,
      shown: 0,
      hides: 0,
      updates: 0,
      repositions: 0,
      destroys: 0,
      showTimeTotal: 0,
      showTimeMax: 0,
      repositionTimeTotal: 0,
      directionCounts: {},
      motionCounts: {},
    };
  };

  /**
   * Wraps an available Lume method while retaining its original implementation.
   * @param {string} name Method name.
   * @param {(original: Function, args: unknown[]) => unknown} handler Instrumentation callback.
   * @returns {void}
   */
  const wrap = (name, handler) => {
    const original = lume[name];
    if (typeof original !== 'function') return;
    originals.set(name, original);
    lume[name] = function metricsWrapper(...args) {
      return handler.call(this, original, args);
    };
  };

  reset();

  wrap('show', (original, args) => {
    state.showRequests += 1;
    const [element] = args;
    if (element && typeof element === 'object') starts.set(element, now());
    return original.apply(lume, args);
  });

  if (typeof lume._showNow === 'function') {
    wrap('_showNow', (original, args) => {
      const [element] = args;
      const started = element && starts.get(element);
      const result = original.apply(lume, args);
      state.shown += 1;
      if (started !== undefined) {
        const duration = Math.max(0, now() - started);
        state.showTimeTotal += duration;
        state.showTimeMax = Math.max(state.showTimeMax, duration);
        starts.delete(element);
      }
      const config =
        typeof lume._getElementConfig === 'function' ? lume._getElementConfig(element) : null;
      if (config) {
        state.directionCounts[config.direction] =
          (state.directionCounts[config.direction] || 0) + 1;
        state.motionCounts[config.motion] = (state.motionCounts[config.motion] || 0) + 1;
      }
      return result;
    });
  }

  wrap('hide', (original, args) => {
    state.hides += 1;
    return original.apply(lume, args);
  });

  wrap('update', (original, args) => {
    state.updates += 1;
    return original.apply(lume, args);
  });

  wrap('reposition', (original, args) => {
    const started = now();
    const result = original.apply(lume, args);
    state.repositions += 1;
    state.repositionTimeTotal += Math.max(0, now() - started);
    return result;
  });

  wrap('destroy', (original, args) => {
    state.destroys += 1;
    return original.apply(lume, args);
  });

  /**
   * Returns a copy of the current counters and derived timings.
   * @returns {object} Current metrics snapshot.
   */
  const snapshot = () => {
    const selector = lume.options?.selector;
    const triggerCount =
      typeof document !== 'undefined' && selector
        ? document.querySelectorAll(selector).length
        : undefined;
    return {
      ...state,
      elapsedMs: Math.max(0, now() - state.startedAt),
      averageShowMs: average(state.showTimeTotal, state.shown),
      maxShowMs: Number(state.showTimeMax.toFixed(2)),
      averageRepositionMs: average(state.repositionTimeTotal, state.repositions),
      active: Boolean(lume.activeEl),
      triggerCount,
    };
  };

  /** Restores every wrapped Lume method. @returns {void} */
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    for (const [name, original] of originals) lume[name] = original;
  };

  return { snapshot, reset, dispose };
}

export default createLumeMetrics;
