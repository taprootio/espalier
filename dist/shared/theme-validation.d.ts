/** Structural validation and advisory audits for encoded themes. */
import type { ThemeScheme } from "./theme-properties.js";
/** One invalid component-property declaration in an encoded theme pair. */
export interface ComponentPropertyFinding {
    scheme: ThemeScheme;
    /** Null identifies the root of the scheme. */
    context: string | null;
    /** Null identifies a malformed componentProperties map. */
    property: string | null;
    code: "unknown" | "not_settable" | "private" | "bad_value";
    /** Closest settable property for an unknown name. */
    nearest: string | null;
    /** Accepted syntax or values for a malformed declaration. */
    accepted: string | null;
}
/** Validation result returned by {@link validateTheme}. */
export interface ThemeValidationResult {
    /** `true` when there are zero errors (warnings are allowed). */
    valid: boolean;
    /** Hard failures — the theme should not be applied. */
    errors: string[];
    /** Soft issues — the theme will work but values are unusual. */
    warnings: string[];
}
/**
 * Validate component-property declarations in a light and dark theme.
 * A payload that cannot be decoded has no declarations to inspect; use
 * validateThemePair for decode errors and other theme validation.
 */
export declare function validateComponentProperties(lightBase64: string, darkBase64: string): ComponentPropertyFinding[];
/**
 * Validate a single encoded theme partial.
 *
 * Structural grammar aside, the advisory checks (the status-collision
 * warning and chroma-band provenance) resolve the partial against
 * {@link DEFAULT_LIGHT_THEME}. A partial written for the dark side of a
 * pair should be validated through {@link validateThemePair}, which
 * audits it against the dark defaults instead.
 */
export declare function validateTheme(base64: string): ThemeValidationResult;
/**
 * Validate the light and dark partials that form one scheme-paired theme.
 *
 * Each side runs the same validation as {@link validateTheme}, with one
 * scheme-aware difference: the dark partial's advisory checks resolve
 * against {@link DEFAULT_DARK_THEME}, so a collision that only appears
 * through the dark ramp is caught. Once both sides are structurally
 * valid, their context-name sets must match exactly so a stable
 * `context` attribute cannot silently change meaning when the scheme
 * changes.
 */
export declare function validateThemePair(lightBase64: string, darkBase64: string): ThemeValidationResult;
