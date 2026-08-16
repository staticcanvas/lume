export interface LumeOptions {
  /**
   * Target attribute or CSS selector for auto-initialization.
   * @default '[data-lume]'
   */
  selector?: string;
  /**
   * Distance in pixels between target element and tooltip.
   * @default 12
   */
  offset?: number;
  /**
   * Enables auto-flip collision detection against viewport boundaries.
   * @default true
   */
  smart?: boolean;
  /**
   * Custom CSS class appended to tooltip element.
   * @default ''
   */
  className?: string;
  /**
   * DOM element to append tooltip to.
   * @default document.body
   */
  container?: HTMLElement | null;
  /**
   * Automatically bind matching elements and observe DOM mutations.
   * @default true
   */
  autoInit?: boolean;
}

export interface LumeElementConfig {
  title: string;
  content: string;
  direction: 'top' | 'bottom' | 'left' | 'right';
  offset: number;
  customClass: string;
}

export class Lume {
  options: Required<LumeOptions>;
  tooltip: HTMLElement | null;
  activeEl: HTMLElement | null;
  observer: MutationObserver | null;
  boundElements: WeakSet<HTMLElement>;

  constructor(options?: LumeOptions);
  init(): void;
  reposition(): void;
  show(el: HTMLElement): void;
  hide(): void;
  destroy(): void;
}

export default Lume;
