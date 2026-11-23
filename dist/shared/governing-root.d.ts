import type { EspalierRoot } from "../root/esp-root.js";
import { type RootEventHandler, type RootEventName } from "./root-event-subscription.js";
/** Follow the ancestry that carries inherited styles across slots and shadow boundaries. */
export declare function flattenedParent(node: Node): Node | null;
/** Find the nearest esp-root ancestor, including through assigned slots. */
export declare function governingRoot(node: Node): EspalierRoot | null;
type RootCallback = (root: EspalierRoot) => void;
/**
 * Follow a connected host's root and the slots that can change it without a
 * disconnect. Clients still own what they derive from that root.
 */
export declare class GoverningRootObserver {
    constructor(host: Element, placementChanged?: ((root: EspalierRoot | null, previousRoot: EspalierRoot | null) => void) | undefined);
    get root(): EspalierRoot | null;
    connect(): void;
    disconnect(): void;
    refresh(): EspalierRoot | null;
    subscribe<K extends RootEventName>(event: K, handler: RootEventHandler<K>): () => void;
    /** Guard a delayed callback against leaving this particular binding. */
    guard(callback: RootCallback): () => void;
    /** Deliver live root state after its pending Lit update, once per callback. */
    whenReady(callback: RootCallback): void;
}
export {};
