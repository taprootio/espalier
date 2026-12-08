import { type FooterPlacement, type FooterTextAlign, type FooterLayout, type FooterLayoutChangedDetail } from "../shared/footer-alignment.js";
import { type FooterLogoSizing } from "../shared/footer-logo-geometry.js";
import { type PropertyValues } from "lit";
import { EspalierElementBase } from "../shared/esp-element-base.js";
import "./esp-footer-column.js";
import "./esp-footer-link-group.js";
/**
 * A responsive site footer with structured spaces for branding, feature
 * artwork, link groups, supporting actions, and legal or utility content.
 * Its background remains full-bleed while its content automatically aligns
 * to the surface of a containing [`<esp-page>`](/components/page/).
 * Use bare [`<esp-footer-link-group>`](/components/footer/link-group/) children
 * when each group should occupy one track. Only link groups and footer columns
 * belong in the default slot; put utility content in `bottom`.
 *
 * Above 64rem of the `.content` content box, brand, columns and aside share
 * one row of equal tracks. `brand-span` (1–3), column `span` (1–2), and
 * `aside-span` (1–2) default to 1. Every span adds a track; a region spanning
 * two tracks also includes the gap between them. There is no total-track cap.
 * Narrow tracks wrap long words mid-word. Above 48rem through 64rem, the
 * brand takes its own row. At 48rem and below, every column and bare group
 * stacks full width, spans have no effect, and compact brand tokens apply.
 *
 * Configure placement independently from text: `brand-block-align="start"`
 * moves the lockup and its painted image to the top; `brand-inline-align-wrapped="center"`
 * centers the brand in its own row; `inline-align-stacked="center"` centers
 * stacked content. Start/end follow the writing direction. Unset inputs inherit
 * this profile's footer defaults, then the previous wider profile's intent.
 * With no authored intent, existing placement and inherited text are preserved.
 * `text-align="auto"` follows current inline placement; `justify` is for prose
 * paragraphs, while headings and menu labels follow inline placement.
 *
 * `brand-logo-sizing="natural"` removes the fixed-height whitespace around a
 * width-capped logo. Loaded intrinsic proportions win; scheme-specific ratio
 * hints reserve pending or failed images. Transparent padding in the asset is
 * retained. Fixed sizing remains the default.
 *
 * Use the inherited `--esp-footer-current-*` context outputs for caller-owned
 * paragraphs, CTA/social rows and custom brand layouts; see
 * [footer reference](/components/footer/). Inputs use camelCase properties,
 * for example `brandInlineAlignWrapped`; clearing one with undefined restores
 * inheritance. Read `layout` or listen for `esp-layout-changed` when composing
 * a responsive preview instead of repeating the footer's breakpoints.
 *
 * A field fills one layer above the surface it sits on.
 * Use `surface-layer="1|2|3|4"` to select the default painted layer.
 *
 * ```html
 * <esp-footer
 *   light-brand-logo="/assets/logo-light.svg"
 *   dark-brand-logo="/assets/logo-dark.svg"
 *   brand-text="Espalier"
 *   brand-href="/"
 *   brand-alt="Espalier logo"
 *   light-brand-color="oklch(0.35 0.12 216)"
 *   dark-brand-color="oklch(0.9 0.08 216)"
 *   brand-span="2">
 *   <esp-footer-link-group heading="Explore">
 *     <a href="/components">Components</a>
 *     <a href="/api">API</a>
 *   </esp-footer-link-group>
 *   <esp-footer-link-group heading="Learn">
 *     <a href="/guides/getting-started">Getting started</a>
 *     <a href="/guides/styling">Styling</a>
 *   </esp-footer-link-group>
 *   <p slot="aside">Themeable web components built on web standards.</p>
 *   <div slot="bottom">Copyright 2026 Example Organization</div>
 * </esp-footer>
 * ```
 *
 * For creator-controlled columns, wrap each ordered stack of groups in
 * [`<esp-footer-column>`](/components/footer/column/). Each wrapper keeps its groups
 * together as one region. Set `span="2"` to give that region two tracks:
 *
 * ```html
 * <esp-footer>
 *   <esp-footer-column span="2">
 *     <esp-footer-link-group heading="Product">
 *       <a href="/features">Features</a>
 *       <a href="/pricing">Pricing</a>
 *     </esp-footer-link-group>
 *     <esp-footer-link-group heading="Company">
 *       <a href="/about">About</a>
 *       <a href="/careers">Careers</a>
 *     </esp-footer-link-group>
 *   </esp-footer-column>
 *   <esp-footer-column>
 *     <esp-footer-link-group heading="Resources">
 *       <a href="/docs">Documentation</a>
 *       <a href="/support">Support</a>
 *     </esp-footer-link-group>
 *   </esp-footer-column>
 * </esp-footer>
 * ```
 *
 * A slotted brand replaces configured branding, while the media slot accepts
 * a responsive `picture`, native image, or `esp-image`. Media spans the
 * surface-aligned content well; use the decorative background layer for
 * edge-to-edge artwork:
 *
 * ```html
 * <esp-footer>
 *   <picture slot="media">
 *     <source media="(prefers-color-scheme: dark)" srcset="/assets/canvas-bg-dark.jpg" />
 *     <img
 *       src="/assets/canvas-bg.jpg"
 *       alt="A colorful floral pattern"
 *       style="display: block; width: 100%; height: auto;" />
 *   </picture>
 *   <a slot="brand" href="/" aria-label="Espalier home">
 *     <img src="/assets/espalier-logo.svg" alt="Espalier" />
 *   </a>
 *   <esp-footer-link-group heading="Product">
 *     <a href="/components">Components</a>
 *   </esp-footer-link-group>
 * </esp-footer>
 * ```
 *
 * Decorative art uses an image layer independent of the base color. The same
 * API supports a repeating landscape band or one large cover image. Choose
 * foreground ink for the custom background, and add a scrim when bright
 * artwork would otherwise reduce text contrast:
 *
 * ```html
 * <style>
 *   esp-footer.mountains {
 *     --esp-footer-background: oklch(0.48 0.12 145);
 *     --esp-footer-heading-color: white;
 *     --esp-footer-background-image-opacity: 0.55;
 *     --esp-footer-background-image:
 *       linear-gradient(to bottom, transparent 8rem, oklch(0.48 0.12 145)),
 *       url("/assets/espalier-geometric-texture.png");
 *     --esp-footer-background-repeat: no-repeat, repeat-x;
 *     --esp-footer-background-position: 0 0, top;
 *     --esp-footer-background-size: 100% 100%, auto 10rem;
 *     --esp-footer-padding-block: 6rem;
 *   }
 *
 *   esp-footer.photo {
 *     --esp-footer-background: oklch(0.2 0.04 216);
 *     --esp-footer-heading-color: white;
 *     --esp-footer-background-image:
 *       linear-gradient(oklch(0.1 0 0 / 0.55), oklch(0.1 0 0 / 0.55)),
 *       url("/assets/canvas-bg.jpg");
 *     --esp-footer-background-repeat: no-repeat;
 *     --esp-footer-background-position: center;
 *     --esp-footer-background-size: cover;
 *   }
 * </style>
 * <esp-footer class="mountains" brand-text="Mountain Studio"></esp-footer>
 * <esp-footer class="photo" brand-text="Photo Studio"></esp-footer>
 * ```
 *
 * Surface alignment is automatic inside `esp-page`; opt out only when the
 * footer's content should also span the entire bar:
 *
 * ```html
 * <esp-page align="center" style="--esp-page-main-max-width: 36rem;">
 *   <main>Surface-aligned page content</main>
 *   <esp-footer slot="footer" brand-text="Aligned Studio">
 *     <esp-footer-link-group heading="Explore">
 *       <a href="/work">Work</a>
 *       <a href="/about">About</a>
 *     </esp-footer-link-group>
 *   </esp-footer>
 * </esp-page>
 *
 * <esp-footer full-bleed-content brand-text="Full-width Studio"></esp-footer>
 * ```
 *
 * @customElement esp-footer
 * @slot media - Meaningful artwork spanning the surface-aligned content well,
 * preferably responsive `<picture>` markup or an `esp-image` with appropriate
 * alternative text.
 * @slot brand - Custom brand identity. Overrides configured brand properties.
 * @slot brand-link - Optional plain `<a href>` copy of the configured brand link
 * (`brand-href`) for HTML-only readers such as crawlers, link previews and
 * readers without JavaScript. Give it the same `href` and the text the
 * configured brand renders: the logo's alt text (`brand-alt`, nothing when
 * there is `brand-text`, or "Site logo" when there is neither) followed by
 * `brand-text`. The brand links only when it has a logo or text and
 * `brand-href` is set. The copy carries no `target` or `rel`. Once the footer upgrades, the copy is never
 * rendered, takes no focus and is hidden from assistive technology; the footer
 * renders only from the `brand-*` attributes, so keep the copy equal to them.
 * Filling the `brand` slot still replaces the configured brand. Until the
 * footer upgrades, the copy is an ordinary visible child. A page that shows
 * content before components load and wants no flash can hide it, at the cost of
 * those readers:
 * `:not(:defined) > [slot="link"], :not(:defined) > [slot="brand-link"] { display: none; }`.
 *
 * ```html
 * <esp-footer brand-text="Taproot" brand-href="/">
 *   <a slot="brand-link" href="/">Taproot</a>
 *   <esp-footer-link-group heading="Product">
 *     <a href="/features">Features</a>
 *   </esp-footer-link-group>
 * </esp-footer>
 * ```
 *
 * @slot - Only bare `esp-footer-link-group` children for one track each, or
 * `esp-footer-column` children for creator-controlled group stacks.
 * @slot aside - Supporting content such as a newsletter, call to action,
 * contact details, social links, or locale controls.
 * @slot bottom - Copyright, legal/utility links, attribution, accessibility
 * controls, site credit, or a final wordmark.
 * @csspart footer - The native footer landmark and full-bleed base surface.
 * @csspart background - The independent decorative image layer.
 * @csspart content - The surface-aligned content wrapper.
 * @csspart media - The media region spanning the aligned content well.
 * @csspart primary - The row containing brand, link columns, and aside content.
 * @csspart brand - The brand region.
 * @csspart aside - The supporting-content region.
 * @csspart bottom - The final legal/utility region.
 * @cssprop --esp-footer-background - Base footer color. Defaults to `var(--esp-color-layer-2)`.
 * @cssprop --esp-footer-color - Body text color. Defaults to `var(--esp-color-text)`.
 * @cssprop --esp-footer-heading-color - Heading and configured-brand color. The theme fits its headings color to the default footer surface. It wins over the fitted heading ink, and an explicit `brand-color`, `light-brand-color` or `dark-brand-color` wins over it for the brand. It can be set in `componentProperties`.
 * @cssprop --esp-footer-heading-background - Fill behind the footer's headings, both slotted headings and link-group headings, with a small inline and block padding. Unset draws no fill. Setting it fits the default heading ink to the fill instead of the footer surface; `--esp-footer-heading-color` still wins. Takes effect only through a theme's `componentProperties`, which sets the private toggle that turns the fill on and the private fill the headings paint; a raw CSS declaration alone does nothing.
 * @cssprop --esp-footer-heading-size - Size step for link-group headings and slotted `h2` headings: `small`, `normal`, `medium`, `big`, or `large`. Defaults to `normal`.
 * @cssprop --esp-footer-heading-font-size - Font size derived from the authored heading step. Defaults to `var(--esp-type-normal)`.
 * @cssprop --esp-footer-bottom-size - Size step for the bottom row (the `bottom` slot): `tiny`, `small` or `normal`. Unset, the row keeps the footer's text size. Content sized in `em`, such as icons in social links, scales with it.
 * @cssprop --esp-footer-bottom-font-size - Font size derived from the authored bottom-row step. Unset, the bottom row inherits the footer's font size.
 * @cssprop --esp-footer-link-color - Link color. The theme fits its link color to the default footer surface.
 * @cssprop --esp-footer-link-decoration - Resting decoration of bare footer links and the configured brand link: `none` or `underline`. Bare links default to `underline` and the brand defaults to `none`. All supported links underline on hover.
 * @cssprop --esp-footer-link-underline-offset - Underline offset of supported links, from `0em` to `0.5em`. Defaults to `0.18em` for group links and brand hover, and `auto` elsewhere.
 * @cssprop --esp-footer-link-underline-thickness - Underline thickness of supported links, from `0em` to `0.2em` or `auto`. Defaults to `auto`.
 * @cssprop --esp-footer-link-hover-color - Hovered link color. Defaults to `var(--esp-color-link-hover)`.
 * @cssprop --esp-footer-link-hover-bg - Hovered link background. Defaults to `var(--esp-color-link-hover-bg)`.
 * @cssprop --esp-footer-brand-hover-background - Hovered configured-brand background. Defaults to `--esp-footer-link-hover-bg`, so other footer links are unaffected.
 * @cssprop --esp-footer-brand-hover-transform - Hovered configured-brand transform, animated like the header brand and dropped under reduced motion. Defaults to `none`. A hook, not a settable property: Taproot drives it from its footer `brandHoverGrow` setting, like the header hook.
 * @cssprop --esp-footer-focus-outline - Focus-visible outline for footer links. Defaults to a 2px solid outline in the footer link color.
 * @cssprop --esp-footer-border - Block-start footer border shorthand. Still honored, and wins over the width, style and color below. Defaults to `1px solid var(--esp-color-border)`.
 * @cssprop --esp-footer-border-width - Width of the footer's top border, from `0` to `0.25rem`. Defaults to `1px`.
 * @cssprop --esp-footer-border-style - Style of the footer's top border: `solid`, `dashed`, `dotted` or `double`. Defaults to `solid`.
 * @cssprop --esp-footer-border-color - Color of the footer's top border. Defaults to `var(--esp-color-border)`.
 * @cssprop --esp-footer-bottom-border-width - Width of the rule above the bottom row, from `0` to `0.25rem`. Defaults to `0`, no rule.
 * @cssprop --esp-footer-bottom-border-style - Style of the rule above the bottom row: `solid`, `dashed`, `dotted` or `double`. Defaults to `solid`.
 * @cssprop --esp-footer-bottom-border-color - Color of the rule above the bottom row. Defaults to `var(--esp-color-border)`.
 * @cssprop --esp-footer-padding-block - Content block padding. Defaults to `var(--esp-size-padding-page)`.
 * @cssprop --esp-footer-padding-inline - Content inline padding. Defaults to `var(--esp-size-padding-page)`.
 * @cssprop --esp-footer-section-gap - Gap between media, primary, and bottom regions. Defaults to `var(--esp-size-big)`.
 * @cssprop --esp-footer-column-gap - Gap between link-group columns and major primary regions. Defaults to `var(--esp-size-padding-page)`.
 * @cssprop --esp-footer-row-gap - Vertical gap between footer rows and
 * link groups stacked in `esp-footer-column`. Defaults to `var(--esp-size-big)`.
 * @cssprop --esp-footer-link-group-gap - Space between a link-group heading and its links. Defaults to `var(--esp-size-small)`.
 * @cssprop --esp-footer-brand-logo-size - Configured logo block size. Defaults to `3rem`.
 * @cssprop --esp-footer-brand-logo-max-width - Configured logo maximum inline size. Defaults to `12rem`.
 * @cssprop --esp-footer-brand-text-size - Configured brand text size. Defaults to `var(--esp-type-medium)`.
 * @cssprop --esp-footer-brand-logo-size-compact - Configured logo block size at 48rem and below. Defaults to `var(--esp-footer-brand-logo-size, 3rem)`.
 * @cssprop --esp-footer-brand-logo-max-width-compact - Configured logo maximum inline size at 48rem and below. Defaults to `var(--esp-footer-brand-logo-max-width, 12rem)`.
 * @cssprop --esp-footer-brand-text-size-compact - Configured brand text size at 48rem and below. Defaults to `var(--esp-footer-brand-text-size, var(--esp-type-medium))`.
 * @cssprop --esp-footer-brand-logo-aspect-ratio - The ratio the configured logo's box is reserved at while the image is still loading or has failed, so alt text never decides the brand region's width. A logo that loads is always laid out at its own ratio, whatever this is set to. Defaults to `3 / 1`.
 * @cssprop --esp-footer-background-image - Decorative image or gradient layer. Defaults to `none`.
 * @cssprop --esp-footer-background-image-opacity - Decorative layer opacity. Defaults to `1`.
 * @cssprop --esp-footer-background-repeat - Decorative layer repeat behavior. Defaults to `repeat`.
 * @cssprop --esp-footer-background-position - Decorative layer position. Defaults to `0 0`.
 * @cssprop --esp-footer-background-size - Decorative layer size. Defaults to `auto`.
 * @cssprop --esp-footer-background-blend-mode - Decorative layer blend mode. Defaults to `normal`.
 * @cssprop --esp-footer-content-max-width - Surface-alignment cap published by `esp-page`. Defaults to `100%`.
 * @cssprop --esp-footer-content-lead - Fraction of surplus placed before content (`0`, `0.5`, or `1`). Defaults to `0`.
 * @fires {CustomEvent<FooterLayoutChangedDetail>} esp-layout-changed - The CSS-selected layout changed; detail.layout is wide, wrapped or stacked. Bubbles and crosses shadow roots.
 * @cssprop --esp-footer-current-inline-align - Current logical inline placement for caller-owned content. Derived output, unset in the unauthored Default state; use a layout-specific fallback.
 * @cssprop --esp-footer-current-block-align - Current logical block placement for caller-owned content. Derived output, unset in Default and always unset in the bottom region; use a layout-specific fallback.
 * @cssprop --esp-footer-current-text-align - Current non-prose text alignment for caller-owned headings, labels and controls. Derived output; unset in Default so inherited text remains available.
 * @cssprop --esp-footer-current-prose-align - Current paragraph alignment, including justify with an ordinary last line. Derived output; unset in Default so inherited text remains available.
 * @cssprop --esp-footer-light-brand-logo-aspect-ratio - Pending or failed natural logo ratio in the light scheme; validated hint, then the generic ratio, then 3 / 1. Loaded intrinsic dimensions win.
 * @cssprop --esp-footer-dark-brand-logo-aspect-ratio - Pending or failed natural logo ratio in the dark scheme; validated hint, then the generic ratio, then 3 / 1. Loaded intrinsic dimensions win.
 * @docPageTitle Footer
 * @docUrl /components/footer
 * @menuGroup Structure
 * @menuLabel Footer
 * @menuIcon layout
 */
export declare class EspalierFooter extends EspalierElementBase {
    /** Current CSS-selected content layout. Read-only; changes emit esp-layout-changed. */
    get layout(): FooterLayout;
    constructor();
    /** Logical inline placement in the wide layout; unset inherits. */
    get inlineAlign(): FooterPlacement | undefined;
    set inlineAlign(value: FooterPlacement | undefined);
    /** Logical inline placement in the wrapped layout; unset inherits. */
    get inlineAlignWrapped(): FooterPlacement | undefined;
    set inlineAlignWrapped(value: FooterPlacement | undefined);
    /** Logical inline placement in the stacked layout; unset inherits. */
    get inlineAlignStacked(): FooterPlacement | undefined;
    set inlineAlignStacked(value: FooterPlacement | undefined);
    /** Logical block placement in the wide layout; unset inherits. */
    get blockAlign(): FooterPlacement | undefined;
    set blockAlign(value: FooterPlacement | undefined);
    /** Logical block placement in the wrapped layout; unset inherits. */
    get blockAlignWrapped(): FooterPlacement | undefined;
    set blockAlignWrapped(value: FooterPlacement | undefined);
    /** Logical block placement in the stacked layout; unset inherits. */
    get blockAlignStacked(): FooterPlacement | undefined;
    set blockAlignStacked(value: FooterPlacement | undefined);
    /** Text alignment in the wide layout; unset inherits. */
    get textAlign(): FooterTextAlign | undefined;
    set textAlign(value: FooterTextAlign | undefined);
    /** Text alignment in the wrapped layout; unset inherits. */
    get textAlignWrapped(): FooterTextAlign | undefined;
    set textAlignWrapped(value: FooterTextAlign | undefined);
    /** Text alignment in the stacked layout; unset inherits. */
    get textAlignStacked(): FooterTextAlign | undefined;
    set textAlignStacked(value: FooterTextAlign | undefined);
    /** Logical inline placement in the wide layout; unset inherits. */
    get brandInlineAlign(): FooterPlacement | undefined;
    set brandInlineAlign(value: FooterPlacement | undefined);
    /** Logical inline placement in the wrapped layout; unset inherits. */
    get brandInlineAlignWrapped(): FooterPlacement | undefined;
    set brandInlineAlignWrapped(value: FooterPlacement | undefined);
    /** Logical inline placement in the stacked layout; unset inherits. */
    get brandInlineAlignStacked(): FooterPlacement | undefined;
    set brandInlineAlignStacked(value: FooterPlacement | undefined);
    /** Logical block placement in the wide layout; unset inherits. */
    get brandBlockAlign(): FooterPlacement | undefined;
    set brandBlockAlign(value: FooterPlacement | undefined);
    /** Logical block placement in the wrapped layout; unset inherits. */
    get brandBlockAlignWrapped(): FooterPlacement | undefined;
    set brandBlockAlignWrapped(value: FooterPlacement | undefined);
    /** Logical block placement in the stacked layout; unset inherits. */
    get brandBlockAlignStacked(): FooterPlacement | undefined;
    set brandBlockAlignStacked(value: FooterPlacement | undefined);
    /** Text alignment in the wide layout; unset inherits. */
    get brandTextAlign(): FooterTextAlign | undefined;
    set brandTextAlign(value: FooterTextAlign | undefined);
    /** Text alignment in the wrapped layout; unset inherits. */
    get brandTextAlignWrapped(): FooterTextAlign | undefined;
    set brandTextAlignWrapped(value: FooterTextAlign | undefined);
    /** Text alignment in the stacked layout; unset inherits. */
    get brandTextAlignStacked(): FooterTextAlign | undefined;
    set brandTextAlignStacked(value: FooterTextAlign | undefined);
    /** Logical inline placement in the wide layout; unset inherits. */
    get asideInlineAlign(): FooterPlacement | undefined;
    set asideInlineAlign(value: FooterPlacement | undefined);
    /** Logical inline placement in the wrapped layout; unset inherits. */
    get asideInlineAlignWrapped(): FooterPlacement | undefined;
    set asideInlineAlignWrapped(value: FooterPlacement | undefined);
    /** Logical inline placement in the stacked layout; unset inherits. */
    get asideInlineAlignStacked(): FooterPlacement | undefined;
    set asideInlineAlignStacked(value: FooterPlacement | undefined);
    /** Logical block placement in the wide layout; unset inherits. */
    get asideBlockAlign(): FooterPlacement | undefined;
    set asideBlockAlign(value: FooterPlacement | undefined);
    /** Logical block placement in the wrapped layout; unset inherits. */
    get asideBlockAlignWrapped(): FooterPlacement | undefined;
    set asideBlockAlignWrapped(value: FooterPlacement | undefined);
    /** Logical block placement in the stacked layout; unset inherits. */
    get asideBlockAlignStacked(): FooterPlacement | undefined;
    set asideBlockAlignStacked(value: FooterPlacement | undefined);
    /** Text alignment in the wide layout; unset inherits. */
    get asideTextAlign(): FooterTextAlign | undefined;
    set asideTextAlign(value: FooterTextAlign | undefined);
    /** Text alignment in the wrapped layout; unset inherits. */
    get asideTextAlignWrapped(): FooterTextAlign | undefined;
    set asideTextAlignWrapped(value: FooterTextAlign | undefined);
    /** Text alignment in the stacked layout; unset inherits. */
    get asideTextAlignStacked(): FooterTextAlign | undefined;
    set asideTextAlignStacked(value: FooterTextAlign | undefined);
    /** Logical inline placement in the wide layout; unset inherits. */
    get bottomInlineAlign(): FooterPlacement | undefined;
    set bottomInlineAlign(value: FooterPlacement | undefined);
    /** Logical inline placement in the wrapped layout; unset inherits. */
    get bottomInlineAlignWrapped(): FooterPlacement | undefined;
    set bottomInlineAlignWrapped(value: FooterPlacement | undefined);
    /** Logical inline placement in the stacked layout; unset inherits. */
    get bottomInlineAlignStacked(): FooterPlacement | undefined;
    set bottomInlineAlignStacked(value: FooterPlacement | undefined);
    /** Text alignment in the wide layout; unset inherits. */
    get bottomTextAlign(): FooterTextAlign | undefined;
    set bottomTextAlign(value: FooterTextAlign | undefined);
    /** Text alignment in the wrapped layout; unset inherits. */
    get bottomTextAlignWrapped(): FooterTextAlign | undefined;
    set bottomTextAlignWrapped(value: FooterTextAlign | undefined);
    /** Text alignment in the stacked layout; unset inherits. */
    get bottomTextAlignStacked(): FooterTextAlign | undefined;
    set bottomTextAlignStacked(value: FooterTextAlign | undefined);
    /** Configured logo box sizing. Fixed preserves its scaled height; natural fits its constrained artwork ratio.
     * @default fixed
     */
    get brandLogoSizing(): FooterLogoSizing;
    set brandLogoSizing(value: FooterLogoSizing);
    /** Configured brand text used when the `brand` slot is empty. */
    brandText: string;
    /** Configured brand logo URL used when the `brand` slot is empty. */
    brandLogo: string;
    /**
     * Configured brand logo URL used in light scheme. A non-empty value
     * overrides `brand-logo`; an empty value falls back to it.
     */
    lightBrandLogo: string;
    /**
     * Configured brand logo URL used in dark scheme. A non-empty value
     * overrides `brand-logo`; an empty value falls back to it.
     */
    darkBrandLogo: string;
    /** Optional configured-brand link target. */
    brandHref: string;
    /** Accessible text for a configured logo. */
    brandAlt: string;
    /**
     * Optional configured brand color. Scheme-specific colors override it;
     * when all configured colors are empty, `--esp-footer-heading-color`
     * remains the fallback.
     */
    brandColor: string;
    /**
     * Configured brand color used in light scheme. A non-empty value
     * overrides `brand-color`; an empty value falls back to it and then
     * `--esp-footer-heading-color`.
     */
    lightBrandColor: string;
    /**
     * Configured brand color used in dark scheme. A non-empty value
     * overrides `brand-color`; an empty value falls back to it and then
     * `--esp-footer-heading-color`.
     */
    darkBrandColor: string;
    /** Tracks occupied by the brand (1–3); invalid values read as 1. Ignored when stacked.
     * @default 1
     */
    get brandSpan(): number;
    set brandSpan(value: number);
    /** Tracks occupied by the aside (1–2); invalid values read as 1. Ignored when stacked.
     * @default 1
     */
    get asideSpan(): number;
    set asideSpan(value: number);
    /**
     * Opt out of the `esp-page` surface-alignment contract and allow footer
     * content to use the full bar width. The background is always full-bleed.
     */
    fullBleedContent: boolean;
    /** Optional accessible label for pages containing multiple footer landmarks. */
    landmarkLabel: string;
    protected firstUpdated(changedProperties: PropertyValues): void;
    protected render(): import("lit-html").TemplateResult<1>;
    static styles: import("lit").CSSResult[];
}
declare global {
    interface HTMLElementTagNameMap {
        "esp-footer": EspalierFooter;
    }
    interface HTMLElementEventMap {
        "esp-layout-changed": CustomEvent<FooterLayoutChangedDetail>;
    }
}
