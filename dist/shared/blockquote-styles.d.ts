import { type CSSResult } from "lit";
/**
 * Style selected native blockquotes as themed panels with lead typography.
 * Use the result in Lit's `static styles`, or emit its `.cssText` into a
 * document stylesheet during server rendering. Importing this subpath needs
 * no DOM and does not register any components.
 *
 * The selector defaults to `blockquote` and is trimmed. Pass only trusted,
 * static developer CSS: this helper is not a user-input sanitizer. Comma lists
 * use the browser's forgiving `:where()` parsing; invalid branches do not match.
 * Explicitly empty quote or figure selectors throw `RangeError`.
 *
 * Pass `options.figureSelector` to style native figures and their direct
 * captions. This does not select their blockquotes. Attribution and safe URLs
 * remain the consumer's responsibility; cite identifies a work, not a person.
 * The empty decorative opening mark uses a local SVG mask: a document CSP
 * must allow `img-src data:` (or the corresponding default-src fallback).
 * A blocked/failed mask is transparent; forced colors hide the decoration.
 *
 * Base and child rules have zero specificity. A selected light-DOM paragraph
 * receives a color-only bridge over `esp-root`'s native paragraph ink, and its paragraphs and lists
 * inherit the quote's font family so `--esp-blockquote-font-family` reaches them. The
 * consumer keeps ownership of outer block rhythm and prose measure, and of the
 * font family unless `--esp-blockquote-font-family` is set.
 *
 * @cssprop --esp-blockquote-bar-color - Color of the quote's inline-start border. Defaults to `var(--esp-color-border)`.
 * @cssprop --esp-blockquote-bar-width - Width of the quote's inline-start border, from `0` to `1em`. Defaults to `0.3em`.
 * @cssprop --esp-blockquote-shadow - The quote's shadow: `none`, `1`, `2` or `3` as a theme elevation step. Defaults to `none`.
 * @cssprop --esp-blockquote-font-family - The quote's font family: `body`, `heading` or `monospace`. Unset by default, so the quote keeps the surrounding text's family. Takes effect only through a theme's `componentProperties`, which maps the keyword; a raw CSS declaration alone does nothing.
 * @cssprop --esp-blockquote-glyph-color - Ink of the opening quote mark. Defaults to `var(--esp-blockquote-bar-color, var(--esp-color-border))`.
 * @cssprop --esp-blockquote-frame - Where the quote draws its bar: `bar` (the inline-start side only) or `full` (all four sides, in the bar width and color). Defaults to `bar`. Takes effect only through a theme's `componentProperties`, which maps the keyword.
 * @cssprop --esp-blockquote-glyph-size - Size of the opening quote mark, from `0` to `2.5em`. The padding that clears the mark follows it, and `0` hides the mark and leaves only the bar's padding. Defaults to `1.6em`.
 * @cssprop --esp-blockquote-surface - Which of the zone's own layers fills the quote: `layer1`, `layer2` or `background`. Defaults to `layer1`. Takes effect only through a theme's `componentProperties`, which maps the keyword.
 */
export declare function blockquoteStyles(selector?: string, options?: {
    figureSelector?: string;
}): CSSResult;
