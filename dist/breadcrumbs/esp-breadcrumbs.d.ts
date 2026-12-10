import { type PropertyValues } from "lit";
import { EspalierElementBase } from "../shared/esp-element-base.js";
import { type BreadcrumbSeparatorStyle, type BreadcrumbTrailEnd } from "./breadcrumb-separators.js";
export * from "./esp-breadcrumb.js";
/**
 * Displays breadcrumb navigation. By default, a filled right arrow separates
 * crumbs and a filled down arrow follows the final crumb.
 * [esp-breadcrumb](/components/breadcrumbs/breadcrumb) instances
 * should be placed in the default slot to build out the navigation.
 *
 * ```html
 * <esp-breadcrumbs>
 *   <esp-breadcrumb label="One" url="#"></esp-breadcrumb>
 *   <esp-breadcrumb label="Two" url="#"></esp-breadcrumb>
 *   <esp-breadcrumb label="Three" url="#"></esp-breadcrumb>
 * </esp-breadcrumbs>
 * ```
 *
 * The trail is a `nav` landmark named `Breadcrumb`; set `aria-label` to
 * rename it. A trail wider than its container wraps between crumbs, so do not
 * wrap `esp-breadcrumbs` in a `nav` of your own.
 *
 * Every crumb with a `url` is a link, including the last one — a trail
 * may end at the deepest folder rather than at the current page. Leave
 * `url` off a crumb to render it as the italic current-page label, which
 * wraps onto further lines when it is longer than the trail:
 *
 * ```html
 * <esp-breadcrumbs>
 *   <esp-breadcrumb label="Code" url="/code"></esp-breadcrumb>
 *   <esp-breadcrumb label="This page"></esp-breadcrumb>
 * </esp-breadcrumbs>
 * ```
 *
 * To give readers that run no JavaScript real links, write a plain
 * `<a slot="link">` inside each linked crumb, with the same `href` and label
 * text. The copy is never rendered once the crumb upgrades:
 *
 * ```html
 * <esp-breadcrumbs>
 *   <esp-breadcrumb label="Code" url="/code">
 *     <a slot="link" href="/code">Code</a>
 *   </esp-breadcrumb>
 *   <esp-breadcrumb label="Guides" url="/code/guides">
 *     <a slot="link" href="/code/guides">Guides</a>
 *   </esp-breadcrumb>
 *   <esp-breadcrumb label="This page"></esp-breadcrumb>
 * </esp-breadcrumbs>
 * ```
 *
 * Set `separator-style` to `arrow-filled`, `chevron`, `line-arrow`, `slash`,
 * or `none`. Set `trail-end` independently to `arrow-down-filled`, `same`
 * (use the between-crumb choice), or `none`. An unrecognized value uses the
 * default for that setting. The `separator` attribute on an individual crumb
 * overrides both settings for that crumb:
 *
 * ```html
 * <esp-breadcrumbs>
 *   <esp-breadcrumb label="One" url="#"
 *     separator="<svg><use href='/assets/icons.svg#rocket' /></svg>">
 *   </esp-breadcrumb>
 *   <esp-breadcrumb label="Two" url="#"
 *     separator="<svg><use href='/assets/icons.svg#rocket' /></svg>">
 *   </esp-breadcrumb>
 *   <esp-breadcrumb label="Three" url="#"
 *     separator="<svg><use href='/assets/icons.svg#flower' /></svg>">
 *   </esp-breadcrumb>
 * </esp-breadcrumbs>
 * ```
 *
 * @customElement esp-breadcrumbs
 * @slot - `<esp-breadcrumb>` items to display.
 * @csspart nav - The breadcrumb trail container.
 * @cssprop --esp-breadcrumb-gap - Space between crumbs and between each crumb label and its separator.
 * Defaults to `var(--esp-size-tiny-to-small)`.
 * @cssprop --esp-breadcrumb-compact-gap - Space between crumbs and their separators at 50em and narrower. Unset keeps the normal gap.
 * @cssprop --esp-breadcrumb-separator-color - The color of the separator icons. Defaults to
 * `color-mix(in oklch, var(--esp-breadcrumb-color, var(--esp-color-link)) 70%, transparent)`.
 * Set it on `esp-breadcrumbs` to recolor a whole trail or on one `esp-breadcrumb`
 * to recolor a single icon.
 *
 * ```html
 * <style>
 * esp-breadcrumbs#custom-crumb {
 *   --esp-breadcrumb-separator-color: red;
 * }
 * </style>
 * <esp-breadcrumbs id="custom-crumb">
 *   <esp-breadcrumb label="One" url="#"
 *     separator="<svg><use href='/assets/icons.svg#rocket' /></svg>">
 *   </esp-breadcrumb>
 *   <esp-breadcrumb label="Two" url="#"
 *     separator="<svg><use href='/assets/icons.svg#rocket' /></svg>">
 *   </esp-breadcrumb>
 *   <esp-breadcrumb label="Three" url="#"
 *     separator="<svg><use href='/assets/icons.svg#flower' /></svg>">
 *   </esp-breadcrumb>
 * </esp-breadcrumbs>
 * ```
 *
 * @docPageTitle Breadcrumbs
 * @docUrl /components/breadcrumbs
 * @menuGroup Navigation
 * @menuLabel Breadcrumbs
 * @menuIcon directions
 */
export declare class EspalierBreadcrumbs extends EspalierElementBase {
    /**
     * Accessible name of the breadcrumb navigation landmark. Defaults to
     * `Breadcrumb`; set it to translate the name for a non-English site.
     * Removing the attribute returns the name to `Breadcrumb`.
     */
    ariaLabel: string | null;
    /** Separator between crumbs. Defaults to `arrow-filled`. */
    separatorStyle: BreadcrumbSeparatorStyle | null;
    /** Separator after the last crumb. Defaults to `arrow-down-filled`. */
    trailEnd: BreadcrumbTrailEnd | null;
    protected updated(changedProperties: PropertyValues): void;
    protected render(): import("lit-html").TemplateResult<1>;
    static styles: import("lit").CSSResult[];
}
declare global {
    interface HTMLElementTagNameMap {
        "esp-breadcrumbs": EspalierBreadcrumbs;
    }
}
