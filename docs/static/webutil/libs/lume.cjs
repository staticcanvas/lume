/*! lume v0.3.0 | https://gitlab.com/staticcanvas/lume | MIT */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).Lume={})}(this,function(t){"use strict";var e=Object.defineProperty,i=Object.getOwnPropertySymbols,o=Object.prototype.hasOwnProperty,s=Object.prototype.propertyIsEnumerable,n=(t,i,o)=>i in t?e(t,i,{enumerable:!0,configurable:!0,writable:!0,value:o}):t[i]=o;
/**
   * @fileoverview Lume Tooltip Engine - Lightweight, zero-dependency contextual tooltip engine.
   * @module @staticcanvas/lume
   * @license MIT
   */
let r=0;class l{
/**
     * Initializes a new Lume tooltip instance.
     * @param {Object} [options={}] - Configuration options for Lume.
     * @param {string} [options.selector='[data-lume]'] - Target attribute or selector for auto-initialization.
     * @param {number} [options.offset=12] - Distance in pixels between target element and tooltip.
     * @param {boolean} [options.smart=true] - Enables auto-flip collision detection against viewport boundaries.
     * @param {string} [options.className=''] - Custom CSS class appended to tooltip element.
     * @param {'fade'|'lift'|'scale'|'slide'|'pop'|'blur'|'bounce'|'swing'|'flip'|'none'} [options.motion='fade'] - Visual motion preset.
     * @param {number} [options.showDelay=0] - Delay in milliseconds before showing a tooltip.
     * @param {number} [options.hideDelay=0] - Delay in milliseconds before hiding a tooltip.
     * @param {boolean} [options.allowHTML=false] - Render data-lume-content as trusted HTML when true.
     * @param {HTMLElement} [options.container] - DOM element to append tooltip to (defaults to document.body).
     * @param {HTMLElement} [options.boundary] - Element whose visible bounds constrain the tooltip.
     * @param {number} [options.padding=10] - Minimum distance from the positioning boundary.
     * @param {boolean} [options.autoInit=true] - Automatically bind matching elements and observe DOM mutations.
     * @param {boolean} [options.observeMutations=true] - Automatically bind matching elements added after initialization.
     */
constructor(t={}){this.options=((t,e)=>{for(var r in e||(e={}))o.call(e,r)&&n(t,r,e[r]);if(i)for(var r of i(e))s.call(e,r)&&n(t,r,e[r]);return t})({selector:"[data-lume]",offset:12,smart:!0,className:"",motion:"fade",showDelay:0,hideDelay:0,allowHTML:!1,container:null,boundary:null,padding:10,autoInit:!0,observeMutations:!0},t),this._validateOptions(),this.tooltip=null,this.activeEl=null,this.observer=null,this.boundElements=new WeakSet,this.elementHandlers=new Map,this.interactionState=new WeakMap,this._showTimer=null,this._hideTimer=null,this._repositionFrame=null,this._resizeObserver=null,this._scrollRef=()=>this.requestReposition(),this._keyRef=t=>{"Escape"===t.key&&this.hide()},this.options.autoInit&&"undefined"!=typeof document&&(this.init(),this.options.observeMutations&&this._initObserver()),"undefined"!=typeof document&&document.addEventListener("keydown",this._keyRef)}
/**
     * Normalizes invalid public options and reports actionable diagnostics.
     * @private
     */_validateOptions(){const t={offset:12,padding:10,showDelay:0,hideDelay:0};for(const[e,i]of Object.entries(t)){const t=Number(this.options[e]);!Number.isFinite(t)||t<0?("undefined"!=typeof console&&"function"==typeof console.warn&&console.warn(`[Lume] Invalid ${e}; using ${i}.`),this.options[e]=i):this.options[e]=t}if("string"!=typeof this.options.selector||!this.options.selector.trim())return this.options.selector="[data-lume]",void("undefined"!=typeof console&&"function"==typeof console.warn&&console.warn("[Lume] Invalid selector; using [data-lume]."));if("undefined"!=typeof document)try{document.querySelector(this.options.selector)}catch(t){this.options.selector="[data-lume]","undefined"!=typeof console&&"function"==typeof console.warn&&console.warn("[Lume] Invalid selector; using [data-lume].")}}
/**
     * Scans the document and attaches event listeners to matching elements.
     * @returns {void}
     */init(){if("undefined"==typeof document)return;document.querySelectorAll(this.options.selector).forEach(t=>{t instanceof HTMLElement&&this._bindEvents(t)})}
/**
     * Binds interaction events to a target element.
     * @param {HTMLElement} el - Element to bind.
     * @private
     */_bindEvents(t){if(!t||this.boundElements.has(t))return;const e={pointer:!1,focus:!1},i={mouseenter:()=>{e.pointer=!0,this.show(t)},mouseleave:()=>{e.pointer=!1,e.focus||this.hide()},focus:()=>{e.focus=!0,this.show(t)},blur:()=>{e.focus=!1,e.pointer||this.hide()}};t.addEventListener("mouseenter",i.mouseenter),t.addEventListener("mouseleave",i.mouseleave),t.addEventListener("focus",i.focus),t.addEventListener("blur",i.blur),this.interactionState.set(t,e),this.elementHandlers.set(t,i),this.boundElements.add(t)}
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
     * @returns {{ title: string, content: string, direction: string, offset: number, customClass: string, motion: string }}
     */_getElementConfig(t){const e=t.getAttribute("data-lume-title")||"",i=t.getAttribute("data-lume-content")||t.getAttribute("data-lume")||"",o=t.getAttribute("data-lume-direction")||"top",s=t.getAttribute("data-lume-offset"),n=null!==s?Number.parseInt(s,10):this.options.offset,r=t.getAttribute("data-lume-class")||this.options.className,l=t.getAttribute("data-lume-motion")||this.options.motion,a=["fade","lift","scale","slide","pop","blur","bounce","swing","flip","none"].includes(l)?l:"fade";return{title:e,content:i,direction:["top","bottom","left","right"].includes(o)?o:"top",offset:Number.isNaN(n)?this.options.offset:n,customClass:r,motion:a}}
/**
     * Recalculates coordinates and updates tooltip position on screen.
     * @returns {void}
     */requestReposition(){this.activeEl&&this.tooltip&&null===this._repositionFrame&&(this._repositionFrame=window.requestAnimationFrame(()=>{this._repositionFrame=null,this.reposition()}))}reposition(){if(!this.activeEl||!this.tooltip)return;const t=this._getElementConfig(this.activeEl),e=["lume-tooltip","lume-active",`lume-dir-${t.direction}`,`lume-motion-${t.motion}`];t.customClass&&e.push(t.customClass),this.tooltip.className=e.join(" ");const i=this.activeEl.getBoundingClientRect(),o=this.tooltip.getBoundingClientRect();let s=t.direction;const n=t.offset,r=this.options.container&&this.options.container!==document.body?this.options.container:null,l=null==r?void 0:r.getBoundingClientRect(),a=(null==r?void 0:r.scrollLeft)||0,h=(null==r?void 0:r.scrollTop)||0,d=window.pageYOffset||document.documentElement.scrollTop||0,u=window.pageXOffset||document.documentElement.scrollLeft||0,c=r?i.left-l.left+a:i.left+u,m=r?i.top-l.top+h:i.top+d,p=r?i.right-l.left+a:i.right+u,f=r?i.bottom-l.top+h:i.bottom+d,v=this.options.boundary||r,b=null==v?void 0:v.getBoundingClientRect(),w=v?v.clientWidth:window.innerWidth,y=v?v.clientHeight:window.innerHeight,g=v?r?b.left-l.left+a:b.left+u:u,_=v?r?b.top-l.top+h:b.top+d:d;if(this.options.smart){const t=m-_,e=_+y-f,i=c-g,r=g+w-p;"top"===s&&t<o.height+n&&e>t?s="bottom":"bottom"===s&&e<o.height+n&&t>e?s="top":"left"===s&&i<o.width+n&&r>i?s="right":"right"===s&&r<o.width+n&&i>r&&(s="left")}const E=["lume-tooltip","lume-active",`lume-dir-${s}`,`lume-motion-${t.motion}`];t.customClass&&E.push(t.customClass),this.tooltip.className=E.join(" ");let L=0,T=0;switch(s){case"top":L=m-o.height-n,T=c+i.width/2-o.width/2;break;case"bottom":L=f+n,T=c+i.width/2-o.width/2;break;case"left":L=m+i.height/2-o.height/2,T=c-o.width-n;break;case"right":L=m+i.height/2-o.height/2,T=p+n}const M=Math.max(0,Number(this.options.padding)||0),x=g+M,N=g+w-o.width-M,O=_+M,A=_+y-o.height-M;T=Math.max(x,Math.min(T,N)),L=Math.max(O,Math.min(L,A));const R=c+i.width/2,C=m+i.height/2,H=Math.max(12,Math.min(o.width-12,R-T)),S=Math.max(12,Math.min(o.height-12,C-L)),k="slide"===t.motion?"left"===s?"6px":"right"===s?"-6px":"0px":"0px",j="lift"===t.motion?"6px":"slide"===t.motion?"top"===s?"6px":"bottom"===s?"-6px":"0px":"0px";this.tooltip.style.setProperty("--lume-x",`${Math.round(T)}px`),this.tooltip.style.setProperty("--lume-y",`${Math.round(L)}px`),this.tooltip.style.setProperty("--lume-from-x",k),this.tooltip.style.setProperty("--lume-from-y",j),this.tooltip.style.setProperty("--lume-arrow-x",`${Math.round(H)}px`),this.tooltip.style.setProperty("--lume-arrow-y",`${Math.round(S)}px`)}
/**
     * Activates and positions tooltip for a specified target element.
     * @param {HTMLElement} el - Element to show tooltip for.
     * @returns {void}
     */show(t){if(!(t&&t instanceof HTMLElement))return;window.clearTimeout(this._hideTimer),window.clearTimeout(this._showTimer);const e=Math.max(0,Number(this.options.showDelay)||0);0!==e?this._showTimer=window.setTimeout(()=>this._showNow(t),e):this._showNow(t)}_showNow(t){var e;if(!(t&&t instanceof HTMLElement))return;this.tooltip||this._create();const i=this.activeEl;this.activeEl=t;const o=this._getElementConfig(t),s=this.tooltip.querySelector(".lume-header"),n=this.tooltip.querySelector(".lume-content");s&&(s.textContent=o.title,s.style.display=o.title?"block":"none"),n&&(this.options.allowHTML?n.innerHTML=o.content:n.textContent=o.content),null==i||i.removeAttribute("aria-describedby"),this.tooltip.id||(r+=1,this.tooltip.id=`lume-tooltip-${r}`),t.setAttribute("aria-describedby",this.tooltip.id),this.tooltip.setAttribute("aria-hidden","false"),this.reposition(),"undefined"!=typeof ResizeObserver&&(null==(e=this._resizeObserver)||e.disconnect(),this._resizeObserver=new ResizeObserver(()=>this.requestReposition()),this._resizeObserver.observe(this.tooltip),this._resizeObserver.observe(t)),window.addEventListener("scroll",this._scrollRef,{passive:!0}),window.addEventListener("resize",this._scrollRef,{passive:!0})}
/**
     * Deactivates the tooltip.
     * @returns {void}
     */hide(){if(window.clearTimeout(this._showTimer),window.clearTimeout(this._hideTimer),!this.tooltip)return;const t=Math.max(0,Number(this.options.hideDelay)||0);0!==t?this._hideTimer=window.setTimeout(()=>this._hideNow(),t):this._hideNow()}
/**
     * Updates the active trigger's data and refreshes the visible tooltip.
     * @param {HTMLElement} el - Trigger element to update.
     * @param {Object} values - Values to write to the trigger.
     * @returns {void}
     */update(t,e={}){if(!(t&&t instanceof HTMLElement&&e&&"object"==typeof e))return;const i={title:"data-lume-title",content:"data-lume-content",direction:"data-lume-direction",offset:"data-lume-offset",motion:"data-lume-motion"};for(const[o,s]of Object.entries(i))void 0!==e[o]&&t.setAttribute(s,String(e[o]));this.activeEl===t&&this._showNow(t)}_hideNow(){var t,e;this.tooltip&&(this.tooltip.classList.remove("lume-active"),this.tooltip.setAttribute("aria-hidden","true")),null==(t=this.activeEl)||t.removeAttribute("aria-describedby"),"undefined"!=typeof window&&(window.removeEventListener("scroll",this._scrollRef),window.removeEventListener("resize",this._scrollRef)),null!==this._repositionFrame&&"undefined"!=typeof window&&(window.cancelAnimationFrame(this._repositionFrame),this._repositionFrame=null),null==(e=this._resizeObserver)||e.disconnect(),this._resizeObserver=null,this.activeEl=null}
/**
     * Disconnects observers, event listeners, and removes the tooltip DOM node.
     * @returns {void}
     */destroy(){window.clearTimeout(this._showTimer),window.clearTimeout(this._hideTimer),this._hideNow();for(const[t,e]of this.elementHandlers)t.removeEventListener("mouseenter",e.mouseenter),t.removeEventListener("mouseleave",e.mouseleave),t.removeEventListener("focus",e.focus),t.removeEventListener("blur",e.blur);this.elementHandlers.clear(),"undefined"!=typeof document&&document.removeEventListener("keydown",this._keyRef),this.observer&&(this.observer.disconnect(),this.observer=null),this.tooltip&&this.tooltip.parentNode&&(this.tooltip.parentNode.removeChild(this.tooltip),this.tooltip=null),this.boundElements=new WeakSet}}"undefined"!=typeof window&&(window.Lume=l),t.Lume=l,t.default=l,Object.defineProperties(t,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}})});
//# sourceMappingURL=lume.cjs.map
