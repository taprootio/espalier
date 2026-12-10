var p=function(i,e,t,n){var s=arguments.length,o=s<3?e:n===null?n=Object.getOwnPropertyDescriptor(e,t):n,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(i,e,t,n);else for(var c=i.length-1;c>=0;c--)(a=i[c])&&(o=(s<3?a(o):s>3?a(e,t,o):a(e,t))||o);return s>3&&o&&Object.defineProperty(e,t,o),o};import{paintedSurface as m}from"../shared/surface-layer.js";import{css as u,html as d}from"lit";import{customElement as v,property as l}from"lit/decorators.js";import{EspalierElementBase as f}from"../shared/esp-element-base.js";import{ESP_EVENTS as h}from"../shared/events.js";import{intentSurfaceTokens as b}from"../shared/style-fragments.js";import{classMap as g}from"lit/directives/class-map.js";import{trashSVG as _}from"../shared/svgs/trash.js";import{ref as y}from"lit/directives/ref.js";import{getIconHrefForHost as S}from"../shared/intent-values.js";import{SlottedIconController as E}from"../shared/slotted-icon-controller.js";import{renderSpriteIcon as w}from"../shared/svgs/render-sprite-icon.js";let r=class extends f{constructor(){super(...arguments),this.intentEmitsTokens=!1,this.iconSlot=new E(this),this.intentBacker="info",this.icon="",this.destroyable=!1}render(){const e=S(this.icon,this),t=this.iconSlot.hasSlottedIcon('[slot="icon-slot"]');return d`
      <section class=${g({[`intent-${this.intent}`]:!0})}>
        <div class="icon">
          <slot
            name="icon-slot"
            ${y(this.iconSlot.slotRef)}
            @slotchange=${this.iconSlot.handleSlotChange}
          ></slot>
          ${!t&&e?w(e):d``}
        </div>
        <div class="message">
          <slot></slot>
        </div>
        ${this.destroyable?d`<esp-button
              class="destroy-button"
              intent="danger"
              icon-only
              @esp-clicked=${()=>{this.dispatchEvent(new CustomEvent(h.INFO_DESTROY,{detail:{toDestroy:this}}))}}
            >
              ${_}
            </esp-button>`:d``}
      </section>
    `}};r.styles=[...f.styles,m(2,"section"),b,u`
      :host {
        display: block;
      }

      section {
        display: grid;
        --_esp-info-end-columns: var(--_esp-info-icon-at-end) auto min-content min-content;
        --_esp-info-end-areas: var(--_esp-info-icon-at-end) "message destroy icon";
        grid-template-columns: var(--_esp-info-end-columns, min-content auto min-content);
        grid-template-areas: var(--_esp-info-end-areas, "icon message destroy");
        
        background: var(--esp-info-color-background, var(--esp-info-background, var(--_esp-intent-background)));
        border: var(--esp-info-border-width, 1px) var(--esp-info-border-style, solid)
          var(--esp-info-color-border, var(--esp-info-border-color, var(--_esp-intent-border-color)));
        border-radius: var(--esp-size-border-radius);
        color: var(--esp-info-color-text, var(--esp-info-color, var(--_esp-intent-color)));
        font-size: var(--esp-type-small);

        div.icon {
          grid-area: icon;
          display: var(--esp-info-icon-display, grid);
          place-content: center;
          
          --_esp-info-icon-radius: max(0px, calc(var(--esp-size-border-radius) - var(--esp-info-border-width, 1px)));
          --_esp-info-end-inside-radius: var(--_esp-info-icon-at-end) 0px;
          --_esp-info-end-outside-radius: var(--_esp-info-icon-at-end) var(--_esp-info-icon-radius);
          border-start-start-radius: var(--_esp-info-end-inside-radius, var(--_esp-info-icon-radius));
          border-end-start-radius: var(--_esp-info-end-inside-radius, var(--_esp-info-icon-radius));
          border-start-end-radius: var(--_esp-info-end-outside-radius, 0px);
          border-end-end-radius: var(--_esp-info-end-outside-radius, 0px);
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
          grid-area: message;
          padding: var(--esp-size-tiny);
          align-content: center;
        }

        esp-button.destroy-button {
          grid-area: destroy;
          --esp-button-padding: calc(var(--esp-size-tiny) / 3) !important;
          margin: var(--esp-size-tiny);
        }
      }
    `],p([l({type:String})],r.prototype,"icon",void 0),p([l({type:Boolean})],r.prototype,"destroyable",void 0),r=p([v("esp-info")],r);export{r as EspalierInfo};
