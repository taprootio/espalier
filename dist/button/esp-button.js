var s=function(c,e,a,n){var l=arguments.length,o=l<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,a):n,h;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(c,e,a,n);else for(var p=c.length-1;p>=0;p--)(h=c[p])&&(o=(l<3?h(o):l>3?h(e,a,o):h(e,a))||o);return l>3&&o&&Object.defineProperty(e,a,o),o};import{css as f,html as d,nothing as r}from"lit";import{customElement as m,eventOptions as w,property as i,state as y}from"lit/decorators.js";import{classMap as b}from"lit/directives/class-map.js";import{EspalierElementBase as v}from"../shared/esp-element-base.js";import{ESP_EVENTS as k}from"../shared/events.js";import{ref as x}from"lit/directives/ref.js";import{getIconHrefForHost as T}from"../shared/intent-values.js";import{SlottedIconController as _}from"../shared/slotted-icon-controller.js";import{renderSpriteIcon as S}from"../shared/svgs/render-sprite-icon.js";import{DEFAULT_NEW_TAB_LABEL as E,newTabSuffix as $,renderNewTabCue as A}from"../shared/new-tab-cue.js";import{srOnly as C}from"../shared/style-fragments.js";import{BUTTON_INTERACTION_LIGHTNESS_FACTOR as P}from"../shared/action-state-lightness.js";const g=f`var(--esp-button-padding, var(--_esp-button-default-padding, var(--esp-size-padding)))`,z=d`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  class="rotate"
>
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path d="M4.05 11a8 8 0 1 1 .5 4m-.5 5v-5h5" />
</svg>`;let t=class extends v{constructor(){super(...arguments),this.iconSlot=new _(this),this.innerTabindex=null,this.neutralizingTabindex=!1,this.buttonType="button",this.collapsed=!1,this.disabled=!1,this.href="",this.current=!1,this.iconOnly=!1,this.incognito=!1,this.outline=!1,this.icon="",this.iconPosition="right",this.label="",this.loading=!1,this.target="",this.rel="",this.newTabLabel=E,this.formNoValidate=!1,this.buildIcon=(e,a=!1)=>this.loading&&!a?d` <span>${z}</span> `:d`
      <span>
        <slot ${x(this.iconSlot.slotRef)} @slotchange=${this.iconSlot.handleSlotChange}></slot>
        ${!this.iconSlot.hasSlottedIcon(":scope > :not(slot)")&&e?S(e):r}
      </span>
    `}static get observedAttributes(){return[...super.observedAttributes,"tabindex","aria-pressed","aria-label"]}attributeChangedCallback(e,a,n){if(super.attributeChangedCallback(e,a,n),e==="aria-pressed"||e==="aria-label"){this.requestUpdate();return}if(e!=="tabindex"||this.neutralizingTabindex)return;const l=n===null?null:Number(n),o=l===null||Number.isNaN(l)?null:l;o!==null&&o>=0?(this.innerTabindex=o,this.writeHostTabindex(null)):o===null&&n!==null?(this.innerTabindex=null,this.writeHostTabindex(null)):this.innerTabindex=o}writeHostTabindex(e){this.getAttribute("tabindex")!==e&&(this.neutralizingTabindex=!0,e===null?this.removeAttribute("tabindex"):this.setAttribute("tabindex",e),this.neutralizingTabindex=!1)}removeAttribute(e){super.removeAttribute(e),e==="tabindex"&&!this.neutralizingTabindex&&(this.innerTabindex=null)}focus(e){this.focusShadowElementAfterUpdate("button, a",e)}handleClick(e){if(this.dispatchEvent(new CustomEvent(k.CLICKED,{detail:{},bubbles:!0,composed:!0})),this.buttonType==="submit"){const a=this.closest("form");if(a){const n=document.createElement("button");n.type="submit",n.hidden=!0,this.formNoValidate&&(n.formNoValidate=!0),a.appendChild(n),a.requestSubmit(n),n.remove()}}else this.buttonType==="reset"&&this.closest("form")?.reset()}render(){const e=T(this.icon,this),a=this.current&&this.href.length>0,n=this.loading&&!a||this.iconSlot.hasSlottedIcon(":scope > :not(slot)")||e.length>0,{collapsed:l,iconOnly:o}=this,h=this.getAttribute("aria-label")||(o?this.label:"")||r,p=this.getAttribute("aria-pressed")||r,u={"esp-field":!0,"icon-only":o,incognito:this.incognito&&!this.outline,outline:this.outline,"is-collapsed":l,"has-icon":n,"icon-left":n&&!o&&this.iconPosition==="left"};return a?d`<div part="wrapper" class=${b(u)}>
        <span part="control" class="current-page" aria-current="page" aria-label=${o?h:r}>
          <span part="label">${this.label??""}</span>${this.buildIcon(e,!0)}
        </span>
      </div>`:this.href.length?d`
          <div part="wrapper" class=${b(u)}>
            <a
              part="control"
              ?disabled=${this.disabled}
              href=${this.href}
              target=${this.target||r}
              rel=${this.rel||r}
              tabindex=${this.innerTabindex??r}
              aria-label=${h===r?r:`${h}${$(this.target,this.newTabLabel)}`}
            >
              <span part="label">${this.label??""}</span>
              ${this.buildIcon(e)}
              ${o?r:A(this.target,this.newTabLabel)}
            </a>
          </div>
        `:d`
          <div part="wrapper" class=${b(u)}>
            <button
              part="control"
              ?disabled=${this.disabled||this.loading}
              @click=${this.handleClick}
              type=${this.buttonType}
              tabindex=${this.innerTabindex??r}
              aria-label=${h}
              aria-pressed=${p}
            >
              <span part="label">${this.label??""}</span>
              ${this.buildIcon(e)}
            </button>
          </div>
        `}};t.styles=[...v.styles,C,f`
      :host {
        --_esp-button-radius: var(--esp-size-border-radius);
      }

      :host([collapsed]) {
        width: min-content;
      }

      :host([scheme="dark"]) {
        --esp-color-shadow: var(
          --_esp-context-shadow,
          oklch(from var(--esp-color-primary) var(--esp-l-ink) c h)
        );
      }

      

      .esp-field {
        border-radius: var(--_esp-button-radius);
        border-width: var(--_esp-button-group-border-width, var(--esp-button-border-width, var(--esp-field-border-width, 1px)));
        
        filter: drop-shadow(var(--esp-button-shadow, none));
        
        --_esp-button-hover-lift: var(--_esp-button-hover-offset-on) var(--esp-button-hover-offset, 0px);

        button,
        a,
        .current-page {
          width: 100%;
          block-size: 100%;
          white-space: nowrap;
          display: grid;
          grid-template-columns: auto min-content;
          padding: 0;
          cursor: pointer;

          > span:nth-child(1) {
            padding: ${g};
            line-height: 1.3;
            font-weight: bold;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          > span:nth-child(2) {
            display: none;
            place-content: center;
            padding: ${g};

            .generated-icon,
            ::slotted(svg),
            ::slotted(img),
            > svg {
              height: calc(1 * var(--esp-size-font));
              width: calc(1 * var(--esp-size-font));
              object-fit: contain;
            }
          }
        }

        .current-page {
          box-sizing: border-box;
          border: none;
          background: transparent;
          color: inherit;
          font-family: inherit;
          font-size: inherit;
          text-decoration: none;
          cursor: default;
        }

        &.icon-left {
          button,
          a,
          .current-page {
            grid-template-columns: min-content auto;

            > span:nth-child(2) {
              order: -1;
            }
          }
        }

        &.has-icon {
          button,
          a,
          .current-page {
            > span:nth-child(2) {
              display: grid;
            }
          }

          
          &:where(:not(.icon-left)) {
            button,
            a,
            .current-page {
              > span:nth-child(1) {
                padding-inline-end: 0;
              }
            }
          }

          &.icon-left {
            button,
            a,
            .current-page {
              > span:nth-child(1) {
                padding-inline-start: 0;
              }
            }
          }
        }

        &.is-collapsed,
        &.icon-only {
          width: min-content;
        }

        &.icon-only {
          button,
          a,
          .current-page {
            > span:nth-child(1) {
              display: none;
            }

            > span:nth-child(2) {
              border: none;
              border-radius: var(--_esp-button-radius);
            }
          }
        }

        background-color: var(--esp-color-action-background);
        color: var(--esp-color-action-text);

        &:hover,
        &:focus-within {
          background-color: oklch(
            from var(--esp-color-action-background) calc(l * ${P})
              c h
          );
        }

        &.incognito {
          background-color: transparent;
          border-color: transparent;
          border-width: var(--esp-field-border-width, 1px);
          box-shadow: none;
          filter: none;
          color: var(--esp-color-text);
          block-size: 100%;

          button,
          a,
          .current-page {
            > span:nth-child(1) {
              justify-content: start;
              padding: var(--esp-button-incognito-padding, var(--esp-size-tiny)) 0;
              padding-inline-end: calc(
                2 * var(--esp-button-incognito-padding, var(--esp-size-tiny))
              );
            }

            > span:nth-child(2) {
              background-color: transparent;
            }
          }

          &.icon-left {
            button,
            a,
            .current-page {
              > span:nth-child(1) {
                padding-inline-start: calc(
                  2 * var(--esp-button-incognito-padding, var(--esp-size-tiny))
                );
                padding-inline-end: 0;
              }
            }
          }

          &:hover {
            background-color: var(--esp-color-background);
          }

          &:focus-within {
            background-color: var(--esp-color-background);
          }

          
          &:focus-within:not(:active, :has(> button:active, > a:active)) {
            box-shadow: var(--_esp-button-focus-on, 0 0 4px var(--esp-color-shadow));
          }
        }

        
        &.outline {
          
          background-color: var(--_esp-button-outline-fill, transparent);
          border-color: var(--esp-button-outline-border-color, var(--_esp-button-outline-ink, var(--esp-color-link)));
          color: var(--_esp-button-outline-ink, var(--esp-color-link));
          filter: var(--_esp-button-outline-fill-on) drop-shadow(var(--esp-button-shadow, none));
          
          transition-duration: var(--_esp-button-outline-fill-on, var(--_esp-button-outline-hover-fill-on, 0.5s));

          
          &:hover,
          &:focus-within {
            background-color: var(--_esp-button-outline-hover-fill, var(--esp-color-link-hover-bg));
            border-color: var(--_esp-button-outline-hover-ink, var(--esp-color-link-hover));
            color: var(--_esp-button-outline-hover-ink, var(--esp-color-link-hover));
          }

          &:has(button:disabled, a[disabled]):hover,
          &:has(button:disabled, a[disabled]):focus-within {
            background-color: var(--_esp-button-outline-fill, transparent);
            border-color: var(--esp-button-outline-border-color, var(--_esp-button-outline-ink, var(--esp-color-link)));
            color: var(--_esp-button-outline-ink, var(--esp-color-link));
          }
        }

        
        &:active,
        &:has(> button:active, > a:active) {
          box-shadow: none;
          filter: none;
        }

        
        &:focus-within:where(:not(:active)) {
          box-shadow: var(--_esp-button-focus-on, 0 0 3px var(--esp-field-focus-shadow, var(--esp-color-shadow)));
        }

        &:has(:focus-visible) {
          outline: var(--_esp-button-focus-on) solid var(--esp-button-focus-width, 0.125rem) var(--esp-button-focus-color, currentcolor);
          outline-offset: var(--_esp-button-focus-on) var(--esp-button-focus-offset, 0.125rem);
        }

        
        @media (hover: hover) {
          &:not(.incognito):has(> button:enabled:hover, > a[href]:not([disabled]):hover):not(:active, :has(> button:active, > a:active)) {
            filter: drop-shadow(var(--esp-button-hover-shadow, var(--esp-button-shadow, none)));
          }

          
          &.outline:has(> button:enabled:hover, > a[href]:not([disabled]):hover):not(:active, :has(> button:active, > a:active)) {
            filter: var(--_esp-button-outline-hover-fill-on) drop-shadow(var(--esp-button-hover-shadow, var(--esp-button-shadow, none)));
          }
        }

        
        &:not(.incognito):has(> button:enabled:focus-visible, > a[href]:not([disabled]):focus-visible):not(:active, :has(> button:active, > a:active)) {
          filter: drop-shadow(var(--esp-button-hover-shadow, var(--esp-button-shadow, none)));
        }

        &.outline:has(> button:enabled:focus-visible, > a[href]:not([disabled]):focus-visible):not(:active, :has(> button:active, > a:active)) {
          filter: var(--_esp-button-outline-hover-fill-on) drop-shadow(var(--esp-button-hover-shadow, var(--esp-button-shadow, none)));
        }

        @media (hover: hover) and (prefers-reduced-motion: no-preference) {
          &:has(> button:enabled:focus-visible, > a[href]:not([disabled]):focus-visible) {
            translate: var(--_esp-button-hover-offset-on) calc(-1 * var(--esp-button-hover-offset, none)) calc(-1 * var(--esp-button-hover-offset, none));
          }
        }

        @media (hover: hover) and (prefers-reduced-motion: no-preference) {
          
          &:has(> button:enabled:hover, > a[href]:not([disabled]):hover) {
            position: var(--_esp-button-hover-offset-on) relative;
            translate: var(--_esp-button-hover-offset-on) calc(-1 * var(--esp-button-hover-offset, none)) calc(-1 * var(--esp-button-hover-offset, none));

            
            button::after,
            a::after {
              content: var(--_esp-button-hover-offset-on) "";
              position: absolute;
              inset: min(0px, var(--esp-button-hover-offset, 0px)) min(0px, -1 * var(--esp-button-hover-offset, 0px))
                min(0px, -1 * var(--esp-button-hover-offset, 0px)) min(0px, var(--esp-button-hover-offset, 0px));
            }
          }
        }

        
        &:has(> button:enabled:active, > a[href]:not([disabled]):active) {
          
          position: relative;
          translate: var(--esp-button-press-offset, none) var(--esp-button-press-offset, none);

          
          button::after,
          a::after {
            content: "";
            position: absolute;
            inset: calc(-1 * var(--esp-button-press-offset, 0px)) 0 0 calc(-1 * var(--esp-button-press-offset, 0px));
          }
        }

        
        @media (hover: hover) and (prefers-reduced-motion: no-preference) {
          &:has(> button:enabled:active, > a[href]:not([disabled]):active) {
            button::after,
            a::after {
              --_esp-button-press-travel: calc(var(--esp-button-press-offset, 0px) + var(--_esp-button-hover-lift, 0px));
              inset: calc(-1 * max(var(--esp-button-press-offset, 0px), var(--_esp-button-press-travel)))
                min(0px, var(--_esp-button-press-travel)) min(0px, var(--_esp-button-press-travel))
                calc(-1 * max(var(--esp-button-press-offset, 0px), var(--_esp-button-press-travel)));
            }
          }
        }

        &:has(button:disabled):hover,
        &:has(button:disabled):focus-within {
          background-color: var(--esp-color-action-background);
        }

        svg.rotate {
          transform-origin: 50% 50%;
          transition: all 0.15s ease 0s;
          animation: rotate-360 3s linear infinite;
          animation-fill-mode: none;
          animation-fill-mode: both;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .esp-field:has(> button:enabled:active, > a[href]:not([disabled]):active) {
          translate: none;

          
          button::after,
          a::after {
            content: none;
          }
        }
      }

      @keyframes rotate-360 {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(360deg);
        }
      }
    `],s([y()],t.prototype,"innerTabindex",void 0),s([i({attribute:"button-type",type:String})],t.prototype,"buttonType",void 0),s([i({type:Boolean})],t.prototype,"collapsed",void 0),s([i({type:Boolean,reflect:!0})],t.prototype,"disabled",void 0),s([i({type:String})],t.prototype,"href",void 0),s([i({type:Boolean,reflect:!0})],t.prototype,"current",void 0),s([i({attribute:"icon-only",type:Boolean})],t.prototype,"iconOnly",void 0),s([i({type:Boolean,reflect:!0})],t.prototype,"incognito",void 0),s([i({type:Boolean,reflect:!0})],t.prototype,"outline",void 0),s([i({type:String})],t.prototype,"icon",void 0),s([i({attribute:"icon-position",type:String})],t.prototype,"iconPosition",void 0),s([i({type:String})],t.prototype,"label",void 0),s([i({type:Boolean,reflect:!0})],t.prototype,"loading",void 0),s([i({type:String})],t.prototype,"target",void 0),s([i({type:String})],t.prototype,"rel",void 0),s([i({type:String,attribute:"new-tab-label"})],t.prototype,"newTabLabel",void 0),s([i({attribute:"formnovalidate",type:Boolean})],t.prototype,"formNoValidate",void 0),s([w({capture:!1,passive:!0})],t.prototype,"handleClick",null),t=s([m("esp-button")],t);export{t as EspalierButton};
