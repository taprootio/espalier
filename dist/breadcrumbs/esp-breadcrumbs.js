var p=function(l,t,s,o){var n=arguments.length,r=n<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,s):o,e;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(l,t,s,o);else for(var i=l.length-1;i>=0;i--)(e=l[i])&&(r=(n<3?e(r):n>3?e(t,s,r):e(t,s))||r);return n>3&&r&&Object.defineProperty(t,s,r),r};import{css as v,html as w}from"lit";import{customElement as g,property as m}from"lit/decorators.js";import{EspalierElementBase as u}from"../shared/esp-element-base.js";import{createRef as b,ref as S}from"lit/directives/ref.js";import{BREADCRUMB_SEPARATOR_STYLES as c,BREADCRUMB_TRAIL_ENDS as f}from"./breadcrumb-separators.js";import{EspalierBreadcrumb as y}from"./esp-breadcrumb.js";export*from"./esp-breadcrumb.js";const E=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path
    d="M12.089 3.634a2 2 0 0 0 -1.089 1.78l-.001 2.586h-6.999a2 2 0 0 0 -2 2v4l.005 .15a2 2 0 0 0 1.995 1.85l6.999 -.001l.001 2.587a2 2 0 0 0 3.414 1.414l6.586 -6.586a2 2 0 0 0 0 -2.828l-6.586 -6.586a2 2 0 0 0 -2.18 -.434l-.145 .068z" />
</svg>`,x=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
  <path stroke="none" d="M0 0h24v24H0z" fill="none" />
  <path
    d="M10 2l-.15 .005a2 2 0 0 0 -1.85 1.995v6.999l-2.586 .001a2 2 0 0 0 -1.414 3.414l6.586 6.586a2 2 0 0 0 2.828 0l6.586 -6.586a2 2 0 0 0 .434 -2.18l-.068 -.145a2 2 0 0 0 -1.78 -1.089l-2.586 -.001v-6.999a2 2 0 0 0 -2 -2h-4z"
  />
</svg>`;function d(l){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="${l}" />
  </svg>`}const B={"arrow-filled":E,chevron:d("M9 6l6 6-6 6"),"line-arrow":d("M5 12h14m-6-6 6 6-6 6"),slash:d("M15 5l-6 14"),none:""};let a=class extends u{constructor(){super(...arguments),this.itemsSlot=b(),this.ariaLabel=null,this.separatorStyle=c[0],this.trailEnd=f[0]}updated(t){super.updated(t),(t.has("separatorStyle")||t.has("trailEnd"))&&this.assignSeparators()}assignSeparators(){const t=this.itemsSlot.value?.assignedElements().filter(e=>e instanceof y)??[],s=c.find(e=>e===this.separatorStyle)??c[0],o=B[s],n={"arrow-down-filled":x,same:o,none:""},r=f.find(e=>e===this.trailEnd)??f[0];for(const[e,i]of t.entries()){const h=e===t.length-1;i.isLastElement=h,i.setAutomaticSeparator(h?n[r]:o)}}render(){return w`
      <nav aria-label=${this.ariaLabel??"Breadcrumb"}>
        <slot ${S(this.itemsSlot)} @slotchange=${this.assignSeparators}></slot>
      </nav>
    `}};a.styles=[...u.styles,v`
      nav {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--esp-size-tiny-to-small);
        font-size: var(--esp-size-small-to-normal);
      }
    `],p([m({attribute:"aria-label",type:String})],a.prototype,"ariaLabel",void 0),p([m({attribute:"separator-style",type:String})],a.prototype,"separatorStyle",void 0),p([m({attribute:"trail-end",type:String})],a.prototype,"trailEnd",void 0),a=p([g("esp-breadcrumbs")],a);export{a as EspalierBreadcrumbs};
