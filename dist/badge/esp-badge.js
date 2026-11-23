var c=function(r,e,t,s){var i=arguments.length,o=i<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,t):s,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(r,e,t,s);else for(var l=r.length-1;l>=0;l--)(a=r[l])&&(o=(i<3?a(o):i>3?a(e,t,o):a(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};import{css as h,html as m,nothing as f}from"lit";import{customElement as g,property as p}from"lit/decorators.js";import{classMap as b}from"lit/directives/class-map.js";import{ref as u}from"lit/directives/ref.js";import{EspalierElementBase as d}from"../shared/esp-element-base.js";import{intentSurfaceTokens as v}from"../shared/style-fragments.js";import{syncNormalizedAttribute as z}from"../shared/attribute-helpers.js";import{getIconHrefForHost as y}from"../shared/intent-values.js";import{SlottedIconController as _}from"../shared/slotted-icon-controller.js";import{renderSpriteIcon as w}from"../shared/svgs/render-sprite-icon.js";function S(r){return r==="medium"?"medium":"small"}let n=class extends d{constructor(){super(...arguments),this.intentEmitsTokens=!1,this.iconSlot=new _(this),this.sizeBacker="small",this.icon=""}get size(){return this.sizeBacker}set size(e){const t=this.sizeBacker;this.sizeBacker=S(e),this.requestUpdate("size",t),z(this,"size",this.sizeBacker)}render(){const e=y(this.icon,this),t=this.iconSlot.hasSlottedIcon(),s=t||e.length>0,i={badge:!0,[`intent-${this.intent}`]:!0,[`size-${this.size}`]:!0,"has-icon":s};return m`
      <span part="badge" class=${b(i)}>
        <span part="icon" class="icon" aria-hidden="true">
          <slot
            name="icon"
            ${u(this.iconSlot.slotRef)}
            @slotchange=${this.iconSlot.handleSlotChange}
          ></slot>
          ${!t&&e?w(e):f}
        </span>
        <span part="label" class="label"><slot></slot></span>
      </span>
    `}};n.styles=[...d.styles,v,h`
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
    `],c([p({type:String})],n.prototype,"icon",void 0),c([p({type:String,reflect:!0})],n.prototype,"size",null),n=c([g("esp-badge")],n);export{n as EspalierBadge};
