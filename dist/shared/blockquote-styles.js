import{css as t,unsafeCSS as s}from"lit";function h(i="blockquote",l){const a=i.trim();if(!a)throw new RangeError("A blockquote selector must not be empty.");const o=l?.figureSelector?.trim();if(o==="")throw new RangeError("A figure selector must not be empty.");const e=s(a),n=s('url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2032%2032%27%3E%3Cpath%20d%3D%27M3%2025V15C3%208%207%204%2014%203v5c-4%201-6%203-6%206h6v11H3zm15%200V15c0-7%204-11%2011-12v5c-4%201-6%203-6%206h6v11H18z%27%2F%3E%3C%2Fsvg%3E")'),r=s(o??""),p=o===void 0?t``:t`
    :where(${r}) {
      margin-inline: 0;
      min-inline-size: 0;
      max-inline-size: 100%;
    }

    :where(${r}) > :where(blockquote):where(${e}) {
      margin-block: 0;
    }

    :where(${r}) > :where(figcaption) {
      margin-inline-start: var(--esp-size-small);
      overflow-wrap: anywhere;
      font-size: var(--esp-type-caption-font-size, var(--esp-type-small, 0.875rem));
      font-weight: var(--esp-type-caption-font-weight, var(--esp-font-weight-body, 400));
      letter-spacing: var(--esp-type-caption-letter-spacing, normal);
      color: var(--esp-type-caption-color, var(--esp-color-type-caption, var(--esp-color-text)));
    }

    :where(${r}) > :where(figcaption) :where(cite) {
      font: inherit;
      letter-spacing: inherit;
      color: inherit;
    }
  `;return t`
    :where(${e}) {
      position: relative;
      
      background: var(--_esp-blockquote-surface, var(--esp-color-layer-1, var(--esp-color-background)));
      border-inline-start: var(--esp-blockquote-bar-width, 0.3em) solid var(--esp-blockquote-bar-color, var(--esp-color-border));
      
      --_esp-blockquote-frame-border: var(--_esp-blockquote-frame-on) var(--esp-blockquote-bar-width, 0.3em) solid var(--esp-blockquote-bar-color, var(--esp-color-border));
      border-block: var(--_esp-blockquote-frame-border, revert-layer);
      border-inline-end: var(--_esp-blockquote-frame-border, revert-layer);
      
      box-shadow: var(--esp-blockquote-shadow, none);
      
      font-family: var(--_esp-blockquote-font-family);
      
      --_esp-quote-text-font: var(--_esp-blockquote-font-family);
      padding-block: var(--esp-size-small);
      padding-inline-end: var(--esp-size-small);
      
      padding-inline-start: calc(var(--esp-size-small) + var(--esp-blockquote-glyph-size, 1.6em) + min(var(--esp-size-tiny), calc(var(--esp-blockquote-glyph-size, 1.6em) * 1000)));
      margin-inline: 0;
      box-sizing: border-box;
      min-inline-size: 0;
      max-inline-size: 100%;
      overflow-wrap: anywhere;
      font-size: var(--esp-type-lead-font-size, var(--esp-type-medium, 1.25rem));
      font-weight: var(--esp-type-lead-font-weight, var(--esp-font-weight-body, 400));
      letter-spacing: var(--esp-type-lead-letter-spacing, normal);
      color: var(--esp-type-lead-color, var(--esp-color-type-lead, var(--esp-color-text)));
    }

    :where(${e})::before {
      content: "";
      position: absolute;
      inset-block-start: var(--esp-size-small);
      inset-inline-start: var(--esp-size-small);
      width: var(--esp-blockquote-glyph-size, 1.6em);
      height: var(--esp-blockquote-glyph-size, 1.6em);
      background: var(--esp-blockquote-glyph-color, var(--esp-blockquote-bar-color, var(--esp-color-border)));
      mask-image: ${n};
      mask-size: contain;
      mask-position: center;
      mask-repeat: no-repeat;
    }

    :where(${e}):where(:dir(rtl))::before {
      transform: scaleX(-1);
    }

    @media (forced-colors: active) {
      :where(${e})::before { display: none; }
    }

    :where(${e}) :where(p) {
      font-size: inherit;
      font-weight: inherit;
      letter-spacing: inherit;
      color: inherit;
    }

    
    esp-root blockquote:where(${e}) p {
      color: inherit;
    }

    :where(${e}) > :where(:first-child) {
      margin-block-start: 0;
    }

    :where(${e}) > :where(:last-child) {
      margin-block-end: 0;
    }

    ${p}
  `}export{h as blockquoteStyles};
