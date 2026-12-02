import { EspalierElementBase } from "../shared/esp-element-base.js";
/**
 * Groups related content in a themed container. Style its `box` CSS part
 * to create cards, forms, or other grouped regions.
 *
 * A field fills one layer above the surface it sits on.
 * Use `surface-layer="1|2|3|4"` to select the default painted layer.
 * Add `transparent` to keep the box's layout and elevation while its
 * contents follow the surrounding surface.
 *
 * ```html
 * <esp-box>
 *   <h2>Box things</h2>
 *   <p>Things grouped visually.</p>
 * </esp-box>
 * ```
 *
 * **What esp-box is not:** a full-bleed page band. The box is a *card* —
 * it paints its own raised surface (`--esp-color-layer-1`), carries
 * padding, and fills its container's height. A band is
 * [`esp-section`](/components/section): it paints the local canvas edge
 * to edge with a centered well and hosts a theme zone (`context="…"`)
 * with nothing to neutralize. Keep boxes for what they are for — cards,
 * panels, and form surfaces — and replace any pre-3.2 "neutralized box"
 * band with a bare section.
 *
 * Select a raised form surface with `surface-layer`; fields follow it automatically.
 *
 * ```html
 * <esp-box surface-layer="2">
 *   <esp-input placeholder="Search"></esp-input>
 *   <esp-input readonly value="A read-only value"></esp-input>
 * </esp-box>
 * ```
 *
 * @customElement esp-box
 * @slot - The default slot holds elements to display in the box.
 *
 * ```html
 * <esp-box>
 *   <h2>Slotted Content</h2>
 *   <p>Goes in the box</p>
 * </esp-box>
 * ```
 *
 * @cssprop --esp-color-box-background - The background color of a painted box. Transparent boxes leave the surrounding surface visible.
 * @cssprop --esp-box-background - A background image or gradient for painted boxes.
 * @cssprop --esp-box-background-opacity - The opacity of a painted box's background layer. Defaults to `--esp-box-background-image-opacity`, then `1`.
 * @cssprop --esp-box-background-image - The theme's image for a painted box when `--esp-box-background` is unset. Defaults to `none`.
 * @cssprop --esp-box-background-image-opacity - The theme's opacity for that painted background image. Defaults to `1`.
 * @cssprop --esp-size-box-padding - The padding inside the box.
 * @cssprop --esp-box-shadow - The box's drop shadow: `none`, `1`, `2` or `3` as a theme elevation step. Defaults to `1`.
 *
 * ```html
 * <style>
 *   esp-root[scheme="light"] {
 *     esp-box.box-with-bg {
 *       --esp-box-background: url(/assets/espalier-paper-texture.png) repeat;
 *       --esp-box-background-opacity: .5;
 *     }
 *   }
 *   esp-root[scheme="dark"] {
 *     esp-box.box-with-bg {
 *       --esp-box-background: url(/assets/espalier-geometric-texture.png) repeat;
 *       --esp-box-background-opacity: .5;
 *     }
 *   }
 * </style>
 * <esp-box class="box-with-bg">
 *   <h2>Box with background image</h2>
 *   <p>I have a different generated background texture in dark mode than light mode.</p>
 * </esp-box>
 * ```
 *
 * @csspart box - The box element. The default style is a padded element
 * displayed as a box. Style the CSS part to create cards, forms, and
 * other UI elements. Here is a card style:
 *
 * ```html
 * <style>
 *   esp-box.card-box::part(box) {
 *     display: grid;
 *     grid-template-rows: min-content min-content;
 *     gap: var(--esp-size-padding);
 *     padding: 0;
 *   }
 *   esp-box.card-box header {
 *     background: oklch(from var(--esp-color-complementary) var(--esp-l-text) c h);
 *     color: oklch(from var(--esp-color-complementary) var(--esp-l-surface) c h);
 *     font-size: var(--esp-size-big-to-large);
 *     padding: var(--esp-size-padding);
 *     line-height: 1.1;
 *     font-family: var(--esp-font-headings, var(--esp-font-body, system-ui, sans-serif));
 *   }
 *   esp-box.card-box div {
 *     padding: var(--esp-size-padding);
 *   }
 * </style>
 * <esp-box class="card-box">
 *   <header>Box as a card</header>
 *   <div>
 *     <p>Card content.</p>
 *   </div>
 * </esp-box>
 * ```
 *
 * @docPageTitle Box
 * @docUrl /components/box
 * @menuGroup Structure
 * @menuOrder 3
 * @menuLabel Box
 * @menuIcon box
 */
export declare class EspalierBox extends EspalierElementBase {
    /**
     * Whether the box should take up the full screen. Useful when
     * displaying a dialog in full-screen mode.
     *
     * ```html
     * <esp-box>
     *   <h2>Box things</h2>
     *   <esp-box>
     *     <h2>Box in box</h2>
     *     <esp-button label="Toggle full screen"></esp-button>
     *   </esp-box>
     * </esp-box>
     * <script>
     *   let fullScreen = false;
     *   const theBox = findByTagName("esp-box")[0];
     *   const theButton = findByTagName("esp-button")[0];
     *   theButton.addEventListener("esp-clicked", () => {
     *     fullScreen = !fullScreen;
     *
     *     if(fullScreen) {
     *       theBox.setAttribute("full-screen", true);
     *     } else {
     *       theBox.removeAttribute("full-screen");
     *     }
     *   });
     * </script>
     * ```
     *
     * A full-screen box fills the viewport. Inside a
     * [bounded dialog](/components/dialog) it fills exactly the dialog's
     * rectangle instead: it takes its position and size from the same
     * `--esp-dialog-inset-*` custom properties, set on the `esp-dialog` or any
     * ancestor of the box.
     *
     * ```html
     * <style>
     *   esp-dialog.bounded-box {
     *     --esp-dialog-inset-block-start: 6rem;
     *     --esp-dialog-inset-inline-start: 3rem;
     *     --esp-dialog-inset-inline-end: 3rem;
     *     --esp-dialog-inset-block-end: 2rem;
     *   }
     * </style>
     * <esp-dialog class="bounded-box" full-screen>
     *   <esp-box full-screen>
     *     <h2>Box in a bounded dialog</h2>
     *     <p>This box fills the rectangle the dialog is bounded to.</p>
     *     <esp-button intent="danger" label="Close"></esp-button>
     *   </esp-box>
     * </esp-dialog>
     * <esp-button label="Show Dialog"></esp-button>
     * <script>
     *   const theDialog = findByTagName("esp-dialog")[0];
     *   const buttons = findByTagName("esp-button");
     *   buttons[0].addEventListener("esp-clicked", () => {
     *     theDialog.toggleOpen();
     *   });
     *   buttons[1].addEventListener("esp-clicked", () => {
     *     theDialog.toggleOpen();
     *   });
     * </script>
     * ```
     *
     * @type {boolean}
     */
    fullScreen: boolean;
    /**
     * Remove the box's background color and image while keeping its padding,
     * elevation and full-screen behavior. Controls inside use the ancestor's
     * surface depth even when this box declares a `surface-layer`.
     */
    transparent: boolean;
    protected render(): import("lit-html").TemplateResult<1>;
    static styles: import("lit").CSSResult[];
}
declare global {
    interface HTMLElementTagNameMap {
        "esp-box": EspalierBox;
    }
}
