import type { EspalierTheme, SemanticColorName } from "./theme-core.js";
/**
 * Which semantic tokens are ink, what surface each sits on, and the
 * APCA contrast each must clear.
 *
 * This pairing lived as an identical hardcoded table inside both
 * `compute-theme-properties.ts` and `esp-element-base.ts` — invisible to
 * themes and duplicated in exactly the way this repository's adoption
 * rules exist to prevent. It belongs to the model: every serious system
 * makes the surface/ink pair the unit designers see (Material's
 * `on-primary`, shadcn's `-foreground`), and the roles layer derives an
 * action's ink from it rather than asking a designer to hand-pick a
 * legible color.
 *
 * Lc targets follow the APCA guidelines (ADR-002):
 *   90 → body text at any size
 *   75 → 16 px+ text (UI labels, links, body)
 *   60 → 24 px+ bold / 28 px+ normal (headings, carets, decorative)
 */
type TokenPairing = Readonly<{
    bg: SemanticColorName;
    targetLc: number;
}>;
export declare const TOKEN_PAIRINGS: Readonly<Record<"actionText" | "linkHover", TokenPairing> & Partial<Record<SemanticColorName, TokenPairing>>>;
/**
 * The lowest APCA Lc a theme may declare for a paired ink (ADR-030). Below it, text is not
 * legible at any size, and the tokens already at this tier cannot be lowered.
 */
export declare const CONTRAST_TARGET_FLOOR_LC = 60;
/**
 * The paired inks a theme may lower: those whose default is above the floor and whose ink the
 * compiler fits by lightness. `actionText` is excluded because its ink comes from the role's
 * action-surface search (ADR-016), which would change surface choice if its target moved.
 * Derived from the table so it stays the one owner of the defaults.
 */
export declare const CONTRAST_TARGET_TOKENS: ReadonlyArray<ContrastTargetToken>;
/** A paired token whose APCA target a theme may lower. */
export type ContrastTargetToken = "typeOverline" | "typeCaption" | "typeLabel" | "typeLead" | "text" | "link" | "linkHover" | "dangerText";
/** A theme's declared targets: a paired token mapped to its APCA Lc. */
export type ContrastTargets = Partial<Record<ContrastTargetToken, number>>;
/** Where an effective target was declared. */
export type ContrastTargetOrigin = "theme" | "context";
/** Provenance of the targets on a resolved theme, derived and never authored. */
export type ContrastTargetSources = Partial<Record<ContrastTargetToken, ContrastTargetOrigin>>;
export declare function isContrastTargetToken(token: string): token is ContrastTargetToken;
/** The table default of a token a theme may lower. */
export declare function defaultTargetLc(token: SemanticColorName): number;
/** Whether `value` is a legal declared target for `token`: a finite Lc from the floor to its default. */
export declare function isValidContrastTarget(token: string, value: unknown): value is number;
/**
 * The APCA target a paired token is fitted to, and where it was declared.
 *
 * Order: the named context's declaration, then the theme's (a resolved zone records which one in
 * `contrastTargetSources`), then the table default. `from` reports the declaration, not the value:
 * a context that sets 75 over a root 60 is `"context"` though 75 is the default.
 */
export declare function effectiveTargetLc(theme: Pick<EspalierTheme, "contrastTargets" | "contrastTargetSources" | "contexts">, token: SemanticColorName, contextName?: string): {
    targetLc: number;
    from: "default" | ContrastTargetOrigin;
};
export {};
