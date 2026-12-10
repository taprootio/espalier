var l=function(t,e,o,i){var s=arguments.length,r=s<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,o):i,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(t,e,o,i);else for(var d=t.length-1;d>=0;d--)(n=t[d])&&(r=(s<3?n(r):s>3?n(e,o,r):n(e,o))||r);return s>3&&r&&Object.defineProperty(e,o,r),r};import{css as m,html as c,nothing as g}from"lit";import{customElement as h,property as p}from"lit/decorators.js";import{classMap as v}from"lit/directives/class-map.js";import{ref as u}from"lit/directives/ref.js";import{EspalierElementBase as b}from"../shared/esp-element-base.js";import{intentSurfaceTokens as f}from"../shared/style-fragments.js";import{syncNormalizedAttribute as k}from"../shared/attribute-helpers.js";import{getIconHrefForHost as _}from"../shared/intent-values.js";import{SlottedIconController as y}from"../shared/slotted-icon-controller.js";import{renderSpriteIcon as z}from"../shared/svgs/render-sprite-icon.js";function w(t){return t==="medium"?"medium":"small"}let a=class extends b{constructor(){super(...arguments),this.intentEmitsTokens=!1,this.iconSlot=new y(this),this.sizeBacker="small",this.icon="",this.linked=!1}get size(){return this.sizeBacker}set size(e){const o=this.sizeBacker;this.sizeBacker=w(e),this.requestUpdate("size",o),k(this,"size",this.sizeBacker)}render(){const e=_(this.icon,this),o=this.iconSlot.hasSlottedIcon(),i=o||e.length>0,s={badge:!0,[`intent-${this.intent}`]:!0,[`size-${this.size}`]:!0,"has-icon":i};return c`
      <span part="badge" class=${v(s)}>
        <span part="icon" class="icon" aria-hidden="true">
          <slot
            name="icon"
            ${u(this.iconSlot.slotRef)}
            @slotchange=${this.iconSlot.handleSlotChange}
          ></slot>
          ${!o&&e?z(e):g}
        </span>
        <span part="label" class="label"><slot></slot></span>
        ${this.linked?c`<svg
              class="link-mark"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            >
              <path d="M9 15l6-6M11 6l1-1a5 5 0 0 1 7 7l-1 1M13 18l-1 1a5 5 0 0 1-7-7l1-1"></path>
            </svg>`:g}
      </span>
    `}};a.styles=[...b.styles,f,m`
      :host {
        display: inline-flex;
        max-width: 100%;
        vertical-align: middle;
      }

      .badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        max-width: 100%;
        min-width: 0;
        --_esp-badge-background: var(--_esp-intent-background);
        --_esp-badge-border-color: var(--_esp-intent-border-color);
        --_esp-badge-color: var(--_esp-intent-color);
        
        --_esp-badge-medium-gap: var(--_esp-badge-medium-on) var(--esp-size-tiny);
        --_esp-badge-medium-padding: var(--_esp-badge-medium-on) var(--esp-size-tiny) var(--esp-size-small);
        --_esp-badge-medium-font-size: var(--_esp-badge-medium-on) var(--esp-size-font);
        border: 1px solid var(--_esp-badge-border-color);
        border-radius: var(--esp-badge-border-radius, 999px);
        background: var(--_esp-badge-background);
        color: var(--_esp-badge-color);
        gap: var(--_esp-badge-medium-gap, calc(var(--esp-size-tiny) / 2));
        padding: var(--_esp-badge-medium-padding, calc(var(--esp-size-tiny) / 2) var(--esp-size-tiny));
        font-family: var(
          --_esp-badge-font-family,
          var(--_esp-font-body-effective, var(--esp-font-body, var(--_esp-font-body-fallback)))
        );
        font-size: var(--_esp-badge-medium-font-size, var(--esp-type-small));
        font-weight: var(--esp-font-weight-headings);
        line-height: 1.2;
        white-space: nowrap;
      }

      .badge.intent-neutral {
        --_esp-badge-background: var(--esp-badge-background, var(--esp-color-layer-2));
        --_esp-badge-border-color: var(--esp-badge-border-color, var(--esp-color-border));
        --_esp-badge-color: var(--esp-badge-color, var(--esp-color-text));
      }

      :host([linked]) .badge {
        --_esp-badge-background: var(--esp-badge-link-background, var(--esp-color-background));
        --_esp-badge-border-color: var(--esp-badge-link-border-color, var(--esp-color-link));
        --_esp-badge-color: var(--esp-badge-link-color, var(--esp-color-link));
      }

      :host([linked]:hover) .badge {
        --_esp-badge-background: var(--esp-badge-link-hover-background, var(--esp-color-link-hover-bg));
        --_esp-badge-border-color: var(--esp-badge-link-hover-border-color, var(--esp-color-link-hover));
        --_esp-badge-color: var(--esp-badge-link-hover-color, var(--esp-color-link-hover));
      }

      .size-medium {
        --_esp-badge-medium-on: ;
      }

      .icon {
        display: none;
        align-items: center;
        justify-content: center;
        flex: none;
        width: 1em;
        height: 1em;
      }

      .link-mark {
        flex: none;
        width: 1em;
        height: 1em;
      }

      .has-icon .icon {
        display: inline-flex;
      }

      .generated-icon,
      .icon ::slotted(svg) {
        width: 100%;
        height: 100%;
      }

      .label {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    `],l([p({type:String})],a.prototype,"icon",void 0),l([p({type:String,reflect:!0})],a.prototype,"size",null),l([p({type:Boolean,reflect:!0})],a.prototype,"linked",void 0),a=l([h("esp-badge")],a);export{a as EspalierBadge};
