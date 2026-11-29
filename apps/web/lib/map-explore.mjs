// Pure helpers for the visible map area; the bounds describe the map camera,
// not device location. No network requests or personal data.
export function validMapBounds(value) {
  return Array.isArray(value) && value.length === 4 && value.every(Number.isFinite)
    && value[0] <= value[2] && value[1] <= value[3]
    && value[0] >= -180 && value[2] <= 180 && value[1] >= -90 && value[3] <= 90;
}
export function featuresInMapBounds(features, bounds) {
  if (!validMapBounds(bounds)) return features;
  const [west,south,east,north] = bounds;
  return features.filter(feature => {
    const [lon,lat] = feature.geometry.coordinates;
    return lon >= west && lon <= east && lat >= south && lat <= north;
  });
}

// Choose from the already-filtered catalog only; avoid repeating the last
// discovery when alternatives exist. Randomness is injected for testing.
export function discoverRestaurant(features, previousId = null, random = Math.random) {
  if (!features.length) return null;
  const alternatives = features.filter(feature => feature.id !== previousId);
  const pool = alternatives.length ? alternatives : features;
  const sample = random();
  const index = Number.isFinite(sample) ? Math.max(0, Math.min(pool.length - 1, Math.floor(sample * pool.length))) : 0;
  return pool[index] ?? null;
}
