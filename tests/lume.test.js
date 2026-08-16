/**
 * @vitest-environment jsdom
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { Lume } from '../src/lume.js';

describe('Lume Tooltip Engine', () => {
  let lumeInstance = null;

  beforeEach(() => {
    document.body.innerHTML = '';
    window.pageYOffset = 0;
    window.pageXOffset = 0;
    window.innerWidth = 1024;
    window.innerHeight = 768;
  });

  afterEach(() => {
    if (lumeInstance) {
      lumeInstance.destroy();
      lumeInstance = null;
    }
    document.body.innerHTML = '';
  });

  it('should instantiate with default options', () => {
    lumeInstance = new Lume();
    expect(lumeInstance.options.selector).toBe('[data-lume]');
    expect(lumeInstance.options.offset).toBe(12);
    expect(lumeInstance.options.smart).toBe(true);
  });

  it('should instantiate with custom options', () => {
    lumeInstance = new Lume({
      selector: '.custom-tip',
      offset: 20,
      smart: false,
      className: 'my-theme',
    });
    expect(lumeInstance.options.selector).toBe('.custom-tip');
    expect(lumeInstance.options.offset).toBe(20);
    expect(lumeInstance.options.smart).toBe(false);
    expect(lumeInstance.options.className).toBe('my-theme');
  });

  it('should create tooltip DOM node on show', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Help text');
    btn.setAttribute('data-lume-title', 'Help Title');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    const tooltip = document.querySelector('.lume-tooltip');
    expect(tooltip).not.toBeNull();
    expect(tooltip.classList.contains('lume-active')).toBe(true);
    expect(tooltip.getAttribute('aria-hidden')).toBe('false');

    const header = tooltip.querySelector('.lume-header');
    const content = tooltip.querySelector('.lume-content');
    expect(header.textContent).toBe('Help Title');
    expect(content.innerHTML).toBe('Help text');
  });

  it('should hide header when no title attribute is provided', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Simple text without title');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    const header = document.querySelector('.lume-header');
    expect(header.style.display).toBe('none');
  });

  it('should hide tooltip on hide()', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Tooltip');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    const tooltip = document.querySelector('.lume-tooltip');
    expect(tooltip.classList.contains('lume-active')).toBe(true);

    lumeInstance.hide();
    expect(tooltip.classList.contains('lume-active')).toBe(false);
    expect(tooltip.getAttribute('aria-hidden')).toBe('true');
  });

  it('should support direction attributes', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Right tooltip');
    btn.setAttribute('data-lume-direction', 'right');
    document.body.appendChild(btn);

    // Mock bounding box for target and tooltip
    vi.spyOn(btn, 'getBoundingClientRect').mockReturnValue({
      top: 100,
      bottom: 140,
      left: 100,
      right: 200,
      width: 100,
      height: 40,
    });

    lumeInstance = new Lume({ smart: false });
    lumeInstance.show(btn);

    const tooltip = document.querySelector('.lume-tooltip');
    expect(tooltip.classList.contains('lume-dir-right')).toBe(true);
  });

  it('should flip top to bottom when space above is restricted', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Restricted top');
    btn.setAttribute('data-lume-direction', 'top');
    document.body.appendChild(btn);

    vi.spyOn(btn, 'getBoundingClientRect').mockReturnValue({
      top: 10,
      bottom: 50,
      left: 100,
      right: 200,
      width: 100,
      height: 40,
    });

    lumeInstance = new Lume({ smart: true, offset: 12 });
    lumeInstance.show(btn);

    const tooltip = document.querySelector('.lume-tooltip');
    // Bounding rect for tooltip mocked default in jsdom is 0 height, but with top: 10 < 0 + 12 -> flips to bottom
    expect(tooltip.classList.contains('lume-dir-bottom')).toBe(true);
  });

  it('should automatically bind newly added DOM elements via MutationObserver', async () => {
    lumeInstance = new Lume();

    const dynamicBtn = document.createElement('button');
    dynamicBtn.setAttribute('data-lume', 'Dynamic Button');
    document.body.appendChild(dynamicBtn);

    // Allow mutation observer loop tick
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(lumeInstance.boundElements.has(dynamicBtn)).toBe(true);
  });

  it('should automatically hide active tooltip when trigger element is removed from DOM', async () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Ephemeral Button');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    expect(lumeInstance.activeEl).toBe(btn);

    // Remove active element from DOM
    btn.remove();

    // Allow mutation observer loop tick
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(lumeInstance.activeEl).toBeNull();
    const tooltip = document.querySelector('.lume-tooltip');
    expect(tooltip.classList.contains('lume-active')).toBe(false);
  });

  it('should clean up on destroy()', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Test');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    lumeInstance.destroy();
    expect(document.querySelector('.lume-tooltip')).toBeNull();
    expect(lumeInstance.observer).toBeNull();
  });
});
