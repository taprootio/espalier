import { type TemplateResult } from "lit";
import { EspalierElementBase } from "../shared/esp-element-base.js";
export type ButtonIconPosition = "left" | "right";
/**
 * Triggers an action or links to another page.
 *
 * ```html
 * <esp-button label="Hello there!"></esp-button>
 * <script>
 *   const theButton = findByTagName("esp-button")[0];
 *   theButton.addEventListener("esp-clicked", () => {
 *     showToast({
 *       message: `You clicked the button!`,
 *       icon: "info-i",
 *       duration: 2
 *     });
 *   });
 * </script>
 * ```
 *
 * Choose an intent to express the action's status:
 *
 * ```html
 * <div style="display: flex; flex-wrap: wrap; gap: var(--esp-size-padding);">
 *   <esp-button label="Neutral" intent="neutral" collapsed></esp-button>
 *   <esp-button label="Success" intent="success" collapsed></esp-button>
 *   <esp-button label="Warning" intent="warning" collapsed></esp-button>
 *   <esp-button label="Danger" intent="danger" collapsed></esp-button>
 *   <esp-button label="Info" intent="info" collapsed></esp-button>
 * </div>
 * ```
 *
 * Use `icon-position="left"` for a leading icon. The default `"right"`
 * position keeps the icon trailing; both positions follow writing direction
 * and therefore mirror in RTL.
 *
 * ```html
 * <div style="display: flex; gap: var(--esp-size-padding);">
 *   <esp-button
 *     collapsed
 *     label="Save"
 *     icon="save"
 *     icon-position="left">
 *   </esp-button>
 *   <esp-button
 *     collapsed
 *     label="Next"
 *     icon="arrow-big-right"
 *     icon-position="right">
 *   </esp-button>
 * </div>
 * ```
 *
 * @customElement esp-button
 * @slot - Optional custom SVG or image icon. Slotted icons override the
 * generated SVG from the `icon` attribute.
 *
 * ```html
 * <esp-button label="Profile" icon="user-circle"></esp-button>
 * ```
 *
 * @event {CustomEvent} esp-clicked - Emitted when the button is clicked.
 *
 * ```html
 * <esp-button label="Click me!"></esp-button>
 * <script>
 *   const theButton = findByTagName("esp-button")[0];
 *   theButton.addEventListener("esp-clicked", () => {
 *     showToast({
 *       message: `Hi! You clicked the button. This message will self-destruct in 4 seconds...`,
 *       icon: "info-i",
 *       duration: 4
 *     });
 *   });
 * </script>
 * ```
 *
 * @csspart wrapper - The button chrome and outer layout.
 * @csspart control - The native button, link, or noninteractive current-page span.
 * @csspart label - The text label, excluding icons and new-tab cues.
 * @cssprop --esp-button-padding - The padding inside the button label and icon areas.
 * @cssprop --esp-button-incognito-padding - The padding for the incognito button style.
 * @cssprop --esp-button-font-family - The button label's theme font family, `body` (default) or `heading`. Set through a theme's `componentProperties`.
 * @cssprop --esp-button-font-size - The size of the button label and icon, from `0.75rem` to `2rem`. Defaults to the field font size.
 * @cssprop --esp-button-shape - Button shape: `pill`, `theme` or `square`. Sets `--esp-button-border-radius`.
 * @cssprop --esp-button-border-radius - Corner radius of the button, from `--esp-button-shape`. Defaults to `var(--esp-size-border-radius)`.
 * @cssprop --esp-button-border-width - The button's border width, from `0` to `0.5rem`. Defaults to `--esp-field-border-width`, then `1px`.
 * @cssprop --esp-button-shadow - The button's resting shadow, drawn as a drop shadow. Set `none`, `1`, `2` or `3` in `componentProperties`, or raw CSS: `none` or `<x> <y> <blur> <color>` with no spread. Defaults to `none`. An `outline` button casts it only on a theme fill (`--esp-button-outline-background`): a drop shadow copies everything painted, so a transparent outline button would print its label twice.
 * @cssprop --esp-button-shadow-color - Color of the theme elevation steps in `--esp-button-shadow` and `--esp-button-hover-shadow`, in place of the zone's shadow color. A raw shadow keeps its own color, and the focus glow keeps the zone's shadow color. Unset keeps the zone's shadow color. Takes effect only through a theme's `componentProperties`, which bakes the color into each step; a raw CSS declaration does nothing.
 * @cssprop --esp-button-outline-background - Fill of an `outline` button at rest, as a theme color. Setting it fits the outline label to the fill, and also turns on the outline button's shadow. Unset keeps the button transparent. Takes effect only through a theme's `componentProperties`, which sets the private fill and toggle that the button reads; a raw CSS declaration alone paints nothing. Unless `--esp-button-outline-hover-background` is set, hover and focus paint this fill darkened as a filled button's hover is (lightness × 0.88), with a fitted label.
 * @cssprop --esp-button-outline-hover-background - Fill of an `outline` button while hovered or focused, as a theme color. Setting it fits the hover label and border to the fill, always reaching WCAG 4.5:1 and aiming for APCA Lc 75, which a mid-tone fill cannot reach (the fit report then names the fill), and turns on the hover shadow. Unset, a button with `--esp-button-outline-background` hovers on that fill darkened, and one without keeps the link hover colors. Takes effect only through a theme's `componentProperties`; a raw CSS declaration alone paints nothing.
 * @cssprop --esp-button-border-color - Border color of a filled button, including intent buttons, at rest. Hover and focus lighten it as they lighten the field border. Unset uses `--esp-field-border-color`, then the zone's border color. It does not reach `outline` buttons, which use `--esp-button-outline-border-color`, or `incognito` buttons, which have no border. A raw CSS declaration paints, as `--esp-button-border-width` does.
 * @cssprop --esp-button-outline-border-color - Border color of an `outline` button at rest. Unset uses the label color: the fitted ink when a fill is set, else the link color. A raw CSS declaration paints, as `--esp-button-border-width` does.
 * @cssprop --esp-button-press-offset - How far the button moves down and right while pressed, from `0` to `0.5rem`, with its shadow dropped. Reduced motion skips the move. A raw CSS value needs a unit (`0px`, not `0`), or the press hit area is lost. Defaults to `0`.
 * @cssprop --esp-button-hover-offset - How far the button moves up and left while hovered or focused from the keyboard on a device that can hover, from `-0.5rem` to `0.5rem`. A negative value moves it down and right instead, toward a hard offset shadow. For a button that presses into its shadow, rest on `--esp-button-shadow` `2`, hover with `--esp-button-hover-shadow` `1` and a hover offset of `-0.125rem`, and press with `--esp-button-press-offset` `0.25rem`. A disabled button does not move, a press wins over the hover, and reduced motion skips the move but keeps the shadow steps. Takes effect only through a theme's `componentProperties`, which sets the toggle the move reads; a raw CSS declaration alone does nothing, and a raw override of a themed offset needs a unit (`0px`, not `0`). Defaults to `0`.
 * @cssprop --esp-button-hover-shadow - The button's shadow while hovered or focused from the keyboard: `none`, `1`, `2` or `3` as a theme elevation step. Unset keeps the resting `--esp-button-shadow`. A press still drops the shadow. It does not apply to `incognito` buttons, which have no resting shadow; the hover offset does. An `outline` button casts it only on a theme fill, resting or hover. A theme fill is opaque, so the shadow stays clean.
 * @cssprop --esp-button-focus-color - Color of an outline drawn around the button when it takes keyboard focus. Setting it replaces the soft focus glow for buttons with this outline. Unset keeps the glow. Takes effect only through a theme's `componentProperties`, which sets the private toggle that turns the outline on; a raw CSS declaration alone does nothing.
 * @cssprop --esp-button-focus-width - Width of the focus outline, from `0.0625rem` to `0.25rem`. Defaults to `0.125rem`. Applies only when `--esp-button-focus-color` is set.
 * @cssprop --esp-button-focus-offset - Gap between the button and its focus outline, from `0` to `0.5rem`. Defaults to `0.125rem`. Applies only when `--esp-button-focus-color` is set.
 * @attr incognito - Renders the button with a borderless, transparent treatment
 * for quiet icon or inline actions.
 * @attr outline - Renders a button whose border and label use the link colors.
 * At rest it is transparent unless a theme sets `--esp-button-outline-background`
 * (and optionally `--esp-button-outline-border-color`), which fills it and fits the
 * label to the fill. Hovered or focused, it paints `--esp-button-outline-hover-background`
 * when a theme sets it, with or without a resting fill; else the resting fill darkened;
 * else the link hover colors. Each theme fill comes with a fitted label. It keeps the
 * filled button's border width, hover motion, press and focus outline, and casts its
 * shadow only on a theme fill. It ignores `intent` and wins over `incognito` when both are set.
 * @attr aria-pressed - Forwards a toggle's pressed state to the inner native
 * button. Use `"true"` while the controlled content is active and `"false"`
 * otherwise.
 * @attr aria-label - Forwards an accessible name to the inner native control.
 * An icon-only button falls back to `label` when it is absent. When the button
 * shows text, keep the name containing the visible label.
 * @docPageTitle Button
 * @docUrl /components/button
 * @menuGroup Interaction
 * @menuLabel Button
 * @menuIcon button
 */
export declare class EspalierButton extends EspalierElementBase {
    static get observedAttributes(): string[];
    /**
     * Forward a host `tabindex` to the inner control. A non-negative value makes
     * the inner control the single tab stop while the host attribute is stripped
     * so the host never becomes a duplicate tab stop. (A shadow host carrying
     * `tabindex="-1"` would remove its inner control from the sequential tab
     * order entirely; removing the attribute leaves the inner control as the
     * sole, sequentially reachable tab stop.) A negative value is forwarded
     * as-is. A missing or unparseable value clears the forwarding and strips the
     * host attribute, restoring natural tabbability.
     */
    attributeChangedCallback(name: string, old: string | null, value: string | null): void;
    /**
     * Clear forwarding when the host `tabindex` is removed. Forwarding a
     * non-negative value strips the host attribute (so the inner control is the
     * sole tab stop), which means a later `removeAttribute("tabindex")` changes
     * nothing on the host and never reaches `attributeChangedCallback`. Catching
     * the removal here restores the inner control's natural tabbability even when
     * the host attribute was already absent. Removals we perform ourselves while
     * neutralizing are skipped via the guard.
     */
    removeAttribute(name: string): void;
    /**
     * Focus the button. Forwards focus (and any `FocusOptions`) to the inner
     * `<button>` (or the `<a>` when `href` is set).
     */
    focus(options?: FocusOptions): void;
    /**
     * Controls the [button type](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#type).
     * The available options are: `button`, `submit`, or `reset`.
     * The default value is `button`. To use a link instead of a
     * button, set the `href` attribute.
     *
     * ```html
     * <esp-button label="Default"></esp-button>
     * <esp-button button-type="submit" label="Submit"></esp-button>
     * <esp-button button-type="reset" label="Reset"></esp-button>
     * <esp-button href="#" label="Link"></esp-button>
     * ```
     *
     * @type {"button" | "submit" | "reset"}
     */
    buttonType: "button" | "submit" | "reset";
    /**
     * By default, buttons take up the entire width of their parent
     * container. Use the `collapsed` attribute to shrink them to the
     * size of their content:
     *
     * ```html
     * <esp-button label="Full Width"></esp-button>
     * <esp-button collapsed label="Collapsed"></esp-button>
     * ```
     * @type {boolean}
     */
    collapsed: boolean;
    /**
     * Disables the button.
     *
     * ```html
     * <esp-button disabled label="Disabled"></esp-button>
     * <script>
     *   const theButton = findByTagName("esp-button")[0];
     *   theButton.addEventListener("esp-clicked", () => {
     *   alert("We will not get here...");
     * });
     * </script>
     * ```
     * @type {boolean}
     */
    disabled: boolean;
    /**
     * If href is set, the button will be rendered as an anchor link
     * pointing to the href value instead of a button.
     *
     * ```html
     * <esp-button href="#" label="Link button"></esp-button>
     * ```
     *
     * @type {string}
     */
    href: string;
    /**
     * Marks a linked destination as the current page. With `href`, renders a
     * noninteractive `span[aria-current="page"]` with button chrome. Loading,
     * disabled and pressed states do not apply. Ignored when `href` is empty.
     */
    current: boolean;
    /**
     * If true, the button only displays the icon.
     *
     * ```html
     * <esp-button icon-only icon="cog" aria-label="Settings"></esp-button>
     * ```
     *
     * @type {boolean}
     */
    iconOnly: boolean;
    /**
     * Renders the button with a borderless, transparent treatment for
     * quiet icon or inline actions.
     *
     * ```html
     * <esp-button incognito icon-only icon="edit" aria-label="Edit"></esp-button>
     * ```
     *
     * @type {boolean}
     */
    incognito: boolean;
    /**
     * Renders a button whose border and label use the link colors, for a
     * secondary action beside a filled button. It is transparent by default; a
     * theme can give it a fill and border color, and it casts a shadow only on
     * that fill.
     *
     * ```html
     * <esp-button label="Primary" collapsed></esp-button>
     * <esp-button label="Secondary" outline collapsed></esp-button>
     * ```
     *
     * @type {boolean}
     */
    outline: boolean;
    /**
     * Optional icon name from the configured Espalier SVG sprite.
     * Slotted SVG content remains supported and overrides this value.
     *
     * ```html
     * <esp-button label="Settings" icon="cog"></esp-button>
     * ```
     *
     * @type {string}
     */
    icon: string;
    /**
     * Places the optional icon on the logical leading (`"left"`) or trailing
     * (`"right"`) side of the label. Logical placement mirrors in RTL.
     *
     * ```html
     * <esp-button label="Save" icon="save" icon-position="left"></esp-button>
     * <esp-button label="Next" icon="arrow-big-right" icon-position="right"></esp-button>
     * ```
     *
     * @type {"left" | "right"}
     */
    iconPosition: ButtonIconPosition;
    /**
     * The label of the button.
     *
     * ```html
     * <esp-button label="Do something"></esp-button>
     * ```
     *
     * @type {string}
     */
    label: string;
    /**
     * Shows the button's loading state.
     * The button will be disabled and show a spinner while loading
     * is true.
     *
     * ```html
     * <esp-button label="Click me..." icon="save"></esp-button>
     * <script>
     *   const theButton = findByTagName("esp-button")[0];
     *   theButton.addEventListener("esp-clicked", async () => {
     *     theButton.loading = true;
     *     setTimeout(function() {
     *       theButton.loading = false;
     *     }, 5000);
     *   });
     * </script>
     * ```
     *
     * @type {boolean}
     */
    loading: boolean;
    /**
     * If the button is a link, this specifies the target browser window.
     *
     * ```html
     * <esp-button href="#" target="_blank" label="External link"></esp-button>
     * ```
     *
     * @type {string}
     */
    target: string;
    /**
     * If the button is a link, this specifies the relationship
     * between the current page and the linked URL. Common values
     * include `"noopener noreferrer"` for external links opened
     * in a new tab.
     *
     * ```html
     * <esp-button href="#" target="_blank" rel="noopener noreferrer" label="External"></esp-button>
     * ```
     *
     * @type {string}
     */
    rel: string;
    /**
     * Hidden phrase appended to the accessible name of a `target="_blank"` link.
     * Replace for non-English sites. Empty or whitespace text falls back to English.
     * @default "opens in a new tab"
     */
    newTabLabel: string;
    /**
     * When true and `button-type` is `"submit"`, the enclosing
     * form is submitted without running constraint validation.
     *
     * ```html
     * <esp-button button-type="submit" formnovalidate label="Save Draft"></esp-button>
     * ```
     *
     * @type {boolean}
     */
    formNoValidate: boolean;
    protected render(): TemplateResult<1>;
    static styles: import("lit").CSSResult[];
}
declare global {
    interface HTMLElementTagNameMap {
        "esp-button": EspalierButton;
    }
}
