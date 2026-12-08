var i=function(r,e,o,a){var s=arguments.length,l=s<3?e:a===null?a=Object.getOwnPropertyDescriptor(e,o):a,p;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")l=Reflect.decorate(r,e,o,a);else for(var g=r.length-1;g>=0;g--)(p=r[g])&&(l=(s<3?p(l):s>3?p(e,o,l):p(e,o))||l);return s>3&&l&&Object.defineProperty(e,o,l),l};import{FooterAlignmentController as m,footerAlignmentStyles as k,footerAlignmentHostStyles as v}from"../shared/footer-alignment.js";import{css as b,html as d,nothing as c}from"lit";import{customElement as x,property as n}from"lit/decorators.js";import{footerHeadingFit as A,footerLinkFit as f}from"../shared/footer-ink-styles.js";import{EspalierElementBase as h}from"../shared/esp-element-base.js";const u="esp-footer-link-group-heading";let t=class extends h{constructor(){super(...arguments),this.alignment=new m(this,"group"),this.heading="",this.layout="stack"}get inlineAlign(){return this.alignment.get("inline-align")}set inlineAlign(e){this.alignment.set("inlineAlign","inline-align",e,"placement")}get inlineAlignWrapped(){return this.alignment.get("inline-align-wrapped")}set inlineAlignWrapped(e){this.alignment.set("inlineAlignWrapped","inline-align-wrapped",e,"placement")}get inlineAlignStacked(){return this.alignment.get("inline-align-stacked")}set inlineAlignStacked(e){this.alignment.set("inlineAlignStacked","inline-align-stacked",e,"placement")}get blockAlign(){return this.alignment.get("block-align")}set blockAlign(e){this.alignment.set("blockAlign","block-align",e,"placement")}get blockAlignWrapped(){return this.alignment.get("block-align-wrapped")}set blockAlignWrapped(e){this.alignment.set("blockAlignWrapped","block-align-wrapped",e,"placement")}get blockAlignStacked(){return this.alignment.get("block-align-stacked")}set blockAlignStacked(e){this.alignment.set("blockAlignStacked","block-align-stacked",e,"placement")}get textAlign(){return this.alignment.get("text-align")}set textAlign(e){this.alignment.set("textAlign","text-align",e,"text")}get textAlignWrapped(){return this.alignment.get("text-align-wrapped")}set textAlignWrapped(e){this.alignment.set("textAlignWrapped","text-align-wrapped",e,"text")}get textAlignStacked(){return this.alignment.get("text-align-stacked")}set textAlignStacked(e){this.alignment.set("textAlignStacked","text-align-stacked",e,"text")}render(){return d`
      <div class="alignment-scope">
        <nav
          class="alignment-content"
          part="nav"
          aria-labelledby=${this.heading?u:c}
          aria-label=${this.heading?c:"Footer links"}
        >
          ${this.heading?d`<h2 part="heading" id=${u}>${this.heading}</h2>`:c}
          <div part="links" class="links"><slot></slot></div>
        </nav>
      </div>
    `}};t.styles=[...h.styles,k,v,b`
      :host {
        display: block;
        min-inline-size: 0;
      }

      .alignment-scope {
        display: var(--_esp-footer-wrapper-display, flex);
        flex-direction: column;
        min-inline-size: 0;
      }
      nav {
        inline-size: var(--_esp-footer-content-width, auto);
        max-inline-size: 100%;
        align-self: var(--_esp-footer-content-self, auto);
        text-align: var(--_esp-footer-text-css, inherit);
        display: grid;
        gap: var(--esp-footer-link-group-gap, var(--esp-size-small));
        min-inline-size: 0;
        color: var(--esp-footer-color, var(--esp-color-text));
      }

      h2 {
        ${A}
        margin: 0;
        color: var(--esp-footer-heading-color, var(--_esp-footer-heading-fill-ink, var(--_esp-footer-local-fitted-heading-color, var(--esp-color-headings))));
        
        background-color: var(--_esp-footer-heading-fill-on) var(--_esp-footer-heading-fill, transparent);
        padding-block: var(--_esp-footer-heading-fill-on) var(--esp-size-tiny);
        padding-inline: var(--_esp-footer-heading-fill-on) var(--esp-size-small);
        font-family: var(
          --_esp-font-headings-effective,
          var(
            --esp-font-headings,
            var(--_esp-font-body-effective, var(--esp-font-body, var(--_esp-font-body-fallback)))
          )
        );
        font-size: var(--esp-footer-heading-font-size, var(--esp-type-normal));
        font-weight: var(--esp-font-weight-headings);
        line-height: 1.25;
        overflow-wrap: anywhere;
      }

      .links {
        justify-items: var(--_esp-footer-text-css, normal);
        display: grid;
        gap: var(--esp-size-tiny);
        min-inline-size: 0;
      }

      
      :host([layout="inline"]) .links {
        display: flex;
        flex-wrap: wrap;
        justify-content: var(--_esp-footer-text-css, normal);
        column-gap: var(--esp-size-small);
        row-gap: var(--esp-size-tiny);
      }

      ::slotted(a) {
        ${f}
        text-align: var(--_esp-footer-text-css, inherit);
        inline-size: fit-content;
        max-inline-size: 100%;
        color: var(--esp-footer-link-color, var(--_esp-footer-local-fitted-link-color, var(--esp-color-link)));
        overflow-wrap: anywhere;
        text-decoration: none;
        text-underline-offset: 0.18em;
      }

      ::slotted(a:hover) {
        color: var(--esp-footer-link-hover-color, var(--esp-color-link-hover));
        text-decoration: underline;
      }

      ::slotted(a:focus-visible) {
        ${f}
        border-radius: var(--esp-size-border-radius);
        outline: var(
          --esp-footer-focus-outline,
          2px solid var(--esp-footer-link-color, var(--_esp-footer-local-fitted-link-color, var(--esp-color-link)))
        );
        outline-offset: 3px;
      }
    `],i([n({attribute:"inline-align",reflect:!0})],t.prototype,"inlineAlign",null),i([n({attribute:"inline-align-wrapped",reflect:!0})],t.prototype,"inlineAlignWrapped",null),i([n({attribute:"inline-align-stacked",reflect:!0})],t.prototype,"inlineAlignStacked",null),i([n({attribute:"block-align",reflect:!0})],t.prototype,"blockAlign",null),i([n({attribute:"block-align-wrapped",reflect:!0})],t.prototype,"blockAlignWrapped",null),i([n({attribute:"block-align-stacked",reflect:!0})],t.prototype,"blockAlignStacked",null),i([n({attribute:"text-align",reflect:!0})],t.prototype,"textAlign",null),i([n({attribute:"text-align-wrapped",reflect:!0})],t.prototype,"textAlignWrapped",null),i([n({attribute:"text-align-stacked",reflect:!0})],t.prototype,"textAlignStacked",null),i([n({type:String})],t.prototype,"heading",void 0),i([n({type:String,reflect:!0})],t.prototype,"layout",void 0),t=i([x("esp-footer-link-group")],t);export{t as EspalierFooterLinkGroup};
