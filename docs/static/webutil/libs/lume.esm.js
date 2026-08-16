/*! lume v1.0.0 | https://gitlab.com/staticcanvas/lume | MIT */
var t=Object.defineProperty,e=Object.getOwnPropertySymbols,i=Object.prototype.hasOwnProperty,o=Object.prototype.propertyIsEnumerable,s=(e,i,o)=>i in e?t(e,i,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[i]=o;
/**
 * @fileoverview Lume Tooltip Engine - Lightweight, zero-dependency contextual tooltip engine.
 * @module @staticcanvas/lume
 * @license MIT
 */
class n{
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
constructor(t={}){this.options=((t,n)=>{for(var r in n||(n={}))i.call(n,r)&&s(t,r,n[r]);if(e)for(var r of e(n))o.call(n,r)&&s(t,r,n[r]);return t})({selector:"[data-lume]",offset:12,smart:!0,className:"",container:null,autoInit:!0},t),this.tooltip=null,this.activeEl=null,this.observer=null,this.boundElements=new WeakSet,this._scrollRef=()=>this.reposition(),this.options.autoInit&&"undefined"!=typeof document&&(this.init(),this._initObserver())}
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
   */_getElementConfig(t){const e=t.getAttribute("data-lume-title")||"",i=t.getAttribute("data-lume-content")||t.getAttribute("data-lume")||"",o=t.getAttribute("data-lume-direction")||"top",s=t.getAttribute("data-lume-offset"),n=null!==s?Number.parseInt(s,10):this.options.offset,r=t.getAttribute("data-lume-class")||this.options.className;return{title:e,content:i,direction:["top","bottom","left","right"].includes(o)?o:"top",offset:Number.isNaN(n)?this.options.offset:n,customClass:r}}
/**
   * Recalculates coordinates and updates tooltip position on screen.
   * @returns {void}
   */reposition(){if(!this.activeEl||!this.tooltip)return;const t=this._getElementConfig(this.activeEl),e=this.activeEl.getBoundingClientRect(),i=this.tooltip.getBoundingClientRect();let o=t.direction;const s=t.offset;if(this.options.smart){const t=e.top,n=window.innerHeight-e.bottom,r=e.left,l=window.innerWidth-e.right;"top"===o&&t<i.height+s&&n>t?o="bottom":"bottom"===o&&n<i.height+s&&t>n?o="top":"left"===o&&r<i.width+s&&l>r?o="right":"right"===o&&l<i.width+s&&r>l&&(o="left")}const n=["lume-tooltip","lume-active",`lume-dir-${o}`];t.customClass&&n.push(t.customClass),this.tooltip.className=n.join(" ");const r=window.pageYOffset||document.documentElement.scrollTop||0,l=window.pageXOffset||document.documentElement.scrollLeft||0;let h=0,a=0;switch(o){case"top":h=e.top+r-i.height-s,a=e.left+l+e.width/2-i.width/2;break;case"bottom":h=e.bottom+r+s,a=e.left+l+e.width/2-i.width/2;break;case"left":h=e.top+r+e.height/2-i.height/2,a=e.left+l-i.width-s;break;case"right":h=e.top+r+e.height/2-i.height/2,a=e.right+l+s}const d=10+l,c=window.innerWidth+l-i.width-10;a=Math.max(d,Math.min(a,c)),this.tooltip.style.transform=`translate3d(${Math.round(a)}px, ${Math.round(h)}px, 0)`}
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
   */destroy(){this.hide(),this.observer&&(this.observer.disconnect(),this.observer=null),this.tooltip&&this.tooltip.parentNode&&(this.tooltip.parentNode.removeChild(this.tooltip),this.tooltip=null),this.boundElements=new WeakSet}}"undefined"!=typeof window&&(window.Lume=n);export{n as Lume,n as default};
//# sourceMappingURL=lume.esm.js.map
