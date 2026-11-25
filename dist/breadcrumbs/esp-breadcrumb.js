var o=function(s,e,r,i){var n=arguments.length,t=n<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,r):i,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")t=Reflect.decorate(s,e,r,i);else for(var c=s.length-1;c>=0;c--)(l=s[c])&&(t=(n<3?l(t):n>3?l(e,r,t):l(e,r))||t);return n>3&&t&&Object.defineProperty(e,r,t),t};import{LitElement as u,css as d,html as h}from"lit";import{customElement as m,property as p}from"lit/decorators.js";import{classMap as b}from"lit/directives/class-map.js";import{unsafeSVG as v}from"lit/directives/unsafe-svg.js";let a=class extends u{constructor(){super(...arguments),this.label="",this.url="",this.automaticSeparator="",this.isLastElement=!1}get separator(){return this.authoredSeparator===void 0?this.automaticSeparator:this.authoredSeparator}set separator(e){const r=this.separator;this.authoredSeparator=e,this.requestUpdate("separator",r)}setAutomaticSeparator(e){const r=this.separator;this.automaticSeparator=e,this.authoredSeparator||(this.authoredSeparator=void 0),this.requestUpdate("separator",r)}_renderLink(){return this.url?h`<a href=${this.url}>${this.label}</a>`:h`<span aria-current="page">${this.label}</span>`}render(){const e={crumb:!0,"is-current":!this.url};return h`<div class=${b(e)}>
      ${this._renderLink()}${this.separator?v(this.separator):""}
    </div>`}};a.styles=d`
    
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
      transition: color 0.5s ease;
      white-space: nowrap;
    }

    a {
      color: var(--esp-breadcrumb-color, var(--esp-color-link));
    }

    a:hover {
      background: var(--esp-breadcrumb-hover-background, var(--esp-color-link-hover-bg));
      color: var(--esp-breadcrumb-hover-color, var(--esp-color-link-hover));
      text-decoration: underline;
    }

    
    span[aria-current="page"] {
      color: var(
        --esp-breadcrumb-current-color,
        var(--esp-breadcrumb-color, var(--esp-color-headings))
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
  `,o([p({type:String})],a.prototype,"label",void 0),o([p({type:String})],a.prototype,"url",void 0),o([p({type:String,noAccessor:!0})],a.prototype,"separator",null),o([p({attribute:"is-last-element",type:Boolean})],a.prototype,"isLastElement",void 0),a=o([m("esp-breadcrumb")],a);export{a as EspalierBreadcrumb};
