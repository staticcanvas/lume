/*! lume v0.20.3 | https://gitlab.com/staticcanvas/lume | MIT */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).Lume={})}(this,function(t){"use strict";var e=Object.defineProperty,i=Object.getOwnPropertySymbols,o=Object.prototype.hasOwnProperty,n=Object.prototype.propertyIsEnumerable,s=(t,i,o)=>i in t?e(t,i,{enumerable:!0,configurable:!0,writable:!0,value:o}):t[i]=o;
/**
   * @fileoverview Lume Tooltip Engine - Lightweight, zero-dependency contextual tooltip engine.
   * @module @staticcanvas/lume
   * @license MIT
   */
let l=0;class r{
/**
     * Initializes a new Lume tooltip instance.
     * @param {LumeOptions} [options={}] - Configuration options for Lume.
     * @param {string} [options.selector='[data-lume], [data-lume-content]'] - Target attribute or selector for auto-initialization.
     * @param {number} [options.offset=14] - Distance in pixels between target element and tooltip.
     * @param {boolean} [options.smart=true] - Enables auto-flip collision detection against viewport boundaries.
     * @param {string} [options.className=''] - Custom CSS class appended to tooltip element.
     * @param {'fade'|'lift'|'scale'|'slide'|'pop'|'blur'|'bounce'|'swing'|'flip'|'none'} [options.motion='fade'] - Visual motion preset.
     * @param {string} [options.icon=''] - Optional application-owned SVG URL shown before the tooltip title.
     * @param {'left'|'center'|'right'} [options.align='center'] - Horizontal alignment for top and bottom tooltip placement.
     * @param {'hover'|'click'} [options.action='hover'] - Trigger interaction model. Click mode supports mouse, touch, and keyboard activation.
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
constructor(t={}){this.options=((t,e)=>{for(var l in e||(e={}))o.call(e,l)&&s(t,l,e[l]);if(i)for(var l of i(e))n.call(e,l)&&s(t,l,e[l]);return t})({selector:"[data-lume], [data-lume-content]",offset:14,smart:!0,className:"",motion:"fade",icon:"",align:"center",action:"hover",motionIntensity:1,showDelay:0,hideDelay:0,allowHTML:!1,container:null,boundary:null,padding:10,autoInit:!0,observeMutations:!0},t),this._validateOptions(),this.tooltip=null,this.activeEl=null,this.observer=null,this.boundElements=new WeakSet,this.elementHandlers=new Map,this.interactionState=new WeakMap,this._showTimer=null,this._hideTimer=null,this._repositionFrame=null,this._resizeObserver=null,this._scrollRef=()=>this.requestReposition(),this._clickRef=t=>{this.activeEl&&"click"===this._getElementConfig(this.activeEl).action&&(t.target===this.activeEl||this.activeEl.contains(t.target)||this.hide())},this._keyRef=t=>{"Escape"===t.key&&this.hide()},this.options.autoInit&&"undefined"!=typeof document&&(this.init(),this.options.observeMutations&&this._initObserver()),"undefined"!=typeof document&&(document.addEventListener("keydown",this._keyRef),document.addEventListener("click",this._clickRef))}
/**
     * Normalizes invalid public options and reports actionable diagnostics.
     * @returns {void}
     * @private
     */_validateOptions(){const t={offset:14,padding:10,showDelay:0,hideDelay:0,motionIntensity:1};for(const[e,i]of Object.entries(t)){const t=Number(this.options[e]);!Number.isFinite(t)||t<0?("undefined"!=typeof console&&"function"==typeof console.warn&&console.warn(`[Lume] Invalid ${e}; using ${i}.`),this.options[e]=i):this.options[e]=t}if(this.options.motionIntensity=Math.max(0,Math.min(3,this.options.motionIntensity)),["hover","click"].includes(this.options.action)||("undefined"!=typeof console&&"function"==typeof console.warn&&console.warn("[Lume] Invalid action; using hover."),this.options.action="hover"),["left","center","right"].includes(this.options.align)||("undefined"!=typeof console&&"function"==typeof console.warn&&console.warn("[Lume] Invalid align; using center."),this.options.align="center"),"string"!=typeof this.options.selector||!this.options.selector.trim())return this.options.selector="[data-lume], [data-lume-content]",void("undefined"!=typeof console&&"function"==typeof console.warn&&console.warn("[Lume] Invalid selector; using [data-lume], [data-lume-content]."));if("undefined"!=typeof document)try{document.querySelector(this.options.selector)}catch(t){this.options.selector="[data-lume], [data-lume-content]","undefined"!=typeof console&&"function"==typeof console.warn&&console.warn("[Lume] Invalid selector; using [data-lume], [data-lume-content].")}}
/**
     * Scans the document and attaches event listeners to matching elements.
     * @returns {void}
     */init(){if("undefined"==typeof document)return;document.querySelectorAll(this.options.selector).forEach(t=>{t instanceof HTMLElement&&this._bindEvents(t)})}
/**
     * Binds interaction events to a target element.
     * @param {HTMLElement} el - Element to bind.
     * @returns {void}
     * @private
     */_bindEvents(t){if(!t||this.boundElements.has(t))return;const e={pointer:!1,focus:!1},i={mouseenter:()=>{"hover"===this._getElementConfig(t).action&&(e.pointer=!0,this.show(t))},mouseleave:()=>{"hover"===this._getElementConfig(t).action&&(e.pointer=!1,e.focus||this.hide())},focus:()=>{"hover"===this._getElementConfig(t).action&&(e.focus=!0,this.show(t))},blur:()=>{"hover"===this._getElementConfig(t).action&&(e.focus=!1,e.pointer||this.hide())},click:()=>{"click"===this._getElementConfig(t).action&&(this.activeEl===t?this.hide():this.show(t))},keydown:e=>{"click"===this._getElementConfig(t).action&&["Enter"," "].includes(e.key)&&(e.preventDefault(),t.click())}};t.addEventListener("mouseenter",i.mouseenter),t.addEventListener("mouseleave",i.mouseleave),t.addEventListener("focus",i.focus),t.addEventListener("blur",i.blur),t.addEventListener("click",i.click),t.addEventListener("keydown",i.keydown),this.interactionState.set(t,e),this.elementHandlers.set(t,i),this.boundElements.add(t)}
/**
     * Initializes MutationObserver to monitor DOM additions and removals.
     * @returns {void}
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
     * @returns {LumeElementConfig}
     */_getElementConfig(t){const e=t.getAttribute("data-lume-title")||"",i=t.getAttribute("data-lume-icon")||this.options.icon||"",o=t.getAttribute("data-lume-align")||this.options.align,n=t.getAttribute("data-lume-content")||t.getAttribute("data-lume")||"",s=t.getAttribute("data-lume-direction")||"top",l=t.getAttribute("data-lume-offset"),r=null!==l?Number.parseInt(l,10):this.options.offset,a=t.getAttribute("data-lume-class")||this.options.className,c=t.getAttribute("data-lume-motion")||this.options.motion,h=t.getAttribute("data-lume-action")||this.options.action,d=t.getAttribute("data-lume-smart"),u=t.getAttribute("data-lume-intensity"),m=null!==u?Number.parseFloat(u):this.options.motionIntensity,p=["fade","lift","scale","slide","pop","blur","bounce","swing","flip","none"].includes(c)?c:"fade";return{title:e,icon:i,align:["left","center","right"].includes(o)?o:"center",content:n,direction:["top","bottom","left","right"].includes(s)?s:"top",offset:Number.isNaN(r)?this.options.offset:r,customClass:a,motion:p,motionIntensity:Number.isFinite(m)?Math.max(0,Math.min(3,m)):this.options.motionIntensity,action:["hover","click"].includes(h)?h:"hover",smart:null===d?this.options.smart:"false"!==d}}
/**
     * Converts the small Lume formatting vocabulary into DOM nodes without parsing HTML.
     * @param {string} value - Plain text with optional Lume formatting tokens.
     * @returns {DocumentFragment}
     * @private
     */_parseContent(t){var e;const i=document.createDocumentFragment(),o=[{name:null,node:i}],n=/\{([^{}]+)\}/g,s={b:"strong",i:"em",c:"code",s:"small",l:"span",u:"u",mark:"mark",kbd:"kbd",ol:"ol",ul:"ul",li:"li"},l=new Set(["b","i","c","s","l","u","mark","kbd"]),r=new Set(["blue","mint","peach","lavender","coral","lemon","sky","rose"]);let a,c=0;const h=t=>{t&&o[o.length-1].node.appendChild(document.createTextNode(t))};for(;null!==(a=n.exec(t));){h(t.slice(c,a.index));const i=a[1].trim().toLowerCase();if("br"===i)o[o.length-1].node.appendChild(document.createElement("br"));else if(i.startsWith("/")){const t=i.slice(1),n=o[o.length-1];o.length>1&&(n.name===t||(null==(e=n.closers)?void 0:e.includes(t)))?o.pop():h(a[0])}else if(i.includes(":")){const t=i.split(":").map(t=>t.trim()).filter(Boolean);if(t.length>1&&t.every(t=>l.has(t)||t.startsWith("sp-")&&r.has(t.slice(3)))){let e=o[o.length-1].node;t.forEach(t=>{const i=document.createElement(t.startsWith("sp-")?"span":s[t]);"l"===t&&(i.className="lume-large"),t.startsWith("sp-")&&(i.className=`lume-sp-${t.slice(3)}`),e.appendChild(i),e=i}),o.push({name:"lme",node:e,closers:["lme"]})}else h(a[0])}else if(s[i]){const t=document.createElement(s[i]);"l"===i&&(t.className="lume-large"),o[o.length-1].node.appendChild(t),o.push({name:i,node:t,closers:[i,"lme"]})}else h(a[0]);c=n.lastIndex}return h(t.slice(c)),i}
/**
     * Schedules a single animation-frame position update.
     * @returns {void}
     */requestReposition(){this.activeEl&&this.tooltip&&null===this._repositionFrame&&(this._repositionFrame=window.requestAnimationFrame(()=>{this._repositionFrame=null,this.reposition()}))}
/**
     * Recalculates coordinates and updates tooltip position on screen.
     * @param {boolean} [activate=true] Whether to apply the active visual state.
     * @returns {void}
     */reposition(t=!0){if(!this.activeEl||!this.tooltip)return;const e=this._getElementConfig(this.activeEl),i=["lume-tooltip",...t?["lume-active"]:["lume-positioning"],`lume-dir-${e.direction}`,`lume-motion-${e.motion}`];e.customClass&&i.push(e.customClass),this.tooltip.className=i.join(" ");const o=this.activeEl.getBoundingClientRect(),n=this.tooltip.getBoundingClientRect();let s=e.direction;const l=e.offset,r=this.options.container&&this.options.container!==document.body?this.options.container:null,a=null==r?void 0:r.getBoundingClientRect(),c=(null==r?void 0:r.scrollLeft)||0,h=(null==r?void 0:r.scrollTop)||0,d=window.pageYOffset||document.documentElement.scrollTop||0,u=window.pageXOffset||document.documentElement.scrollLeft||0,m=r?o.left-a.left+c:o.left+u,p=r?o.top-a.top+h:o.top+d,f=r?o.right-a.left+c:o.right+u,v=r?o.bottom-a.top+h:o.bottom+d,w=this.options.boundary||r,b=null==w?void 0:w.getBoundingClientRect(),g=w?w.clientWidth:window.innerWidth,y=w?w.clientHeight:window.innerHeight,E=w?r?b.left-a.left+c:b.left+u:u,_=w?r?b.top-a.top+h:b.top+d:d;if(e.smart){const t=p-_,e=_+y-v,i=m-E,o=E+g-f;"top"===s&&t<n.height+l&&e>t?s="bottom":"bottom"===s&&e<n.height+l&&t>e?s="top":"left"===s&&i<n.width+l&&o>i?s="right":"right"===s&&o<n.width+l&&i>o&&(s="left")}const L=["lume-tooltip",...t?["lume-active"]:["lume-positioning"],`lume-dir-${s}`,`lume-motion-${e.motion}`];e.customClass&&L.push(e.customClass),this.tooltip.className=L.join(" ");let k=0,M=0;switch(s){case"top":k=p-n.height-l,M="left"===e.align?m:"right"===e.align?f-n.width:m+o.width/2-n.width/2;break;case"bottom":k=v+l,M="left"===e.align?m:"right"===e.align?f-n.width:m+o.width/2-n.width/2;break;case"left":k=p+o.height/2-n.height/2,M=m-n.width-l;break;case"right":k=p+o.height/2-n.height/2,M=f+l}const T=Math.max(0,Number(this.options.padding)||0),x=E+T,C=E+g-n.width-T,N=_+T,A=_+y-n.height-T;M=Math.max(x,Math.min(M,C)),k=Math.max(N,Math.min(k,A));const O=m+o.width/2,R=p+o.height/2,I=Math.max(12,Math.min(n.width-12,O-M)),S=Math.max(12,Math.min(n.height-12,R-k)),H="slide"===e.motion?"left"===s?"6px":"right"===s?"-6px":"0px":"0px",F="lift"===e.motion?"6px":"slide"===e.motion?"top"===s?"6px":"bottom"===s?"-6px":"0px":"0px";this.tooltip.style.setProperty("--lume-x",`${Math.round(M)}px`),this.tooltip.style.setProperty("--lume-y",`${Math.round(k)}px`),this.tooltip.style.setProperty("--lume-from-x",H),this.tooltip.style.setProperty("--lume-from-y",F),this.tooltip.style.setProperty("--lume-motion-intensity",String(e.motionIntensity)),this.tooltip.style.setProperty("--lume-arrow-x",`${Math.round(I)}px`),this.tooltip.style.setProperty("--lume-arrow-y",`${Math.round(S)}px`)}
/**
     * Activates and positions tooltip for a specified target element.
     * @param {HTMLElement} el - Element to show tooltip for.
     * @returns {void}
     */show(t){if(!(t&&t instanceof HTMLElement))return;window.clearTimeout(this._hideTimer),window.clearTimeout(this._showTimer);const e=Math.max(0,Number(this.options.showDelay)||0);0!==e?this._showTimer=window.setTimeout(()=>this._showNow(t),e):this._showNow(t)}
/**
     * Populates and displays the reusable tooltip node without applying the show delay.
     * @param {HTMLElement} el - Trigger element to display.
     * @returns {void}
     * @private
     */_showNow(t){var e;if(!(t&&t instanceof HTMLElement))return;this.tooltip||this._create(),this.tooltip.style.display="none";const i=this.activeEl;this.activeEl=t;const o=this._getElementConfig(t),n=this.tooltip.querySelector(".lume-header"),s=this.tooltip.querySelector(".lume-content");if(n){n.replaceChildren();let t=!1;if(o.icon)try{const e=new URL(o.icon,document.baseURI);if(["http:","https:"].includes(e.protocol)){const i=document.createElement("img");i.className="lume-title-icon",i.src=e.href,i.alt="",i.setAttribute("aria-hidden","true"),n.appendChild(i),t=!0}}catch(t){}o.title&&n.appendChild(this._parseContent(o.title)),n.style.display=o.title||t?"flex":"none"}s&&(this.options.allowHTML?s.innerHTML=o.content:s.replaceChildren(this._parseContent(o.content))),null==i||i.removeAttribute("aria-describedby"),this.tooltip.id||(l+=1,this.tooltip.id=`lume-tooltip-${l}`),t.setAttribute("aria-describedby",this.tooltip.id),this.tooltip.setAttribute("aria-hidden","false"),this.tooltip.style.display="flex",this.reposition(!1),this.tooltip.classList.add("lume-no-entry"),this.tooltip.classList.add("lume-active"),window.setTimeout(()=>{this.tooltip&&this.activeEl===t&&this.tooltip.classList.remove("lume-positioning")},0),"undefined"!=typeof ResizeObserver&&(null==(e=this._resizeObserver)||e.disconnect(),this._resizeObserver=new ResizeObserver(()=>this.requestReposition()),this._resizeObserver.observe(this.tooltip),this._resizeObserver.observe(t)),window.addEventListener("scroll",this._scrollRef,{passive:!0}),window.addEventListener("resize",this._scrollRef,{passive:!0})}
/**
     * Deactivates the tooltip.
     * @returns {void}
     */hide(){if(window.clearTimeout(this._showTimer),window.clearTimeout(this._hideTimer),!this.tooltip)return;const t=Math.max(0,Number(this.options.hideDelay)||0);0!==t?this._hideTimer=window.setTimeout(()=>this._hideNow(),t):this._hideNow()}
/**
     * Updates the active trigger's data and refreshes the visible tooltip.
     * @param {HTMLElement} el - Trigger element to update.
     * @param {Partial<LumeElementConfig>} values - Values to write to the trigger.
     * @returns {void}
     */update(t,e={}){if(!(t&&t instanceof HTMLElement&&e&&"object"==typeof e))return;const i={title:"data-lume-title",content:"data-lume-content",direction:"data-lume-direction",offset:"data-lume-offset",motion:"data-lume-motion",intensity:"data-lume-intensity",action:"data-lume-action",icon:"data-lume-icon",align:"data-lume-align",smart:"data-lume-smart"};for(const[o,n]of Object.entries(i))void 0!==e[o]&&t.setAttribute(n,String(e[o]));this.activeEl===t&&this._showNow(t)}
/**
     * Hides the tooltip immediately and removes active positioning listeners.
     * @returns {void}
     * @private
     */_hideNow(){var t,e;this.tooltip&&(this.tooltip.classList.remove("lume-active"),this.tooltip.setAttribute("aria-hidden","true")),null==(t=this.activeEl)||t.removeAttribute("aria-describedby"),"undefined"!=typeof window&&(window.removeEventListener("scroll",this._scrollRef),window.removeEventListener("resize",this._scrollRef)),null!==this._repositionFrame&&"undefined"!=typeof window&&(window.cancelAnimationFrame(this._repositionFrame),this._repositionFrame=null),null==(e=this._resizeObserver)||e.disconnect(),this._resizeObserver=null,this.activeEl=null}
/**
     * Disconnects observers, event listeners, and removes the tooltip DOM node.
     * @returns {void}
     */destroy(){window.clearTimeout(this._showTimer),window.clearTimeout(this._hideTimer),this._hideNow();for(const[t,e]of this.elementHandlers)t.removeEventListener("mouseenter",e.mouseenter),t.removeEventListener("mouseleave",e.mouseleave),t.removeEventListener("focus",e.focus),t.removeEventListener("blur",e.blur),t.removeEventListener("click",e.click),t.removeEventListener("keydown",e.keydown);this.elementHandlers.clear(),"undefined"!=typeof document&&(document.removeEventListener("keydown",this._keyRef),document.removeEventListener("click",this._clickRef)),this.observer&&(this.observer.disconnect(),this.observer=null),this.tooltip&&this.tooltip.parentNode&&(this.tooltip.parentNode.removeChild(this.tooltip),this.tooltip=null),this.boundElements=new WeakSet}}"undefined"!=typeof window&&(window.Lume=r),t.Lume=r,t.default=r,Object.defineProperties(t,{__esModule:{value:!0},[Symbol.toStringTag]:{value:"Module"}})});
//# sourceMappingURL=lume.cjs.map
