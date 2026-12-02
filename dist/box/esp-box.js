var l=function(s,e,t,a){var i=arguments.length,o=i<3?e:a===null?a=Object.getOwnPropertyDescriptor(e,t):a,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,a);else for(var p=s.length-1;p>=0;p--)(n=s[p])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};import{paintedSurface as b}from"../shared/surface-layer.js";import{css as v,html as h}from"lit";import{customElement as u,property as d}from"lit/decorators.js";import{classMap as f}from"lit/directives/class-map.js";import{EspalierElementBase as c}from"../shared/esp-element-base.js";let r=class extends c{constructor(){super(...arguments),this.fullScreen=!1,this.transparent=!1}render(){const{fullScreen:e}=this;return h`
      <div class=${f({"esp-box":!0,"full-screen":e})}>
        <div part="box">
          <slot></slot>
        </div>
      </div>
    `}};r.styles=[...c.styles,b(1),v`
      :host {
        display: block;
      }

      :host([transparent]) {
        
        --_esp-surface-layer: inherit !important;
      }

      :host([transparent]) .esp-box {
        background-color: transparent;
      }

      :host([transparent]) .esp-box::before {
        display: none;
      }

      .esp-box {
        background-color: var(--esp-color-box-background, var(--_esp-surface-background));
        border-radius: var(--esp-size-border-radius);
        box-shadow: var(--esp-box-shadow, var(--esp-shadow-1, 1px 1px 4px var(--esp-color-shadow)));
        overflow: visible;
        position: relative;
        height: 100%;

        &:before {
          content: " ";
          display: block;
          position: absolute;
          left: 0;
          top: 0;
          right: 0;
          bottom: 0;
          opacity: var(--esp-box-background-opacity, var(--esp-box-background-image-opacity, 1));
          background: var(--esp-box-background, var(--esp-box-background-image, none));
          z-index: 0;
          border-radius: var(--esp-size-border-radius);
        }

        > div {
          position: inherit;
          z-index: 1;
          padding: var(--esp-size-box-padding, var(--esp-size-padding));
          display: block;
          width: 100%;
          height: 100%;
          overflow-y: visible;
        }

        &.full-screen {
          width: calc(
            100vw - var(--esp-dialog-inset-inline-start, 0px) - var(
                --esp-dialog-inset-inline-end,
                0px
              )
          );
          height: calc(
            100vh - var(--esp-dialog-inset-block-start, 0px) - var(
                --esp-dialog-inset-block-end,
                0px
              )
          );
          height: calc(
            100dvh - var(--esp-dialog-inset-block-start, 0px) - var(
                --esp-dialog-inset-block-end,
                0px
              )
          );
          position: fixed;
          inset-block-start: var(--esp-dialog-inset-block-start, 0px);
          inset-inline-start: var(--esp-dialog-inset-inline-start, 0px);
          z-index: 10;

          > div {
            position: relative;
            overflow-y: auto;
            
            padding-bottom: max(
              var(--esp-size-box-padding, var(--esp-size-padding)),
              env(safe-area-inset-bottom)
            );
          }
        }
      }
    `],l([d({attribute:"full-screen",type:Boolean})],r.prototype,"fullScreen",void 0),l([d({type:Boolean,reflect:!0})],r.prototype,"transparent",void 0),r=l([u("esp-box")],r);export{r as EspalierBox};
