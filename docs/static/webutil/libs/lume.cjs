/*! lume v0.3.0 | https://gitlab.com/staticcanvas/lume | MIT */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).Lume={})}(this,function(t){"use strict";var e=Object.defineProperty,i=Object.getOwnPropertySymbols,o=Object.prototype.hasOwnProperty,n=Object.prototype.propertyIsEnumerable,s=(t,i,o)=>i in t?e(t,i,{enumerable:!0,configurable:!0,writable:!0,value:o}):t[i]=o;
/**
   * @fileoverview Lume Tooltip Engine - Lightweight, zero-dependency contextual tooltip engine.
   * @module @staticcanvas/lume
   * @license MIT
   */
let l=0;class r{
/**
     * Initializes a new Lume tooltip instance.
     * @param {Object} [options={}] - Configuration options for Lume.
     * @param {string} [options.selector='[data-lume], [data-lume-content]'] - Target attribute or selector for auto-initialization.
     * @param {number} [options.offset=12] - Distance in pixels between target element and tooltip.
     * @param {boolean} [options.smart=true] - Enables auto-flip collision detection against viewport boundaries.
     * @param {string} [options.className=''] - Custom CSS class appended to tooltip element.
     * @param {'fade'|'lift'|'scale'|'slide'|'pop'|'blur'|'bounce'|'swing'|'flip'|'none'} [options.motion='fade'] - Visual motion preset.
     * @param {number} [options.motionIntensity=1] - Scales the strength of the selected motion preset from 0 to 3.
     * @param {number} [options.showDelay=0] - Delay in milliseconds before showing a tooltip.
     * @param {number} [options.hideDelay=0] - Delay in milliseconds before hiding a tooltip.
     * @param {boolean} [options.allowHTML=false] - Render trusted data-lume-content as HTML when explicitly enabled.
     * @param {HTMLElement} [options.container] - DOM element to append tooltip to (defaults to document.body).
     * @param {HTMLElement} [options.boundary] - Element whose visible bounds constrain the tooltip.
     * @param {number} [options.padding=10] - Minimum distance from the positioning boundary.
     * @param {boolean} [options.autoInit=true] - Automatically bind matching elements and observe DOM mutations.
     * @param {boolean} [options.observeMutations=true] - Automatically bind matching elements added after initialization.
     */
constructor(t={}){this.options=((t,e)=>{for(var l in e||(e={}))o.call(e,l)&&s(t,l,e[l]);if(i)for(var l of i(e))n.call(e,l)&&s(t,l,e[l]);return t})({selector:"[data-lume], [data-lume-content]",offset:12,smart:!0,className:"",motion:"fade",motionIntensity:1,showDelay:0,hideDelay:0,allowHTML:!1,container:null,boundary:null,padding:10,autoInit:!0,observeMutations:!0},t),this._validateOptions(),this.tooltip=null,this.activeEl=null,this.observer=null,this.boundElements=new WeakSet,this.elementHandlers=new Map,this.interactionState=new WeakMap,this._showTimer=null,this._hideTimer=null,this._repositionFrame=null,this._resizeObserver=null,this._scrollRef=()=>this.requestReposition(),this._keyRef=t=>{"Escape"===t.key&&this.hide()},this.options.autoInit&&"undefined"!=typeof document&&(this.init(),this.options.observeMutations&&this._initObserver()),"undefined"!=typeof document&&document.addEventListener("keydown",this._keyRef)}
/**
     * Normalizes invalid public options and reports actionable diagnostics.
     * @private
     */_validateOptions(){const t={offset:12,padding:10,showDelay:0,hideDelay:0,motionIntensity:1};for(const[e,i]of Object.entries(t)){const t=Number(this.options[e]);!Number.isFinite(t)||t<0?("undefined"!=typeof console&&"function"==typeof console.warn&&console.warn(`[Lume] Invalid ${e}; using ${i}.`),this.options[e]=i):this.options[e]=t}if(this.options.motionIntensity=Math.max(0,Math.min(3,this.options.motionIntensity)),"string"!=typeof this.options.selector||!this.options.selector.trim())return this.options.selector="[data-lume], [data-lume-content]",void("undefined"!=typeof console&&"function"==typeof console.warn&&console.warn("[Lume] Invalid selector; using [data-lume], [data-lume-content]."));if("undefined"!=typeof document)try{document.querySelector(this.options.selector)}catch(t){this.options.selector="[data-lume], [data-lume-content]","undefined"!=typeof console&&"function"==typeof console.warn&&console.warn("[Lume] Invalid selector; using [data-lume], [data-lume-content].")}}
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
     */_create(){if(this.tooltip)return this.tooltip;const t=document.createElement("div");t.className="lume-tooltip",t.setAttribute("role","tooltip"),t.setAttribute("aria-hidden","true"),t.style.display="none",t.innerHTML='<div class="lume-header"></div><div class="lume-content"></div><div class="lume-arrow"></div>';return(this.options.container||document.body).appendChild(t),this.tooltip=t,t}
/**
     * Resolves configuration for a specific trigger element.
     * @param {HTMLElement} el - Trigger element.
     * @private
     * @returns {{ title: string, content: string, direction: string, offset: number, customClass: string, motion: string, motionIntensity: number }}
     */_getElementConfig(t){const e=t.getAttribute("data-lume-title")||"",i=t.getAttribute("data-lume-content")||t.getAttribute("data-lume")||"",o=t.getAttribute("data-lume-direction")||"top",n=t.getAttribute("data-lume-offset"),s=null!==n?Number.parseInt(n,10):this.options.offset,l=t.getAttribute("data-lume-class")||this.options.className,r=t.getAttribute("data-lume-motion")||this.options.motion,a=t.getAttribute("data-lume-intensity"),d=null!==a?Number.parseFloat(a):this.options.motionIntensity,h=["fade","lift","scale","slide","pop","blur","bounce","swing","flip","none"].includes(r)?r:"fade";return{title:e,content:i,direction:["top","bottom","left","right"].includes(o)?o:"top",offset:Number.isNaN(s)?this.options.offset:s,customClass:l,motion:h,motionIntensity:Number.isFinite(d)?Math.max(0,Math.min(3,d)):this.options.motionIntensity}}
/**
     * Converts the small Lume formatting vocabulary into DOM nodes without parsing HTML.
     * @param {string} value - Plain text with optional Lume formatting tokens.
     * @returns {DocumentFragment}
     * @private
     */_parseContent(t){const e=document.createDocumentFragment(),i=[{name:null,node:e}],o=/\{(\/)?(b|i|c|s|l|u|mark|kbd|br)\}/gi,n={b:"strong",i:"em",c:"code",s:"small",l:"span",u:"u",mark:"mark",kbd:"kbd"};let s,l=0;const r=t=>{t&&i[i.length-1].node.appendChild(document.createTextNode(t))};for(;null!==(s=o.exec(t));){r(t.slice(l,s.index));const e=Boolean(s[1]),a=s[2].toLowerCase();if("br"!==a||e)if(e)i.length>1&&i[i.length-1].name===a?i.pop():r(s[0]);else{const t=document.createElement(n[a]);"l"===a&&(t.className="lume-large"),i[i.length-1].node.appendChild(t),i.push({name:a,node:t})}else i[i.length-1].node.appendChild(document.createElement("br"));l=o.lastIndex}return r(t.slice(l)),e}
/**
     * Recalculates coordinates and updates tooltip position on screen.
     * @returns {void}
     */requestReposition(){this.activeEl&&this.tooltip&&null===this._repositionFrame&&(this._repositionFrame=window.requestAnimationFrame(()=>{this._repositionFrame=null,this.reposition()}))}reposition(t=!0){if(!this.activeEl||!this.tooltip)return;const e=this._getElementConfig(this.activeEl),i=["lume-tooltip",...t?["lume-active"]:[],`lume-dir-${e.direction}`,`lume-motion-${e.motion}`];e.customClass&&i.push(e.customClass),this.tooltip.className=i.join(" ");const o=this.activeEl.getBoundingClientRect(),n=this.tooltip.getBoundingClientRect();let s=e.direction;const l=e.offset,r=this.options.container&&this.options.container!==document.body?this.options.container:null,a=null==r?void 0:r.getBoundingClientRect(),d=(null==r?void 0:r.scrollLeft)||0,h=(null==r?void 0:r.scrollTop)||0,u=window.pageYOffset||document.documentElement.scrollTop||0,c=window.pageXOffset||document.documentElement.scrollLeft||0,m=r?o.left-a.left+d:o.left+c,p=r?o.top-a.top+h:o.top+u,f=r?o.right-a.left+d:o.right+c,b=r?o.bottom-a.top+h:o.bottom+u,v=this.options.boundary||r,w=null==v?void 0:v.getBoundingClientRect(),y=v?v.clientWidth:window.innerWidth,g=v?v.clientHeight:window.innerHeight,_=v?r?w.left-a.left+d:w.left+c:c,E=v?r?w.top-a.top+h:w.top+u:u;if(this.options.smart){const t=p-E,e=E+g-b,i=m-_,o=_+y-f;"top"===s&&t<n.height+l&&e>t?s="bottom":"bottom"===s&&e<n.height+l&&t>e?s="top":"left"===s&&i<n.width+l&&o>i?s="right":"right"===s&&o<n.width+l&&i>o&&(s="left")}const M=["lume-tooltip",...t?["lume-active"]:[],`lume-dir-${s}`,`lume-motion-${e.motion}`];e.customClass&&M.push(e.customClass),this.tooltip.className=M.join(" ");let L=0,x=0;switch(s){case"top":L=p-n.height-l,x=m+o.width/2-n.width/2;break;case"bottom":L=b+l,x=m+o.width/2-n.width/2;break;case"left":L=p+o.height/2-n.height/2,x=m-n.width-l;break;case"right":L=p+o.height/2-n.height/2,x=f+l}const T=Math.max(0,Number(this.options.padding)||0),N=_+T,O=_+y-n.width-T,C=E+T,A=E+g-n.height-T;x=Math.max(N,Math.min(x,O)),L=Math.max(C,Math.min(L,A));const k=m+o.width/2,R=p+o.height/2,I=Math.max(12,Math.min(n.width-12,k-x)),H=Math.max(12,Math.min(n.height-12,R-L)),S="slide"===e.motion?"left"===s?"6px":"right"===s?"-6px":"0px":"0px",F="lift"===e.motion?"6px":"slide"===e.motion?"top"===s?"6px":"bottom"===s?"-6px":"0px":"0px";this.tooltip.style.setProperty("--lume-x",`${Math.round(x)}px`),this.tooltip.style.setProperty("--lume-y",`${Math.round(L)}px`),this.tooltip.style.setProperty("--lume-from-x",S),this.tooltip.style.setProperty("--lume-from-y",F),this.tooltip.style.setProperty("--lume-motion-intensity",String(e.motionIntensity)),this.tooltip.style.setProperty("--lume-arrow-x",`${Math.round(I)}px`),this.tooltip.style.setProperty("--lume-arrow-y",`${Math.round(H)}px`)}
/**
     * Activates and positions tooltip for a specified target element.
     * @param {HTMLElement} el - Element to show tooltip for.
     * @returns {void}
     */show(t){if(!(t&&t instanceof HTMLElement))return;window.clearTimeout(this._hideTimer),window.clearTimeout(this._showTimer);const e=Math.max(0,Number(this.options.showDelay)||0);0!==e?this._showTimer=window.setTimeout(()=>this._showNow(t),e):this._showNow(t)}_showNow(t){var e;if(!(t&&t instanceof HTMLElement))return;this.tooltip||this._create(),this.tooltip.style.display="none";const i=this.activeEl;this.activeEl=t;const o=this._getElementConfig(t),n=this.tooltip.querySelector(".lume-header"),s=this.tooltip.querySelector(".lume-content");n&&(n.textContent=o.title,n.style.display=o.title?"block":"none"),s&&(this.options.allowHTML?s.innerHTML=o.content:s.replaceChildren(this._parseContent(o.content))),null==i||i.removeAttribute("aria-describedby"),this.tooltip.id||(l+=1,this.tooltip.id=`lume-tooltip-${l}`),t.setAttribute("aria-describedby",this.tooltip.id),this.tooltip.setAttribute("aria-hidden","false"),this.tooltip.style.display="flex",this.reposition(!1),this.tooltip.classList.add("lume-active"),"undefined"!=typeof ResizeObserver&&(null==(e=this._resizeObserver)||e.disconnect(),this._resizeObserver=new ResizeObserver(()=>this.requestReposition()),this._resizeObserver.observe(this.tooltip),this._resizeObserver.observe(t)),window.addEventListener("scroll",this._scrollRef,{passive:!0}),window.addEventListener("resize",this._scrollRef,{passive:!0})}
/**
     * Deactivates the tooltip.
     * @returns {void}
     */hide(){if(window.clearTimeout(this._showTimer),window.clearTimeout(this._hideTimer),!this.tooltip)return;const t=Math.max(0,Number(this.options.hideDelay)||0);0!==t?this._hideTimer=window.setTimeout(()=>this._hideNow(),t):this._hideNow()}
/**
     * Updates the active trigger's data and refreshes the visible tooltip.
     * @param {HTMLElement} el - Trigger element to update.
     * @param {Object} values - Values to write to the trigger.
     * @returns {void}
     */update(t,e={}){if(!(t&&t instanceof HTMLElement&&e&&"object"==typeof e))return;const i={title:"data-lume-title",content:"data-lume-content",direction:"data-lume-direction",offset:"data-lume-offset",motion:"data-lume-motion",intensity:"data-lume-intensity"};for(const[o,n]of Object.entries(i))void 0!==e[o]&&t.setAttribute(n,String(e[o]));this.activeEl===t&&this._showNow(t)}_hideNow(){var t,e;this.tooltip&&(this.tooltip.classList.remove("lume-active"),this.tooltip.setAttribute("aria-hidden","true")),null==(t=this.activeEl)||t.removeAttribute("aria-describedby"),"undefined"!=typeof window&&(window.removeEventListener("scroll",this._scrollRef),window.removeEventListener("resize",this._scrollRef)),null!==this._repositionFrame&&"undefined"!=typeof window&&(window.cancelAnimationFrame(this._repositionFrame),this._repositionFrame=null),null==(e=this._resizeObserver)||e.disconnect(),this._resizeObserver=null,this.activeEl=null}
/**
     * Disconnects observers, event listeners, and removes the tooltip DOM node.
     * @returns {void}
     */destroy(){window.clearTimeout(this._showTimer),window.clearTimeout(this._hideTimer),this._hideNow();for(const[t,e]of this.elementHandlers)t.removeEventListener("mouseenter",e.mouseenter),t.removeEventListener("mouseleave",e.mouseleave),t.removeEventListener("focus",e.focus),t.removeEventListener("blur",e.blur);this.elementHandlers.clear(),"undefined"!=typeof document&&document.removeEventListener("keydown",this._keyRef),this.observer&&(this.observer.disconnect(),this.observer=null),this.tooltip&&this.tooltip.parentNode&&(this.tooltip.parentNode.removeChild(this.tooltip),this.tooltip=null),this.boundElements=new WeakSet}}"undefined"!=typeof window&&(window.Lume=r),t.Lume=r,t.default=r,Object.defineProperties(t,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}})});
//# sourceMappingURL=lume.cjs.map
