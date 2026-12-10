var n=function(a,e,t,o){var h=arguments.length,s=h<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,m;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(a,e,t,o);else for(var p=a.length-1;p>=0;p--)(m=a[p])&&(s=(h<3?m(s):h>3?m(e,t,s):m(e,t))||s);return h>3&&s&&Object.defineProperty(e,t,s),s},c;import{footerHeadingFit as L,footerLinkFit as S}from"../shared/footer-ink-styles.js";import{surfaceLayerAttributes as D}from"../shared/surface-layer.js";import{css as P,html as $,LitElement as z}from"lit";import{customElement as O,property as l,state as F}from"lit/decorators.js";import{getEspBus as u}from"../shared/bus-events.js";import{GoverningRootObserver as I}from"../shared/governing-root.js";import{getComponentPropertyAnalysis as T}from"../shared/component-property-normalizer.js";import{addComponentPropertyResets as W}from"../shared/component-property-resets.js";import{ScopedStyleDeclarations as B}from"../shared/scoped-style-declarations.js";import{subscribeToRootEvent as G}from"../shared/root-event-subscription.js";import{DEFAULT_LIGHT_THEME as y,DEFAULT_DARK_THEME as b,encodeTheme as x,parseTheme as g,mergeTheme as _}from"../shared/theme-core.js";import{extractFamily as f,isLocalFontFamily as M,removeRuntimeGoogleFontLinks as E,syncRuntimeGoogleFontLink as U}from"../shared/font-helpers.js";import{computeThemeProperties as H}from"./helpers/compute-theme-properties.js";import{registerImageTexture as j,registeredImageTextures as q}from"../shared/image-texture-registry.js";const V=[["h1","--_esp-heading-1-mark-on","--esp-heading-1-mark-color"],["h2","--_esp-heading-2-mark-on","--esp-heading-2-mark-color"],["h3","--_esp-heading-3-mark-on","--esp-heading-3-mark-color"],["h4","--_esp-heading-4-mark-on","--esp-heading-4-mark-color"]],C=":where(esp-root :is(h1, h2, h3, h4):not(esp-footer *, esp-image *))",i="--_esp-ordered-list-tag-on";import{registerImageTexture as de,registeredImageTextures as ce,BUILT_IN_IMAGE_TEXTURES as pe}from"../shared/image-texture-registry.js";const R=1e3;let r=c=class extends z{static registerTexture(e,t){j(e,t)}static registeredTextures(){return q()}subscribeScoped(e,t){return G(this,e,t)}get virtualViewportWidth(){return this.virtualViewportWidthBacker}set virtualViewportWidth(e){const t=typeof e=="number"&&Number.isFinite(e)&&e>0?e:void 0,o=this.virtualViewportWidthBacker;this.virtualViewportWidthBacker=t,t===void 0?this.hasAttribute("virtual-viewport-width")&&this.removeAttribute("virtual-viewport-width"):this.getAttribute("virtual-viewport-width")!==String(t)&&this.setAttribute("virtual-viewport-width",String(t)),this.requestUpdate("virtualViewportWidth",o)}get lightTheme(){return this.lightThemeAttr?g(this.lightThemeAttr):null}set lightTheme(e){this.lightThemeAttr=e?x(e):""}get darkTheme(){return this.darkThemeAttr?g(this.darkThemeAttr):null}set darkTheme(e){this.darkThemeAttr=e?x(e):""}get themeSettled(){return this.themeReadyState}whenThemeSettled(){return this.themeReadyState?Promise.resolve():new Promise(e=>{this.themeSettleWaiters.push(e)})}get hasAuthorTheme(){return!!(this.scheme==="dark"?this.darkThemeAttr:this.lightThemeAttr)}settleTheme(){if(this.themeSettleTimer!==void 0&&(clearTimeout(this.themeSettleTimer),this.themeSettleTimer=void 0),this.themeReadyState)return;this.themeReadyState=!0;const e=this.themeSettleWaiters;this.themeSettleWaiters=[];for(const t of e)t()}get scheme(){return this.schemeBacker}set scheme(e){const t=e==="dark"?"dark":e==="light"?"light":"",o=this.schemeBacker,h=this.schemeExplicitlySet;this.resolvingDefaultScheme||(this.schemeExplicitlySet=t.length>0);const s=t||this.resolveDefaultScheme();h!==this.schemeExplicitlySet&&this.isConnected&&this.syncSystemSchemeListener(),s!==o&&(this.schemeBacker=s,this.requestUpdate("scheme",o),this.themeEventsReady&&(this.resolveThemes(),u().publish("scheme-changed",{scheme:s,correlationId:this.correlationId})))}get seedColor(){return this.activeTheme.seedColor}injectGoogleFontLink(e,t,o){const h=`${this.correlationId}-${e}`,s=M(t)?"":t;U({owner:`root:${h}`,family:s,weight:o,enabled:this.googleFontLoading!=="none"})}syncGoogleFontLinks(){this.googleFontLoading==="none"&&this.removeRuntimeGoogleFontLinks();const e=this.activeTheme;this.injectGoogleFontLink("body",f(e.fontBody),e.fontWeightBody),this.injectGoogleFontLink("headings",f(e.fontHeadings),e.fontWeightHeadings),this.injectGoogleFontLink("brand",f(e.fontBrand),e.fontWeightBrand),this.injectGoogleFontLink("menu",f(e.fontMenu),e.fontWeightMenu),this.injectGoogleFontLink("monospace",f(e.fontMonospace),e.fontWeightMonospace)}removeRuntimeGoogleFontLinks(){E(`root:${this.correlationId}-`),E(`picker:${this.correlationId}:`,this.ownerDocument)}constructor(){super(),this.outerRootObserver=new I(this,(t,o)=>{t!==o&&(this.outerComponentCandidates=void 0,this.applyComponentProperties(),t&&this.outerRootObserver.whenReady(this.syncOuterComponentCandidates))}),this.componentDeclarations=new B(this),this.componentProperties={},this.schemeBacker="",this.schemeExplicitlySet=!1,this.resolvingDefaultScheme=!1,this.themeEventsReady=!1,this.systemSchemeQuery=null,this.lastSeedColor="",this.resolvedLightThemeAttr="",this.resolvedDarkThemeAttr="",this.resolvedLightTheme={...y},this.resolvedDarkTheme={...b},this.appliedThemeProperties=new Set,this.documentClickRegistrationActive=!1,this.correlationId=globalThis.crypto?.randomUUID?.()??Math.random().toString(36),this.lightThemeAttr="",this.darkThemeAttr="",this.fontCSSRoot="/css/fonts/",this.fontDefinitionsUrl="",this.googleFontLoading="auto",this.iconSpriteUrl="/assets/icons.svg",this.themePending=!1,this.themeReadyState=!1,this.themeSettleWaiters=[],this.warnedThemeSettleTimeout=!1,this.defaultScheme="light",this.syncOuterComponentCandidates=t=>{const{candidates:o}=T(t.activeTheme);o!==this.outerComponentCandidates&&(this.outerComponentCandidates=o,this.applyComponentProperties())},this.resizeObserver=new ResizeObserver(()=>{u().publish("window-resized",{emWidth:window.innerWidth/parseFloat(getComputedStyle(document.documentElement).fontSize),emHeight:window.innerHeight/parseFloat(getComputedStyle(document.documentElement).fontSize),pxWidth:window.innerWidth,pxHeight:window.innerHeight})}),this.handleSystemSchemeChange=t=>{this.schemeExplicitlySet||this.defaultScheme!=="system"||(this.resolvingDefaultScheme=!0,this.scheme=t.matches?"dark":"light",this.resolvingDefaultScheme=!1)};const e=()=>{const t=this.outerRootObserver.root;t&&this.syncOuterComponentCandidates(t)};this.outerRootObserver.subscribe("scheme-changed",e),this.outerRootObserver.subscribe("theme-changed",e)}applyComponentProperties(){const e={...this.componentProperties};this.outerComponentCandidates&&W(e,this.outerComponentCandidates),this.componentDeclarations.apply(e)}get activeTheme(){return this.scheme==="dark"?this.resolvedDarkTheme:this.resolvedLightTheme}resolveThemes(){if(this.lightThemeAttr!==this.resolvedLightThemeAttr){this.resolvedLightThemeAttr=this.lightThemeAttr;const e=g(this.lightThemeAttr);this.resolvedLightTheme=e?_(y,e):{...y}}if(this.darkThemeAttr!==this.resolvedDarkThemeAttr){this.resolvedDarkThemeAttr=this.darkThemeAttr;const e=g(this.darkThemeAttr);this.resolvedDarkTheme=e?_(b,e):{...b}}}connectedCallback(){super.connectedCallback(),this.outerRootObserver.connect(),this.registerDocumentClickBridge(),this.resizeObserver.observe(this),this.hasUpdated&&(this.applyDefaultScheme(),this.syncGoogleFontLinks(),this.hasAuthorTheme||this.startThemeSettleTimer())}willUpdate(e){const t=["lightThemeAttr","darkThemeAttr"];(!this.lastSeedColor||t.some(d=>e.has(d)))&&(this.resolveThemes(),this.themeEventsReady&&u().publish("theme-changed",{correlationId:this.correlationId})),this.hasAuthorTheme&&this.settleTheme();const h=this.activeTheme,{root:s,candidates:m}=T(h),p=H(h,this.scheme==="dark"?"dark":"light",void 0,{viewportWidth:this.virtualViewportWidth},{surface:s}),k={};for(const d of m)Object.prototype.hasOwnProperty.call(p,d)&&(k[d]=p[d],delete p[d]);this.componentProperties=k,this.applyComponentProperties();const w=new Set(Object.keys(p));for(const d of this.appliedThemeProperties)w.has(d)||this.style.removeProperty(d);for(const[d,A]of Object.entries(p))this.style.setProperty(d,A);this.appliedThemeProperties=w;const v=this.activeTheme.seedColor;this.themeEventsReady&&this.lastSeedColor&&this.lastSeedColor!==v&&u().publish("seed-color-changed",{seedColor:v,correlationId:this.correlationId}),this.lastSeedColor=v,this.themeEventsReady&&e.has("iconSpriteUrl")&&u().publish("icon-sprite-url-changed",{iconSpriteUrl:this.iconSpriteUrl,correlationId:this.correlationId}),this.syncGoogleFontLinks()}firstUpdated(){const e=this.activeTheme.stylesheets;if(e.length)for(const t of e){const o=document.createElement("link");o.rel="stylesheet",o.href=t,document.head.appendChild(o)}if(!document.getElementById("esp-root-base-styles")){const t=document.createElement("style");t.id="esp-root-base-styles",t.textContent=c.lightDomStyles,document.head.appendChild(t)}this.applyDefaultScheme(),this.lastSeedColor=this.activeTheme.seedColor,this.themeEventsReady=!0,this.startThemeSettleTimer()}startThemeSettleTimer(){if(this.themeReadyState||this.themeSettleTimer!==void 0)return;this.themeSettleDeadline??=performance.now()+R;const e=Math.max(0,this.themeSettleDeadline-performance.now());if(e===0){this.closeThemeWindow();return}this.themeSettleTimer=setTimeout(()=>this.closeThemeWindow(),e)}closeThemeWindow(){this.themeSettleTimer=void 0,this.themePending&&!this.warnedThemeSettleTimeout&&(this.warnedThemeSettleTimeout=!0,console.warn(`Espalier root: theme-pending was declared but no ${this.scheme} theme arrived within ${R}ms, so the default palette is rendering. Assign ${this.scheme==="dark"?"darkTheme":"lightTheme"} (or remove theme-pending).`)),this.settleTheme()}updated(e){this.toggleAttribute("data-theme-ready",this.themeReadyState),(e.has("defaultScheme")||e.has("scheme"))&&!this.schemeExplicitlySet&&this.applyDefaultScheme()}disconnectedCallback(){this.outerRootObserver.disconnect(),this.themeSettleTimer!==void 0&&(clearTimeout(this.themeSettleTimer),this.themeSettleTimer=void 0),this.unregisterDocumentClickBridge(),this.systemSchemeQuery?.removeEventListener("change",this.handleSystemSchemeChange),this.systemSchemeQuery=null,this.resizeObserver.disconnect(),this.removeRuntimeGoogleFontLinks(),super.disconnectedCallback()}registerDocumentClickBridge(){this.documentClickRegistrationActive||(this.documentClickRegistrationActive=!0,c.connectedRootCount+=1,c.connectedRootCount===1&&document.addEventListener("click",c.handleDocumentClick))}unregisterDocumentClickBridge(){this.documentClickRegistrationActive&&(this.documentClickRegistrationActive=!1,c.connectedRootCount=Math.max(0,c.connectedRootCount-1),c.connectedRootCount===0&&document.removeEventListener("click",c.handleDocumentClick))}applyDefaultScheme(){this.schemeExplicitlySet||(this.resolvingDefaultScheme=!0,this.scheme=this.resolveDefaultScheme(),this.resolvingDefaultScheme=!1,this.syncSystemSchemeListener())}resolveDefaultScheme(){return this.defaultScheme==="dark"||this.defaultScheme==="system"&&window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light"}syncSystemSchemeListener(){if(this.schemeExplicitlySet||this.defaultScheme!=="system"||!window.matchMedia){this.systemSchemeQuery?.removeEventListener("change",this.handleSystemSchemeChange),this.systemSchemeQuery=null;return}this.systemSchemeQuery||(this.systemSchemeQuery=window.matchMedia("(prefers-color-scheme: dark)"),this.systemSchemeQuery.addEventListener("change",this.handleSystemSchemeChange))}render(){return $`<slot></slot>`}};r.connectedRootCount=0,r.handleDocumentClick=a=>{const e=a.composedPath().filter(t=>t instanceof HTMLElement&&t.tagName==="ESP-POPOVER");u().publish("close-popovers",{source:a.target??void 0,skipPopovers:e})},r.lightDomStyles=`
    ${D("esp-root [surface-layer]").cssText}

    
    esp-root {
      
      --_esp-quote-text-font: initial;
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
      
      list-style-type: var(--_esp-ordered-list-tag-style, var(--esp-ordered-list-marker-style, decimal));
    }

    
    :where(esp-root :is(ol[reversed], ol:has(> li[value])):not([type], [role="list"])) {
      list-style-type: var(--esp-ordered-list-marker-style, decimal);
    }

    
    :where(esp-root ol:not([type], [role="list"], [reversed], :has(> li[value])) > li) {
      --_esp-tag-position: var(${i}) relative;
      --_esp-tag-marker-content: var(${i}) "";
      --_esp-tag-content: var(${i}) counter(list-item, var(--_esp-ordered-list-counter-style, decimal));
      --_esp-tag-before-position: var(${i}) absolute;
      
      --_esp-tag-inset-inline-end: var(${i}) calc(100% + var(--esp-size-tiny));
      --_esp-tag-inset-block-start: var(${i}) 0;
      
      --_esp-tag-font-family: var(${i}) var(--_esp-font-monospace-effective, var(--esp-font-monospace, monospace));
      --_esp-tag-font-weight: var(${i}) var(--esp-font-weight-monospace);
      --_esp-tag-font-size: var(${i}) var(--esp-type-small);
      --_esp-tag-background: var(${i}) var(--esp-code-background, var(--esp-color-layer-1));
      --_esp-tag-border-radius: var(${i}) var(--esp-size-border-radius);
      --_esp-tag-padding: var(${i}) 0 0.35em;
      --_esp-tag-border: var(${i}) var(--esp-code-border-width, 1px) var(--esp-code-border-style, dotted) var(--esp-code-border-color, var(--esp-color-border));
      --_esp-tag-box-shadow: var(${i}) var(--esp-code-shadow, none);
      
      --_esp-tag-color: var(${i}) var(--esp-list-marker-color, currentcolor);
      position: var(--_esp-tag-position, revert-layer);
    }
    :where(esp-root ol:not([type], [role="list"], [reversed], :has(> li[value])) > li)::before {
      content: var(--_esp-tag-content, revert-layer);
      position: var(--_esp-tag-before-position, revert-layer);
      inset-inline-end: var(--_esp-tag-inset-inline-end, revert-layer);
      inset-block-start: var(--_esp-tag-inset-block-start, revert-layer);
      font-family: var(--_esp-tag-font-family, revert-layer);
      font-weight: var(--_esp-tag-font-weight, revert-layer);
      font-size: var(--_esp-tag-font-size, revert-layer);
      background: var(--_esp-tag-background, revert-layer);
      border-radius: var(--_esp-tag-border-radius, revert-layer);
      padding: var(--_esp-tag-padding, revert-layer);
      border: var(--_esp-tag-border, revert-layer);
      box-shadow: var(--_esp-tag-box-shadow, revert-layer);
      color: var(--_esp-tag-color, revert-layer);
    }

    
    :where(esp-root ol:not([type], [role="list"], [reversed], :has(> li[value])) > li)::marker {
      content: var(--_esp-tag-marker-content, revert-layer);
    }

    
    :where(esp-root ol:not([type], [role="list"], [reversed], :has(> li[value]))) {
      --_esp-ordered-list-tag-gutter: var(${i}) calc(var(--esp-type-small) * 2.65 + 2 * var(--esp-code-border-width, 1px) + var(--esp-size-tiny));
      padding-inline-start: var(--_esp-ordered-list-tag-gutter, revert-layer);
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

    
    esp-root :where(esp-info) a {
      text-decoration-line: var(--_esp-info-link-interaction-decoration, var(--esp-info-link-decoration, underline));
      text-underline-offset: var(--esp-info-link-underline-offset, inherit);
      text-decoration-thickness: var(--esp-info-link-underline-thickness, auto);
    }

    esp-root :where(esp-info) a:is(:hover, :focus-visible) {
      --_esp-info-link-interaction-decoration: var(--_esp-info-link-decoration-on) underline;
    }

    esp-root :where(esp-info) a:hover {
      text-decoration-line: var(--_esp-info-link-interaction-decoration, none);
      text-decoration-thickness: var(--esp-info-link-underline-thickness, auto);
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
      color: var(--esp-color-text);
      font-size: inherit;
    }

    esp-root input,
    esp-root button,
    esp-root textarea,
    esp-root select {
      font-family: var(--_esp-font-body-effective, var(--esp-font-body, system-ui, sans-serif));
    }

    
    esp-root p,
    esp-root ul,
    esp-root li {
      font-family: var(--_esp-quote-text-font, var(--_esp-font-body-effective, var(--esp-font-body, system-ui, sans-serif)));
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
      
      text-wrap-style: balance;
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

    
    
    @layer esp-heading-glow {
      ${C} {
        --_esp-heading-glow-shadow: var(--_esp-heading-glow-on) 0 0 var(--esp-heading-glow-blur, 0.5rem)
          color-mix(in oklch, var(--esp-heading-glow-color, transparent) calc(var(--esp-heading-glow-opacity, 0.6) * 100%), transparent);
        text-shadow: var(--_esp-heading-glow-shadow, revert-layer);
      }
      @media (forced-colors: active) {
        ${C} {
          --_esp-heading-glow-shadow: var(--_esp-heading-glow-on) none;
        }
      }
    }

    ${V.map(([a,e,t])=>`
    :where(esp-root ${a}:not(esp-footer *)) {
      text-decoration-line: var(${e}) underline;
      text-decoration-color: var(${e}) var(${t});
      text-decoration-thickness: var(${e}) var(--esp-heading-mark-height, 0.35em);
      text-underline-offset: var(${e}) calc(0.1em - var(--esp-heading-mark-height, 0.35em));
      text-decoration-skip-ink: var(${e}) none;
    }
    :where(esp-root ${a}:not(esp-footer *) *) {
      text-underline-offset: var(${e}) auto;
      text-decoration-skip-ink: var(${e}) auto;
    }
    @media (forced-colors: active) {
      :where(esp-root ${a}:not(esp-footer *)) {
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
      
      border: var(--esp-code-border-width, 1px) var(--esp-code-border-style, dotted) var(--esp-code-border-color, var(--esp-color-border));
    }

    
    :where(esp-root code:not(pre code)) {
      box-shadow: var(--esp-code-shadow, revert-layer);
    }

    esp-root pre {
      background-color: var(--esp-pre-background, var(--esp-color-layer-1));
      border-radius: var(--esp-size-border-radius);
      border: var(--esp-code-border-width, 1px) var(--esp-code-border-style, dotted) var(--esp-code-border-color, var(--esp-color-border));
    }

    
    @layer {
      :where(esp-root pre) {
        color: var(--esp-pre-color, revert-layer);
        box-shadow: var(--esp-pre-shadow, revert-layer);
      }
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
      ${L.cssText}
      color: var(--esp-footer-heading-color, var(--_esp-footer-heading-fill-ink, var(--_esp-footer-local-fitted-heading-color, var(--esp-color-headings))));
    }

    
    :where(esp-root esp-footer :is(h1, h2, h3, h4, h5, h6)) {
      --_esp-footer-heading-fill-bg: var(--_esp-footer-heading-fill-on) var(--_esp-footer-heading-fill, transparent);
      --_esp-footer-heading-fill-padding-block: var(--_esp-footer-heading-fill-on) var(--esp-size-tiny);
      --_esp-footer-heading-fill-padding-inline: var(--_esp-footer-heading-fill-on) var(--esp-size-small);
      background-color: var(--_esp-footer-heading-fill-bg, revert-layer);
      padding-block: var(--_esp-footer-heading-fill-padding-block, revert-layer);
      padding-inline: var(--_esp-footer-heading-fill-padding-inline, revert-layer);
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
  `,r.styles=P`
    :host {
      display: block;
    }

    
    :host([theme-pending]:not([data-theme-ready])) {
      visibility: hidden;
    }
  `,n([l({attribute:!1})],r.prototype,"correlationId",void 0),n([l({attribute:"virtual-viewport-width",noAccessor:!0,converter:{fromAttribute:a=>{const e=a?.trim()??"";return/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(e)?Number(e):void 0}}})],r.prototype,"virtualViewportWidth",null),n([l({attribute:"light-theme"})],r.prototype,"lightThemeAttr",void 0),n([l({attribute:"dark-theme"})],r.prototype,"darkThemeAttr",void 0),n([l({attribute:!1})],r.prototype,"lightTheme",null),n([l({attribute:!1})],r.prototype,"darkTheme",null),n([l({attribute:"font-css-root",type:String})],r.prototype,"fontCSSRoot",void 0),n([l({attribute:"font-definitions-url",type:String})],r.prototype,"fontDefinitionsUrl",void 0),n([l({attribute:"google-font-loading",type:String})],r.prototype,"googleFontLoading",void 0),n([l({attribute:"icon-sprite-url",type:String})],r.prototype,"iconSpriteUrl",void 0),n([l({attribute:"theme-pending",reflect:!0,type:Boolean})],r.prototype,"themePending",void 0),n([F()],r.prototype,"themeReadyState",void 0),n([l({attribute:"default-scheme",type:String,reflect:!0})],r.prototype,"defaultScheme",void 0),n([l({attribute:"scheme",type:String,reflect:!0})],r.prototype,"scheme",null),r=c=n([O("esp-root")],r);export{pe as BUILT_IN_IMAGE_TEXTURES,r as EspalierRoot,de as registerImageTexture,ce as registeredImageTextures};
