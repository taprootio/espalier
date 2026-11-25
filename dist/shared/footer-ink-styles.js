import{css as o}from"lit";const t=o`
  :host {
    --_esp-footer-fit-prefix: ;
    --_esp-footer-ink-mode: fitted;
  }
  :host([surface-layer="1"]),
  :host([surface-layer="3"]),
  :host([surface-layer="4"]) {
    --_esp-footer-fit-prefix: initial;
    --_esp-footer-ink-mode: semantic;
  }
`,r=o`
  --_esp-footer-local-fitted-heading-color: var(--_esp-footer-fit-prefix)
    var(--_esp-footer-fitted-heading-color);
`,f=o`
  --_esp-footer-local-fitted-link-color: var(--_esp-footer-fit-prefix)
    var(--_esp-footer-fitted-link-color);
`;export{r as footerHeadingFit,t as footerInkLayerStyles,f as footerLinkFit};
