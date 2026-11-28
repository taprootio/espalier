/**
 * Dependency-free compiler for first-paint, site-specific font plans.
 *
 * Hosts load the checked-in fallback profile catalog at build time, collect
 * the exact requested faces, resolve only those WOFF2 sources, and embed the
 * resulting CSS in the document head before `<esp-root>` can paint.
 */
import type { EspalierTheme } from "./theme-core.js";
export type FontPlanTheme = Pick<EspalierTheme, "fontBody" | "fontHeadings" | "fontBrand" | "fontMenu" | "fontMonospace" | "fontWeightBody" | "fontWeightHeadings" | "fontWeightBrand" | "fontWeightMenu" | "fontWeightMonospace">;
export type FontPlanSlot = "body" | "headings" | "brand" | "menu" | "monospace";
/**
 * Per-scheme effective stacks. The `menu` slot is present only when the
 * theme configures `fontMenu`: an unset menu font resolves to the body slot
 * at use time, so planning it separately would request the body family at
 * the menu weight for every site and change compiled output that had no
 * menu font at all.
 */
export type FontPlanStacks = Record<Exclude<FontPlanSlot, "menu">, string> & {
    menu?: string;
};
export type FontPlanScheme = "light" | "dark";
export type FontPlanStyle = "normal" | "italic";
export type FontFaceRequest = {
    key: string;
    family: string;
    weight: number;
    style: FontPlanStyle;
};
export type ResolvedFontSource = {
    /** Absolute or root-relative URL for one WOFF2 face or subset. */
    url: string;
    /** Optional CSS unicode-range for this source's subset. */
    unicodeRange?: string;
};
export type FontFallbackProfile = readonly [
    fallbackIndex: number,
    fallbackVariant: string,
    sizeAdjust: number | null,
    ascentOverride: number | null,
    descentOverride: number | null,
    lineGapOverride: number | null
];
export type FontFallbackCatalog = {
    version: 1;
    metadata: {
        subset: string;
        percentScale: number;
        familyCount: number;
        variantCount: number;
        [key: string]: unknown;
    };
    bases: ReadonlyArray<readonly [family: string, variants: Readonly<Record<string, readonly string[]>>]>;
    profiles: Readonly<Record<string, Readonly<Record<string, readonly FontFallbackProfile[]>>>>;
};
export type FontPlanProfileMiss = {
    family: string;
    weight: number | null;
    style: FontPlanStyle;
    schemes: FontPlanScheme[];
    slots: FontPlanSlot[];
};
export type CompileFontPlanOptions = {
    lightTheme: FontPlanTheme;
    darkTheme: FontPlanTheme;
    catalog: FontFallbackCatalog;
    /** Sources keyed with {@link fontFaceRequestKey}. Unselected keys are ignored. */
    sources?: Readonly<Record<string, ResolvedFontSource | readonly ResolvedFontSource[]>>;
    /** Optional unique root id selector, for example `#site-shell`. Defaults to every `esp-root`. */
    rootSelector?: string;
};
export type CompiledFontPlan = {
    /** Minified CSS suitable for the existing inline page-head style block. */
    css: string;
    /** Exact, deduplicated faces that the host must resolve. */
    requests: FontFaceRequest[];
    /** Requested faces for which no source was supplied. */
    missingSources: FontFaceRequest[];
    /** Catalog families that lacked the requested weight/style profile. */
    missingProfiles: FontPlanProfileMiss[];
    /** Scheme/slot stacks represented by the emitted private effective tokens. */
    effectiveStacks: Record<FontPlanScheme, FontPlanStacks>;
    /** UTF-8 byte size of `css`, convenient for static-site budget checks. */
    byteLength: number;
};
/**
 * The face bold body text uses, or null when there is none to add (ESP0274, ADR-027). It is the
 * face CSS font matching picks for the `bolder` weight over the body weight among the family's
 * faces, the body face included, and it counts only when it is heavier than the body face. A body
 * of 900 or more keeps its weight under `bolder`, so it adds nothing.
 */
export declare function boldCompanionWeight(bodyWeight: number, availableWeights: readonly number[]): number | null;
/** Return the stable source-map key for a requested target face. */
export declare function fontFaceRequestKey(family: string, weight: number, style?: FontPlanStyle): string;
/** Return the fallback base indexes used for one Google Fonts category. */
export declare function fontFallbackBaseIndexes(category: string): readonly number[];
/**
 * Return the deterministic profile aliases a runtime font stack may reference
 * without loading the build-time profile catalog in the browser.
 */
export declare function fontFallbackAliases(family: string, weight: string | number, category: string, style?: FontPlanStyle): string[];
/**
 * Compile a complete, first-paint font plan from two resolved themes.
 *
 * Call once without `sources` to discover `requests`, resolve those assets in
 * the host build, then call again with the keyed source map for final CSS.
 */
export declare function compileFontPlan(options: CompileFontPlanOptions): CompiledFontPlan;
