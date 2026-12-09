"use client";

import { useState } from "react";
import { restaurantVisuals, restaurantCardLogoBackground } from "../lib/restaurant-visuals";
import { withPublicBasePath } from "../lib/public-path";
import styles from "./restaurant-map.module.css";

export function MapRestaurantArtwork({ restaurant }: { restaurant: { name: string; address: string } }) {
  const visuals = restaurantVisuals(restaurant);
  const [failed, setFailed] = useState<string[]>([]);
  const photo = visuals && "photoCredit" in visuals ? visuals : null;
  const interiorPhoto = visuals && "interiorPhoto" in visuals ? visuals.interiorPhoto : null;
  const interiorSource = visuals && "interiorIllustrationSource" in visuals && typeof visuals.interiorIllustrationSource === "string" ? visuals.interiorIllustrationSource : visuals?.sourceUrl;
  const initials = (restaurant.name.match(/[\p{L}\p{N}]+/gu) ?? []).slice(0, 2).map(word => Array.from(word)[0]).join("").toLocaleUpperCase("nb-NO") || "R";
  const logo = visuals?.logo;
  const exteriorOriginal = visuals && "exteriorOriginal" in visuals ? visuals.exteriorOriginal : null;
  const interiorOriginal = visuals && "interiorOriginal" in visuals ? visuals.interiorOriginal : null;
  const exteriorSmall = visuals && "exteriorPreviewSmall" in visuals ? visuals.exteriorPreviewSmall : null;
  const interiorSmall = visuals && "interiorPreviewSmall" in visuals ? visuals.interiorPreviewSmall : null;
  const scenes = [
    { path: visuals?.exterior, small: exteriorSmall, label: visuals && "exteriorLabel" in visuals ? visuals.exteriorLabel : "Fasade", original: exteriorOriginal, credit: photo, source: visuals?.sourceUrl },
    { path: visuals?.interior, small: interiorSmall, label: "Interiør", original: interiorOriginal, credit: interiorPhoto, source: interiorSource },
  ].filter(scene => scene.path && !failed.includes(scene.path));

  return <section className={styles.artwork} aria-label="Restaurantens visuelle identitet">
    {logo && !failed.includes(logo) ? (
      <img className={styles.restaurantLogo} style={{ backgroundColor: restaurantCardLogoBackground(visuals) }} src={withPublicBasePath(logo)} alt={restaurant.name + " – logo"} width={100} height={48} onError={() => setFailed(previous => [...previous, logo])} />
    ) : <span className={styles.monogram} aria-hidden="true">{initials}</span>}
    {scenes.length > 0 && <div className={styles.scenes}>
      {scenes.map(scene => {
        const path = scene.path!;
        const imageUrl = withPublicBasePath(path);
        const licenseUrl = scene.credit?.licenseUrl;
        const sourceName = scene.credit && "sourceName" in scene.credit ? scene.credit.sourceName : "Wikimedia Commons";
        return <figure key={path}>
          <a href={scene.original ? withPublicBasePath(scene.original) : imageUrl} target="_blank" rel="noopener noreferrer" aria-label={scene.label + " – åpne stort bilde"}>
            {/* Images must retain their complete framing and may be enlarged. */}
            <img src={imageUrl} srcSet={scene.small ? withPublicBasePath(scene.small) + " 640w, " + imageUrl + " 1280w" : undefined} sizes={scene.small ? "(max-width: 600px) 90vw, 680px" : undefined} alt={(scene.credit ? "Foto" : "Illustrasjon") + " – " + scene.label + " hos " + restaurant.name} width={scene.small ? 1280 : 1536} height={scene.small ? 960 : 1024} loading="lazy" decoding="async" onError={() => setFailed(previous => [...previous, path])} />
          </a>
          <figcaption>
            {scene.label} · {scene.credit ? (scene.credit.photoDate ? "Foto fra " + scene.credit.photoDate.slice(0, 4) : "Foto") : "Illustrasjon"}
            {scene.credit ? <span><a href={scene.credit.sourceUrl} target="_blank" rel="noopener noreferrer">{scene.credit.photoCredit} · {sourceName}</a>{licenseUrl ? <> · <a href={licenseUrl} target="_blank" rel="noopener noreferrer">{"licenseLabel" in scene.credit && scene.credit.licenseLabel ? scene.credit.licenseLabel : licenseUrl.includes("/publicdomain/") ? "Public domain" : (licenseUrl.includes("/by-sa/") ? "CC BY-SA " : "CC BY ") + (licenseUrl.match(/\/by(?:-sa)?\/([\d.]+)/u)?.[1] ?? "")}</a></> : null} · {scene.original === scene.path ? "Originalfoto, uendret" : "Nedskalert, uten beskjæring"}</span> : scene.source ? <span><a href={scene.source} target="_blank" rel="noopener noreferrer">Basert på restaurantens egne bilder</a></span> : null}
          </figcaption>
        </figure>;
      })}
    </div>}
  </section>;
}
