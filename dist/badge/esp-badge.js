var l=function(s,e,o,i){var a=arguments.length,r=a<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,o):i,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(s,e,o,i);else for(var d=s.length-1;d>=0;d--)(n=s[d])&&(r=(a<3?n(r):a>3?n(e,o,r):n(e,o))||r);return a>3&&r&&Object.defineProperty(e,o,r),r};import{css as b,html as p,nothing as g}from"lit";import{customElement as v,property as c}from"lit/decorators.js";import{classMap as m}from"lit/directives/class-map.js";import{ref as f}from"lit/directives/ref.js";import{EspalierElementBase as h}from"../shared/esp-element-base.js";import{intentSurfaceTokens as u}from"../shared/style-fragments.js";import{syncNormalizedAttribute as k}from"../shared/attribute-helpers.js";import{getIconHrefForHost as y}from"../shared/intent-values.js";import{SlottedIconController as z}from"../shared/slotted-icon-controller.js";import{renderSpriteIcon as _}from"../shared/svgs/render-sprite-icon.js";function w(s){return s==="medium"?"medium":"small"}let t=class extends h{constructor(){super(...arguments),this.intentEmitsTokens=!1,this.iconSlot=new z(this),this.sizeBacker="small",this.icon="",this.linked=!1}get size(){return this.sizeBacker}set size(e){const o=this.sizeBacker;this.sizeBacker=w(e),this.requestUpdate("size",o),k(this,"size",this.sizeBacker)}render(){const e=y(this.icon,this),o=this.iconSlot.hasSlottedIcon(),i=o||e.length>0,a={badge:!0,[`intent-${this.intent}`]:!0,[`size-${this.size}`]:!0,"has-icon":i};return p`
      <span part="badge" class=${m(a)}>
        <span part="icon" class="icon" aria-hidden="true">
          <slot
            name="icon"
            ${f(this.iconSlot.slotRef)}
            @slotchange=${this.iconSlot.handleSlotChange}
          ></slot>
          ${!o&&e?_(e):g}
        </span>
        <span part="label" class="label"><slot></slot></span>
        ${this.linked?p`<svg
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
    `}};t.styles=[...h.styles,u,b`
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
        border: 1px solid var(--_esp-badge-border-color);
        border-radius: var(--esp-badge-border-radius, 999px);
        background: var(--_esp-badge-background);
        color: var(--_esp-badge-color);
        font-family: var(
          --_esp-font-body-effective,
          var(--esp-font-body, var(--_esp-font-body-fallback))
        );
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

      .size-small {
        gap: calc(var(--esp-size-tiny) / 2);
        padding: calc(var(--esp-size-tiny) / 2) var(--esp-size-tiny);
        font-size: var(--esp-type-small);
      }

      .size-medium {
        gap: var(--esp-size-tiny);
        padding: var(--esp-size-tiny) var(--esp-size-small);
        font-size: var(--esp-size-font);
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
    `],l([c({type:String})],t.prototype,"icon",void 0),l([c({type:String,reflect:!0})],t.prototype,"size",null),l([c({type:Boolean,reflect:!0})],t.prototype,"linked",void 0),t=l([v("esp-badge")],t);export{t as EspalierBadge};
