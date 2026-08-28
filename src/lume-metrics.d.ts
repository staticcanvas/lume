import type { Lume } from './lume.js';

export interface LumeMetricsOptions {
  /** Optional clock, useful for tests. */
  now?: () => number;
}

export interface LumeMetricsSnapshot {
  startedAt: number;
  showRequests: number;
  shown: number;
  hides: number;
  updates: number;
  repositions: number;
  destroys: number;
  showTimeTotal: number;
  showTimeMax: number;
  repositionTimeTotal: number;
  directionCounts: Record<string, number>;
  motionCounts: Record<string, number>;
  elapsedMs: number;
  averageShowMs: number;
  maxShowMs: number;
  averageRepositionMs: number;
  active: boolean;
  triggerCount: number | undefined;
}

export interface LumeMetricsController {
  /** Returns a copy of the current counters and derived timings. */
  snapshot(): LumeMetricsSnapshot;
  /** Resets all counters and starts a new measurement interval. */
  reset(): void;
  /** Restores every wrapped Lume method. */
  dispose(): void;
}

/**
 * Attaches lightweight counters and timing measurements to a Lume instance.
 * The returned controller is opt-in and has no effect until called.
 */
export function createLumeMetrics(lume: Lume, options?: LumeMetricsOptions): LumeMetricsController;

export default createLumeMetrics;
