var p=function(s,e,t,i){var n=arguments.length,o=n<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,i);else for(var l=s.length-1;l>=0;l--)(a=s[l])&&(o=(n<3?a(o):n>3?a(e,t,o):a(e,t))||o);return n>3&&o&&Object.defineProperty(e,t,o),o};import{paintedSurface as h}from"../shared/surface-layer.js";import{css as m,html as c}from"lit";import{customElement as v,property as d}from"lit/decorators.js";import{EspalierElementBase as f}from"../shared/esp-element-base.js";import{ESP_EVENTS as b}from"../shared/events.js";import{intentSurfaceTokens as u}from"../shared/style-fragments.js";import{classMap as g}from"lit/directives/class-map.js";import{trashSVG as y}from"../shared/svgs/trash.js";import{ref as S}from"lit/directives/ref.js";import{getIconHrefForHost as E}from"../shared/intent-values.js";import{SlottedIconController as w}from"../shared/slotted-icon-controller.js";import{renderSpriteIcon as _}from"../shared/svgs/render-sprite-icon.js";let r=class extends f{constructor(){super(...arguments),this.intentEmitsTokens=!1,this.iconSlot=new w(this),this.intentBacker="info",this.icon="",this.destroyable=!1}render(){const e=E(this.icon,this),t=this.iconSlot.hasSlottedIcon('[slot="icon-slot"]');return c`
      <section class=${g({[`intent-${this.intent}`]:!0})}>
        <div class="icon">
          <slot
            name="icon-slot"
            ${S(this.iconSlot.slotRef)}
            @slotchange=${this.iconSlot.handleSlotChange}
          ></slot>
          ${!t&&e?_(e):c``}
        </div>
        <div class="message">
          <slot></slot>
        </div>
        ${this.destroyable?c`<esp-button
              class="destroy-button"
              intent="danger"
              icon-only
              @esp-clicked=${()=>{this.dispatchEvent(new CustomEvent(b.INFO_DESTROY,{detail:{toDestroy:this}}))}}
            >
              ${y}
            </esp-button>`:c``}
      </section>
    `}};r.styles=[...f.styles,h(2,"section"),u,m`
      :host {
        display: block;
      }

      section {
        display: grid;
        grid-template-columns: min-content auto min-content;
        
        background: var(--esp-info-color-background, var(--esp-info-background, var(--_esp-intent-background)));
        border: var(--esp-info-border-width, 1px) var(--esp-info-border-style, solid)
          var(--esp-info-color-border, var(--esp-info-border-color, var(--_esp-intent-border-color)));
        border-radius: var(--esp-size-border-radius);
        color: var(--esp-info-color-text, var(--esp-info-color, var(--_esp-intent-color)));
        font-size: var(--esp-type-small);

        div.icon {
          display: grid;
          place-content: center;
          
          border-start-start-radius: max(0px, calc(var(--esp-size-border-radius) - var(--esp-info-border-width, 1px)));
          border-end-start-radius: max(0px, calc(var(--esp-size-border-radius) - var(--esp-info-border-width, 1px)));
          padding: var(--esp-size-tiny);
          background: var(--esp-info-color-border, var(--esp-info-border-color, var(--_esp-intent-border-color)));
          
          color: var(--esp-info-color-background, var(--esp-info-icon-color, var(--_esp-intent-background)));

          .generated-icon,
          slot::slotted(svg) {
            height: var(--esp-size-medium-to-big);
            width: var(--esp-size-medium-to-big);
          }
        }

        div.message {
          padding: var(--esp-size-tiny);
          align-content: center;
        }

        esp-button.destroy-button {
          --esp-button-padding: calc(var(--esp-size-tiny) / 3) !important;
          margin: var(--esp-size-tiny);
        }
      }
    `],p([d({type:String})],r.prototype,"icon",void 0),p([d({type:Boolean})],r.prototype,"destroyable",void 0),r=p([v("esp-info")],r);export{r as EspalierInfo};
