import { EspalierElementBase } from "../shared/esp-element-base.js";
import { type EspalierIntentVariant } from "../shared/intent-values.js";
export type DestroyEspalierInfo = {
    toDestroy: EspalierInfo;
};
/**
 * Shows an informational or status message.
 *
 * The card's colors come from its intent unless a theme's `componentProperties` or raw CSS sets them.
 * A field fills one layer above the surface it sits on.
 *
 * ```html
 * <esp-info>
 *   Info defaults to intent="info" and its informational surface treatment.
 * </esp-info>
 * ```
 *
 * @slot - The default slot is for the text to display.
 * @slot icon-slot - Optional custom SVG icon. Slotted icons
 * override the generated SVG from the `icon` attribute.
 *
 * ```html
 * <esp-info icon="user-circle">
 *   Info defaults to intent="info" and its informational surface treatment.
 * </esp-info>
 * ```
 *
 * @cssprop --esp-info-background - Card fill; the message color is fitted to it. Unset, the intent sets it.
 * @cssprop --esp-info-color - Message color, fitted to the card fill. Unset, the intent sets it.
 * @cssprop --esp-info-border-color - Frame color and icon strip fill. Unset, the intent sets it.
 * @cssprop --esp-info-border-width - Frame width, from `0` to `0.25rem`. `double` shows two lines from `0.1875rem`.
 * @cssprop --esp-info-border-style - Frame style: `solid`, `dashed`, `dotted` or `double`.
 * @cssprop --esp-info-icon-color - Icon color on the strip, fitted to the border color. Unset keeps the intent's.
 * @cssprop --esp-info-color-border - The border color of the
 * info box. Raw CSS; it wins over `--esp-info-border-color`.
 * @cssprop --esp-info-color-background - The background color
 * of the info box. Raw CSS; it wins over `--esp-info-background`.
 * @cssprop --esp-info-color-text - The text color of the info
 * box. Raw CSS; it wins over `--esp-info-color`.
 *
 * ```html
 * <style>
 * esp-info.ugly-info {
 *   --esp-info-color-border: red;
 *   --esp-info-color-background: yellow;
 *   --esp-info-color-text: maroon;
 * }
 * </style>
 * <esp-info class="ugly-info" icon="user-circle">
 *   That's some red and yellow!
 * </esp-info>
 * ```
 *
 * @event {CustomEvent<DestroyEspalierInfo>} esp-info-destroy - Fired when the user
 * clicks the destroy button.
 *
 * @docPageTitle Info
 * @docUrl /components/info
 * @menuGroup Feedback
 * @menuLabel Info
 * @menuIcon info
 *
 */
export declare class EspalierInfo extends EspalierElementBase {
    protected intentEmitsTokens: boolean;
    protected intentBacker: EspalierIntentVariant;
    /**
     * Optional icon name from the configured Espalier SVG sprite.
     * Slotted `icon-slot` content remains supported and overrides
     * this generated icon.
     */
    icon: string;
    /**
     * If an info box is destroyable, it has a button that will fire the
     * `esp-info-destroy` event when clicked.
     *
     * ```html
     * <esp-info destroyable>
     *   I am destroyable.
     * </esp-info>
     * ```
     * @type {boolean}
     */
    destroyable: boolean;
    protected render(): import("lit-html").TemplateResult<1>;
    static styles: import("lit").CSSResult[];
}
declare global {
    interface HTMLElementTagNameMap {
        "esp-info": EspalierInfo;
    }
}
