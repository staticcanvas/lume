/*! lume v0.2.0 | https://gitlab.com/staticcanvas/lume | MIT */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).Lume={})}(this,function(t){"use strict";var e=Object.defineProperty,i=Object.getOwnPropertySymbols,o=Object.prototype.hasOwnProperty,s=Object.prototype.propertyIsEnumerable,n=(t,i,o)=>i in t?e(t,i,{enumerable:!0,configurable:!0,writable:!0,value:o}):t[i]=o;
/**
   * @fileoverview Lume Tooltip Engine - Lightweight, zero-dependency contextual tooltip engine.
   * @module @staticcanvas/lume
   * @license MIT
   */
class l{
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
constructor(t={}){this.options=((t,e)=>{for(var l in e||(e={}))o.call(e,l)&&n(t,l,e[l]);if(i)for(var l of i(e))s.call(e,l)&&n(t,l,e[l]);return t})({selector:"[data-lume]",offset:12,smart:!0,className:"",container:null,autoInit:!0},t),this.tooltip=null,this.activeEl=null,this.observer=null,this.boundElements=new WeakSet,this._scrollRef=()=>this.reposition(),this.options.autoInit&&"undefined"!=typeof document&&(this.init(),this._initObserver())}
/**
     * Scans the document and attaches event listeners to matching elements.
     * @returns {void}
     */init(){if("undefined"==typeof document)return;document.querySelectorAll(this.options.selector).forEach(t=>{t instanceof HTMLElement&&this._bindEvents(t)})}
/**
     * Binds interaction events to a target element.
     * @param {HTMLElement} el - Element to bind.
     * @private
     */_bindEvents(t){t&&!this.boundElements.has(t)&&(t.addEventListener("mouseenter",()=>this.show(t)),t.addEventListener("mouseleave",()=>this.hide()),t.addEventListener("focus",()=>this.show(t)),t.addEventListener("blur",()=>this.hide()),this.boundElements.add(t))}
/**
     * Initializes MutationObserver to monitor DOM additions and removals.
     * @private
     */_initObserver(){if("undefined"==typeof MutationObserver||"undefined"==typeof document)return;this.observer=new MutationObserver(t=>{for(const e of t)e.addedNodes.forEach(t=>{if(1!==t.nodeType)return;const e=
/** @type {HTMLElement} */t;e.matches&&e.matches(this.options.selector)&&this._bindEvents(e),e.querySelectorAll&&e.querySelectorAll(this.options.selector).forEach(t=>{t instanceof HTMLElement&&this._bindEvents(t)})}),this.activeEl&&e.removedNodes.forEach(t=>{(t===this.activeEl||t.contains&&t.contains(this.activeEl))&&this.hide()})});const t=this.options.container||document.body;t&&this.observer.observe(t,{childList:!0,subtree:!0})}
/**
     * Creates or returns the single reusable tooltip DOM node.
     * @private
     * @returns {HTMLElement}
     */_create(){if(this.tooltip)return this.tooltip;const t=document.createElement("div");t.className="lume-tooltip",t.setAttribute("role","tooltip"),t.setAttribute("aria-hidden","true"),t.innerHTML='<div class="lume-header"></div><div class="lume-content"></div><div class="lume-arrow"></div>';return(this.options.container||document.body).appendChild(t),this.tooltip=t,t}
/**
     * Resolves configuration for a specific trigger element.
     * @param {HTMLElement} el - Trigger element.
     * @private
     * @returns {{ title: string, content: string, direction: string, offset: number, customClass: string }}
     */_getElementConfig(t){const e=t.getAttribute("data-lume-title")||"",i=t.getAttribute("data-lume-content")||t.getAttribute("data-lume")||"",o=t.getAttribute("data-lume-direction")||"top",s=t.getAttribute("data-lume-offset"),n=null!==s?Number.parseInt(s,10):this.options.offset,l=t.getAttribute("data-lume-class")||this.options.className;return{title:e,content:i,direction:["top","bottom","left","right"].includes(o)?o:"top",offset:Number.isNaN(n)?this.options.offset:n,customClass:l}}
/**
     * Recalculates coordinates and updates tooltip position on screen.
     * @returns {void}
     */reposition(){if(!this.activeEl||!this.tooltip)return;const t=this._getElementConfig(this.activeEl),e=this.activeEl.getBoundingClientRect(),i=this.tooltip.getBoundingClientRect();let o=t.direction;const s=t.offset;if(this.options.smart){const t=e.top,n=window.innerHeight-e.bottom,l=e.left,r=window.innerWidth-e.right;"top"===o&&t<i.height+s&&n>t?o="bottom":"bottom"===o&&n<i.height+s&&t>n?o="top":"left"===o&&l<i.width+s&&r>l?o="right":"right"===o&&r<i.width+s&&l>r&&(o="left")}const n=["lume-tooltip","lume-active",`lume-dir-${o}`];t.customClass&&n.push(t.customClass),this.tooltip.className=n.join(" ");const l=window.pageYOffset||document.documentElement.scrollTop||0,r=window.pageXOffset||document.documentElement.scrollLeft||0;let d=0,h=0;switch(o){case"top":d=e.top+l-i.height-s,h=e.left+r+e.width/2-i.width/2;break;case"bottom":d=e.bottom+l+s,h=e.left+r+e.width/2-i.width/2;break;case"left":d=e.top+l+e.height/2-i.height/2,h=e.left+r-i.width-s;break;case"right":d=e.top+l+e.height/2-i.height/2,h=e.right+r+s}const a=10+r,c=window.innerWidth+r-i.width-10;h=Math.max(a,Math.min(h,c)),this.tooltip.style.transform=`translate3d(${Math.round(h)}px, ${Math.round(d)}px, 0)`}
/**
     * Activates and positions tooltip for a specified target element.
     * @param {HTMLElement} el - Element to show tooltip for.
     * @returns {void}
     */show(t){if(!(t&&t instanceof HTMLElement))return;this.tooltip||this._create(),this.activeEl=t;const e=this._getElementConfig(t),i=this.tooltip.querySelector(".lume-header"),o=this.tooltip.querySelector(".lume-content");i&&(i.textContent=e.title,i.style.display=e.title?"block":"none"),o&&(o.innerHTML=e.content),this.tooltip.setAttribute("aria-hidden","false"),this.reposition(),window.addEventListener("scroll",this._scrollRef,{passive:!0}),window.addEventListener("resize",this._scrollRef,{passive:!0})}
/**
     * Deactivates the tooltip.
     * @returns {void}
     */hide(){this.tooltip&&(this.tooltip.classList.remove("lume-active"),this.tooltip.setAttribute("aria-hidden","true")),"undefined"!=typeof window&&(window.removeEventListener("scroll",this._scrollRef),window.removeEventListener("resize",this._scrollRef)),this.activeEl=null}
/**
     * Disconnects observers, event listeners, and removes the tooltip DOM node.
     * @returns {void}
     */destroy(){this.hide(),this.observer&&(this.observer.disconnect(),this.observer=null),this.tooltip&&this.tooltip.parentNode&&(this.tooltip.parentNode.removeChild(this.tooltip),this.tooltip=null),this.boundElements=new WeakSet}}"undefined"!=typeof window&&(window.Lume=l),t.Lume=l,t.default=l,Object.defineProperties(t,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}})});
//# sourceMappingURL=lume.cjs.map
