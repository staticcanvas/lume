/**
 * @fileoverview Lume Tooltip Engine - Lightweight, zero-dependency contextual tooltip engine.
 * @module @staticcanvas/lume
 * @license MIT
 */

export class Lume {
  /**
   * Initializes a new Lume tooltip instance.
   * @param {Object} [options={}] - Configuration options for Lume.
   * @param {string} [options.selector='[data-lume]'] - Target attribute or selector for auto-initialization.
   * @param {number} [options.offset=12] - Distance in pixels between target element and tooltip.
   * @param {boolean} [options.smart=true] - Enables auto-flip collision detection against viewport boundaries.
   * @param {string} [options.className=''] - Custom CSS class appended to tooltip element.
   * @param {HTMLElement} [options.container] - DOM element to append tooltip to (defaults to document.body).
   * @param {boolean} [options.autoInit=true] - Automatically bind matching elements and observe DOM mutations.
   */
  constructor(options = {}) {
    this.options = {
      selector: '[data-lume]',
      offset: 12,
      smart: true,
      className: '',
      container: null,
      autoInit: true,
      ...options,
    };

    /** @type {HTMLElement|null} */
    this.tooltip = null;
    /** @type {HTMLElement|null} */
    this.activeEl = null;
    /** @type {MutationObserver|null} */
    this.observer = null;
    /** @type {WeakSet<HTMLElement>} */
    this.boundElements = new WeakSet();

    this._scrollRef = () => this.reposition();

    if (this.options.autoInit && typeof document !== 'undefined') {
      this.init();
      this._initObserver();
    }
  }

  /**
   * Scans the document and attaches event listeners to matching elements.
   * @returns {void}
   */
  init() {
    if (typeof document === 'undefined') return;
    const elements = document.querySelectorAll(this.options.selector);
    elements.forEach((el) => {
      if (el instanceof HTMLElement) {
        this._bindEvents(el);
      }
    });
  }

  /**
   * Binds interaction events to a target element.
   * @param {HTMLElement} el - Element to bind.
   * @private
   */
  _bindEvents(el) {
    if (!el || this.boundElements.has(el)) return;

    el.addEventListener('mouseenter', () => this.show(el));
    el.addEventListener('mouseleave', () => this.hide());
    el.addEventListener('focus', () => this.show(el));
    el.addEventListener('blur', () => this.hide());

    this.boundElements.add(el);
  }

  /**
   * Initializes MutationObserver to monitor DOM additions and removals.
   * @private
   */
  _initObserver() {
    if (typeof MutationObserver === 'undefined' || typeof document === 'undefined') return;

    this.observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        // Handle dynamically added nodes
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          const element = /** @type {HTMLElement} */ (node);
          if (element.matches && element.matches(this.options.selector)) {
            this._bindEvents(element);
          }
          if (element.querySelectorAll) {
            element.querySelectorAll(this.options.selector).forEach((child) => {
              if (child instanceof HTMLElement) {
                this._bindEvents(child);
              }
            });
          }
        });

        // Handle dynamically removed nodes (prevent orphan / ghost tooltips)
        if (this.activeEl) {
          mutation.removedNodes.forEach((node) => {
            if (node === this.activeEl || (node.contains && node.contains(this.activeEl))) {
              this.hide();
            }
          });
        }
      }
    });

    const targetContainer = this.options.container || document.body;
    if (targetContainer) {
      this.observer.observe(targetContainer, { childList: true, subtree: true });
    }
  }

  /**
   * Creates or returns the single reusable tooltip DOM node.
   * @private
   * @returns {HTMLElement}
   */
  _create() {
    if (this.tooltip) return this.tooltip;

    const div = document.createElement('div');
    div.className = 'lume-tooltip';
    div.setAttribute('role', 'tooltip');
    div.setAttribute('aria-hidden', 'true');
    div.innerHTML =
      '<div class="lume-header"></div><div class="lume-content"></div><div class="lume-arrow"></div>';

    const container = this.options.container || document.body;
    container.appendChild(div);
    this.tooltip = div;
    return div;
  }

  /**
   * Resolves configuration for a specific trigger element.
   * @param {HTMLElement} el - Trigger element.
   * @private
   * @returns {{ title: string, content: string, direction: string, offset: number, customClass: string }}
   */
  _getElementConfig(el) {
    const title = el.getAttribute('data-lume-title') || '';
    const content = el.getAttribute('data-lume-content') || el.getAttribute('data-lume') || '';
    const direction = el.getAttribute('data-lume-direction') || 'top';
    const rawOffset = el.getAttribute('data-lume-offset');
    const offset = rawOffset !== null ? Number.parseInt(rawOffset, 10) : this.options.offset;
    const customClass = el.getAttribute('data-lume-class') || this.options.className;

    return {
      title,
      content,
      direction: ['top', 'bottom', 'left', 'right'].includes(direction) ? direction : 'top',
      offset: Number.isNaN(offset) ? this.options.offset : offset,
      customClass,
    };
  }

  /**
   * Recalculates coordinates and updates tooltip position on screen.
   * @returns {void}
   */
  reposition() {
    if (!this.activeEl || !this.tooltip) return;

    const config = this._getElementConfig(this.activeEl);
    const target = this.activeEl.getBoundingClientRect();
    const tip = this.tooltip.getBoundingClientRect();
    let dir = config.direction;
    const offset = config.offset;

    // Viewport collision flipping logic
    if (this.options.smart) {
      const spaceTop = target.top;
      const spaceBottom = window.innerHeight - target.bottom;
      const spaceLeft = target.left;
      const spaceRight = window.innerWidth - target.right;

      if (dir === 'top' && spaceTop < tip.height + offset && spaceBottom > spaceTop) {
        dir = 'bottom';
      } else if (dir === 'bottom' && spaceBottom < tip.height + offset && spaceTop > spaceBottom) {
        dir = 'top';
      } else if (dir === 'left' && spaceLeft < tip.width + offset && spaceRight > spaceLeft) {
        dir = 'right';
      } else if (dir === 'right' && spaceRight < tip.width + offset && spaceLeft > spaceRight) {
        dir = 'left';
      }
    }

    const classNames = ['lume-tooltip', 'lume-active', `lume-dir-${dir}`];
    if (config.customClass) {
      classNames.push(config.customClass);
    }
    this.tooltip.className = classNames.join(' ');

    const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    const scrollX = window.pageXOffset || document.documentElement.scrollLeft || 0;

    let top = 0;
    let left = 0;

    switch (dir) {
      case 'top':
        top = target.top + scrollY - tip.height - offset;
        left = target.left + scrollX + target.width / 2 - tip.width / 2;
        break;
      case 'bottom':
        top = target.bottom + scrollY + offset;
        left = target.left + scrollX + target.width / 2 - tip.width / 2;
        break;
      case 'left':
        top = target.top + scrollY + target.height / 2 - tip.height / 2;
        left = target.left + scrollX - tip.width - offset;
        break;
      case 'right':
        top = target.top + scrollY + target.height / 2 - tip.height / 2;
        left = target.right + scrollX + offset;
        break;
    }

    // Viewport horizontal boundary containment
    const padding = 10;
    const minLeft = padding + scrollX;
    const maxLeft = window.innerWidth + scrollX - tip.width - padding;
    left = Math.max(minLeft, Math.min(left, maxLeft));

    this.tooltip.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
  }

  /**
   * Activates and positions tooltip for a specified target element.
   * @param {HTMLElement} el - Element to show tooltip for.
   * @returns {void}
   */
  show(el) {
    if (!el || !(el instanceof HTMLElement)) return;

    if (!this.tooltip) {
      this._create();
    }

    this.activeEl = el;
    const config = this._getElementConfig(el);

    const header = this.tooltip.querySelector('.lume-header');
    const content = this.tooltip.querySelector('.lume-content');

    if (header) {
      header.textContent = config.title;
      header.style.display = config.title ? 'block' : 'none';
    }

    if (content) {
      content.innerHTML = config.content;
    }

    this.tooltip.setAttribute('aria-hidden', 'false');
    this.reposition();

    window.addEventListener('scroll', this._scrollRef, { passive: true });
    window.addEventListener('resize', this._scrollRef, { passive: true });
  }

  /**
   * Deactivates the tooltip.
   * @returns {void}
   */
  hide() {
    if (this.tooltip) {
      this.tooltip.classList.remove('lume-active');
      this.tooltip.setAttribute('aria-hidden', 'true');
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', this._scrollRef);
      window.removeEventListener('resize', this._scrollRef);
    }
    this.activeEl = null;
  }

  /**
   * Disconnects observers, event listeners, and removes the tooltip DOM node.
   * @returns {void}
   */
  destroy() {
    this.hide();
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    if (this.tooltip && this.tooltip.parentNode) {
      this.tooltip.parentNode.removeChild(this.tooltip);
      this.tooltip = null;
    }
    this.boundElements = new WeakSet();
  }
}

// Global auto-export / browser global attachment
if (typeof window !== 'undefined') {
  window.Lume = Lume;
}

export default Lume;
