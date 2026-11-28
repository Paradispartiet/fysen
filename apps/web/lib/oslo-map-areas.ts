// Discovery camera presets, not administrative borough boundaries.
// Centers are rounded from named restaurant addresses in the Oslo catalog.
export const osloMapAreas = [
  { name: "Sentrum", center: [10.75074, 59.91087], zoom: 14.5, anchor: "peppes-pizza-oslo-s-oslo" },
  { name: "Grünerløkka", center: [10.75915, 59.91976], zoom: 14.8, anchor: "bislett-kebab-house-grunerlokka-oslo" },
  { name: "Frogner", center: [10.71474, 59.91648], zoom: 14.8, anchor: "bambus-frogner-oslo" },
  { name: "Grønland", center: [10.76501, 59.91252], zoom: 15, anchor: "antiochia-grill-gronland-oslo" },
  { name: "Tøyen", center: [10.77617, 59.91486], zoom: 15, anchor: "anatolia-restaurant-toyen-torg-oslo" },
  { name: "Majorstuen", center: [10.71632, 59.92840], zoom: 14.8, anchor: "bislett-kebab-house-majorstuen-oslo" },
  { name: "Aker Brygge", center: [10.72851, 59.91050], zoom: 15, anchor: "asia-aker-brygge-oslo" },
  { name: "Torshov", center: [10.76571, 59.93615], zoom: 14.8, anchor: "apsorn-thai-torshov-oslo" },
  { name: "Bjørvika", center: [10.76211, 59.90746], zoom: 15, anchor: "bob-the-bagel-bjorvika-oslo" },
  { name: "Sagene", center: [10.75247, 59.93701], zoom: 14.8, anchor: "bamboo-sagene-oslo" },
] as const;
