var p=function(l,t,a,s){var n=arguments.length,e=n<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,a):s,r;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")e=Reflect.decorate(l,t,a,s);else for(var i=l.length-1;i>=0;i--)(r=l[i])&&(e=(n<3?r(e):n>3?r(t,a,e):r(t,a))||e);return n>3&&e&&Object.defineProperty(t,a,e),e};import{css as v,html as b,unsafeCSS as w}from"lit";import{customElement as g,property as m}from"lit/decorators.js";import{EspalierElementBase as h}from"../shared/esp-element-base.js";import{createRef as S,ref as E}from"lit/directives/ref.js";import{COMPACT_VIEWPORT_MEDIA_QUERY as y}from"../shared/responsive.js";import{BREADCRUMB_SEPARATOR_STYLES as d,BREADCRUMB_TRAIL_ENDS as c}from"./breadcrumb-separators.js";import{EspalierBreadcrumb as R}from"./esp-breadcrumb.js";export*from"./esp-breadcrumb.js";const x=`<svg aria-hidden="true" data-mirror-rtl xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path
    d="M12.089 3.634a2 2 0 0 0 -1.089 1.78l-.001 2.586h-6.999a2 2 0 0 0 -2 2v4l.005 .15a2 2 0 0 0 1.995 1.85l6.999 -.001l.001 2.587a2 2 0 0 0 3.414 1.414l6.586 -6.586a2 2 0 0 0 0 -2.828l-6.586 -6.586a2 2 0 0 0 -2.18 -.434l-.145 .068z" />
</svg>`,B=`<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path
    d="M10 2l-.15 .005a2 2 0 0 0 -1.85 1.995v6.999l-2.586 .001a2 2 0 0 0 -1.414 3.414l6.586 6.586a2 2 0 0 0 2.828 0l6.586 -6.586a2 2 0 0 0 .434 -2.18l-.068 -.145a2 2 0 0 0 -1.78 -1.089l-2.586 -.001v-6.999a2 2 0 0 0 -2 -2h-4z"
  />
</svg>`;function u(l,t){return`<svg aria-hidden="true" data-built-in-stroke${t?" data-mirror-rtl":""} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="${l}" />
  </svg>`}const M={"arrow-filled":x,chevron:u("M9 6l6 6-6 6",!0),"line-arrow":u("M5 12h14m-6-6 6 6-6 6",!0),slash:u("M15 5l-6 14",!1),none:""};let o=class extends h{constructor(){super(...arguments),this.itemsSlot=S(),this.ariaLabel=null,this.separatorStyle=d[0],this.trailEnd=c[0]}updated(t){super.updated(t),(t.has("separatorStyle")||t.has("trailEnd"))&&this.assignSeparators()}assignSeparators(){const t=this.itemsSlot.value?.assignedElements().filter(r=>r instanceof R)??[],a=d.find(r=>r===this.separatorStyle)??d[0],s=M[a],n={"arrow-down-filled":B,same:s,none:""},e=c.find(r=>r===this.trailEnd)??c[0];for(const[r,i]of t.entries()){const f=r===t.length-1;i.isLastElement=f,i.setAutomaticSeparator(f?n[e]:s)}}render(){return b`
      <nav part="nav" aria-label=${this.ariaLabel??"Breadcrumb"}>
        <slot ${E(this.itemsSlot)} @slotchange=${this.assignSeparators}></slot>
      </nav>
    `}};o.styles=[...h.styles,v`
      nav {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--esp-breadcrumb-gap, var(--esp-size-tiny-to-small));
        font-size: var(--esp-size-small-to-normal);
      }

      @media ${w(y)} {
        nav {
          gap: var(--esp-breadcrumb-compact-gap, var(--esp-breadcrumb-gap, var(--esp-size-tiny-to-small)));
        }
      }
    `],p([m({attribute:"aria-label",type:String})],o.prototype,"ariaLabel",void 0),p([m({attribute:"separator-style",type:String})],o.prototype,"separatorStyle",void 0),p([m({attribute:"trail-end",type:String})],o.prototype,"trailEnd",void 0),o=p([g("esp-breadcrumbs")],o);export{o as EspalierBreadcrumbs};
