import type { ColorSource, LightnessKey } from "./theme-core.js";
/** Anchor names and slot names share one slug grammar. */
export declare const ANCHOR_SLUG_PATTERN: RegExp;
/** Valid color-source identifiers for {@link SemanticMapping.source}. */
export declare const COLOR_SOURCES: readonly ColorSource[];
/** Valid keys for the lightness ramp. */
export declare const LIGHTNESS_KEYS: readonly LightnessKey[];
/** Return the custom tone name carried by a valid `tone:<slug>` reference. */
export declare function toneReferenceName(reference: unknown): string | null;
/** True when a string names one of the eleven engine-owned ramp stops. */
export declare function isLightnessKey(reference: unknown): reference is LightnessKey;
/** True for an ordinary record whose entries can be merged by key. */
export declare function isObjectRecord(value: unknown): value is Record<string, unknown>;
/** A record built from JSON or an object literal: not an array, `null` or a class instance. */
export declare function isPlainRecord(value: unknown): value is Record<string, unknown>;
export declare function isThemeSlug(name: string): boolean;
export declare function isThemeTone(name: string, tone: unknown): tone is number;
export declare function isColorSource(value: unknown): value is ColorSource;
