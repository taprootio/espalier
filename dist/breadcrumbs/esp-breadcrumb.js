var o=function(i,r,e,s){var n=arguments.length,a=n<3?r:s===null?s=Object.getOwnPropertyDescriptor(r,e):s,p;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(i,r,e,s);else for(var c=i.length-1;c>=0;c--)(p=i[c])&&(a=(n<3?p(a):n>3?p(r,e,a):p(r,e))||a);return n>3&&a&&Object.defineProperty(r,e,a),a};import{LitElement as b,css as u,html as l,unsafeCSS as m}from"lit";import{customElement as h,property as d}from"lit/decorators.js";import{classMap as v}from"lit/directives/class-map.js";import{unsafeSVG as f}from"lit/directives/unsafe-svg.js";import{COMPACT_VIEWPORT_MEDIA_QUERY as g}from"../shared/responsive.js";let t=class extends b{constructor(){super(...arguments),this.label="",this.url="",this.automaticSeparator="",this.isLastElement=!1}get separator(){return this.authoredSeparator===void 0?this.automaticSeparator:this.authoredSeparator}set separator(r){const e=this.separator;this.authoredSeparator=r,this.requestUpdate("separator",e)}setAutomaticSeparator(r){const e=this.separator;this.automaticSeparator=r,this.authoredSeparator||(this.authoredSeparator=void 0),this.requestUpdate("separator",e)}_renderLink(){return this.url?l`<a href=${this.url}>${this.label}</a>`:l`<span aria-current="page">${this.label}</span>`}render(){const r={crumb:!0,"is-current":!this.url};return l`<div class=${v(r)}>
      <span class="label">${this._renderLink()}</span>${this.separator?f(this.separator):""}
    </div>`}};t.styles=u`
    
    :host {
      display: block;
      min-width: 0;
    }

    
    .crumb {
      --_esp-breadcrumb-base-padding-inline: var(
        --esp-breadcrumb-padding-inline,
        var(
          --_esp-breadcrumb-fill-on,
          var(--_esp-breadcrumb-border-color-on, var(--_esp-breadcrumb-border-width-on))
        )
          var(--esp-size-tiny)
      );
      display: grid;
      grid-template-columns: min-content min-content;
      gap: var(--esp-breadcrumb-gap, var(--esp-size-tiny-to-small));
      align-items: center;
    }

    .crumb.is-current {
      grid-template-columns: minmax(0, auto) min-content;
    }

    .crumb > span.label {
      display: contents;
      color: var(--esp-breadcrumb-color, var(--esp-color-link));
    }

    .crumb.is-current > span.label {
      color: var(--esp-breadcrumb-current-color, var(--esp-breadcrumb-color, var(--esp-color-headings)));
    }

    
    :is(a, span[aria-current="page"]) {
      font-weight: bold;
      width: min-content;
      text-decoration: none;
      
      background: var(--_esp-breadcrumb-frame-off, var(--_esp-breadcrumb-fill, transparent));
      border-style: var(
        --_esp-breadcrumb-frame-off,
        var(--_esp-breadcrumb-border-color-on, var(--_esp-breadcrumb-border-width-on)) solid
      );
      border-width: var(--esp-breadcrumb-border-width, 0.0625rem);
      border-color: var(--esp-breadcrumb-border-color, var(--esp-color-border));
      border-radius: var(--esp-breadcrumb-border-radius, 0);
      padding-block: var(--esp-breadcrumb-padding-block, 0);
      padding-inline: var(--_esp-breadcrumb-base-padding-inline);
      transition: color 0.5s ease;
      white-space: nowrap;
    }

    
    a {
      color: var(--_esp-breadcrumb-frame-off, var(--_esp-breadcrumb-ink, inherit));
    }

    a:hover {
      background: var(--esp-breadcrumb-hover-background, var(--esp-color-link-hover-bg));
      color: var(--esp-breadcrumb-hover-color, var(--esp-color-link-hover));
      text-decoration: underline;
    }

    
    span[aria-current="page"] {
      color: var(--_esp-breadcrumb-frame-off, var(--_esp-breadcrumb-current-ink, inherit));
      font-style: italic;
      white-space: normal;
      width: auto;
      overflow-wrap: anywhere;
    }

    
    @media ${m(g)} {
      .crumb {
        --_esp-breadcrumb-frame-off: var(--_esp-breadcrumb-compact-unframed);
        gap: var(--esp-breadcrumb-compact-gap, var(--esp-breadcrumb-gap, var(--esp-size-tiny-to-small)));
      }

      :is(a, span[aria-current="page"]) {
        border-radius: var(--_esp-breadcrumb-compact-border-radius, var(--esp-breadcrumb-border-radius, 0));
        padding-block: var(
          --esp-breadcrumb-compact-padding-block,
          var(--_esp-breadcrumb-frame-off, var(--esp-breadcrumb-padding-block, 0))
        );
        padding-inline: var(
          --esp-breadcrumb-compact-padding-inline,
          var(--_esp-breadcrumb-frame-off, var(--_esp-breadcrumb-base-padding-inline))
        );
      }
    }

    svg {
      color: var(
        --esp-breadcrumb-separator-color,
        color-mix(in oklch, var(--esp-breadcrumb-color, var(--esp-color-link)) 70%, transparent)
      );
      height: var(--esp-breadcrumb-separator-size, var(--esp-size-normal-to-medium));
      width: var(--esp-breadcrumb-separator-size, var(--esp-size-normal-to-medium));
    }

    svg[data-built-in-stroke] {
      stroke-width: var(--esp-breadcrumb-separator-stroke-width, 2);
    }

    :host(:dir(rtl)) svg[data-mirror-rtl] {
      scale: -1 1;
    }
  `,o([d({type:String})],t.prototype,"label",void 0),o([d({type:String})],t.prototype,"url",void 0),o([d({type:String,noAccessor:!0})],t.prototype,"separator",null),o([d({attribute:"is-last-element",type:Boolean})],t.prototype,"isLastElement",void 0),t=o([h("esp-breadcrumb")],t);export{t as EspalierBreadcrumb};
