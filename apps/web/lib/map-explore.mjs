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
