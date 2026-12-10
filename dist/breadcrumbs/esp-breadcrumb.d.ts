import { LitElement } from "lit";
/**
 * Represents a single breadcrumb to use in
 * [esp-breadcrumbs](/components/breadcrumbs/) to show breadcrumb
 * navigation.
 *
 * A crumb with a `url` renders as a link. A crumb without one is the current
 * page: it renders as italic text marked `aria-current="page"` and wraps onto
 * further lines when it is longer than the trail.
 *
 * To give readers that run no JavaScript a real link, write a plain
 * `<a slot="link">` inside a linked crumb, with the same `href` and label text:
 *
 * ```html
 * <esp-breadcrumbs>
 *   <esp-breadcrumb label="Code" url="/code">
 *     <a slot="link" href="/code">Code</a>
 *   </esp-breadcrumb>
 *   <esp-breadcrumb label="This page"></esp-breadcrumb>
 * </esp-breadcrumbs>
 * ```
 *
 * @slot link - Optional plain `<a href>` copy of the crumb's link for HTML-only
 * readers such as crawlers, link previews and readers without JavaScript. The
 * crumb has no `<slot>` for it, so once the crumb upgrades the copy is never
 * rendered, takes no focus and is hidden from assistive technology; the crumb
 * renders only from `label` and `url`, so keep the copy equal to them. Until
 * the crumb upgrades, the copy is an ordinary visible child. A page that shows
 * content before components load and wants no flash can hide it, at the cost of
 * those readers:
 * `:not(:defined) > [slot="link"], :not(:defined) > [slot="brand-link"] { display: none; }`.
 *
 * A fill, border color or border width frames each crumb, link and current page alike, and adds default
 * inline padding. The separators stay outside the frame.
 *
 * @cssprop --esp-breadcrumb-color - The text color of the breadcrumb link. Defaults to
 * `var(--esp-color-link)`, so a trail reads as navigation in the same ink as the links in
 * the surrounding content.
 * @cssprop --esp-breadcrumb-background - Resting fill of every crumb, which also fits the link and current-page inks. Unset draws none.
 * @cssprop --esp-breadcrumb-border-color - Border color of every crumb. With only a width set, it is `var(--esp-color-border)`.
 * @cssprop --esp-breadcrumb-border-width - Crumb border width, from `0` to `0.25rem`. With only a color set, it is `0.0625rem`.
 * @cssprop --esp-breadcrumb-shape - Crumb shape: `pill`, `theme` or `square`. Sets `--esp-breadcrumb-border-radius`.
 * @cssprop --esp-breadcrumb-border-radius - Crumb corner radius, from `--esp-breadcrumb-shape`. Defaults to `0`.
 * @cssprop --esp-breadcrumb-padding-block - Block padding for linked and current-page crumbs. Defaults to `0`.
 * @cssprop --esp-breadcrumb-padding-inline - Inline padding for linked and current-page crumbs. Defaults to
 * `var(--esp-size-tiny)` for framed crumbs and `0` for unframed crumbs.
 * @cssprop --esp-breadcrumb-compact-padding-block - Block padding at 50em and narrower. Inherits normal padding when unset, or `0` with compact `unframed`.
 * @cssprop --esp-breadcrumb-compact-padding-inline - Inline padding at 50em and narrower. Inherits normal padding when unset, or `0` with compact `unframed`.
 * @cssprop --esp-breadcrumb-compact-shape - Use `pill`, `theme`, `square` or `unframed` at 50em and narrower. Set it in theme component properties. `unframed` removes the resting fill and border. Unset keeps the normal shape.
 * @cssprop --esp-breadcrumb-hover-color - The text color on hover. Defaults to
 * `var(--esp-color-link-hover)`.
 * @cssprop --esp-breadcrumb-hover-background - The background behind a hovered link.
 * Defaults to `var(--esp-color-link-hover-bg)`.
 * @cssprop --esp-breadcrumb-current-color - The text color of the current-page crumb, which
 * is not a link. Defaults to `var(--esp-breadcrumb-color, var(--esp-color-headings))`, keeping
 * the current page distinct from the links beside it.
 * @cssprop --esp-breadcrumb-separator-color - The color of the separator icons. Defaults to
 * `color-mix(in oklch, var(--esp-breadcrumb-color, var(--esp-color-link)) 70%, transparent)`.
 * Set it on `esp-breadcrumbs` to recolor a whole trail or on one `esp-breadcrumb`
 * to recolor a single icon.
 * @cssprop --esp-breadcrumb-separator-size - Width and height of a separator icon.
 * Defaults to `var(--esp-size-normal-to-medium)`. The settable range is 0.5rem to 2rem.
 * @cssprop --esp-breadcrumb-separator-stroke-width - Built-in line mark weight, from 0.5 to 6 in SVG units. Defaults to `2`.
 * @docPageTitle Breadcrumb
 * @docUrl /components/breadcrumbs/breadcrumb
 * @menuGroup Navigation
 */
export declare class EspalierBreadcrumb extends LitElement {
    /** The label to display in the breadcrumb
     * @type {string}
     **/
    label: string;
    /** The url the breadcrumb points to
     * @type {string}
     **/
    url: string;
    /**
     * The effective SVG separator. Write SVG markup here to override the trail's choice.
     * @default ""
     */
    get separator(): string;
    set separator(value: string);
    /**
     * Marks this crumb as the end of the trail. The parent
     * `esp-breadcrumbs` sets it alongside the end separator. A crumb
     * with a `url` stays clickable wherever it sits.
     * @type {boolean}
     */
    isLastElement: boolean;
    protected render(): import("lit-html").TemplateResult<1>;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "esp-breadcrumb": EspalierBreadcrumb;
    }
}
