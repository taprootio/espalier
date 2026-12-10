import { type PropertyValues } from "lit";
import { EspalierElementBase } from "../shared/esp-element-base.js";
import { type EspalierDialog } from "../dialog/esp-dialog.js";
import "../toaster/esp-toaster.js";
type HeaderPosition = "normal" | "sticky" | "fixed";
export type PageWorkspaceSeparator = "main-preview" | "preview-flyout" | "main-flyout" | "preview-end" | "flyout-end";
export type PageWorkspaceResizeSource = "keyboard" | "pointer";
/** Detail emitted while an `esp-page` workspace separator changes pane sizes. */
export interface PageWorkspaceResizeDetail {
    /**
     * Separator that initiated the resize. The second internal seam reports
     * `"preview-flyout"` while preview is visible and `"main-flyout"` when it
     * sits directly between main and help because preview is hidden or closed.
     * The exposed trailing workspace edge reports `"preview-end"` or
     * `"flyout-end"` for the pane that owns that edge.
     */
    separator: PageWorkspaceSeparator;
    /** Input modality that initiated the resize. */
    source: PageWorkspaceResizeSource;
    /** Currently allocated preview width in CSS pixels, or zero while preview is hidden. */
    previewWidth: number;
    /** Currently allocated in-grid flyout/help width in CSS pixels, or zero when closed. */
    flyoutWidth: number;
}
/**
 * Arranges a page's header, navigation, main content, and footer.
 *
 * Paint order, back to front: the page background and its image, the canvas gutters, the surface, the
 * `decoration` slot, then main and the asides, the footer region and the header. In a `contained`
 * `kind="site"` sheet the page image paints on the sheet and the decoration layer is full width above it.
 *
 * @slot header - Global navigation content (typically an `esp-header`).
 *
 * ```html
 * <esp-page class="docs">
 *   <esp-header slot="header">
 *     <a href="#" slot="brand" class="nav-logo">
 *       <svg>
 *         <use href="/assets/icons.svg#taproot-logo" />
 *       </svg>
 *     </a>
 *     <esp-menu slot="menu" mode="horizontal">
 *       <esp-menu-item label="Mammals" url="#"></esp-menu-item>
 *       <esp-menu-item label="Reptiles" url="#"></esp-menu-item>
 *       <esp-menu-item label="Amphibians" url="#"></esp-menu-item>
 *     </esp-menu>
 *     <esp-header-button slot="buttons" icon="cog" aria-label="Settings"></esp-header-button>
 *   </esp-header>
 *   <esp-menu slot="sidebar" mode="drawer"></esp-menu>
 *   <div slot="right" style="background-color: purple;">right</div>
 *   <esp-footer slot="footer" brand-text="Espalier"></esp-footer>
 *   <div style="background-color: black; overflow: hidden;">
 *     content
 *   </div>
 * </esp-page>
 * ```
 *
 * The authoring workspace is ordered main, preview, then help. Each region
 * negotiates between public minimum and maximum widths; preview grows first,
 * then help. Set `workspace-resizable` to expose accessible drag and keyboard
 * separators on the dotted internal seams and the exposed trailing edge of the
 * last auxiliary pane. Preferred pane sizes remain attached to the mounted
 * page instance and are re-clamped by the same allocator whenever the available
 * inline size changes. A chosen size is a floor while main sits at its
 * configured maximum: the preview, then help, absorb the spare width up to
 * their maximums before any canvas appears. Opt into collapsing a directly paired
 * header/sidebar navigation to its accessible burger/drawer mode after
 * auxiliary panes contract and before main is reclaimed. The rail returns
 * only when doing so preserves the settled pane allocation.
 *
 * @slot sidebar - Contextual navigation placed in the left aside. While the
 * slot is empty the aside is not exposed as a landmark; with content it is a
 * complementary landmark named by `sidebar-label`.
 * @slot right - Content to place in the right aside. While the slot is empty
 * the aside is not exposed as a landmark; with content it is a complementary
 * landmark named by `right-label`.
 * @slot preview - Persistent preview content placed after the main surface and
 * before help. It grows from `--esp-page-preview-min-width` to
 * `--esp-page-preview-max-width`, starting at
 * `--esp-page-preview-default-width` when that token is set. It starts at
 * viewport top and gives its content an independent `100dvh` vertical scroller. At
 * either scroll boundary, wheel and trackpad motion chains back to the main
 * document. Unlike flyout content, preview content is never replaced by the
 * flyout request bus.
 * @slot flyout - A transient `esp-flyout` panel that lives on the
 * canvas after preview. Closed it costs no width; open it grows from
 * `--esp-page-flyout-min-width` to `--esp-page-flyout-max-width`, starting at
 * `--esp-page-flyout-default-width` when that token is set. It receives
 * remaining flexible space after preview when no default is set, then docks as
 * a width-competing right sidebar when no gutter exists and becomes an overlay
 * drawer on small viewports.
 * The persistent `right` aside and the transient flyout are
 * complementary, not alternatives. A flyout opened with an `anchor`
 * aligns to that trigger and stays in the same document scroll flow. When a
 * preview is visible, its caret and non-interactive dotted bridge cross the
 * preview back to the anchor, ending at a short thick marker on the
 * preview/help seam.
 * @slot footer - Content to place in the footer. Slot `esp-footer` directly
 * to receive the page's surface-alignment custom-property contract. A wrapper
 * can preserve landmark semantics but does not receive that direct contract.
 * @slot decoration - Decorative artwork painted between the page background and the page content, such as
 * margin ornaments that bleed past the content column. It is never content: the layer is `aria-hidden` and
 * `inert` (slotted elements leave the tab order), ignores pointer events and is hidden under
 * `forced-colors: active`. The layer spans the whole page, from the top of the main row to the bottom, and clips its children, so slotted content never
 * changes the page's size or causes scroll. Position slotted elements yourself against the layer: a child at
 * `top: 0` starts at the top of main, which clears the header at default clearance only: a fixed header taller
 * than its reserved offset, or a sticky header with a positive `--esp-page-sticky-header-top`, can overlap the art
 * before any scrolling. The layer scrolls with main, so a sticky or fixed header can cover art
 * once the page scrolls. A header whose `--esp-page-header-z-index` is `2` or lower paints under it. In a
 * `kind="site"` sheet the layer is full width and paints above the sheet's paper, so art can cross the sheet
 * edge into the canvas.
 *
 * ```html
 * <esp-page kind="site">
 *   <div slot="decoration" style="position: absolute; top: 4rem; left: -3rem; width: 8rem; height: 8rem;
 *     border-radius: 50%; background: var(--esp-color-layer-2);"></div>
 *   <section>Page content</section>
 * </esp-page>
 * ```
 * @slot - The main page content. The main content region applies
 * `contain: inline-size` so child components cannot push the
 * content well wider than its grid column. In `narrow` mode,
 * slotted children are constrained to `max-inline-size: 66ch`
 * for optimal reading measure.
 *
 * @event {CustomEvent<PageWorkspaceResizeDetail>} esp-page-workspace-resize -
 * Fired while a pointer or keyboard interaction changes a preferred workspace
 * allocation. `separator` identifies an internal seam (`"main-preview"`,
 * `"preview-flyout"`, or `"main-flyout"`) or the exposed trailing edge
 * (`"preview-end"` or `"flyout-end"`). Bubbles and crosses the shadow
 * boundary.
 *
 * ```html
 * <esp-page class="docs">
 *   <esp-header slot="header">
 *     <a href="#" slot="brand" class="nav-logo">
 *       <svg>
 *         <use href="/assets/icons.svg#taproot-logo" />
 *       </svg>
 *     </a>
 *     <esp-menu slot="menu" mode="horizontal">
 *       <esp-menu-item label="Mammals" url="#"></esp-menu-item>
 *       <esp-menu-item label="Reptiles" url="#"></esp-menu-item>
 *       <esp-menu-item label="Amphibians" url="#"></esp-menu-item>
 *     </esp-menu>
 *     <esp-header-button slot="buttons" icon="cog" aria-label="Settings"></esp-header-button>
 *   </esp-header>
 *   <esp-footer slot="footer" brand-text="Espalier"></esp-footer>
 *   <section style="overflow: hidden;">
 *     <h2>Long content</h2>
 *     <p populate-from="longParagraph"></p>
 *   </section>
 * </esp-page>
 * ```
 *
 * @csspart main - The main content track. Its overflow clips by default.
 * @csspart wrapper - The page wrapper. It defaults to a grid with a
 * height of 100vh. For the demo page, the height is set to 400px by
 * styling the CSS part:
 *
 * ```html
 * <style>
 * esp-page.docs {
 *   &::part(wrapper) {
 *     min-height: 400px;
 *     height: 400px;
 *   }
 *   > div {
 *     height: 100%;
 *     color: yellow;
 *     padding: var(--esp-size-padding);
 *   }
 * }
 * .demo-wrapper {
 *   border: 2px solid var(--esp-color-border);
 * }
 * </style>
 * <esp-page class="docs">
 *   <div slot="header" style="background-color: red;">header</div>
 *   <div slot="sidebar" style="background-color: green;">sidebar</div>
 *   <div slot="right" style="background-color: purple;">right</div>
 *   <esp-footer slot="footer" brand-text="Espalier"></esp-footer>
 *   <div style="background-color: black; overflow: hidden;">
 *     content
 *   </div>
 * </esp-page>
 * ```
 *
 * @cssprop --esp-page-background - The background color of the page. Fills
 * both the surface and the canvas gutters; the canvas tokens paint over it
 * in the gutters only. Defaults to `var(--esp-color-background)`.
 * @cssprop --esp-page-main-min-width - Minimum width of the main content well
 * while preview or in-grid help competes for space. Defaults to `30rem`.
 * @cssprop --esp-page-main-max-width - Maximum width of the main content well.
 * Defaults from `kind`: `1536px` (wide), `768px` (narrow), or unbounded (full).
 * An explicit value overrides every kind default, including `full` —
 * except `site`, whose main region is always unbounded because sections
 * own their wells.
 * Surplus width beyond it becomes canvas gutters.
 * @cssprop --esp-page-well-max-width - The shared content-column width in
 * `kind="site"`: the header and footer alignment contract and every
 * `esp-section` well default to it. Defaults to `72rem`.
 * @cssprop --esp-page-background-image - The background image to
 * display behind page content. Defaults to `none`.
 * @cssprop --esp-page-background-image-opacity - The opacity of the
 * background image layer. Defaults to `1`.
 * @cssprop --esp-page-background-image-size - The size of the page background image: `auto`, `cover`,
 * `contain`, or one or two lengths. A theme sets it per scheme with `pageBackgroundImageSize`. Defaults to `auto`.
 * @cssprop --esp-page-background-image-blend-mode - How the page background image blends with the page color.
 * Theme-driven: a theme sets it per scheme with `pageBackgroundImageBlendMode`, and the theme also turns on the
 * page-color backing the image blends with. A raw `multiply` declaration without the theme field leaves that
 * backing transparent, so nothing blends with the page color. Blend one tileable grayscale texture over any
 * paper color. A blend darkens or lightens the paper, so for a fixed paper tone prepare a tinted transparent
 * image instead. Defaults to `normal`.
 * @cssprop --esp-page-canvas-background - The background color of the
 * canvas gutters (the outer regions revealed when the viewport exceeds
 * the cap). Defaults to `transparent`, so gutters match the page until
 * styled and narrow viewports are unaffected. A theme can set it per scheme.
 * @cssprop --esp-page-canvas-background-image - A background image for the
 * canvas gutters, mirroring the page background-image knob. Defaults to
 * `none`.
 * @cssprop --esp-page-canvas-background-image-opacity - The opacity of the
 * canvas gutter image layer. Defaults to `1`.
 * @cssprop --esp-page-canvas-background-attachment - Whether the canvas
 * gutter image scrolls with the page (`scroll`) or stays put against the
 * viewport (`fixed`). Defaults to `scroll`.
 * @cssprop --esp-page-surface-shadow - The box shadow drawn on the left
 * and right edges of the content surface. On by default; casts into the
 * gutters and is clipped away when the surface fills the viewport, so it
 * only shows above the cap. Set to `none` to remove it.
 * @cssprop --esp-page-sheet-max-width - Raw hook, not a theme property. In a `contained` `kind="site"` page,
 * sets the width of the sheet that holds the header, main and footer, centered on the canvas. Unset keeps the
 * full-width page. The radius and inset below do nothing without it, and below `50em` the sheet is full width.
 * @cssprop --esp-page-sheet-radius - Corner radius of the sheet, when `--esp-page-sheet-max-width` is set.
 * Defaults to `0`. A fixed header sits above the sheet and is not rounded.
 * @cssprop --esp-page-sheet-block-inset - Canvas space above and below the sheet, when
 * `--esp-page-sheet-max-width` is set. Defaults to `0`. Under a fixed header it adds to the header's reserved
 * offset. Set `--esp-page-surface-shadow` to lift the sheet, for example `var(--esp-shadow-2)`.
 * @cssprop --esp-page-surface-border - An optional border on the inline
 * edges of the surface, for themes preferring a hairline over a shadow.
 * Defaults to `none` (e.g. `1px solid var(--esp-color-border)`). Combine
 * with `--esp-page-surface-shadow: none` to switch the content frame
 * from a drop shadow to a hairline, or turn both off for no frame.
 * @cssprop --esp-page-footer-background - The paint behind the footer region. Defaults to the page background,
 * which covers the page image and canvas where footer content does not fill the region. Set `transparent` to
 * show the page image, canvas and decoration behind slotted footer content. A standard `esp-footer` still paints
 * its own surface.
 * @cssprop --esp-page-main-background - The background of the main
 * content well. Defaults to `transparent` (the well shows the page
 * background). Set it to give the content well its own card color, or
 * pair the transparent default with `--esp-page-surface-shadow: none`
 * for content that floats directly on the page with no frame.
 * @cssprop --esp-page-preview-background - Background of the persistent
 * preview surface. Defaults to the main background, then the page background.
 * @cssprop --esp-page-preview-border - Leading tear-off edge between main and
 * preview. Defaults to `1px dotted var(--esp-color-border)`.
 * @cssprop --esp-page-preview-shadow - Shadow cast from the preview's trailing
 * edge. Defaults to the page surface edge shadow. Set to `none` for a flat
 * additive surface.
 * @cssprop --esp-page-preview-min-width - Minimum preview width. Defaults to
 * `22.5rem` (360px, a reasonable mobile-device surface).
 * @cssprop --esp-page-preview-default-width - Initial automatic preview
 * target, clamped between the preview minimum and maximum. When unset, the
 * established preview-first flexible allocation remains in effect. A retained
 * pointer or keyboard resize preference supersedes this target.
 * @cssprop --esp-page-preview-max-width - Maximum preview width. Defaults to
 * `48rem`. Preview receives flexible trailing space before help grows, and
 * absorbs the width beyond a capped main up to this maximum.
 * @cssprop --esp-page-flyout-min-width - Minimum in-grid help width. Defaults
 * to `20rem`.
 * @cssprop --esp-page-flyout-default-width - Initial automatic in-grid help
 * target, clamped between the help minimum and maximum. When unset, the
 * established flexible allocation remains in effect. A retained pointer or
 * keyboard resize preference supersedes this target.
 * @cssprop --esp-page-flyout-max-width - Maximum help width and overlay drawer
 * cap before the `85vw` viewport cap. Defaults to `30rem`.
 * @cssprop --esp-page-resize-step - Arrow-key resize step. Defaults to `1rem`.
 * @cssprop --esp-page-resize-large-step - Shift+Arrow resize step. Defaults to
 * `4rem`.
 * @cssprop --esp-page-resize-handle-hit-size - Transparent inline hit target
 * centered on each dotted seam. Defaults to `2.75rem`.
 * @cssprop --esp-page-resize-focus-outline - Keyboard-focus line drawn along
 * the focused seam, spanning the visible dotted edge up to one viewport
 * height. Defaults to `2px dashed var(--esp-color-link)`.
 * @cssprop --esp-page-resize-focus-shadow - Glow cast by the focused seam
 * line, in the line's color. Defaults to `0 0 0.75rem var(--esp-color-link)`.
 * @cssprop --esp-page-fixed-header-offset - Fixed reservation override; also the default visible clearance override. With active header geometry, defaults to the measured expanded header size; legacy headers use `var(--esp-header-height)`.
 * @cssprop --esp-page-visible-header-offset - Independent visible clearance override for menus and sidebars. Defaults to the fixed offset override, then the live measured header size.
 * @cssprop --esp-page-header-expanded-size - Read-only measured expanded header size exported for descendants. Independent of reservation overrides; unavailable for legacy headers.
 * @cssprop --esp-page-sticky-header-top - Top inset for sticky headers.
 * Defaults to `0`.
 * @cssprop --esp-page-header-z-index - Z-index for fixed/sticky header
 * regions. Defaults to `20`.
 *
 * @csspart canvas - The two canvas gutter regions flanking the surface.
 * @csspart surface - The surface backdrop carrying the edge shadow/border.
 * @csspart decoration - The decoration layer that holds the `decoration` slot.
 * @csspart preview - The persistent preview complementary landmark.
 * @csspart preview-content - The sticky wrapper around preview content.
 * @csspart main-preview-resize-handle - Separator between main and preview.
 * Announces main's width and includes preview's changing width in its value
 * text when main is capped.
 * @csspart preview-flyout-resize-handle - Separator between preview and
 * in-grid flyout/help while preview is visible. Announces help's width.
 * @csspart main-flyout-resize-handle - The same physical seam while preview
 * is hidden or closed: it then sits between main and in-grid help, sizes
 * help directly against main, and reports `separator: "main-flyout"`.
 * @csspart preview-end-resize-handle - The exposed trailing edge of preview
 * while preview is the last in-grid auxiliary pane.
 * @csspart flyout-end-resize-handle - The exposed trailing edge of in-grid
 * flyout/help while help is the last auxiliary pane.
 *
 * ```html
 * <style>
 * esp-page.with-background {
 *   --esp-page-background-image: url(/assets/espalier-paper-texture.png);
 *   --esp-page-background-image-opacity: .5;
 * }
 * </style>
 * <esp-page class="docs with-background">
 *   <div slot="header" style="background-color: red;">header</div>
 *   <div slot="sidebar" style="background-color: green;">sidebar</div>
 *   <div slot="right" style="background-color: purple;">right</div>
 *   <esp-footer slot="footer" brand-text="Espalier"></esp-footer>
 *   <div style="overflow: hidden;">
 *     <h2>With background image</h2>
 *   </div>
 * </esp-page>
 * ```
 *
 * Use `align` to place the surface within the page once it hits its cap,
 * and the canvas tokens to style the gutters. A low `--esp-page-main-max-width`
 * is set here only so the gutters are visible inside the narrow demo
 * frame; the surface edge shadow is on by default.
 *
 * ```html
 * <style>
 * esp-page.align-demo {
 *   --esp-page-main-max-width: 520px;
 *   --esp-page-canvas-background: var(--esp-color-layer-1);
 * }
 * </style>
 * <esp-page class="docs align-demo" align="center">
 *   <div slot="header" style="background-color: red;">header</div>
 *   <div slot="sidebar" style="background-color: green;">sidebar</div>
 *   <div slot="right" style="background-color: purple;">right</div>
 *   <esp-footer slot="footer" brand-text="Espalier"></esp-footer>
 *   <div style="background-color: black; overflow: hidden;">
 *     content
 *   </div>
 * </esp-page>
 * ```
 *
 * @docPageTitle Page
 * @docUrl /components/page
 * @menuGroup Structure
 * @menuOrder 2
 * @menuLabel Page
 * @menuIcon layout
 *
 *
 * @example Resizable preview
 * ```html
 * <style>
 * .page-preview-resize-demo {
 *   --esp-page-main-min-width: 100px;
 *   --esp-page-main-max-width: 100vw;
 *   --esp-page-preview-min-width: 100px;
 *   --esp-page-preview-max-width: 100vw;
 * }
 *
 * .page-preview-resize-demo > main,
 * .page-preview-resize-demo > [slot="preview"] {
 *   box-sizing: border-box;
 *   padding: var(--esp-size-padding-page);
 * }
 * </style>
 *
 * <esp-page
 *   class="page-preview-resize-demo"
 *   preview-open
 *   preview-label="Article preview"
 *   workspace-resizable
 * >
 *   <main>
 *     <h2>Article editor</h2>
 *     <p>
 *       Preview starts at its minimum width. Drag the dotted seam left to
 *       enlarge it, then resize in either direction. You can also focus the
 *       seam and use Left/Right Arrow.
 *     </p>
 *   </main>
 *   <article slot="preview">
 *     <h2>Article preview</h2>
 *     <p>The selected width stays with this mounted page and adapts when its container changes.</p>
 *   </article>
 * </esp-page>
 * ```
 *
 * @example Main, preview, and contextual help
 * ```html
 * <style>
 * .page-workspace-demo {
 *   --esp-page-main-min-width: 100px;
 *   --esp-page-main-max-width: 100vw;
 *   --esp-page-preview-min-width: 100px;
 *   --esp-page-preview-max-width: 100vw;
 *   --esp-page-flyout-min-width: 100px;
 *   --esp-page-flyout-max-width: 100vw;
 * }
 *
 * .page-workspace-demo > main,
 * .page-workspace-demo > [slot="preview"] {
 *   box-sizing: border-box;
 *   padding: var(--esp-size-padding-page);
 * }
 *
 * .page-workspace-demo > main {
 *   min-block-size: 120vh;
 * }
 * </style>
 *
 * <esp-page
 *   id="page-workspace-demo"
 *   class="page-workspace-demo"
 *   preview-open
 *   preview-label="Rendered page preview"
 *   workspace-resizable
 * >
 *   <main>
 *     <h2>Page details</h2>
 *     <esp-form-item label="Site title">
 *       <esp-input id="page-workspace-title" name="title" value="Field notes"></esp-input>
 *     </esp-form-item>
 *     <p>
 *       Help is anchored to the title field in this main editor. Its caret and
 *       dotted connector cross the persistent preview without blocking it.
 *       The dotted internal seams and any exposed trailing pane edge are resize
 *       handles while their panes are in-grid.
 *     </p>
 *     <esp-button id="page-workspace-preview-toggle" label="Toggle preview"></esp-button>
 *     <esp-button id="page-workspace-help-toggle" label="Toggle title help"></esp-button>
 *   </main>
 *
 *   <article slot="preview">
 *     <h2>Field notes</h2>
 *     <p>This preview is a full-viewport secondary surface with its own scroller.</p>
 *   </article>
 *
 *   <esp-flyout
 *     id="page-workspace-help"
 *     slot="flyout"
 *     heading="Site title help"
 *     standalone
 *   >
 *     <p>Use a short, recognizable title. It appears in navigation and browser tabs.</p>
 *   </esp-flyout>
 * </esp-page>
 *
 * <script>
 * const page = findById("page-workspace-demo");
 * const title = findById("page-workspace-title");
 * const help = findById("page-workspace-help");
 * help.anchor = title;
 *
 * const syncMainWidth = () => {
 *   page.kind = page.previewOpen || help.open ? "wide" : "full";
 * };
 *
 * findById("page-workspace-preview-toggle").addEventListener("esp-clicked", () => {
 *   page.togglePreview();
 *   syncMainWidth();
 * });
 * findById("page-workspace-help-toggle").addEventListener("esp-clicked", () => {
 *   help.anchor = title;
 *   help.toggle();
 *   syncMainWidth();
 * });
 * help.addEventListener("esp-flyout-opened", syncMainWidth);
 * help.addEventListener("esp-flyout-closed", syncMainWidth);
 * syncMainWidth();
 * </script>
 * ```
 */
export declare class EspalierPage extends EspalierElementBase {
    /**
     * Wait for the current direct header's initial geometry and visible clearance.
     * Reconciles append/replacement synchronously, including before first render.
     * Each target generation keeps one promise; removal/disconnect safely resolves
     * pending callers. This does not wait for logo network completion.
     */
    whenHeaderGeometryReady(): Promise<void>;
    constructor();
    connectedCallback(): void;
    disconnectedCallback(): void;
    /**
     * The layout mode of the page.
     *
     * - `wide` (default) — constrains the main content well to 1536px.
     *   Optimized for high-density dashboards and complex data grids.
     * - `narrow` — constrains the main content well to 768px and applies
     *   a `max-inline-size: var(--esp-measure, 66ch)` reading measure.
     *   Optimized for long-form reading content.
     * - `full` — no max-width constraint unless
     *   `--esp-page-main-max-width` is explicitly configured. Optimized for
     *   immersive canvases like maps or design tools and finite authoring
     *   workspaces that opt back into a cap.
     * - `site` — the marketing-page shell (ESP0174): the main region
     *   always spans the full viewport width with no gutters, so slotted
     *   `esp-section` bands run edge to edge and center their own wells.
     *   The header and footer alignment contract is published from
     *   `--esp-page-well-max-width` instead of a main cap, so bar
     *   content, section wells, and footer content share one column.
     *   The sidebar/right rail slots are unsupported in this kind (a
     *   rail would offset the sections while the chrome keeps centering
     *   on the viewport, splitting the shared column) — a populated rail
     *   warns once.
     */
    kind: "wide" | "narrow" | "full" | "site";
    /**
     * Horizontal alignment of the content **surface** (left aside + main
     * well + right aside) within the page once the viewport is wider than
     * the content cap. The surplus width becomes styleable **canvas**
     * gutters on the outer edges, weighted by this attribute.
     *
     * - `start` (default) — the surface hugs the leading edge; all spare
     *   width collects in the trailing gutter. This reproduces today's
     *   layout.
     * - `center` — spare width is split evenly into both gutters, centering
     *   the surface.
     * - `end` — the surface hugs the trailing edge; spare width collects in
     *   the leading gutter.
     *
     * Has no effect when an unconfigured `kind="full"` or `kind="site"`
     * leaves main unbounded, or on viewports narrower than the complete
     * visible workspace cap.
     */
    align: "start" | "center" | "end";
    /**
     * When set, the header and footer sit **on** the content surface —
     * the same width as the left aside + main well + right aside — instead
     * of spanning the full viewport. Combined with a styled canvas this
     * frames the whole page as one contained band floating on the canvas,
     * with a single continuous surface edge shadow running from the header
     * through the content to the footer.
     *
     * Below the cap there are no gutters, so a contained page renders
     * identically to the default full-bleed chrome. Designed for
     * `header-position="normal"` or `"sticky"`; a fixed header cannot be
     * banded to the surface.
     *
     * On `kind="site"` it also carries the page sheet: the three
     * `--esp-page-sheet-*` hooks take effect only together with this
     * attribute. A fixed header stays full width above the sheet.
     */
    contained: boolean;
    /**
     * Header positioning behavior for the `header` slot.
     *
     * - `normal` lets the header scroll with content.
     * - `sticky` keeps the header stuck to the top after it reaches it.
     * - `fixed` pins the header to the viewport and offsets page content.
     */
    headerPosition: HeaderPosition;
    /**
     * Whether the persistent preview is logically open. The page may keep the
     * preview hidden while space is unavailable; `preview-visible` reflects its
     * actual presentation and the preview restores automatically when room returns.
     */
    previewOpen: boolean;
    /**
     * Accessible name for the sidebar's complementary landmark. The aside is
     * exposed as a landmark only while the `sidebar` slot has content; keep
     * the name distinct from `right-label` so the two can be told apart.
     */
    sidebarLabel: string;
    /**
     * Accessible name for the right aside's complementary landmark. The aside
     * is exposed as a landmark only while the `right` slot has content; keep
     * the name distinct from `sidebar-label` so the two can be told apart.
     */
    rightLabel: string;
    /** Accessible name for the preview's complementary landmark. */
    previewLabel: string;
    /**
     * Allow a directly slotted, safely linked vertical menu/header pair to
     * collapse to its burger/drawer presentation when preview needs more room.
     */
    previewCollapseSidebar: boolean;
    /**
     * Expose accessible pointer and keyboard separators for the visible
     * Main → Preview → Flyout/Help workspace seams and for the trailing edge of
     * the last auxiliary pane when outer canvas is available. Preferred sizes
     * remain on this mounted instance and are continuously re-clamped by page
     * allocation.
     */
    workspaceResizable: boolean;
    /**
     * Whether preview content is currently rendered. Managed by the page's
     * space negotiation; consumers should treat this reflected property as read-only.
     */
    previewVisible: boolean;
    /**
     * Whether preview is currently reserving width and allowing the main well
     * to shrink toward `--esp-page-main-min-width`. Managed by the page.
     */
    previewReclaiming: boolean;
    /** Request the persistent preview without moving focus. */
    showPreview(): void;
    /** Close the persistent preview without moving focus. */
    closePreview(): void;
    /** Toggle the persistent preview without moving focus. */
    togglePreview(): void;
    /**
     * Inject an element into a div with the highest z-index so dialogs are
     * rendered on top of everything else.
     *
     * @param dialog The EspalierDialog to show.
     */
    AddDialog(dialog: EspalierDialog | DocumentFragment | HTMLElement): void;
    protected firstUpdated(changedProperties: PropertyValues): void;
    protected getUpdateComplete(): Promise<boolean>;
    protected updated(changedProperties: PropertyValues): void;
    protected render(): import("lit-html").TemplateResult<1>;
    static styles: import("lit").CSSResult[];
}
declare global {
    interface HTMLElementTagNameMap {
        "esp-page": EspalierPage;
    }
}
export {};
