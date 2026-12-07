var o=function(s,r,e,i){var n=arguments.length,t=n<3?r:i===null?i=Object.getOwnPropertyDescriptor(r,e):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")t=Reflect.decorate(s,r,e,i);else for(var c=s.length-1;c>=0;c--)(l=s[c])&&(t=(n<3?l(t):n>3?l(r,e,t):l(r,e))||t);return n>3&&t&&Object.defineProperty(r,e,t),t};import{LitElement as u,css as h,html as d}from"lit";import{customElement as b,property as p}from"lit/decorators.js";import{classMap as m}from"lit/directives/class-map.js";import{unsafeSVG as v}from"lit/directives/unsafe-svg.js";let a=class extends u{constructor(){super(...arguments),this.label="",this.url="",this.automaticSeparator="",this.isLastElement=!1}get separator(){return this.authoredSeparator===void 0?this.automaticSeparator:this.authoredSeparator}set separator(r){const e=this.separator;this.authoredSeparator=r,this.requestUpdate("separator",e)}setAutomaticSeparator(r){const e=this.separator;this.automaticSeparator=r,this.authoredSeparator||(this.authoredSeparator=void 0),this.requestUpdate("separator",e)}_renderLink(){return this.url?d`<a href=${this.url}>${this.label}</a>`:d`<span aria-current="page">${this.label}</span>`}render(){const r={crumb:!0,"is-current":!this.url};return d`<div class=${m(r)}>
      ${this._renderLink()}${this.separator?v(this.separator):""}
    </div>`}};a.styles=h`
    
    :host {
      display: block;
      min-width: 0;
    }

    
    .crumb {
      display: grid;
      grid-template-columns: min-content min-content;
      gap: var(--esp-size-tiny-to-small);
      align-items: center;
    }

    .crumb.is-current {
      grid-template-columns: minmax(0, auto) min-content;
    }

    
    :is(a, span[aria-current="page"]) {
      font-weight: bold;
      width: min-content;
      text-decoration: none;
      
      background: var(--_esp-breadcrumb-fill, transparent);
      border-style: var(--_esp-breadcrumb-border-color-on, var(--_esp-breadcrumb-border-width-on)) solid;
      border-width: var(--esp-breadcrumb-border-width, 0.0625rem);
      border-color: var(--esp-breadcrumb-border-color, var(--esp-color-border));
      border-radius: var(--esp-breadcrumb-border-radius, 0);
      padding-inline: var(
          --_esp-breadcrumb-fill-on,
          var(--_esp-breadcrumb-border-color-on, var(--_esp-breadcrumb-border-width-on))
        )
        var(--esp-size-tiny);
      transition: color 0.5s ease;
      white-space: nowrap;
    }

    
    a {
      color: var(--_esp-breadcrumb-ink, var(--esp-breadcrumb-color, var(--esp-color-link)));
    }

    a:hover {
      background: var(--esp-breadcrumb-hover-background, var(--esp-color-link-hover-bg));
      color: var(--esp-breadcrumb-hover-color, var(--esp-color-link-hover));
      text-decoration: underline;
    }

    
    span[aria-current="page"] {
      color: var(
        --_esp-breadcrumb-current-ink,
        var(--esp-breadcrumb-current-color, var(--esp-breadcrumb-color, var(--esp-color-headings)))
      );
      font-style: italic;
      white-space: normal;
      width: auto;
      overflow-wrap: anywhere;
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
  `,o([p({type:String})],a.prototype,"label",void 0),o([p({type:String})],a.prototype,"url",void 0),o([p({type:String,noAccessor:!0})],a.prototype,"separator",null),o([p({attribute:"is-last-element",type:Boolean})],a.prototype,"isLastElement",void 0),a=o([b("esp-breadcrumb")],a);export{a as EspalierBreadcrumb};
