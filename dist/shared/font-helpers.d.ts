/**
 * @module font-helpers
 *
 * Pure utility functions for working with Google Font metadata.
 *
 * These helpers extract, normalize, and compare font weights, parse
 * CSS `font-family` strings, and map Google Font categories to
 * generic CSS fallbacks.  They are consumed by both the UX client
 * (site-settings, profile-editor) and the server-side renderer.
 *
 * None of these functions touch the DOM or network — they operate
 * entirely on data.
 */
import type { FontAxis, FontPickerFont } from "../font-picker/font-types.js";
/**
 * Human-readable labels for the nine standard CSS `font-weight`
 * values (100–900).
 *
 * Useful for building weight-picker UIs where the numeric value
 * alone isn't descriptive enough.
 */
export declare const WEIGHT_LABELS: Readonly<Record<string, string>>;
/**
 * Extract available non-italic weights from a `GoogleFont`,
 * sorted numerically.
 *
 * Google Fonts encodes weights as variant strings: `"regular"` maps
 * to `"400"`, italic variants (e.g. `"300italic"`) are excluded,
 * and every other variant string is its numeric weight.
 *
 * A device (web-safe) font reports the weights its stack's faces are
 * expected to carry (ESP0206); the platform snaps to the nearest weight it
 * actually has.
 *
 * @param font A Google Font entry, a web-safe font, or `null`.
 * @returns Sorted weight strings.  Defaults to `["400"]` when the
 *   font is `null` or has no non-italic variants.
 */
export declare function extractWeights(font: FontPickerFont | null): string[];
/**
 * Normalize a CSS `font-weight` keyword to its numeric equivalent.
 *
 * - `"bold"` → `"700"`
 * - `"normal"` → `"400"`
 * - Falsy / `undefined` → `defaultWeight`
 * - Everything else passes through unchanged.
 *
 * @param weight The weight to normalize.
 * @param defaultWeight Fallback when `weight` is falsy.
 */
export declare function normalizeWeight(weight: string | undefined, defaultWeight: string): string;
/** Normalize a face weight to the numeric range accepted by Google Fonts and font plans. */
export declare function normalizeFontFaceWeight(weight: string | number | undefined, defaultWeight?: string | number): number | null;
/**
 * Find the closest available weight to a desired one.
 *
 * If the desired weight appears in `available`, it is returned
 * directly.  Otherwise the weight with the smallest absolute
 * numeric distance is returned.  If `available` is empty, returns
 * `"400"` as a safe default.
 *
 * @param desired The target weight (numeric string).
 * @param available Sorted weight strings from {@link extractWeights}.
 *   Typically non-empty — {@link extractWeights} always returns at
 *   least `["400"]`.
 * @returns The best matching weight from `available`, or `"400"`
 *   if `available` is empty.
 */
export declare function bestAvailableWeight(desired: string, available: string[]): string;
/**
 * Extract the first family name from a CSS `font-family` string,
 * stripping both single and double quotes and whitespace.
 *
 * @example
 * ```ts
 * extractFamily('"Noto Sans", sans-serif'); // "Noto Sans"
 * extractFamily("'Roboto', sans-serif");    // "Roboto"
 * extractFamily("monospace");               // "monospace"
 * ```
 */
export declare function extractFamily(cssFamily: string): string;
/** Whether a first-family name is a generic, platform, or conventional web-safe local face. */
export declare function isLocalFontFamily(family: string): boolean;
/**
 * Return the generic CSS fallback for a Google Font category.
 *
 * - `"serif"` → `"serif"`
 * - `"monospace"` → `"monospace"`
 * - `"handwriting"` → `"cursive"`
 * - Everything else (including `"sans-serif"`, `"display"`) →
 *   `"sans-serif"`
 */
export declare function getFallbackFont(category: string): string;
export declare const RUNTIME_GOOGLE_FONT_OWNER_ATTR = "data-esp-google-font-owner";
export type RuntimeGoogleFontLinkOptions = {
    /** Stable owner key, for example `root:<id>:body` or `picker:<id>:Roboto`. */
    owner: string;
    family: string;
    weight?: string;
    /** Catalog axes for the family; only `opsz` changes the requested stylesheet. */
    axes?: ReadonlyArray<FontAxis>;
    enabled?: boolean;
};
/**
 * Build the canonical Google Fonts CSS2 URL used by roots and pickers. A family
 * whose `axes` include `opsz` also asks for the whole optical-size range, with
 * axis tags in Google's required order (`opsz` before `wght`). Other axes are an
 * authored choice, so they are never requested here.
 */
export declare function googleFontStylesheetUrl(family: string, weight?: string, axes?: ReadonlyArray<FontAxis>): string;
/**
 * Create, update, or remove one document-global Google Fonts stylesheet link.
 * The caller owns only its stable key, so unrelated roots and picker instances
 * cannot replace or clean up one another's links.
 */
export declare function syncRuntimeGoogleFontLink(options: RuntimeGoogleFontLinkOptions, doc?: Document): HTMLLinkElement | null;
/** Remove one shared runtime font link by its exact owner key. */
export declare function removeRuntimeGoogleFontLink(owner: string, doc?: Document): void;
/** Remove all shared runtime font links whose owner begins with `ownerPrefix`. */
export declare function removeRuntimeGoogleFontLinks(ownerPrefix: string, doc?: Document): void;
