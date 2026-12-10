var o=function(n,e,a,i){var s=arguments.length,r=s<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,a):i,h;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(n,e,a,i);else for(var p=n.length-1;p>=0;p--)(h=n[p])&&(r=(s<3?h(r):s>3?h(e,a,r):h(e,a))||r);return s>3&&r&&Object.defineProperty(e,a,r),r};import{LitElement as u,css as b,html as c,nothing as d,unsafeCSS as v}from"lit";import{customElement as m,eventOptions as f,property as l}from"lit/decorators.js";import{ref as _}from"lit/directives/ref.js";import{getIconHrefForHost as g}from"../shared/intent-values.js";import{SlottedIconController as w}from"../shared/slotted-icon-controller.js";import{renderSpriteIcon as x}from"../shared/svgs/render-sprite-icon.js";import{DocumentSpriteController as k}from"../shared/document-sprite.js";import{ESP_EVENTS as S}from"../shared/events.js";import{insetNavigationFocusOutline as y}from"../menu/navigation-focus-outline.js";import{PLAIN_CONTROL_MIN_SIZE as E}from"../shared/plain-control-size.js";let t=class extends u{constructor(){super(),this.iconSlot=new w(this),this.ariaLabel=null,this.ariaControls=null,this.ariaExpanded=null,this.icon="",new k(this)}handleClick(e){this.dispatchEvent(new CustomEvent(S.CLICKED,{detail:{},bubbles:!0,composed:!0}))}render(){const e=g(this.icon,this),a=this.iconSlot.hasSlottedIcon(":scope > *");return c`<button
      @click=${this.handleClick}
      aria-label=${this.ariaLabel??d}
      aria-controls=${this.ariaControls??d}
      aria-expanded=${this.ariaExpanded??d}
    >
      <slot ${_(this.iconSlot.slotRef)} @slotchange=${this.iconSlot.handleSlotChange}></slot>
      ${!a&&e?x(e):d}
    </button>`}};t.styles=b`
    :host {
      position: relative;
      display: block;
      box-sizing: border-box;
      
      --_esp-header-button-plain-min: var(--_esp-header-button-plain) ${v(E)};
      
      height: max(var(--_esp-header-button-plain-min, 0px), var(--_esp-header-button-plain-row, var(--esp-header-height, calc(4.5 * var(--esp-size-small)))));
      overflow: hidden;
      
      
      --_esp-header-button-inset: var(
        --_esp-header-button-plain-inset,
        min(
          var(--_esp-header-button-shape-on, var(--_esp-header-button-shadow-on)) var(--esp-size-small),
          max(0px, calc((0.85 * var(--esp-header-height, calc(4.5 * var(--esp-size-small))) - var(--esp-size-medium) - 2 * var(--esp-header-button-border-width, 0.0625rem)) / 2))
        )
      );
      
      --_esp-header-button-plain-inset: var(--_esp-header-button-plain) 0px;
      padding: var(--_esp-header-button-inset, 0px);
      
      --_esp-header-button-burger-ink: var(--_esp-header-button-ink-on) var(--esp-header-button-color, transparent);
      
      --_esp-header-button-plain-ink: var(--_esp-header-button-plain) var(--_esp-header-button-plain-ink-value, var(--esp-color-text));
    }

    :host([hidden]:not([hidden="until-found"])) {
      display: none;
    }

    button {
      
      --_esp-header-button-frame: var(--_esp-header-button-border-color-on, var(--_esp-header-button-border-width-on))
        var(--esp-header-button-border-width, 0.0625rem) solid var(--esp-header-button-border-color, var(--esp-color-border));
      
      --_esp-header-button-plain-fill: var(--_esp-header-button-plain) transparent;
      --_esp-header-button-plain-shadow: var(--_esp-header-button-plain) none;
      --_esp-header-button-plain-frame: var(--_esp-header-button-plain) none;
      box-sizing: border-box;
      display: grid;
      background: var(--_esp-header-button-plain-fill, var(--_esp-header-button-background, var(--esp-header-button-background, var(--esp-color-layer-3))));
      box-shadow: var(
        --_esp-header-button-plain-shadow,
        var(
          --_esp-header-button-box-shadow,
          var(--esp-header-button-box-shadow, var(--esp-header-button-shadow, 0px 0px 3px 0px var(--esp-color-shadow)))
        )
      );
      width: max(
        var(--_esp-header-button-plain-min, 0px),
        calc(0.85 * var(--_esp-header-button-plain-row, var(--esp-header-height, calc(4.5 * var(--esp-size-small)))) - 2 * var(--_esp-header-button-inset, 0px))
      );
      height: max(
        var(--_esp-header-button-plain-min, 0px),
        calc(var(--_esp-header-button-plain-row, var(--esp-header-height, calc(4.5 * var(--esp-size-small)))) - 2 * var(--_esp-header-button-inset, 0px))
      );
      overflow: hidden;
      place-content: center;
      border: var(--_esp-header-button-plain-frame, var(--_esp-header-button-frame, none));
      border-radius: var(--esp-header-button-border-radius, 0);
      border-left: var(
        --_esp-header-button-plain-frame,
        var(
          --_esp-header-button-frame,
          var(--_esp-header-button-border-left, var(--esp-header-button-border-left, 1px dotted var(--esp-color-border)))
        )
      );
      cursor: pointer;
      transition:
        background-color 0.5s ease,
        color 0.5s ease;
      color: var(--_esp-header-button-plain-ink, var(--esp-header-button-color, var(--esp-color-text)));

      .generated-icon,
      ::slotted(svg) {
        width: var(--esp-size-medium);
        height: var(--esp-size-medium);
      }

      &:focus-visible {
        ${y}
      }

      &:hover {
        
        --_esp-header-button-hovered: ;
        background: var(--_esp-header-button-plain-fill, var(--_esp-header-button-background-hover, var(--esp-header-button-background-hover, var(--esp-color-layer-4))));
      }
    }
  `,o([l({attribute:"aria-label",type:String})],t.prototype,"ariaLabel",void 0),o([l({attribute:"aria-controls",type:String})],t.prototype,"ariaControls",void 0),o([l({attribute:"aria-expanded",type:String})],t.prototype,"ariaExpanded",void 0),o([l({type:String})],t.prototype,"icon",void 0),o([f({capture:!1,passive:!0})],t.prototype,"handleClick",null),t=o([m("esp-header-button")],t);export{t as EspalierHeaderButton};
