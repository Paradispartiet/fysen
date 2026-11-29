import type { MapFeature } from "./fysen-map-foundation.mjs";
export type MapBounds = [number, number, number, number];
export function validMapBounds(value: unknown): value is MapBounds;
export function featuresInMapBounds(features: MapFeature[], bounds: MapBounds | null): MapFeature[];

export function discoverRestaurant(features: readonly MapFeature[], previousId?: string | null, random?: () => number): MapFeature | null;
