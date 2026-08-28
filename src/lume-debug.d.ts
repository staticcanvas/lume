import type { Lume } from './lume.js';

export interface LumeDebugOptions {
  /** Whether diagnostics start enabled. @default true */
  enabled?: boolean;
  /** Label prefix for emitted log entries. @default 'Lume' */
  label?: string;
  /** Include a stack trace with each log entry. @default false */
  trace?: boolean;
}

export interface LumeDebugController {
  /** Whether diagnostic output is currently enabled. */
  readonly enabled: boolean;
  /** Enables or disables diagnostic output. */
  setEnabled(value: boolean): void;
  /** Restores wrapped methods and emits a detach event. */
  dispose(): void;
}

/**
 * Attaches opt-in console diagnostics to a Lume instance using
 * StaticCanvas Logcad.
 */
export function createLumeDebug(lume: Lume, options?: LumeDebugOptions): LumeDebugController;

export default createLumeDebug;
