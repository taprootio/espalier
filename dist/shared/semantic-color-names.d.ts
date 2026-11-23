/** Every semantic color token the system computes. */
export type SemanticColorName = "background" | "layer1" | "layer2" | "layer3" | "layer4" | "actionBackground" | "actionText" | "border" | "shadow" | "text" | "typeOverline" | "typeLabel" | "typeLead" | "typeCaption" | "dangerText" | "headings" | "headingsHover" | "link" | "linkHover" | "linkHoverBg" | "inputCaret" | "inputSelection" | "inputSelectionBg";
/** Ordered list of all semantic color token names. */
export declare const SEMANTIC_COLOR_NAMES: readonly SemanticColorName[];
/** `true` when `value` is one of the stable semantic color token names. */
export declare function isSemanticColorName(value: unknown): value is SemanticColorName;
/**
 * Convert a {@link SemanticColorName} (camelCase) to its CSS
 * custom-property name (kebab-case with `--esp-color-` prefix).
 *
 * ```
 * linkHoverBg → --esp-color-link-hover-bg
 * layer1      → --esp-color-layer-1
 * ```
 */
export declare function semanticToCSS(name: SemanticColorName): string;
