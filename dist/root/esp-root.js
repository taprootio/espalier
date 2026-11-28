var s=function(n,e,t,o){var h=arguments.length,i=h<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,p;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,t,o);else for(var c=n.length-1;c>=0;c--)(p=n[c])&&(i=(h<3?p(i):h>3?p(e,t,i):p(e,t))||i);return h>3&&i&&Object.defineProperty(e,t,i),i},d;import{footerHeadingFit as A,footerLinkFit as S}from"../shared/footer-ink-styles.js";import{surfaceLayerAttributes as L}from"../shared/surface-layer.js";import{css as D,html as P,LitElement as F}from"lit";import{customElement as _,property as a,state as O}from"lit/decorators.js";import{getEspBus as m}from"../shared/bus-events.js";import{GoverningRootObserver as I}from"../shared/governing-root.js";import{getComponentPropertyAnalysis as T}from"../shared/component-property-normalizer.js";import{addComponentPropertyResets as z}from"../shared/component-property-resets.js";import{ScopedStyleDeclarations as W}from"../shared/scoped-style-declarations.js";import{subscribeToRootEvent as $}from"../shared/root-event-subscription.js";import{DEFAULT_LIGHT_THEME as v,DEFAULT_DARK_THEME as y,encodeTheme as w,parseTheme as f,mergeTheme as C}from"../shared/theme-core.js";import{extractFamily as u,isLocalFontFamily as B,removeRuntimeGoogleFontLinks as x,syncRuntimeGoogleFontLink as U}from"../shared/font-helpers.js";import{computeThemeProperties as G}from"./helpers/compute-theme-properties.js";import{registerImageTexture as M,registeredImageTextures as H}from"../shared/image-texture-registry.js";const j=[["h1","--_esp-heading-1-mark-on","--esp-heading-1-mark-color"],["h2","--_esp-heading-2-mark-on","--esp-heading-2-mark-color"],["h3","--_esp-heading-3-mark-on","--esp-heading-3-mark-color"],["h4","--_esp-heading-4-mark-on","--esp-heading-4-mark-color"]];import{registerImageTexture as he,registeredImageTextures as le,BUILT_IN_IMAGE_TEXTURES as de}from"../shared/image-texture-registry.js";const E=1e3;let r=d=class extends F{static registerTexture(e,t){M(e,t)}static registeredTextures(){return H()}subscribeScoped(e,t){return $(this,e,t)}get virtualViewportWidth(){return this.virtualViewportWidthBacker}set virtualViewportWidth(e){const t=typeof e=="number"&&Number.isFinite(e)&&e>0?e:void 0,o=this.virtualViewportWidthBacker;this.virtualViewportWidthBacker=t,t===void 0?this.hasAttribute("virtual-viewport-width")&&this.removeAttribute("virtual-viewport-width"):this.getAttribute("virtual-viewport-width")!==String(t)&&this.setAttribute("virtual-viewport-width",String(t)),this.requestUpdate("virtualViewportWidth",o)}get lightTheme(){return this.lightThemeAttr?f(this.lightThemeAttr):null}set lightTheme(e){this.lightThemeAttr=e?w(e):""}get darkTheme(){return this.darkThemeAttr?f(this.darkThemeAttr):null}set darkTheme(e){this.darkThemeAttr=e?w(e):""}get themeSettled(){return this.themeReadyState}whenThemeSettled(){return this.themeReadyState?Promise.resolve():new Promise(e=>{this.themeSettleWaiters.push(e)})}get hasAuthorTheme(){return!!(this.scheme==="dark"?this.darkThemeAttr:this.lightThemeAttr)}settleTheme(){if(this.themeSettleTimer!==void 0&&(clearTimeout(this.themeSettleTimer),this.themeSettleTimer=void 0),this.themeReadyState)return;this.themeReadyState=!0;const e=this.themeSettleWaiters;this.themeSettleWaiters=[];for(const t of e)t()}get scheme(){return this.schemeBacker}set scheme(e){const t=e==="dark"?"dark":e==="light"?"light":"",o=this.schemeBacker,h=this.schemeExplicitlySet;this.resolvingDefaultScheme||(this.schemeExplicitlySet=t.length>0);const i=t||this.resolveDefaultScheme();h!==this.schemeExplicitlySet&&this.isConnected&&this.syncSystemSchemeListener(),i!==o&&(this.schemeBacker=i,this.requestUpdate("scheme",o),this.themeEventsReady&&(this.resolveThemes(),m().publish("scheme-changed",{scheme:i,correlationId:this.correlationId})))}get seedColor(){return this.activeTheme.seedColor}injectGoogleFontLink(e,t,o){const h=`${this.correlationId}-${e}`,i=B(t)?"":t;U({owner:`root:${h}`,family:i,weight:o,enabled:this.googleFontLoading!=="none"})}syncGoogleFontLinks(){this.googleFontLoading==="none"&&this.removeRuntimeGoogleFontLinks();const e=this.activeTheme;this.injectGoogleFontLink("body",u(e.fontBody),e.fontWeightBody),this.injectGoogleFontLink("headings",u(e.fontHeadings),e.fontWeightHeadings),this.injectGoogleFontLink("brand",u(e.fontBrand),e.fontWeightBrand),this.injectGoogleFontLink("menu",u(e.fontMenu),e.fontWeightMenu),this.injectGoogleFontLink("monospace",u(e.fontMonospace),e.fontWeightMonospace)}removeRuntimeGoogleFontLinks(){x(`root:${this.correlationId}-`),x(`picker:${this.correlationId}:`,this.ownerDocument)}constructor(){super(),this.outerRootObserver=new I(this,(t,o)=>{t!==o&&(this.outerComponentCandidates=void 0,this.applyComponentProperties(),t&&this.outerRootObserver.whenReady(this.syncOuterComponentCandidates))}),this.componentDeclarations=new W(this),this.componentProperties={},this.schemeBacker="",this.schemeExplicitlySet=!1,this.resolvingDefaultScheme=!1,this.themeEventsReady=!1,this.systemSchemeQuery=null,this.lastSeedColor="",this.resolvedLightThemeAttr="",this.resolvedDarkThemeAttr="",this.resolvedLightTheme={...v},this.resolvedDarkTheme={...y},this.appliedThemeProperties=new Set,this.documentClickRegistrationActive=!1,this.correlationId=globalThis.crypto?.randomUUID?.()??Math.random().toString(36),this.lightThemeAttr="",this.darkThemeAttr="",this.fontCSSRoot="/css/fonts/",this.fontDefinitionsUrl="",this.googleFontLoading="auto",this.iconSpriteUrl="/assets/icons.svg",this.themePending=!1,this.themeReadyState=!1,this.themeSettleWaiters=[],this.warnedThemeSettleTimeout=!1,this.defaultScheme="light",this.syncOuterComponentCandidates=t=>{const{candidates:o}=T(t.activeTheme);o!==this.outerComponentCandidates&&(this.outerComponentCandidates=o,this.applyComponentProperties())},this.resizeObserver=new ResizeObserver(()=>{m().publish("window-resized",{emWidth:window.innerWidth/parseFloat(getComputedStyle(document.documentElement).fontSize),emHeight:window.innerHeight/parseFloat(getComputedStyle(document.documentElement).fontSize),pxWidth:window.innerWidth,pxHeight:window.innerHeight})}),this.handleSystemSchemeChange=t=>{this.schemeExplicitlySet||this.defaultScheme!=="system"||(this.resolvingDefaultScheme=!0,this.scheme=t.matches?"dark":"light",this.resolvingDefaultScheme=!1)};const e=()=>{const t=this.outerRootObserver.root;t&&this.syncOuterComponentCandidates(t)};this.outerRootObserver.subscribe("scheme-changed",e),this.outerRootObserver.subscribe("theme-changed",e)}applyComponentProperties(){const e={...this.componentProperties};this.outerComponentCandidates&&z(e,this.outerComponentCandidates),this.componentDeclarations.apply(e)}get activeTheme(){return this.scheme==="dark"?this.resolvedDarkTheme:this.resolvedLightTheme}resolveThemes(){if(this.lightThemeAttr!==this.resolvedLightThemeAttr){this.resolvedLightThemeAttr=this.lightThemeAttr;const e=f(this.lightThemeAttr);this.resolvedLightTheme=e?C(v,e):{...v}}if(this.darkThemeAttr!==this.resolvedDarkThemeAttr){this.resolvedDarkThemeAttr=this.darkThemeAttr;const e=f(this.darkThemeAttr);this.resolvedDarkTheme=e?C(y,e):{...y}}}connectedCallback(){super.connectedCallback(),this.outerRootObserver.connect(),this.registerDocumentClickBridge(),this.resizeObserver.observe(this),this.hasUpdated&&(this.applyDefaultScheme(),this.syncGoogleFontLinks(),this.hasAuthorTheme||this.startThemeSettleTimer())}willUpdate(e){const t=["lightThemeAttr","darkThemeAttr"];(!this.lastSeedColor||t.some(l=>e.has(l)))&&(this.resolveThemes(),this.themeEventsReady&&m().publish("theme-changed",{correlationId:this.correlationId})),this.hasAuthorTheme&&this.settleTheme();const h=this.activeTheme,{root:i,candidates:p}=T(h),c=G(h,this.scheme==="dark"?"dark":"light",void 0,{viewportWidth:this.virtualViewportWidth},{surface:i}),k={};for(const l of p)Object.prototype.hasOwnProperty.call(c,l)&&(k[l]=c[l],delete c[l]);this.componentProperties=k,this.applyComponentProperties();const b=new Set(Object.keys(c));for(const l of this.appliedThemeProperties)b.has(l)||this.style.removeProperty(l);for(const[l,R]of Object.entries(c))this.style.setProperty(l,R);this.appliedThemeProperties=b;const g=this.activeTheme.seedColor;this.themeEventsReady&&this.lastSeedColor&&this.lastSeedColor!==g&&m().publish("seed-color-changed",{seedColor:g,correlationId:this.correlationId}),this.lastSeedColor=g,this.themeEventsReady&&e.has("iconSpriteUrl")&&m().publish("icon-sprite-url-changed",{iconSpriteUrl:this.iconSpriteUrl,correlationId:this.correlationId}),this.syncGoogleFontLinks()}firstUpdated(){const e=this.activeTheme.stylesheets;if(e.length)for(const t of e){const o=document.createElement("link");o.rel="stylesheet",o.href=t,document.head.appendChild(o)}if(!document.getElementById("esp-root-base-styles")){const t=document.createElement("style");t.id="esp-root-base-styles",t.textContent=d.lightDomStyles,document.head.appendChild(t)}this.applyDefaultScheme(),this.lastSeedColor=this.activeTheme.seedColor,this.themeEventsReady=!0,this.startThemeSettleTimer()}startThemeSettleTimer(){if(this.themeReadyState||this.themeSettleTimer!==void 0)return;this.themeSettleDeadline??=performance.now()+E;const e=Math.max(0,this.themeSettleDeadline-performance.now());if(e===0){this.closeThemeWindow();return}this.themeSettleTimer=setTimeout(()=>this.closeThemeWindow(),e)}closeThemeWindow(){this.themeSettleTimer=void 0,this.themePending&&!this.warnedThemeSettleTimeout&&(this.warnedThemeSettleTimeout=!0,console.warn(`Espalier root: theme-pending was declared but no ${this.scheme} theme arrived within ${E}ms, so the default palette is rendering. Assign ${this.scheme==="dark"?"darkTheme":"lightTheme"} (or remove theme-pending).`)),this.settleTheme()}updated(e){this.toggleAttribute("data-theme-ready",this.themeReadyState),(e.has("defaultScheme")||e.has("scheme"))&&!this.schemeExplicitlySet&&this.applyDefaultScheme()}disconnectedCallback(){this.outerRootObserver.disconnect(),this.themeSettleTimer!==void 0&&(clearTimeout(this.themeSettleTimer),this.themeSettleTimer=void 0),this.unregisterDocumentClickBridge(),this.systemSchemeQuery?.removeEventListener("change",this.handleSystemSchemeChange),this.systemSchemeQuery=null,this.resizeObserver.disconnect(),this.removeRuntimeGoogleFontLinks(),super.disconnectedCallback()}registerDocumentClickBridge(){this.documentClickRegistrationActive||(this.documentClickRegistrationActive=!0,d.connectedRootCount+=1,d.connectedRootCount===1&&document.addEventListener("click",d.handleDocumentClick))}unregisterDocumentClickBridge(){this.documentClickRegistrationActive&&(this.documentClickRegistrationActive=!1,d.connectedRootCount=Math.max(0,d.connectedRootCount-1),d.connectedRootCount===0&&document.removeEventListener("click",d.handleDocumentClick))}applyDefaultScheme(){this.schemeExplicitlySet||(this.resolvingDefaultScheme=!0,this.scheme=this.resolveDefaultScheme(),this.resolvingDefaultScheme=!1,this.syncSystemSchemeListener())}resolveDefaultScheme(){return this.defaultScheme==="dark"||this.defaultScheme==="system"&&window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light"}syncSystemSchemeListener(){if(this.schemeExplicitlySet||this.defaultScheme!=="system"||!window.matchMedia){this.systemSchemeQuery?.removeEventListener("change",this.handleSystemSchemeChange),this.systemSchemeQuery=null;return}this.systemSchemeQuery||(this.systemSchemeQuery=window.matchMedia("(prefers-color-scheme: dark)"),this.systemSchemeQuery.addEventListener("change",this.handleSystemSchemeChange))}render(){return P`<slot></slot>`}};r.connectedRootCount=0,r.handleDocumentClick=n=>{const e=n.composedPath().filter(t=>t instanceof HTMLElement&&t.tagName==="ESP-POPOVER");m().publish("close-popovers",{source:n.target??void 0,skipPopovers:e})},r.lightDomStyles=`
    ${L("esp-root [surface-layer]").cssText}

    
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

    
    :where(esp-root :is(ul, ol) li)::marker {
      color: var(--esp-list-marker-color, currentcolor);
    }

    
    :where(esp-root ol:not([type], [role="list"])) {
      list-style-type: var(--esp-ordered-list-marker-style, decimal);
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

    
    esp-root a[data-esp-badge-link]:has(> esp-badge[linked]:defined) {
      background-color: transparent;
      text-decoration: none;
    }

    esp-root a[data-esp-badge-link]:focus-visible:has(> esp-badge[linked]:defined) {
      outline: none;
    }

    esp-root a:focus-visible > esp-badge[linked]::part(badge) {
      background: var(--esp-badge-link-focus-background, var(--esp-color-link-hover-bg));
      border-color: var(--esp-badge-link-focus-border-color, var(--esp-color-link-hover));
      color: var(--esp-badge-link-focus-color, var(--esp-color-link-hover));
    }

    esp-root a[data-esp-badge-link]:focus-visible > esp-badge[linked]:defined::part(badge) {
      outline: 2px solid var(--esp-badge-link-focus-ring-color, var(--esp-color-link));
      outline-offset: 3px;
    }

    @media (forced-colors: active) {
      esp-root a[data-esp-badge-link]:focus-visible > esp-badge[linked]:defined::part(badge) {
        outline-color: Highlight;
      }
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

    
    ${j.map(([n,e,t])=>`
    :where(esp-root ${n}) {
      text-decoration-line: var(${e}) underline;
      text-decoration-color: var(${e}) var(${t});
      text-decoration-thickness: var(${e}) var(--esp-heading-mark-height, 0.35em);
      text-underline-offset: var(${e}) calc(0.1em - var(--esp-heading-mark-height, 0.35em));
      text-decoration-skip-ink: var(${e}) none;
    }
    :where(esp-root ${n} *) {
      text-underline-offset: var(${e}) auto;
      text-decoration-skip-ink: var(${e}) auto;
    }
    @media (forced-colors: active) {
      :where(esp-root ${n}) {
        text-decoration-line: var(${e}) none;
      }
    }`).join("")}

    
    esp-root pre,
    esp-root code {
      font-family: var(--_esp-font-monospace-effective, var(--esp-font-monospace, monospace));
      font-weight: var(--esp-font-weight-monospace);
    }

    esp-root code {
      font-size: var(--esp-type-small);
      background: var(--esp-code-background, var(--esp-color-layer-1));
      border-radius: var(--esp-size-border-radius);
      padding: 0 0.35em;
      display: inline-block;
      border: 1px var(--esp-code-border-style, dotted) var(--esp-code-border-color, var(--esp-color-border));
    }

    esp-root pre {
      background-color: var(--esp-color-layer-1);
      border-radius: var(--esp-size-border-radius);
      border: 1px var(--esp-code-border-style, dotted) var(--esp-code-border-color, var(--esp-color-border));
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
      ${A.cssText}
      color: var(--esp-footer-heading-color, var(--_esp-footer-local-fitted-heading-color, var(--esp-color-headings)));
    }

    esp-root esp-footer h2 {
      font-size: var(--esp-footer-heading-font-size, var(--esp-type-normal));
    }

    esp-root esp-footer a,
    esp-root esp-footer a:not([class]) {
      ${S.cssText}
      color: var(--esp-footer-link-color, var(--_esp-footer-local-fitted-link-color, var(--esp-color-link)));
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
      ${S.cssText}
      outline: var(
        --esp-footer-focus-outline,
        2px solid var(--esp-footer-link-color, var(--_esp-footer-local-fitted-link-color, var(--esp-color-link)))
      );
      outline-offset: 3px;
    }

    
    esp-root esp-footer a:not([class]):focus-visible {
      border-radius: var(--esp-size-border-radius);
    }
  `,r.styles=D`
    :host {
      display: block;
    }

    
    :host([theme-pending]:not([data-theme-ready])) {
      visibility: hidden;
    }
  `,s([a({attribute:!1})],r.prototype,"correlationId",void 0),s([a({attribute:"virtual-viewport-width",noAccessor:!0,converter:{fromAttribute:n=>{const e=n?.trim()??"";return/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(e)?Number(e):void 0}}})],r.prototype,"virtualViewportWidth",null),s([a({attribute:"light-theme"})],r.prototype,"lightThemeAttr",void 0),s([a({attribute:"dark-theme"})],r.prototype,"darkThemeAttr",void 0),s([a({attribute:!1})],r.prototype,"lightTheme",null),s([a({attribute:!1})],r.prototype,"darkTheme",null),s([a({attribute:"font-css-root",type:String})],r.prototype,"fontCSSRoot",void 0),s([a({attribute:"font-definitions-url",type:String})],r.prototype,"fontDefinitionsUrl",void 0),s([a({attribute:"google-font-loading",type:String})],r.prototype,"googleFontLoading",void 0),s([a({attribute:"icon-sprite-url",type:String})],r.prototype,"iconSpriteUrl",void 0),s([a({attribute:"theme-pending",reflect:!0,type:Boolean})],r.prototype,"themePending",void 0),s([O()],r.prototype,"themeReadyState",void 0),s([a({attribute:"default-scheme",type:String,reflect:!0})],r.prototype,"defaultScheme",void 0),s([a({attribute:"scheme",type:String,reflect:!0})],r.prototype,"scheme",null),r=d=s([_("esp-root")],r);export{de as BUILT_IN_IMAGE_TEXTURES,r as EspalierRoot,he as registerImageTexture,le as registeredImageTextures};
