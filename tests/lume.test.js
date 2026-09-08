/**
 * @vitest-environment jsdom
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { Lume } from '../src/lume.js';
import { createLumeMetrics } from '../src/lume-metrics.js';

const lumeStyles = readFileSync(resolve('src/lume.css'), 'utf8');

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
    expect(lumeInstance.options.selector).toBe('[data-lume], [data-lume-content]');
    expect(lumeInstance.options.offset).toBe(14);
    expect(lumeInstance.options.smart).toBe(true);
    expect(lumeInstance.options.priority).toEqual(['top', 'bottom', 'right', 'left']);
    expect(lumeInstance.options.motion).toBe('fade');
    expect(lumeInstance.options.tier).toBe('simple');
    expect(lumeInstance.options.align).toBe('center');
    expect(lumeInstance.options.action).toBe('hover');
    expect(lumeInstance.options.motionIntensity).toBe(1);
    expect(lumeInstance.options.showDelay).toBe(0);
    expect(lumeInstance.options.hideDelay).toBe(0);
  });

  it('should expose optional performance metrics without changing the instance API', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Measured tooltip');
    document.body.appendChild(btn);
    lumeInstance = new Lume();

    let clock = 100;
    const metrics = createLumeMetrics(lumeInstance, { now: () => clock });
    lumeInstance.show(btn);
    clock = 108;
    lumeInstance.reposition();

    const snapshot = metrics.snapshot();
    expect(snapshot.showRequests).toBe(1);
    expect(snapshot.shown).toBe(1);
    expect(snapshot.repositions).toBe(2);
    expect(snapshot.triggerCount).toBe(1);
    expect(snapshot.averageShowMs).toBe(0);
    expect(snapshot.active).toBe(true);

    metrics.dispose();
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

  it('should parse formatting tokens in the optional title', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Description');
    btn.setAttribute('data-lume-title', '{b}Formatted{/b} {c}title{/c}');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    const header = document.querySelector('.lume-header');
    expect(header.querySelector('strong')?.textContent).toBe('Formatted');
    expect(header.querySelector('code')?.textContent).toBe('title');
  });

  it('should parse composite formatting tokens with the lme terminator', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', '{b:i:u}Formatted{/lme} {sp-blue:b}pastel{/lme}');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    const content = document.querySelector('.lume-content');
    expect(content.querySelector('strong em u')?.textContent).toBe('Formatted');
    expect(content.querySelector('.lume-sp-blue strong')?.textContent).toBe('pastel');
  });

  it('should parse single-style toolbar tokens with the lme terminator', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', '{b}Toolbar format{/lme}');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    const content = document.querySelector('.lume-content');
    expect(content.querySelector('strong')?.textContent).toBe('Toolbar format');
  });

  it('should render semantic LIRL layout tokens and apply the configured tier', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume-tier', 'advanced');
    btn.setAttribute(
      'data-lume',
      '{eyebrow}function{/lme}{p}Formats a date value.{/lme}{row}{label}date{/lme}{value}Date{/lme}{chip}required{/lme}{/lme}{foot}returns: string{/lme}'
    );
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    const tooltip = document.querySelector('.lume-tooltip');
    expect(tooltip.classList.contains('lume-tier-advanced')).toBe(true);
    expect(tooltip.querySelector('.lume-eyebrow')?.textContent).toBe('function');
    expect(tooltip.querySelector('.lume-paragraph')?.textContent).toBe('Formats a date value.');
    expect(tooltip.querySelector('.lume-row .lume-label')?.textContent).toBe('date');
    expect(tooltip.querySelector('.lume-row .lume-value')?.textContent).toBe('Date');
    expect(tooltip.querySelector('.lume-chip')?.textContent).toBe('required');
    expect(tooltip.querySelector('.lume-foot')?.textContent).toBe('returns: string');
  });

  it('should render the emp LIRL token as an emphasis callout', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', '{emp}Important note{/lme}');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    const emphasis = document.querySelector('.lume-emphasis');
    expect(emphasis?.textContent).toBe('Important note');
    expect(emphasis?.tagName).toBe('DIV');
  });

  it('should render compact unordered and ordered lists with LIRL and legacy closers', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', '{ul}{li}Dot{/lme}{/lme}{ol}{li}One{/li}{/ol}');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    const content = document.querySelector('.lume-content');
    expect(content.querySelector('ul li')?.textContent).toBe('Dot');
    expect(content.querySelector('ol li')?.textContent).toBe('One');
  });

  it('should preserve invalid composite tokens as text', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', '{b:unknown}literal{/lme}');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    const content = document.querySelector('.lume-content');
    expect(content.textContent).toBe('{b:unknown}literal{/lme}');
    expect(content.querySelector('strong')).toBeNull();
  });

  it('should position each tooltip before activating its motion', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Help text');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    const tooltip = lumeInstance._create();
    expect(tooltip.style.display).toBe('none');
    vi.spyOn(tooltip, 'getBoundingClientRect').mockImplementation(() => {
      expect(tooltip.classList.contains('lume-active')).toBe(false);
      expect(tooltip.classList.contains('lume-positioning')).toBe(true);
      return { top: 0, bottom: 20, left: 0, right: 80, width: 80, height: 20 };
    });

    lumeInstance.show(btn);

    expect(tooltip.style.display).toBe('flex');
    expect(tooltip.classList.contains('lume-active')).toBe(true);

    lumeInstance.hide();
    lumeInstance.show(btn);
    expect(tooltip.style.display).toBe('flex');
    expect(tooltip.classList.contains('lume-active')).toBe(true);
  });

  it('should disable entry motion for every measured render', () => {
    const first = document.createElement('button');
    const second = document.createElement('button');
    first.setAttribute('data-lume', 'First tooltip');
    second.setAttribute('data-lume', 'Second tooltip');
    document.body.append(first, second);

    lumeInstance = new Lume();
    lumeInstance.show(first);
    expect(lumeInstance.tooltip.classList.contains('lume-no-entry')).toBe(true);

    lumeInstance.hide();
    lumeInstance.show(second);
    expect(lumeInstance.tooltip.classList.contains('lume-no-entry')).toBe(true);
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

  it('should respect show and hide delays', async () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Delayed tooltip');
    document.body.appendChild(btn);

    lumeInstance = new Lume({ showDelay: 15, hideDelay: 15 });
    lumeInstance.show(btn);
    expect(lumeInstance.activeEl).toBeNull();

    await new Promise((resolve) => setTimeout(resolve, 25));
    expect(lumeInstance.activeEl).toBe(btn);

    lumeInstance.hide();
    expect(lumeInstance.activeEl).toBe(btn);
    await new Promise((resolve) => setTimeout(resolve, 25));
    expect(lumeInstance.activeEl).toBeNull();
  });

  it('should preserve a focused tooltip when the pointer leaves', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Focus tooltip');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    btn.dispatchEvent(new FocusEvent('focus'));
    btn.dispatchEvent(new MouseEvent('mouseleave'));
    expect(lumeInstance.activeEl).toBe(btn);

    btn.dispatchEvent(new FocusEvent('blur'));
    expect(lumeInstance.activeEl).toBeNull();
  });

  it('should coalesce scroll reposition requests into one animation frame', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Scroll tooltip');
    document.body.appendChild(btn);

    const frameCallbacks = [];
    const requestFrame = vi
      .spyOn(window, 'requestAnimationFrame')
      .mockImplementation((callback) => {
        frameCallbacks.push(callback);
        return frameCallbacks.length;
      });
    lumeInstance = new Lume();
    lumeInstance.show(btn);
    const reposition = vi.spyOn(lumeInstance, 'reposition');

    window.dispatchEvent(new Event('scroll'));
    window.dispatchEvent(new Event('scroll'));
    expect(requestFrame).toHaveBeenCalledTimes(1);
    expect(reposition).not.toHaveBeenCalled();

    frameCallbacks[0]();
    expect(reposition).toHaveBeenCalledTimes(1);
    requestFrame.mockRestore();
  });

  it('should capture non-bubbling scroll events from nested containers', () => {
    const scroller = document.createElement('div');
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Nested scroll tooltip');
    scroller.appendChild(btn);
    document.body.appendChild(scroller);

    const frameCallbacks = [];
    const requestFrame = vi
      .spyOn(window, 'requestAnimationFrame')
      .mockImplementation((callback) => {
        frameCallbacks.push(callback);
        return frameCallbacks.length;
      });
    lumeInstance = new Lume();
    lumeInstance.show(btn);
    const reposition = vi.spyOn(lumeInstance, 'reposition');

    scroller.dispatchEvent(new Event('scroll', { bubbles: false }));
    scroller.dispatchEvent(new Event('scroll', { bubbles: false }));

    expect(requestFrame).toHaveBeenCalledTimes(1);
    frameCallbacks[0]();
    expect(reposition).toHaveBeenCalledTimes(1);
    requestFrame.mockRestore();
  });

  it('should remove the capturing scroll listener and cancel a pending frame on hide', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Scroll cleanup tooltip');
    document.body.appendChild(btn);

    const removeListener = vi.spyOn(window, 'removeEventListener');
    const requestFrame = vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(42);
    const cancelFrame = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
    lumeInstance = new Lume();
    lumeInstance.show(btn);
    window.dispatchEvent(new Event('scroll'));

    lumeInstance.hide();

    expect(removeListener).toHaveBeenCalledWith('scroll', lumeInstance._scrollRef, {
      capture: true,
    });
    expect(cancelFrame).toHaveBeenCalledWith(42);
    expect(lumeInstance._repositionFrame).toBeNull();
    removeListener.mockRestore();
    requestFrame.mockRestore();
    cancelFrame.mockRestore();
  });

  it('should keep Popover API tooltips fixed without theme overrides', () => {
    expect(lumeStyles).toMatch(
      /\.lume-tooltip:popover-open,\s*\.lume-tooltip\[popover\]\s*\{[^}]*position:\s*fixed;/,
    );

    const themeRule = lumeStyles.match(/\.lume-tooltip\[class\*='lume-'\]\s*\{([^}]*)\}/);
    expect(themeRule).not.toBeNull();
    expect(themeRule[1]).not.toMatch(/position\s*:/);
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

  it('should use a priority fallback when the preferred side cannot contain the tooltip', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Fallback tooltip');
    btn.setAttribute('data-lume-direction', 'top');
    btn.setAttribute('data-lume-priority', 'bottom,left,right,top');
    document.body.appendChild(btn);
    vi.spyOn(btn, 'getBoundingClientRect').mockReturnValue({
      top: 20,
      bottom: 60,
      left: 400,
      right: 440,
      width: 40,
      height: 40,
    });

    lumeInstance = new Lume({ smart: true, padding: 0 });
    lumeInstance._create();
    vi.spyOn(lumeInstance.tooltip, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 90,
      left: 0,
      right: 120,
      width: 120,
      height: 90,
    });
    lumeInstance.show(btn);

    expect(lumeInstance.tooltip.classList.contains('lume-dir-bottom')).toBe(true);
  });

  it('should change sides when a preferred top tooltip would overflow horizontally', () => {
    window.innerWidth = 300;
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Edge tooltip');
    btn.setAttribute('data-lume-direction', 'top');
    btn.setAttribute('data-lume-priority', 'left,right,bottom,top');
    document.body.appendChild(btn);
    vi.spyOn(btn, 'getBoundingClientRect').mockReturnValue({
      top: 80,
      bottom: 120,
      left: 260,
      right: 300,
      width: 40,
      height: 40,
    });

    lumeInstance = new Lume({ smart: true, padding: 0 });
    lumeInstance._create();
    vi.spyOn(lumeInstance.tooltip, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 40,
      left: 0,
      right: 100,
      width: 100,
      height: 40,
    });
    lumeInstance.show(btn);

    expect(lumeInstance.tooltip.classList.contains('lume-dir-left')).toBe(true);
  });

  it('should align top and bottom tooltips to the trigger edge', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Aligned tooltip');
    btn.setAttribute('data-lume-direction', 'top');
    document.body.appendChild(btn);
    vi.spyOn(btn, 'getBoundingClientRect').mockReturnValue({
      top: 200,
      bottom: 240,
      left: 100,
      right: 200,
      width: 100,
      height: 40,
    });

    lumeInstance = new Lume({ smart: false, padding: 0 });
    lumeInstance._create();
    vi.spyOn(lumeInstance.tooltip, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 30,
      left: 0,
      right: 40,
      width: 40,
      height: 30,
    });

    for (const [align, expected, arrowExpected] of [
      ['left', '100px', '28px'],
      ['center', '130px', '20px'],
      ['right', '160px', '12px'],
    ]) {
      btn.setAttribute('data-lume-align', align);
      lumeInstance.show(btn);
      expect(lumeInstance.tooltip.style.getPropertyValue('--lume-x')).toBe(expected);
      expect(lumeInstance.tooltip.style.getPropertyValue('--lume-arrow-x')).toBe(arrowExpected);
    }
  });

  it('should apply a per-element motion preset and aria relationship', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Motion tooltip');
    btn.setAttribute('data-lume-motion', 'slide');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    const tooltip = document.querySelector('.lume-tooltip');
    expect(tooltip.classList.contains('lume-motion-slide')).toBe(true);
    expect(btn.getAttribute('aria-describedby')).toBe(tooltip.id);

    lumeInstance.hide();
    expect(btn.hasAttribute('aria-describedby')).toBe(false);
  });

  it('should render a safe optional SVG icon before the title', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Icon tooltip');
    btn.setAttribute('data-lume-title', 'Information');
    btn.setAttribute('data-lume-icon', '/icons/info.svg');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    const header = document.querySelector('.lume-header');
    const icon = header.querySelector('.lume-title-icon');
    expect(icon).not.toBeNull();
    expect(icon.getAttribute('src')).toContain('/icons/info.svg');
    expect(icon.getAttribute('aria-hidden')).toBe('true');
    expect(header.textContent).toBe('Information');
  });

  it('should render the outlined info icon and a positioned custom-color dot', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Status details');
    btn.setAttribute('data-lume-title', 'Build status');
    btn.setAttribute('data-lume-icon', 'info');
    btn.setAttribute('data-lume-dot', '#5fd88a');
    btn.setAttribute('data-lume-dot-position', 'right');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    const tooltip = document.querySelector('.lume-tooltip');
    const info = tooltip.querySelector('.lume-info-icon');
    const dot = tooltip.querySelector('.lume-dot');
    expect(info?.textContent).toBe('i');
    expect(info?.getAttribute('aria-hidden')).toBe('true');
    expect(tooltip.classList.contains('lume-dot-right')).toBe(true);
    expect(dot.style.backgroundColor).toBe('rgb(95, 216, 138)');
  });

  it('should resolve auto direction to the side with the most available space', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Automatically placed tooltip');
    btn.setAttribute('data-lume-direction', 'auto');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    const tooltip = document.querySelector('.lume-tooltip');
    expect(['top', 'bottom', 'left', 'right']).toContain(
      [...tooltip.classList].find((name) => name.startsWith('lume-dir-')).replace('lume-dir-', '')
    );
  });

  it('should ignore unsafe optional SVG icon URLs', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Safe text');
    btn.setAttribute('data-lume-title', 'Title');
    btn.setAttribute('data-lume-icon', 'javascript:alert(1)');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    expect(document.querySelector('.lume-title-icon')).toBeNull();
    expect(document.querySelector('.lume-header').textContent).toBe('Title');
  });

  it('should apply configurable motion intensity', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Intense motion');
    btn.setAttribute('data-lume-intensity', '2.5');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    expect(lumeInstance.tooltip.style.getPropertyValue('--lume-motion-intensity')).toBe('2.5');
  });

  it('should support click actions for mouse, touch, and keyboard activation', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Click action tooltip');
    btn.setAttribute('data-lume-action', 'click');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    btn.click();
    expect(lumeInstance.activeEl).toBe(btn);
    expect(lumeInstance.tooltip.classList.contains('lume-active')).toBe(true);

    document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(lumeInstance.activeEl).toBeNull();

    btn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(lumeInstance.activeEl).toBe(btn);
  });

  it('should dismiss active hover tooltips on outside touch or click', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Hover tooltip');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);
    expect(lumeInstance.activeEl).toBe(btn);

    // Outside touch dismisses
    document.body.dispatchEvent(new Event('touchstart', { bubbles: true }));
    expect(lumeInstance.activeEl).toBeNull();

    lumeInstance.show(btn);
    expect(lumeInstance.activeEl).toBe(btn);

    // Outside click dismisses
    document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(lumeInstance.activeEl).toBeNull();
  });

  it('should allow show() to target elements using a CSS selector string', () => {
    const btn = document.createElement('button');
    btn.id = 'selector-target-button';
    btn.setAttribute('data-lume', 'Targeted by selector');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show('#selector-target-button');
    expect(lumeInstance.activeEl).toBe(btn);
    expect(lumeInstance.tooltip.classList.contains('lume-active')).toBe(true);
  });

  it('should trigger onShow, onHide, onReposition callbacks and custom DOM events', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Lifecycle test tooltip');
    document.body.appendChild(btn);

    const onShow = vi.fn();
    const onHide = vi.fn();
    const onReposition = vi.fn();
    const domShow = vi.fn();
    const domHide = vi.fn();

    btn.addEventListener('lume:show', domShow);
    btn.addEventListener('lume:hide', domHide);

    lumeInstance = new Lume({ onShow, onHide, onReposition });
    lumeInstance.show(btn);

    expect(onShow).toHaveBeenCalledTimes(1);
    expect(onShow).toHaveBeenCalledWith(lumeInstance, btn, lumeInstance.tooltip);
    expect(domShow).toHaveBeenCalledTimes(1);
    expect(onReposition).toHaveBeenCalled();

    lumeInstance.hide();
    expect(onHide).toHaveBeenCalledTimes(1);
    expect(onHide).toHaveBeenCalledWith(lumeInstance, btn, lumeInstance.tooltip);
    expect(domHide).toHaveBeenCalledTimes(1);
  });

  it('should support interactive mode allowing pointer to move into tooltip', async () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Interactive tooltip content');
    btn.setAttribute('data-lume-interactive', 'true');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    btn.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
    expect(lumeInstance.activeEl).toBe(btn);
    expect(lumeInstance.tooltip.classList.contains('lume-interactive')).toBe(true);

    // Mouse leaves trigger - scheduled to hide with grace buffer
    btn.dispatchEvent(new MouseEvent('mouseleave', { bubbles: true }));

    // Pointer enters tooltip before grace timeout expires
    lumeInstance.tooltip.dispatchEvent(new Event('pointerenter', { bubbles: true }));

    // Wait past standard hide delay
    await new Promise((resolve) => setTimeout(resolve, 30));
    expect(lumeInstance.activeEl).toBe(btn);

    // Pointer leaves tooltip - now it hides after grace delay
    lumeInstance.tooltip.dispatchEvent(new Event('pointerleave', { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(lumeInstance.activeEl).toBeNull();
  });

  it('should switch action modes without rebinding the trigger', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Switchable action tooltip');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    btn.setAttribute('data-lume-action', 'click');
    btn.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
    expect(lumeInstance.activeEl).toBeNull();
    btn.click();
    expect(lumeInstance.activeEl).toBe(btn);
  });

  it('should apply extended motion presets', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Pop motion tooltip');
    btn.setAttribute('data-lume-motion', 'pop');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    expect(document.querySelector('.lume-tooltip').classList.contains('lume-motion-pop')).toBe(
      true
    );
  });

  it('should support the no-motion accessibility preset', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'No motion tooltip');
    btn.setAttribute('data-lume-motion', 'none');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    expect(document.querySelector('.lume-tooltip').classList.contains('lume-motion-none')).toBe(
      true
    );
  });

  it('should keep raw HTML as text while parsing supported formatting tokens', () => {
    const btn = document.createElement('button');
    btn.setAttribute(
      'data-lume-content',
      '{b}Bold{/b} {i}Italic{/i} {c}code{/c} {s}small{/s} {l}large{/l} {u}underline{/u} {mark}mark{/mark} {kbd}Ctrl+K{/kbd} {br}{ol}{li}First{/li}{li}Second{/li}{/ol}<strong>Not HTML</strong>'
    );
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);

    const content = document.querySelector('.lume-content');
    expect(content.querySelector('strong').textContent).toBe('Bold');
    expect(content.querySelector('em').textContent).toBe('Italic');
    expect(content.querySelector('code').textContent).toBe('code');
    expect(content.querySelector('small').textContent).toBe('small');
    expect(content.querySelector('.lume-large').textContent).toBe('large');
    expect(content.querySelector('u').textContent).toBe('underline');
    expect(content.querySelector('mark').textContent).toBe('mark');
    expect(content.querySelector('kbd').textContent).toBe('Ctrl+K');
    expect(content.querySelector('br')).not.toBeNull();
    expect(content.querySelectorAll('ol > li')).toHaveLength(2);
    expect(content.textContent).toContain('<strong>Not HTML</strong>');
  });

  it('should render trusted HTML only when allowHTML is enabled', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume-content', '<strong>Trusted card</strong><small>Online</small>');
    document.body.appendChild(btn);

    lumeInstance = new Lume({ allowHTML: true });
    lumeInstance.show(btn);

    const content = document.querySelector('.lume-content');
    expect(content.querySelector('strong').textContent).toBe('Trusted card');
    expect(content.querySelector('small').textContent).toBe('Online');
  });

  it('should hide the active tooltip when Escape is pressed', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Dismissable tooltip');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));

    expect(lumeInstance.activeEl).toBeNull();
    expect(document.querySelector('.lume-tooltip').getAttribute('aria-hidden')).toBe('true');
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

  it('should allow a trigger to disable smart collision flipping', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Fixed top');
    btn.setAttribute('data-lume-direction', 'top');
    btn.setAttribute('data-lume-smart', 'false');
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

    expect(document.querySelector('.lume-tooltip').classList.contains('lume-dir-top')).toBe(true);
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

  it('should allow mutation observation to be disabled', async () => {
    lumeInstance = new Lume({ observeMutations: false });

    const dynamicBtn = document.createElement('button');
    dynamicBtn.setAttribute('data-lume', 'Unobserved Button');
    document.body.appendChild(dynamicBtn);
    await new Promise((resolve) => setTimeout(resolve, 20));

    expect(lumeInstance.observer).toBeNull();
    expect(lumeInstance.boundElements.has(dynamicBtn)).toBe(false);
  });

  it('should normalize invalid numeric options and selectors', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    lumeInstance = new Lume({ offset: -1, padding: Number.NaN, selector: '[invalid' });

    expect(lumeInstance.options.offset).toBe(14);
    expect(lumeInstance.options.padding).toBe(10);
    expect(lumeInstance.options.selector).toBe('[data-lume], [data-lume-content]');
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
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

  it('should update an active tooltip without hiding it', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Initial content');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.show(btn);
    lumeInstance.update(btn, {
      title: 'Updated title',
      content: 'Updated content',
      direction: 'bottom',
    });

    const tooltip = document.querySelector('.lume-tooltip');
    expect(lumeInstance.activeEl).toBe(btn);
    expect(tooltip.classList.contains('lume-active')).toBe(true);
    expect(tooltip.classList.contains('lume-dir-bottom')).toBe(true);
    expect(tooltip.querySelector('.lume-header').textContent).toBe('Updated title');
    expect(tooltip.querySelector('.lume-content').textContent).toBe('Updated content');
  });

  it('should keep a tooltip inside a configured boundary', () => {
    const boundary = document.createElement('div');
    Object.defineProperty(boundary, 'clientWidth', { value: 300 });
    Object.defineProperty(boundary, 'clientHeight', { value: 200 });
    vi.spyOn(boundary, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 200,
      left: 0,
      right: 300,
      width: 300,
      height: 200,
    });

    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Boundary content');
    document.body.append(boundary, btn);
    vi.spyOn(btn, 'getBoundingClientRect').mockReturnValue({
      top: 80,
      bottom: 120,
      left: 260,
      right: 300,
      width: 40,
      height: 40,
    });

    lumeInstance = new Lume({ boundary, smart: false, padding: 10 });
    lumeInstance._create();
    vi.spyOn(lumeInstance.tooltip, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 40,
      left: 0,
      right: 100,
      width: 100,
      height: 40,
    });
    lumeInstance.show(btn);

    expect(lumeInstance.tooltip.style.getPropertyValue('--lume-x')).toBe('190px');
  });

  it('should position relative to a custom scrolling container', () => {
    const container = document.createElement('div');
    Object.defineProperty(container, 'clientWidth', { value: 400 });
    Object.defineProperty(container, 'clientHeight', { value: 300 });
    Object.defineProperty(container, 'scrollLeft', { value: 0 });
    Object.defineProperty(container, 'scrollTop', { value: 0 });
    vi.spyOn(container, 'getBoundingClientRect').mockReturnValue({
      top: 100,
      bottom: 400,
      left: 50,
      right: 450,
      width: 400,
      height: 300,
    });
    document.body.appendChild(container);

    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Container content');
    container.appendChild(btn);
    vi.spyOn(btn, 'getBoundingClientRect').mockReturnValue({
      top: 150,
      bottom: 190,
      left: 100,
      right: 200,
      width: 100,
      height: 40,
    });

    lumeInstance = new Lume({ container, smart: false });
    lumeInstance._create();
    vi.spyOn(lumeInstance.tooltip, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      bottom: 20,
      left: 0,
      right: 80,
      width: 80,
      height: 20,
    });
    btn.setAttribute('data-lume-direction', 'right');
    lumeInstance.show(btn);

    expect(lumeInstance.tooltip.style.getPropertyValue('--lume-x')).toBe('164px');
    expect(lumeInstance.tooltip.style.getPropertyValue('--lume-y')).toBe('60px');
  });

  it('should remove trigger handlers during destroy', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Destroyed instance');
    document.body.appendChild(btn);

    lumeInstance = new Lume();
    lumeInstance.destroy();
    btn.dispatchEvent(new MouseEvent('mouseenter'));

    expect(lumeInstance.tooltip).toBeNull();
    expect(lumeInstance.activeEl).toBeNull();
  });

  it('should leverage Popover API when showPopover and hidePopover are supported', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Popover API test');
    document.body.appendChild(btn);

    let isPopoverOpen = false;
    const showPopoverMock = vi.fn().mockImplementation(function () {
      isPopoverOpen = true;
    });
    const hidePopoverMock = vi.fn().mockImplementation(function () {
      isPopoverOpen = false;
    });

    const origShow = HTMLElement.prototype.showPopover;
    const origHide = HTMLElement.prototype.hidePopover;
    const origMatches = HTMLElement.prototype.matches;

    HTMLElement.prototype.showPopover = showPopoverMock;
    HTMLElement.prototype.hidePopover = hidePopoverMock;
    HTMLElement.prototype.matches = function (selector) {
      if (selector === ':popover-open') return isPopoverOpen;
      return origMatches ? origMatches.call(this, selector) : false;
    };

    try {
      lumeInstance = new Lume();
      lumeInstance.show(btn);

      const tooltip = document.querySelector('.lume-tooltip');
      expect(tooltip).not.toBeNull();
      expect(tooltip.getAttribute('popover')).toBe('manual');
      expect(showPopoverMock).toHaveBeenCalledTimes(1);

      lumeInstance.hide();
      expect(hidePopoverMock).toHaveBeenCalledTimes(1);
    } finally {
      if (origShow) {
        HTMLElement.prototype.showPopover = origShow;
      } else {
        delete HTMLElement.prototype.showPopover;
      }
      if (origHide) {
        HTMLElement.prototype.hidePopover = origHide;
      } else {
        delete HTMLElement.prototype.hidePopover;
      }
      HTMLElement.prototype.matches = origMatches;
    }
  });

  it('should position a top-layer popover tooltip in viewport coordinates, ignoring page scroll', () => {
    window.pageYOffset = 800;
    window.pageXOffset = 400;

    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Scrolled popover test');
    btn.setAttribute('data-lume-direction', 'bottom');
    document.body.appendChild(btn);
    vi.spyOn(btn, 'getBoundingClientRect').mockReturnValue({
      top: 100,
      bottom: 140,
      left: 50,
      right: 150,
      width: 100,
      height: 40,
    });

    const origShow = HTMLElement.prototype.showPopover;
    const origHide = HTMLElement.prototype.hidePopover;
    HTMLElement.prototype.showPopover = vi.fn();
    HTMLElement.prototype.hidePopover = vi.fn();

    try {
      lumeInstance = new Lume({ smart: false, padding: 0 });
      lumeInstance._create();
      vi.spyOn(lumeInstance.tooltip, 'getBoundingClientRect').mockReturnValue({
        top: 0,
        bottom: 30,
        left: 0,
        right: 80,
        width: 80,
        height: 30,
      });
      lumeInstance.show(btn);

      // Viewport-relative: bottom (140) + offset (14) = 154px.
      // A stale document-relative calculation would add the 800px scroll
      // offset here and push the tooltip far below the viewport.
      expect(lumeInstance.tooltip.style.getPropertyValue('--lume-y')).toBe('154px');
    } finally {
      if (origShow) {
        HTMLElement.prototype.showPopover = origShow;
      } else {
        delete HTMLElement.prototype.showPopover;
      }
      if (origHide) {
        HTMLElement.prototype.hidePopover = origHide;
      } else {
        delete HTMLElement.prototype.hidePopover;
      }
    }
  });

  it('should handle Popover API errors gracefully without throwing', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-lume', 'Error handling test');
    document.body.appendChild(btn);

    const origShow = HTMLElement.prototype.showPopover;
    const origHide = HTMLElement.prototype.hidePopover;

    HTMLElement.prototype.showPopover = vi.fn().mockImplementation(() => {
      throw new Error('InvalidStateError');
    });
    HTMLElement.prototype.hidePopover = vi.fn().mockImplementation(() => {
      throw new Error('InvalidStateError');
    });

    try {
      lumeInstance = new Lume();
      expect(() => lumeInstance.show(btn)).not.toThrow();
      expect(() => lumeInstance.hide()).not.toThrow();
    } finally {
      if (origShow) {
        HTMLElement.prototype.showPopover = origShow;
      } else {
        delete HTMLElement.prototype.showPopover;
      }
      if (origHide) {
        HTMLElement.prototype.hidePopover = origHide;
      } else {
        delete HTMLElement.prototype.hidePopover;
      }
    }
  });
});
