var i=function(c,e,t,o){var h=arguments.length,r=h<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,m;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(c,e,t,o);else for(var d=c.length-1;d>=0;d--)(m=c[d])&&(r=(h<3?m(r):h>3?m(e,t,r):m(e,t))||r);return h>3&&r&&Object.defineProperty(e,t,r),r},l;import{surfaceLayerAttributes as x}from"../shared/surface-layer.js";import{css as A,html as L,LitElement as D}from"lit";import{customElement as P,property as n,state as F}from"lit/decorators.js";import{getEspBus as p}from"../shared/bus-events.js";import{GoverningRootObserver as O}from"../shared/governing-root.js";import{getComponentPropertyAnalysis as k}from"../shared/component-property-normalizer.js";import{addComponentPropertyResets as I}from"../shared/component-property-resets.js";import{ScopedStyleDeclarations as z}from"../shared/scoped-style-declarations.js";import{subscribeToRootEvent as W}from"../shared/root-event-subscription.js";import{DEFAULT_LIGHT_THEME as v,DEFAULT_DARK_THEME as y,encodeTheme as T,parseTheme as f,mergeTheme as w}from"../shared/theme-core.js";import{extractFamily as u,isLocalFontFamily as B,removeRuntimeGoogleFontLinks as C,syncRuntimeGoogleFontLink as _}from"../shared/font-helpers.js";import{computeThemeProperties as U}from"./helpers/compute-theme-properties.js";import{registerImageTexture as G,registeredImageTextures as M}from"../shared/image-texture-registry.js";import{registerImageTexture as re,registeredImageTextures as ie,BUILT_IN_IMAGE_TEXTURES as ne}from"../shared/image-texture-registry.js";const E=1e3;let s=l=class extends D{static registerTexture(e,t){G(e,t)}static registeredTextures(){return M()}subscribeScoped(e,t){return W(this,e,t)}get virtualViewportWidth(){return this.virtualViewportWidthBacker}set virtualViewportWidth(e){const t=typeof e=="number"&&Number.isFinite(e)&&e>0?e:void 0,o=this.virtualViewportWidthBacker;this.virtualViewportWidthBacker=t,t===void 0?this.hasAttribute("virtual-viewport-width")&&this.removeAttribute("virtual-viewport-width"):this.getAttribute("virtual-viewport-width")!==String(t)&&this.setAttribute("virtual-viewport-width",String(t)),this.requestUpdate("virtualViewportWidth",o)}get lightTheme(){return this.lightThemeAttr?f(this.lightThemeAttr):null}set lightTheme(e){this.lightThemeAttr=e?T(e):""}get darkTheme(){return this.darkThemeAttr?f(this.darkThemeAttr):null}set darkTheme(e){this.darkThemeAttr=e?T(e):""}get themeSettled(){return this.themeReadyState}whenThemeSettled(){return this.themeReadyState?Promise.resolve():new Promise(e=>{this.themeSettleWaiters.push(e)})}get hasAuthorTheme(){return!!(this.scheme==="dark"?this.darkThemeAttr:this.lightThemeAttr)}settleTheme(){if(this.themeSettleTimer!==void 0&&(clearTimeout(this.themeSettleTimer),this.themeSettleTimer=void 0),this.themeReadyState)return;this.themeReadyState=!0;const e=this.themeSettleWaiters;this.themeSettleWaiters=[];for(const t of e)t()}get scheme(){return this.schemeBacker}set scheme(e){const t=e==="dark"?"dark":e==="light"?"light":"",o=this.schemeBacker,h=this.schemeExplicitlySet;this.resolvingDefaultScheme||(this.schemeExplicitlySet=t.length>0);const r=t||this.resolveDefaultScheme();h!==this.schemeExplicitlySet&&this.isConnected&&this.syncSystemSchemeListener(),r!==o&&(this.schemeBacker=r,this.requestUpdate("scheme",o),this.themeEventsReady&&(this.resolveThemes(),p().publish("scheme-changed",{scheme:r,correlationId:this.correlationId})))}get seedColor(){return this.activeTheme.seedColor}injectGoogleFontLink(e,t,o){const h=`${this.correlationId}-${e}`,r=B(t)?"":t;_({owner:`root:${h}`,family:r,weight:o,enabled:this.googleFontLoading!=="none"})}syncGoogleFontLinks(){this.googleFontLoading==="none"&&this.removeRuntimeGoogleFontLinks();const e=this.activeTheme;this.injectGoogleFontLink("body",u(e.fontBody),e.fontWeightBody),this.injectGoogleFontLink("headings",u(e.fontHeadings),e.fontWeightHeadings),this.injectGoogleFontLink("brand",u(e.fontBrand),e.fontWeightBrand),this.injectGoogleFontLink("menu",u(e.fontMenu),e.fontWeightMenu),this.injectGoogleFontLink("monospace",u(e.fontMonospace),e.fontWeightMonospace)}removeRuntimeGoogleFontLinks(){C(`root:${this.correlationId}-`),C(`picker:${this.correlationId}:`,this.ownerDocument)}constructor(){super(),this.outerRootObserver=new O(this,(t,o)=>{t!==o&&(this.outerComponentCandidates=void 0,this.applyComponentProperties(),t&&this.outerRootObserver.whenReady(this.syncOuterComponentCandidates))}),this.componentDeclarations=new z(this),this.componentProperties={},this.schemeBacker="",this.schemeExplicitlySet=!1,this.resolvingDefaultScheme=!1,this.themeEventsReady=!1,this.systemSchemeQuery=null,this.lastSeedColor="",this.resolvedLightThemeAttr="",this.resolvedDarkThemeAttr="",this.resolvedLightTheme={...v},this.resolvedDarkTheme={...y},this.appliedThemeProperties=new Set,this.documentClickRegistrationActive=!1,this.correlationId=globalThis.crypto?.randomUUID?.()??Math.random().toString(36),this.lightThemeAttr="",this.darkThemeAttr="",this.fontCSSRoot="/css/fonts/",this.fontDefinitionsUrl="",this.googleFontLoading="auto",this.iconSpriteUrl="/assets/icons.svg",this.themePending=!1,this.themeReadyState=!1,this.themeSettleWaiters=[],this.warnedThemeSettleTimeout=!1,this.defaultScheme="light",this.syncOuterComponentCandidates=t=>{const{candidates:o}=k(t.activeTheme);o!==this.outerComponentCandidates&&(this.outerComponentCandidates=o,this.applyComponentProperties())},this.resizeObserver=new ResizeObserver(()=>{p().publish("window-resized",{emWidth:window.innerWidth/parseFloat(getComputedStyle(document.documentElement).fontSize),emHeight:window.innerHeight/parseFloat(getComputedStyle(document.documentElement).fontSize),pxWidth:window.innerWidth,pxHeight:window.innerHeight})}),this.handleSystemSchemeChange=t=>{this.schemeExplicitlySet||this.defaultScheme!=="system"||(this.resolvingDefaultScheme=!0,this.scheme=t.matches?"dark":"light",this.resolvingDefaultScheme=!1)};const e=()=>{const t=this.outerRootObserver.root;t&&this.syncOuterComponentCandidates(t)};this.outerRootObserver.subscribe("scheme-changed",e),this.outerRootObserver.subscribe("theme-changed",e)}applyComponentProperties(){const e={...this.componentProperties};this.outerComponentCandidates&&I(e,this.outerComponentCandidates),this.componentDeclarations.apply(e)}get activeTheme(){return this.scheme==="dark"?this.resolvedDarkTheme:this.resolvedLightTheme}resolveThemes(){if(this.lightThemeAttr!==this.resolvedLightThemeAttr){this.resolvedLightThemeAttr=this.lightThemeAttr;const e=f(this.lightThemeAttr);this.resolvedLightTheme=e?w(v,e):{...v}}if(this.darkThemeAttr!==this.resolvedDarkThemeAttr){this.resolvedDarkThemeAttr=this.darkThemeAttr;const e=f(this.darkThemeAttr);this.resolvedDarkTheme=e?w(y,e):{...y}}}connectedCallback(){super.connectedCallback(),this.outerRootObserver.connect(),this.registerDocumentClickBridge(),this.resizeObserver.observe(this),this.hasUpdated&&(this.applyDefaultScheme(),this.syncGoogleFontLinks(),this.hasAuthorTheme||this.startThemeSettleTimer())}willUpdate(e){const t=["lightThemeAttr","darkThemeAttr"];(!this.lastSeedColor||t.some(a=>e.has(a)))&&(this.resolveThemes(),this.themeEventsReady&&p().publish("theme-changed",{correlationId:this.correlationId})),this.hasAuthorTheme&&this.settleTheme();const h=this.activeTheme,{root:r,candidates:m}=k(h),d=U(h,this.scheme==="dark"?"dark":"light",void 0,{viewportWidth:this.virtualViewportWidth},{surface:r}),S={};for(const a of m)Object.prototype.hasOwnProperty.call(d,a)&&(S[a]=d[a],delete d[a]);this.componentProperties=S,this.applyComponentProperties();const b=new Set(Object.keys(d));for(const a of this.appliedThemeProperties)b.has(a)||this.style.removeProperty(a);for(const[a,R]of Object.entries(d))this.style.setProperty(a,R);this.appliedThemeProperties=b;const g=this.activeTheme.seedColor;this.themeEventsReady&&this.lastSeedColor&&this.lastSeedColor!==g&&p().publish("seed-color-changed",{seedColor:g,correlationId:this.correlationId}),this.lastSeedColor=g,this.themeEventsReady&&e.has("iconSpriteUrl")&&p().publish("icon-sprite-url-changed",{iconSpriteUrl:this.iconSpriteUrl,correlationId:this.correlationId}),this.syncGoogleFontLinks()}firstUpdated(){const e=this.activeTheme.stylesheets;if(e.length)for(const t of e){const o=document.createElement("link");o.rel="stylesheet",o.href=t,document.head.appendChild(o)}if(!document.getElementById("esp-root-base-styles")){const t=document.createElement("style");t.id="esp-root-base-styles",t.textContent=l.lightDomStyles,document.head.appendChild(t)}this.applyDefaultScheme(),this.lastSeedColor=this.activeTheme.seedColor,this.themeEventsReady=!0,this.startThemeSettleTimer()}startThemeSettleTimer(){if(this.themeReadyState||this.themeSettleTimer!==void 0)return;this.themeSettleDeadline??=performance.now()+E;const e=Math.max(0,this.themeSettleDeadline-performance.now());if(e===0){this.closeThemeWindow();return}this.themeSettleTimer=setTimeout(()=>this.closeThemeWindow(),e)}closeThemeWindow(){this.themeSettleTimer=void 0,this.themePending&&!this.warnedThemeSettleTimeout&&(this.warnedThemeSettleTimeout=!0,console.warn(`Espalier root: theme-pending was declared but no ${this.scheme} theme arrived within ${E}ms, so the default palette is rendering. Assign ${this.scheme==="dark"?"darkTheme":"lightTheme"} (or remove theme-pending).`)),this.settleTheme()}updated(e){this.toggleAttribute("data-theme-ready",this.themeReadyState),(e.has("defaultScheme")||e.has("scheme"))&&!this.schemeExplicitlySet&&this.applyDefaultScheme()}disconnectedCallback(){this.outerRootObserver.disconnect(),this.themeSettleTimer!==void 0&&(clearTimeout(this.themeSettleTimer),this.themeSettleTimer=void 0),this.unregisterDocumentClickBridge(),this.systemSchemeQuery?.removeEventListener("change",this.handleSystemSchemeChange),this.systemSchemeQuery=null,this.resizeObserver.disconnect(),this.removeRuntimeGoogleFontLinks(),super.disconnectedCallback()}registerDocumentClickBridge(){this.documentClickRegistrationActive||(this.documentClickRegistrationActive=!0,l.connectedRootCount+=1,l.connectedRootCount===1&&document.addEventListener("click",l.handleDocumentClick))}unregisterDocumentClickBridge(){this.documentClickRegistrationActive&&(this.documentClickRegistrationActive=!1,l.connectedRootCount=Math.max(0,l.connectedRootCount-1),l.connectedRootCount===0&&document.removeEventListener("click",l.handleDocumentClick))}applyDefaultScheme(){this.schemeExplicitlySet||(this.resolvingDefaultScheme=!0,this.scheme=this.resolveDefaultScheme(),this.resolvingDefaultScheme=!1,this.syncSystemSchemeListener())}resolveDefaultScheme(){return this.defaultScheme==="dark"||this.defaultScheme==="system"&&window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light"}syncSystemSchemeListener(){if(this.schemeExplicitlySet||this.defaultScheme!=="system"||!window.matchMedia){this.systemSchemeQuery?.removeEventListener("change",this.handleSystemSchemeChange),this.systemSchemeQuery=null;return}this.systemSchemeQuery||(this.systemSchemeQuery=window.matchMedia("(prefers-color-scheme: dark)"),this.systemSchemeQuery.addEventListener("change",this.handleSystemSchemeChange))}render(){return L`<slot></slot>`}};s.connectedRootCount=0,s.handleDocumentClick=c=>{const e=c.composedPath().filter(t=>t instanceof HTMLElement&&t.tagName==="ESP-POPOVER");p().publish("close-popovers",{source:c.target??void 0,skipPopovers:e})},s.lightDomStyles=`
    ${x("esp-root [surface-layer]").cssText}

    
    esp-root {
      font-family: var(--_esp-font-body-effective, var(--esp-font-body, system-ui, sans-serif));
      font-weight: var(--esp-font-weight-body);
      line-height: 1.5;
      font-size: var(--esp-type-normal);
      color: var(--esp-color-text);
    }

    
    esp-root ul[role="list"],
    esp-root ol[role="list"] {
      list-style: none;
    }

    esp-root ul li::marker,
    esp-root ol li::marker {
      font-weight: bold;
    }

    
    esp-root input,
    esp-root select,
    esp-root button {
      font-family: var(--_esp-font-body-effective, var(--esp-font-body, system-ui, sans-serif));
    }

    
    esp-root a:not([class]) {
      text-decoration-skip-ink: auto;
      font-weight: bold;
      color: var(--esp-color-link);
    }

    esp-root a {
      text-decoration: underline;
      text-decoration-skip-ink: auto;
      color: var(--esp-color-link);
    }

    esp-root a:hover {
      background-color: var(--esp-color-link-hover-bg);
      color: var(--esp-color-link-hover);
      text-decoration: none;
    }

    
    esp-root input,
    esp-root button,
    esp-root textarea,
    esp-root select,
    esp-root p,
    esp-root ul,
    esp-root li {
      font-family: var(--_esp-font-body-effective, var(--esp-font-body, system-ui, sans-serif));
      color: var(--esp-color-text);
      font-size: inherit;
    }

    esp-root textarea:not([rows]) {
      min-height: 10em;
    }

    
    esp-root h1,
    esp-root h2,
    esp-root h3,
    esp-root h4,
    esp-root h5 {
      font-family: var(
        --_esp-font-headings-effective,
        var(
          --esp-font-headings,
          var(--_esp-font-body-effective, var(--esp-font-body, system-ui, sans-serif))
        )
      );
      font-weight: var(--esp-font-weight-headings);
      margin: var(--esp-size-small-to-normal) 0 var(--esp-size-tiny-to-small);
    }

    esp-root h5 {
      font-size: var(--esp-type-small);
      line-height: 1.4;
      color: var(--esp-color-headings);
    }
    esp-root h4 {
      font-size: var(--esp-type-medium);
      line-height: 1.3;
      color: var(--esp-heading-4-color, var(--esp-color-headings));
    }
    esp-root h3 {
      font-size: var(--esp-type-big);
      line-height: 1.2;
      color: var(--esp-heading-3-color, var(--esp-color-headings));
    }
    esp-root h2 {
      font-size: var(--esp-type-large);
      line-height: 1.15;
      color: var(--esp-heading-2-color, var(--esp-color-headings));
    }
    esp-root h1 {
      font-size: var(--esp-type-huge);
      line-height: 1.1;
      color: var(--esp-heading-1-color, var(--esp-color-headings));
    }

    
    esp-root pre,
    esp-root code {
      font-family: var(--_esp-font-monospace-effective, var(--esp-font-monospace, monospace));
      font-weight: var(--esp-font-weight-monospace);
    }

    esp-root code {
      font-size: var(--esp-type-small);
      background: var(--esp-color-layer-1);
      border-radius: var(--esp-size-border-radius);
      padding: 0 0.35em;
      display: inline-block;
      border: 1px dotted var(--esp-color-border);
    }

    esp-root pre {
      background-color: var(--esp-color-layer-1);
      border-radius: var(--esp-size-border-radius);
      border: 1px dotted var(--esp-color-border);
    }

    esp-root pre > code {
      font-size: var(--esp-type-tiny);
      display: block;
      background: none;
      border: none;
      hyphens: none;
      tab-size: 2;
      white-space: pre;
      padding: var(--esp-size-padding);
      overflow: auto;
      line-height: 1.8;
    }

    
    esp-root img,
    esp-root picture {
      max-width: 100%;
      display: block;
    }

    
    
    esp-root esp-footer :is(p, ul, ol, li) {
      color: var(--esp-footer-color, var(--esp-color-text));
    }

    esp-root esp-footer :is(h1, h2, h3, h4, h5, h6) {
      color: var(--esp-footer-heading-color, var(--esp-color-headings));
    }

    esp-root esp-footer h2 {
      font-size: var(--esp-footer-heading-font-size, var(--esp-type-normal));
    }

    esp-root esp-footer a,
    esp-root esp-footer a:not([class]) {
      color: var(--esp-footer-link-color, var(--esp-color-link));
    }

    esp-root esp-footer a:not([class]) {
      text-decoration-line: var(--esp-footer-link-decoration, underline);
      text-underline-offset: var(--esp-footer-link-underline-offset, auto);
      text-decoration-thickness: var(--esp-footer-link-underline-thickness, auto);
    }

    esp-root esp-footer esp-footer-link-group a:not([class]) {
      text-underline-offset: var(--esp-footer-link-underline-offset, 0.18em);
    }

    esp-root esp-footer a:hover {
      color: var(--esp-footer-link-hover-color, var(--esp-color-link-hover));
      background-color: var(--esp-footer-link-hover-bg, var(--esp-color-link-hover-bg));
    }

    esp-root esp-footer a:not([class]):hover {
      text-decoration-line: underline;
    }

    esp-root esp-footer a:focus-visible {
      outline: var(
        --esp-footer-focus-outline,
        2px solid var(--esp-footer-link-color, var(--esp-color-link))
      );
      outline-offset: 3px;
    }

    
    esp-root esp-footer a:not([class]):focus-visible {
      border-radius: var(--esp-size-border-radius);
    }
  `,s.styles=A`
    :host {
      display: block;
    }

    
    :host([theme-pending]:not([data-theme-ready])) {
      visibility: hidden;
    }
  `,i([n({attribute:!1})],s.prototype,"correlationId",void 0),i([n({attribute:"virtual-viewport-width",noAccessor:!0,converter:{fromAttribute:c=>{const e=c?.trim()??"";return/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(e)?Number(e):void 0}}})],s.prototype,"virtualViewportWidth",null),i([n({attribute:"light-theme"})],s.prototype,"lightThemeAttr",void 0),i([n({attribute:"dark-theme"})],s.prototype,"darkThemeAttr",void 0),i([n({attribute:!1})],s.prototype,"lightTheme",null),i([n({attribute:!1})],s.prototype,"darkTheme",null),i([n({attribute:"font-css-root",type:String})],s.prototype,"fontCSSRoot",void 0),i([n({attribute:"font-definitions-url",type:String})],s.prototype,"fontDefinitionsUrl",void 0),i([n({attribute:"google-font-loading",type:String})],s.prototype,"googleFontLoading",void 0),i([n({attribute:"icon-sprite-url",type:String})],s.prototype,"iconSpriteUrl",void 0),i([n({attribute:"theme-pending",reflect:!0,type:Boolean})],s.prototype,"themePending",void 0),i([F()],s.prototype,"themeReadyState",void 0),i([n({attribute:"default-scheme",type:String,reflect:!0})],s.prototype,"defaultScheme",void 0),i([n({attribute:"scheme",type:String,reflect:!0})],s.prototype,"scheme",null),s=l=i([P("esp-root")],s);export{ne as BUILT_IN_IMAGE_TEXTURES,s as EspalierRoot,re as registerImageTexture,ie as registeredImageTextures};
