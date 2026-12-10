import { LitElement, type PropertyValues } from "lit";
import { type SchemeEvents, type SeedColorRoot } from "../shared/bus-events.js";
import { GoverningRootObserver } from "../shared/governing-root.js";
import { type EspalierTheme, type PartialTheme } from "../shared/theme-core.js";
import { type ImageTextureDefinition } from "../shared/image-texture-registry.js";
export { registerImageTexture, registeredImageTextures, BUILT_IN_IMAGE_TEXTURES, type ImageTextureDefinition, } from "../shared/image-texture-registry.js";
export type GoogleFontLoadingPolicy = "auto" | "none";
export type { SchemeEvents } from "../shared/bus-events.js";
/**
 * Root container for the Espalier design system.
 *
 * Supplies descendant components with color, size, and font tokens.
 * Configure light and dark themes through JavaScript properties or
 * Base64-encoded attributes. The root emits CSS custom properties
 * for the active theme.
 *
 * ### Theme API
 *
 * Supply a `light-theme` and/or `dark-theme` attribute containing
 * a **Base64-encoded JSON** partial theme.  Fields you omit fall
 * back to built-in defaults.  Switch between them with `scheme`.
 *
 * ```html
 * <esp-root
 *   light-theme="eyJzZWVkQ29sb3IiOiJva2xjaCgwLjcgMC4yIDE1NSkifQ=="
 *   scheme="light">
 *   <esp-box>
 *     <h2>Themed content</h2>
 *   </esp-box>
 * </esp-root>
 * ```
 *
 * ### Nested theme previews and scoped events
 *
 * A nested root creates a scoped theme for its descendants. It does not create
 * a separate event bus: every root publishes theme changes through the same
 * Espalier singleton. Subscribe through the root whose changes you own so a
 * nested preview cannot be mistaken for an application-level theme change.
 *
 * ```ts
 * const applicationRoot = document.querySelector<EspalierRoot>("#application-theme")!;
 *
 * const unsubscribe = applicationRoot.subscribeScoped("scheme-changed", ({ scheme }) => {
 *   localStorage.setItem("scheme", scheme);
 * });
 *
 * // Initial state is read directly; scoped events report later changes only.
 * renderScheme(applicationRoot.scheme);
 *
 * // Call when the owning integration is disposed.
 * unsubscribe();
 * ```
 *
 * This contract covers `scheme-changed`, `seed-color-changed`,
 * `theme-changed`, and `icon-sprite-url-changed`. Components derived from
 * `EspalierElementBase` use the same closest-root filter internally.
 *
 * The root also owns the application's banner-texture vocabulary:
 * `EspalierRoot.registerTexture(name, definition)` registers an
 * image-backed texture preset that any
 * [esp-image](/components/image) banner in the application selects with
 * `texture="<name>"`, and `EspalierRoot.registeredTextures()` enumerates
 * the presets for building texture pickers.
 *
 * @customElement esp-root
 * @slot - Place Espalier components and content here.
 * @cssprop --esp-font-body - Always-emitted family for body and UI text. Defaults to `system-ui, sans-serif` when `fontBody` is omitted or empty.
 * @cssprop --esp-font-headings - Consumer-authored heading family. Emitted only when configured; heading recipes otherwise fall back to `--esp-font-body`.
 * @cssprop --esp-heading-1-color - Color of native light-DOM h1 headings. Defaults to `var(--esp-color-headings)`.
 * @cssprop --esp-byline-color - Color of article byline links. Espalier declares it and fits a theme value to the page background at APCA Lc 75; the consumer that renders bylines paints with it. Defaults to `var(--esp-color-link)`.
 * @cssprop --esp-heading-2-color - Color of native light-DOM h2 headings. Defaults to `var(--esp-color-headings)`.
 * @cssprop --esp-heading-3-color - Color of native light-DOM h3 headings. Defaults to `var(--esp-color-headings)`.
 * @cssprop --esp-heading-4-color - Color of native light-DOM h4 headings. Defaults to `var(--esp-color-headings)`.
 * @cssprop --esp-heading-1-mark-color - Color of a text-decoration mark beneath native light-DOM h1 headings. Unset by default, which paints no mark. Takes effect only through a theme's `componentProperties`, which sets the enable toggle; a raw CSS declaration alone paints nothing.
 * @cssprop --esp-heading-2-mark-color - Color of a text-decoration mark beneath native light-DOM h2 headings. Unset by default. Theme `componentProperties` only; a raw CSS declaration paints nothing.
 * @cssprop --esp-heading-3-mark-color - Color of a text-decoration mark beneath native light-DOM h3 headings. Unset by default. Theme `componentProperties` only; a raw CSS declaration paints nothing.
 * @cssprop --esp-heading-4-mark-color - Color of a text-decoration mark beneath native light-DOM h4 headings. Unset by default. Theme `componentProperties` only; a raw CSS declaration paints nothing.
 * @cssprop --esp-heading-glow-color - Glow color for h1 to h4 headings, one soft text shadow. Unset paints none.
 * @cssprop --esp-heading-glow-blur - Blur of the heading glow, from `0` to `2rem`. Defaults to `0.5rem`.
 * @cssprop --esp-heading-glow-opacity - Strength of the heading glow color, from `0` to `1`. Defaults to `0.6`.
 * @cssprop --esp-heading-mark-height - Thickness of the heading mark, from `0` (no visible mark) through thin underlines to `0.6em` (a highlighter). Defaults to `0.35em`.
 * @cssprop --esp-ordered-list-marker-style - Numbering style of native light-DOM ordered lists: `decimal`, `decimal-leading-zero`, `lower-alpha`, `upper-alpha`, `lower-roman` or `upper-roman`. Defaults to `decimal`.
 * @cssprop --esp-list-marker-color - Color of list bullets and numbers. Defaults to the list item's text color.
 * @cssprop --esp-ordered-list-marker-frame - How native light-DOM ordered lists draw their numbers: `plain` (the browser's marker) or `tag` (each number as an inline-code tag, in the code fill, border, color and shadow and the code font; an authored `--esp-list-marker-color` colors the number). In `tag` mode Espalier owns the marker geometry of the `ol > li` items: consumer `overflow`, `list-style` and `::before` on those items are not supported, and a per-list `--esp-ordered-list-marker-style` override does not change a tag list's numbers. Labels of up to three characters align in the gutter and longer ones grow outward. Lists using `li[value]`, `reversed`, `lower-roman` or `upper-roman` styles, a `type` or `role="list"` keep their native markers. Defaults to `plain`. Takes effect only through a theme's `componentProperties`, which maps the keyword.
 * @cssprop --esp-code-border-width - Border width of inline code, `pre` blocks and `tag` list numbers, from `0` to `0.25rem`. Defaults to `0.0625rem`.
 * @cssprop --esp-code-shadow - Shadow of inline code and `tag` list numbers: `none`, `1`, `2` or `3` as a theme elevation step. Not applied to `pre` blocks. Defaults to `none`.
 * @cssprop --esp-code-border-style - Border style of inline code and `pre` blocks: `dotted`, `dashed`, `solid` or `none`. Defaults to `dotted`.
 * @cssprop --esp-code-border-color - Border color of inline code and `pre` blocks. Defaults to `var(--esp-color-border)`.
 * @cssprop --esp-code-background - Background of inline code and `tag` list numbers. Defaults to `var(--esp-color-layer-1)`.
 * @cssprop --esp-pre-background - Background of preformatted blocks. Defaults to `var(--esp-color-layer-1)`.
 * @cssprop --esp-pre-color - Text color of preformatted blocks. Setting either pre color or background in the theme fits the text toward APCA Lc 75. When neither is set, blocks inherit their text color unless consumer CSS sets it.
 * @cssprop --esp-pre-shadow - Shadow of preformatted blocks. Theme values are `none` or elevation steps `1`, `2` and `3`. Defaults to `none` unless consumer CSS sets a shadow.
 * @cssprop --esp-table-border-width - Border width of rich-text tables' outer frame and of each stacked row card, from `0` to `0.25rem`. Espalier declares it and emits it only when a theme sets it; the consumer that renders tables paints with it and supplies `0.0625rem` as its own fallback.
 * @cssprop --esp-table-shadow - Shadow of rich-text tables' outer frame and of each stacked row card: `none`, `1`, `2` or `3` as a theme elevation step. Espalier declares it and emits it only when a theme sets it; the consumer that renders tables paints with it and supplies `none` as its own fallback.
 * @cssprop --esp-table-border-style - Line style of the table frame and stacked cards: `solid`, `dashed`, `dotted` or `double`.
 * @cssprop --esp-table-border-color - Color of the table frame and of each stacked row card.
 * @cssprop --esp-table-grid-width - Width of the lines between body cells, from `0` to `0.25rem`.
 * @cssprop --esp-table-grid-style - Line style between body cells: `solid`, `dashed`, `dotted`, `double` or `none`.
 * @cssprop --esp-table-grid-color - Color of the lines between body cells.
 * @cssprop --esp-table-header-divider-width - Width of the lines between header cells, from `0` to `0.25rem`.
 * @cssprop --esp-table-header-divider-style - Line style between header cells: `solid`, `dashed`, `dotted`, `double` or `none`.
 * @cssprop --esp-table-header-divider-color - Color of the lines between header cells.
 * @cssprop --esp-table-header-separator-width - Width of the rule under the header row, from `0` to `0.5rem`.
 * @cssprop --esp-table-header-separator-style - Line style of the rule under the header row: `solid`, `dashed`, `dotted`, `double` or `none`.
 * @cssprop --esp-table-header-separator-color - Color of the rule under the header row.
 * @cssprop --esp-shadow-1-geometry - Offsets and optional blur of the first elevation step, as `<inline> <block> [<blur>]` in `px`, `rem` or `em`. Defaults to `1px 1px 4px`.
 * @cssprop --esp-shadow-2-geometry - Offsets and optional blur of the second elevation step. Defaults to `0 2px 8px`.
 * @cssprop --esp-shadow-3-geometry - Offsets and optional blur of the third elevation step. Defaults to `0 6px 20px`.
 * @cssprop --esp-shadow-1-opacity - Strength of the first elevation step's shadow color, from `0` to `1`. Unset keeps the step as is.
 * @cssprop --esp-shadow-2-opacity - Strength of the second elevation step's shadow color, from `0` to `1`. Unset keeps the step.
 * @cssprop --esp-shadow-3-opacity - Strength of the third elevation step's shadow color, from `0` to `1`. Unset keeps the step.
 * @cssprop --esp-font-brand - Consumer-authored brand family. Emitted only when configured; brand recipes otherwise fall back through headings to `--esp-font-body`.
 * @cssprop --esp-font-menu - Consumer-authored navigation family. Emitted only when configured; menu items otherwise fall back to `--esp-font-body`, never to headings.
 * @cssprop --esp-font-weight-menu - Font weight for horizontal navigation menu items. Defaults to `bold`.
 * @cssprop --esp-font-monospace - Family for code and monospace text. Defaults to `monospace`.
 * @cssprop --esp-color-series-1 - First categorical data-series color.
 * @cssprop --esp-color-series-2 - Second categorical data-series color.
 * @cssprop --esp-color-series-3 - Third categorical data-series color.
 * @cssprop --esp-color-series-4 - Fourth categorical data-series color.
 * @cssprop --esp-color-series-5 - Fifth categorical data-series color.
 * @cssprop --esp-color-series-6 - Sixth categorical data-series color.
 * @cssprop --esp-color-series-7 - Seventh categorical data-series color.
 * @cssprop --esp-color-series-8 - Eighth categorical data-series color.
 * @cssprop --esp-color-series-1-wash - First series washed toward the local background (75% identity in OKLab) for large fills; theme zones re-emit it against their own canvas.
 * @cssprop --esp-color-series-1-tint - First series tinted over the local background (12% identity in OKLab) for grounds behind ordinary text; theme zones re-emit it against their own canvas.
 * @cssprop --esp-color-series-1-ink - First series pushed to the text contrast tier against the local background (best-contrast pole when a mid-lightness surface makes the tier unreachable).
 * @cssprop --esp-color-series-2-wash - Second series washed toward the local background (75% identity in OKLab) for large fills; theme zones re-emit it against their own canvas.
 * @cssprop --esp-color-series-2-tint - Second series tinted over the local background (12% identity in OKLab) for grounds behind ordinary text; theme zones re-emit it against their own canvas.
 * @cssprop --esp-color-series-2-ink - Second series pushed to the text contrast tier against the local background (best-contrast pole when a mid-lightness surface makes the tier unreachable).
 * @cssprop --esp-color-series-3-wash - Third series washed toward the local background (75% identity in OKLab) for large fills; theme zones re-emit it against their own canvas.
 * @cssprop --esp-color-series-3-tint - Third series tinted over the local background (12% identity in OKLab) for grounds behind ordinary text; theme zones re-emit it against their own canvas.
 * @cssprop --esp-color-series-3-ink - Third series pushed to the text contrast tier against the local background (best-contrast pole when a mid-lightness surface makes the tier unreachable).
 * @cssprop --esp-color-series-4-wash - Fourth series washed toward the local background (75% identity in OKLab) for large fills; theme zones re-emit it against their own canvas.
 * @cssprop --esp-color-series-4-tint - Fourth series tinted over the local background (12% identity in OKLab) for grounds behind ordinary text; theme zones re-emit it against their own canvas.
 * @cssprop --esp-color-series-4-ink - Fourth series pushed to the text contrast tier against the local background (best-contrast pole when a mid-lightness surface makes the tier unreachable).
 * @cssprop --esp-color-series-5-wash - Fifth series washed toward the local background (75% identity in OKLab) for large fills; theme zones re-emit it against their own canvas.
 * @cssprop --esp-color-series-5-tint - Fifth series tinted over the local background (12% identity in OKLab) for grounds behind ordinary text; theme zones re-emit it against their own canvas.
 * @cssprop --esp-color-series-5-ink - Fifth series pushed to the text contrast tier against the local background (best-contrast pole when a mid-lightness surface makes the tier unreachable).
 * @cssprop --esp-color-series-6-wash - Sixth series washed toward the local background (75% identity in OKLab) for large fills; theme zones re-emit it against their own canvas.
 * @cssprop --esp-color-series-6-tint - Sixth series tinted over the local background (12% identity in OKLab) for grounds behind ordinary text; theme zones re-emit it against their own canvas.
 * @cssprop --esp-color-series-6-ink - Sixth series pushed to the text contrast tier against the local background (best-contrast pole when a mid-lightness surface makes the tier unreachable).
 * @cssprop --esp-color-series-7-wash - Seventh series washed toward the local background (75% identity in OKLab) for large fills; theme zones re-emit it against their own canvas.
 * @cssprop --esp-color-series-7-tint - Seventh series tinted over the local background (12% identity in OKLab) for grounds behind ordinary text; theme zones re-emit it against their own canvas.
 * @cssprop --esp-color-series-7-ink - Seventh series pushed to the text contrast tier against the local background (best-contrast pole when a mid-lightness surface makes the tier unreachable).
 * @cssprop --esp-color-series-8-wash - Eighth series washed toward the local background (75% identity in OKLab) for large fills; theme zones re-emit it against their own canvas.
 * @cssprop --esp-color-series-8-tint - Eighth series tinted over the local background (12% identity in OKLab) for grounds behind ordinary text; theme zones re-emit it against their own canvas.
 * @cssprop --esp-color-series-8-ink - Eighth series pushed to the text contrast tier against the local background (best-contrast pole when a mid-lightness surface makes the tier unreachable).
 * @cssprop --esp-color-type-overline - Overline ink enforced to Lc 90 against the local background.
 * @cssprop --esp-color-type-label - Label ink enforced to Lc 75 against the local background.
 * @cssprop --esp-color-type-lead - Lead-paragraph ink enforced to Lc 75 against the local background.
 * @cssprop --esp-color-type-caption - Caption ink enforced to Lc 90 against the local background.
 * @cssprop --esp-type-overline-font-size - Fluid font size for overline text.
 * @cssprop --esp-type-overline-font-weight - Font weight for overline text.
 * @cssprop --esp-type-overline-letter-spacing - Letter spacing for overline text.
 * @cssprop --esp-overline-letter-spacing - Optional tracking override for
 * overline text. Accepts 0 to 0.3em in theme componentProperties.
 * @cssprop --esp-type-overline-text-transform - Text transform for overline text.
 * @cssprop --esp-type-overline-color - Context-local color alias for overline text.
 * @cssprop --esp-type-label-font-size - Fluid font size for label text.
 * @cssprop --esp-type-label-font-weight - Font weight for label text.
 * @cssprop --esp-type-label-letter-spacing - Letter spacing for label text.
 * @cssprop --esp-type-label-color - Context-local color alias for label text.
 * @cssprop --esp-type-lead-font-size - Fluid font size for lead paragraphs.
 * @cssprop --esp-type-lead-font-weight - Font weight for lead paragraphs.
 * @cssprop --esp-type-lead-letter-spacing - Letter spacing for lead paragraphs.
 * @cssprop --esp-type-lead-color - Context-local color alias for lead paragraphs.
 * @cssprop --esp-type-caption-font-size - Fluid font size for captions.
 * @cssprop --esp-type-caption-font-weight - Font weight for captions.
 * @cssprop --esp-type-caption-letter-spacing - Letter spacing for captions.
 * @cssprop --esp-type-caption-color - Context-local color alias for captions.
 * @cssprop --esp-type-display-font-family - Heading font family for opt-in display text.
 * @cssprop --esp-type-display-font-size - Fluid display size spanning the large mobile floor through the huge desktop ceiling. With `typeRatioMin` set, the zoom floor can raise its minimum above the large step's.
 * @cssprop --esp-type-display-font-weight - Heading font weight for opt-in display text.
 * @cssprop --esp-type-display-line-height - Line height for opt-in display text.
 * @cssprop --esp-type-display-letter-spacing - Letter spacing for opt-in display text.
 * @cssprop --esp-type-display-color - Context-local heading-color alias for opt-in display text.
 *
 * @docPageTitle Root
 * @docUrl /components/root
 * @menuGroup Structure
 * @menuOrder 1
 * @menuLabel Root
 * @menuIcon building
 *
 */
export declare class EspalierRoot extends LitElement implements SeedColorRoot {
    /**
     * Register (or replace) a named, image-backed banner-texture preset.
     * Any `esp-image` banner under a root selects it with `texture="<name>"`;
     * banners already pointing at the name re-render, so registration at
     * mount and markup order never race. Static delegate to
     * `registerImageTexture` so script-only contexts (docs demos, published
     * sites) can reach it from the root element without module imports.
     */
    static registerTexture(name: string, definition: ImageTextureDefinition): void;
    /** Snapshot of the registered texture presets, for building pickers. */
    static registeredTextures(): Map<string, Readonly<ImageTextureDefinition>>;
    protected readonly outerRootObserver: GoverningRootObserver;
    /** Unique ID for correlating bus events across multiple roots. */
    correlationId: `${string}-${string}-${string}-${string}-${string}`;
    /**
     * Subscribe to a theme event published by this root only.
     *
     * All roots share Espalier's global bus. This method filters foreign and
     * nested-root payloads by `correlationId` and returns a cleanup function.
     * It reports changes after mount; read initial state from this root.
     *
     * @param event Root-scoped theme event to observe.
     * @param handler Callback invoked with that event's typed payload.
     */
    subscribeScoped<K extends keyof SchemeEvents>(event: K, handler: (payload: SchemeEvents[K]) => void): () => void;
    /**
     * Optional viewport width in CSS pixels for nested previews. Freezes only
     * design-system scale viewport terms; rem still follows the HTML root.
     * Does not resize the frame, affect queries or caller-authored vw, change
     * the theme, or load fonts. Missing/invalid/non-positive values use ordinary
     * browser-viewport scaling. Positive finite fractional widths are supported.
     * Attributes accept trimmed decimal/scientific notation with an optional sign.
     */
    get virtualViewportWidth(): number | undefined;
    set virtualViewportWidth(value: number | undefined);
    /**
     * Base64-encoded JSON partial theme for the **light** scheme.
     *
     * Only fields you wish to override need to be present — all
     * others inherit from the built-in light defaults.
     *
     * ```html
     * <esp-root
     *   light-theme="eyJzZWVkQ29sb3IiOiJva2xjaCgwLjcgMC4xNSAyODUpIn0="
     *   scheme="light">
     *   <esp-box><h2>Purple light theme</h2></esp-box>
     * </esp-root>
     * ```
     *
     * @type {string}
     */
    lightThemeAttr: string;
    /**
     * Base64-encoded JSON partial theme for the **dark** scheme.
     *
     * ```html
     * <esp-root
     *   dark-theme="eyJzZWVkQ29sb3IiOiJva2xjaCgwLjcgMC4xNSAyODUpIn0="
     *   scheme="dark">
     *   <esp-box><h2>Purple dark theme</h2></esp-box>
     * </esp-root>
     * ```
     *
     * @type {string}
     */
    darkThemeAttr: string;
    /**
     * Object form of the light theme (ESP0174). Assigning a partial theme
     * object encodes it into {@link lightThemeAttr} — the same pipeline
     * the `light-theme` attribute feeds, so both entry points stay one
     * source of truth. Reading decodes the currently mounted partial, or
     * `null` when none is set.
     *
     * Registered as a reactive property (not just an accessor pair) so a
     * value assigned BEFORE the element upgrades — the classic
     * pre-definition own-property shadow — is captured and re-applied
     * through this setter when the upgrade runs.
     *
     * ```js
     * document.querySelector("esp-root").lightTheme = { seedColor: "#78486A" };
     * ```
     */
    get lightTheme(): PartialTheme | null;
    set lightTheme(theme: PartialTheme | null);
    /**
     * Object form of the dark theme (ESP0174) — see {@link lightTheme}.
     */
    get darkTheme(): PartialTheme | null;
    set darkTheme(theme: PartialTheme | null);
    /**
     * Root path for locally-cached font CSS files used by
     * `<esp-font-picker>` to load font previews.
     *
     * The directory must contain the individual font CSS files
     * generated by `npm run build-fonts`.  These files must be
     * served at stable, predictable paths (no filename hashing)
     * because the picker constructs URLs by font family name.
     *
     * @type {string}
     */
    fontCSSRoot: string;
    /**
     * Full URL to the `font-definitions.json` catalog used by
     * `<esp-font-picker>`.
     *
     * When set, the picker fetches from this URL instead of
     * `{fontCSSRoot}font-definitions.json`.  This allows the JSON
     * to be served through a cache-busting asset pipeline while
     * the individual font CSS files remain at stable paths.
     *
     * @type {string}
     */
    fontDefinitionsUrl: string;
    /**
     * Controls whether Espalier may inject runtime Google Fonts CDN
     * stylesheet links for selected Google Fonts.
     *
     * `auto` preserves the default behavior: theme font families and
     * selected Google font-picker values may load full fonts from
     * `fonts.googleapis.com`.  `none` prevents those runtime Google
     * Fonts links, leaving local preview CSS and web-safe font stacks
     * available for locked-down, offline, or strict-CSP environments.
     * Static generators should compile the resolved light/dark themes with
     * `compileFontPlan()`, embed its CSS in the page head, and set this policy
     * to `none`; the predeclared target and metric-matched fallback faces then
     * participate in first layout without any runtime catalog request.
     *
     * @type {"auto" | "none"}
     * @default "auto"
     */
    googleFontLoading: GoogleFontLoadingPolicy;
    /**
     * Full URL to the SVG sprite used by component-owned `icon`
     * attributes.
     *
     * Components append the validated icon name as a fragment, so
     * this should point to the sprite file itself, without `#icon`.
     * Use this when your application serves the sprite from a
     * subpath, CDN, or cache-busted asset pipeline. Set it to an
     * empty string to disable generated sprite icon URLs for this root.
     *
     * ```html
     * <esp-root icon-sprite-url="/dist/icons.abc123.svg">
     *   <esp-button icon="save" label="Save"></esp-button>
     * </esp-root>
     * ```
     *
     * @type {string}
     */
    iconSpriteUrl: string;
    /**
     * Hold descendant paint until the first author theme resolves
     * (ESP0177) — opt in when the theme is assigned from script.
     *
     * A script-mounted theme lands after the elements upgrade, so without
     * this the page paints one frame on the default palette and then
     * repaints on the brand's. Declaring `theme-pending` keeps the
     * subtree invisible (it still takes its space, so nothing shifts)
     * until the theme applies.
     *
     * Server-rendered `light-theme` / `dark-theme` attributes close a
     * different window: the theme is present when the root upgrades, so
     * it settles on its first update and never renders the defaults. They
     * do not cover the frame before this module runs, when the host is
     * still an unknown element painting its light DOM unstyled — a
     * server-rendered page whose bundle may load after first paint wants
     * this attribute too, plus the page-level gate, and its hold releases
     * the moment it upgrades.
     *
     * The hold always ends: if no theme arrives within
     * {@link THEME_SETTLE_TIMEOUT_MS} the root reveals anyway and warns,
     * so a broken mount degrades to the default palette instead of a
     * blank page.
     */
    themePending: boolean;
    /**
     * `true` once the theme this root will render with is the theme it
     * has — an author theme resolved, or the pre-theme window closed with
     * none. Mirrored to the `data-theme-ready` attribute so page CSS can
     * gate on it. Pair it with the opt-in attribute —
     * `esp-root[theme-pending]:not([data-theme-ready]) { visibility: hidden }`
     * — which is the only frame-zero cover for the window before this
     * module runs, and which scopes the hold to roots that asked for it:
     * unscoped, the rule would also blank a page that never mounts a
     * theme, until its deadline closes the window.
     */
    get themeSettled(): boolean;
    /**
     * Resolves when {@link themeSettled} turns true — the honest moment
     * to judge whether a named context is genuinely missing rather than
     * merely not mounted yet.
     */
    whenThemeSettled(): Promise<void>;
    /**
     * Initial color scheme to apply when `scheme` is not set.
     *
     * Use `light` or `dark` for a fixed published-site default, or
     * `system` to follow the visitor's `prefers-color-scheme` before
     * they toggle the active `scheme`.
     *
     * @type {"light" | "dark" | "system"}
     * @default "light"
     */
    defaultScheme: "light" | "dark" | "system";
    /**
     * The active color scheme.
     *
     * Light scheme
     *
     * ```html
     * <esp-root scheme="light">
     *   <esp-box>
     *     <h2>Light Scheme</h2>
     *     <esp-button label="I am light"></esp-button>
     *   </esp-box>
     * </esp-root>
     * ```
     *
     * Dark scheme
     *
     * ```html
     * <esp-root scheme="dark">
     *   <esp-box>
     *     <h2>Dark Scheme</h2>
     *     <esp-button label="I am dark"></esp-button>
     *   </esp-box>
     * </esp-root>
     * ```
     *
     * @type {"dark" | "light"}
     * @default "light"
     */
    get scheme(): "dark" | "light" | "";
    set scheme(val: "light" | "dark" | "");
    /**
     * The effective seed color from the active theme.
     *
     * Read-only — supply a theme attribute with a different
     * `seedColor` value to change.
     */
    get seedColor(): string;
    constructor();
    /** Returns the resolved theme for the active scheme. */
    get activeTheme(): EspalierTheme;
    connectedCallback(): void;
    protected willUpdate(changed: PropertyValues): void;
    protected firstUpdated(): void;
    protected updated(changedProperties: PropertyValues): void;
    disconnectedCallback(): void;
    protected render(): import("lit-html").TemplateResult<1>;
    /**
     * Light-DOM styles injected into `document.head` so that
     * slotted content (headings, links, code blocks, lists, etc.)
     * inherits the design-system tokens defined on `:host`.
     * Selectors are scoped to `esp-root` descendants to avoid
     * leaking into content outside the root.
     */
    static lightDomStyles: string;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "esp-root": EspalierRoot;
    }
}
