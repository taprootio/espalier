import { EspalierElementBase } from "../shared/esp-element-base.js";
import { type EspalierIntentVariant } from "../shared/intent-values.js";
export type EspalierBadgeVariant = EspalierIntentVariant;
export type EspalierBadgeSize = "small" | "medium";
/**
 * A compact status chip for counts, labels, and semantic state.
 *
 * Badges truncate long labels with an ellipsis when their container
 * constrains them. Leave enough inline space for critical status text
 * that must remain fully visible.
 *
 * Put a badge inside an anchor and set `linked` for link styling. A
 * small chain mark identifies the link without relying on color. In the
 * light DOM under `esp-root`, add `data-esp-badge-link` to an anchor that
 * contains only the badge to put the interaction paint and focus ring on it.
 * The anchor owns navigation and keyboard focus.
 *
 * ```html
 * <a href="#badge" data-esp-badge-link><esp-badge linked>Soups</esp-badge></a>
 * ```
 *
 * ```html
 * <div style="display: flex; flex-wrap: wrap; gap: var(--esp-size-tiny);">
 *   <esp-badge>Draft</esp-badge>
 *   <esp-badge intent="success" icon="circle-dot">Published</esp-badge>
 *   <esp-badge intent="warning">Pending review</esp-badge>
 *   <esp-badge intent="danger" icon="circle-x">Banned</esp-badge>
 *   <esp-badge intent="info" size="medium" icon="info-i">12 updates</esp-badge>
 * </div>
 * ```
 *
 * @slot - Badge label text.
 * @slot icon - Optional custom icon. When provided, it overrides
 * the generated SVG from the `icon` attribute.
 *
 * @cssprop --esp-badge-background - Background of a neutral badge.
 * Defaults to `var(--esp-color-layer-2)`.
 * @cssprop --esp-badge-color - Text color of a neutral badge. Defaults to
 * `var(--esp-color-text)`. The theme fits it against the neutral badge
 * background at APCA Lc 75 when either property is set in the theme.
 * @cssprop --esp-badge-font-family - Badge font choice in theme
 * componentProperties. Accepts `body` or `heading`. Defaults to body.
 * @cssprop --esp-badge-size - Badge size in theme componentProperties.
 * Accepts `small` or `medium`. The theme can enlarge a default-size badge.
 * A badge with `size="medium"` always uses medium sizing.
 * @cssprop --esp-badge-link-background - Resting fill of a linked badge.
 * Defaults to `var(--esp-color-background)`.
 * @cssprop --esp-badge-link-border-color - Resting border of a linked badge.
 * Defaults to `var(--esp-color-link)`.
 * @cssprop --esp-badge-link-color - Resting ink of a linked badge.
 * Defaults to `var(--esp-color-link)`. The theme fits this ink against
 * the resting fill at APCA Lc 75 when either property is set.
 * @cssprop --esp-badge-link-hover-background - Hover fill of a linked badge.
 * Defaults to `var(--esp-color-link-hover-bg)`.
 * @cssprop --esp-badge-link-hover-border-color - Hover border of a linked badge.
 * Defaults to `var(--esp-color-link-hover)`.
 * @cssprop --esp-badge-link-hover-color - Hover ink of a linked badge.
 * Defaults to `var(--esp-color-link-hover)`. The theme fits this ink
 * against the hover fill at APCA Lc 75 when either property is set.
 * @cssprop --esp-badge-link-focus-background - Focus fill of a linked badge.
 * Defaults to `var(--esp-color-link-hover-bg)`.
 * @cssprop --esp-badge-link-focus-border-color - Focus border of a linked badge.
 * Defaults to `var(--esp-color-link-hover)`.
 * @cssprop --esp-badge-link-focus-color - Keyboard focus ink of a linked badge
 * inside the light DOM of `esp-root`.
 * Defaults to `var(--esp-color-link-hover)`.
 * The theme fits this ink against the focus fill at APCA Lc 75 when either
 * property is set.
 * @cssprop --esp-badge-link-focus-ring-color - Color of the outer keyboard
 * focus ring on a badge inside a light-DOM anchor marked `data-esp-badge-link`.
 * Defaults to `var(--esp-color-link)`. Choose a color with at least 3:1
 * contrast against the surface surrounding the badge.
 * @cssprop --esp-badge-border-color - Border color of a neutral badge.
 * Defaults to `var(--esp-color-border)`.
 * @cssprop --esp-badge-border-radius - Border radius of the badge
 * shell. Defaults to `999px`.
 * @cssprop --esp-badge-shape - Shape of the badge shell in a theme's
 * `componentProperties`: `pill` (`999px`), `theme` (the theme's border radius,
 * `--esp-size-border-radius`) or `square` (`0`). It sets
 * `--esp-badge-border-radius`. Defaults to `pill`.
 *
 * @docPageTitle Badge
 * @docUrl /components/badge
 * @menuGroup Data Display
 * @menuLabel Badge
 * @menuIcon tags
 */
export declare class EspalierBadge extends EspalierElementBase {
    protected intentEmitsTokens: boolean;
    /**
     * Semantic visual treatment for the badge. Supported values are
     * `neutral`, `success`, `warning`, `danger`, and `info`.
     */
    /** Optional icon name from the Espalier SVG sprite. */
    icon: string;
    /**
     * Badge size.
     */
    get size(): EspalierBadgeSize;
    set size(value: EspalierBadgeSize | string | null);
    /** Use the linked color set in place of the neutral and intent colors inside a native anchor. */
    linked: boolean;
    protected render(): import("lit-html").TemplateResult<1>;
    static styles: import("lit").CSSResult[];
}
declare global {
    interface HTMLElementTagNameMap {
        "esp-badge": EspalierBadge;
    }
}
