export interface LumeOptions {
  /**
   * Target attribute or CSS selector for auto-initialization.
   * @default '[data-lume], [data-lume-content]'
   */
  selector?: string;
  /**
   * Distance in pixels between target element and tooltip.
   * @default 14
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
   * Visual motion preset.
   * @default 'fade'
   */
  motion?:
    'fade' | 'lift' | 'scale' | 'slide' | 'pop' | 'blur' | 'bounce' | 'swing' | 'flip' | 'none';
  /** Optional application-owned SVG URL shown before the tooltip title. */
  icon?: string;
  /** Horizontal alignment for top and bottom tooltip placement. */
  align?: 'left' | 'center' | 'right';
  /**
   * Trigger interaction model. Click mode supports mouse, touch, and keyboard activation.
   * @default 'hover'
   */
  action?: 'hover' | 'click';
  /**
   * Strength multiplier for the selected motion preset, clamped from 0 to 3.
   * @default 1
   */
  motionIntensity?: number;
  /**
   * Delay in milliseconds before showing a tooltip.
   * @default 0
   */
  showDelay?: number;
  /**
   * Delay in milliseconds before hiding a tooltip.
   * @default 0
   */
  hideDelay?: number;
  /**
   * Render trusted data-lume-content as HTML when explicitly enabled.
   * @default false
   */
  allowHTML?: boolean;
  /**
   * DOM element to append tooltip to.
   * @default document.body
   */
  container?: HTMLElement | null;
  /**
   * Element whose visible bounds constrain the tooltip.
   * @default null
   */
  boundary?: HTMLElement | null;
  /**
   * Minimum distance from the positioning boundary.
   * @default 10
   */
  padding?: number;
  /**
   * Automatically bind matching elements and observe DOM mutations.
   * @default true
   */
  autoInit?: boolean;
  /**
   * Automatically bind matching elements added after initialization.
   * @default true
   */
  observeMutations?: boolean;
}

export interface LumeElementConfig {
  title: string;
  icon: string;
  align: 'left' | 'center' | 'right';
  content: string;
  direction: 'top' | 'bottom' | 'left' | 'right';
  offset: number;
  customClass: string;
  motion:
    'fade' | 'lift' | 'scale' | 'slide' | 'pop' | 'blur' | 'bounce' | 'swing' | 'flip' | 'none';
  motionIntensity: number;
  action: 'hover' | 'click';
  smart: boolean;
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
  update(el: HTMLElement, values: Partial<LumeElementConfig>): void;
  hide(): void;
  destroy(): void;
}

export default Lume;
