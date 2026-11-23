import { type SchemeEvents, type SeedColorRoot } from "./bus-events.js";
export type RootEventName = keyof SchemeEvents;
export type RootEventHandler<K extends RootEventName> = (payload: SchemeEvents[K]) => void;
/**
 * Subscribe to one root-scoped theme event and discard payloads published by
 * every other root sharing the global Espalier bus.
 *
 * This is the single filtering primitive behind both `esp-root`'s public
 * subscription API and `EspalierElementBase`'s internal theme coordination.
 */
export declare function subscribeToRootEvent<K extends RootEventName>(root: SeedColorRoot, event: K, handler: RootEventHandler<K>): () => void;
