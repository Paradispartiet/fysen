"use client";

import { useState } from "react";
import { restaurantVisuals } from "../lib/restaurant-visuals";
import { withPublicBasePath } from "../lib/public-path";
import styles from "./restaurant-map.module.css";

type Identity = { name: string; address: string };

export function restaurantExplorePhoto(restaurant: Identity) {
  const visuals = restaurantVisuals(restaurant);
  if (!visuals?.exterior || !("photoCredit" in visuals) || !visuals.photoCredit) return null;
  return {
    path: "exteriorPreviewSmall" in visuals ? visuals.exteriorPreviewSmall : visuals.exterior,
    label: "exteriorLabel" in visuals ? String(visuals.exteriorLabel) : "Fasade",
    credit: visuals.photoCredit,
    year: visuals.photoDate.slice(0, 4),
    license: visuals.licenseUrl.includes("/publicdomain/") ? "Public domain" :
      (visuals.licenseUrl.includes("/by-sa/") ? "CC BY-SA " : "CC BY ") +
      (visuals.licenseUrl.match(/\/by(?:-sa)?\/([\d.]+)/u)?.[1] ?? ""),
  };
}

export function ExploreRestaurantPhoto({ restaurant }: { restaurant: Identity }) {
  const photo = restaurantExplorePhoto(restaurant);
  const [failed, setFailed] = useState(false);
  if (!photo || failed) return null;
  return <span className={styles.explorePhoto}>
    <img src={withPublicBasePath(photo.path)} alt={photo.label + " hos " + restaurant.name} width={1536} height={1024} loading="lazy" decoding="async" onError={() => setFailed(true)} />
    <small>{photo.label} · {photo.year} · {photo.credit} · {photo.license} · Se kilde i restaurantkortet</small>
  </span>;
}
