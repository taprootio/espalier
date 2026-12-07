var a=function(s,e,o,n){var i=arguments.length,r=i<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,o):n,h;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(s,e,o,n);else for(var p=s.length-1;p>=0;p--)(h=s[p])&&(r=(i<3?h(r):i>3?h(e,o,r):h(e,o))||r);return i>3&&r&&Object.defineProperty(e,o,r),r};import{LitElement as u,css as c,html as b,nothing as d}from"lit";import{customElement as v,eventOptions as m,property as l}from"lit/decorators.js";import{ref as f}from"lit/directives/ref.js";import{getIconHrefForHost as g}from"../shared/intent-values.js";import{SlottedIconController as x}from"../shared/slotted-icon-controller.js";import{renderSpriteIcon as w}from"../shared/svgs/render-sprite-icon.js";import{DocumentSpriteController as _}from"../shared/document-sprite.js";import{ESP_EVENTS as S}from"../shared/events.js";import{insetNavigationFocusOutline as k}from"../menu/navigation-focus-outline.js";let t=class extends u{constructor(){super(),this.iconSlot=new x(this),this.ariaLabel=null,this.ariaControls=null,this.ariaExpanded=null,this.icon="",new _(this)}handleClick(e){this.dispatchEvent(new CustomEvent(S.CLICKED,{detail:{},bubbles:!0,composed:!0}))}render(){const e=g(this.icon,this),o=this.iconSlot.hasSlottedIcon(":scope > *");return b`<button
      @click=${this.handleClick}
      aria-label=${this.ariaLabel??d}
      aria-controls=${this.ariaControls??d}
      aria-expanded=${this.ariaExpanded??d}
    >
      <slot ${f(this.iconSlot.slotRef)} @slotchange=${this.iconSlot.handleSlotChange}></slot>
      ${!o&&e?w(e):d}
    </button>`}};t.styles=c`
    :host {
      position: relative;
      display: block;
      box-sizing: border-box;
      height: var(--esp-header-height, calc(4.5 * var(--esp-size-small)));
      overflow: hidden;
      
      
      --_esp-header-button-inset: min(
        var(--_esp-header-button-shape-on, var(--_esp-header-button-shadow-on)) var(--esp-size-small),
        max(0px, calc((0.85 * var(--esp-header-height, calc(4.5 * var(--esp-size-small))) - var(--esp-size-medium) - 2 * var(--esp-header-button-border-width, 0.0625rem)) / 2))
      );
      padding: var(--_esp-header-button-inset, 0px);
      
      --_esp-header-button-burger-ink: var(--_esp-header-button-ink-on) var(--esp-header-button-color, transparent);
    }

    button {
      
      --_esp-header-button-frame: var(--_esp-header-button-border-color-on, var(--_esp-header-button-border-width-on))
        var(--esp-header-button-border-width, 0.0625rem) solid var(--esp-header-button-border-color, var(--esp-color-border));
      box-sizing: border-box;
      display: grid;
      background: var(--_esp-header-button-background, var(--esp-header-button-background, var(--esp-color-layer-3)));
      box-shadow: var(
        --_esp-header-button-box-shadow,
        var(--esp-header-button-box-shadow, var(--esp-header-button-shadow, 0px 0px 3px 0px var(--esp-color-shadow)))
      );
      width: calc(0.85 * var(--esp-header-height, calc(4.5 * var(--esp-size-small))) - 2 * var(--_esp-header-button-inset, 0px));
      height: calc(var(--esp-header-height, calc(4.5 * var(--esp-size-small))) - 2 * var(--_esp-header-button-inset, 0px));
      overflow: hidden;
      place-content: center;
      border: var(--_esp-header-button-frame, none);
      border-radius: var(--esp-header-button-border-radius, 0);
      border-left: var(
        --_esp-header-button-frame,
        var(--_esp-header-button-border-left, var(--esp-header-button-border-left, 1px dotted var(--esp-color-border)))
      );
      cursor: pointer;
      transition:
        background-color 0.5s ease,
        color 0.5s ease;
      color: var(--esp-header-button-color, var(--esp-color-text));

      .generated-icon,
      ::slotted(svg) {
        width: var(--esp-size-medium);
        height: var(--esp-size-medium);
      }

      &:focus-visible {
        ${k}
      }

      &:hover {
        
        --_esp-header-button-hovered: ;
        background: var(--_esp-header-button-background-hover, var(--esp-header-button-background-hover, var(--esp-color-layer-4)));
      }
    }
  `,a([l({attribute:"aria-label",type:String})],t.prototype,"ariaLabel",void 0),a([l({attribute:"aria-controls",type:String})],t.prototype,"ariaControls",void 0),a([l({attribute:"aria-expanded",type:String})],t.prototype,"ariaExpanded",void 0),a([l({type:String})],t.prototype,"icon",void 0),a([m({capture:!1,passive:!0})],t.prototype,"handleClick",null),t=a([v("esp-header-button")],t);export{t as EspalierHeaderButton};
