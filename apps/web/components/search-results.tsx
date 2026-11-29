"use client";

import type { DishSearchResult } from "@fysen/contracts";
import { useState } from "react";
import { usePreviewLocale } from "./language-preview";
import { resultText, type ResultMessageKey } from "../lib/result-messages";
import { MapText } from "./map-text";
import { filterSearchResults } from "../lib/search-result-filters";
import { DishResult } from "./dish-result";
import { RestaurantMap } from "./restaurant-map";
import { restaurantCoordinateRows } from "../lib/restaurant-coordinate-data";
import { formatDishPrice } from "../lib/dish-price";
import { safeMapMenuUrl, type MapEvidenceBySlug } from "../lib/map-menu-evidence";
import styles from "./search-results.module.css";

interface SearchResultsProps {
  readonly primaryResults: DishSearchResult[];
  readonly nearResults: DishSearchResult[];
  readonly hasLocation: boolean;
  readonly searchLimitReached: boolean;
  readonly city?: string;
  readonly query?: string;
  readonly mapAlreadyVisible?: boolean;
}

export function SearchResults({ primaryResults, nearResults, hasLocation, searchLimitReached, city = "Oslo", query = "", mapAlreadyVisible = false }: SearchResultsProps) {
  const locale = usePreviewLocale();
  const t = (key: ResultMessageKey, values?: Record<string, string | number>) => resultText(locale, key, values);
  const [openNow, setOpenNow] = useState(false);
  const [priceCap, setPriceCap] = useState("");
  const [distanceCap, setDistanceCap] = useState("");
  const [showMap, setShowMap] = useState(false);

  const filters = {
    openNow,
    maxPriceMinor: priceCap ? Number(priceCap) : null,
    maxDistanceMeters: hasLocation && distanceCap ? Number(distanceCap) : null,
  };
  const filteredPrimary = filterSearchResults(primaryResults, filters);
  const filteredNear = filterSearchResults(nearResults, filters);
  const visibleResults = [...filteredPrimary, ...filteredNear];
  const showOsloMap = city.toLocaleLowerCase("nb-NO") === "oslo" && !mapAlreadyVisible;
  const menuEvidence = new Map<string, MapEvidenceBySlug[string]>();
  for (const result of filteredPrimary) {
    if (!safeMapMenuUrl(result.menu.sourceUrl)) continue;
    const entries = menuEvidence.get(result.restaurant.slug) ?? [];
    entries.push({ name: result.dish.name, sourceUrl: result.menu.sourceUrl, date: result.menu.lastCheckedAt,
      price: formatDishPrice(result.dish, locale), origin: "live", menuItemId: result.menuItemId });
    menuEvidence.set(result.restaurant.slug, entries);
  }
  const evidence = Object.fromEntries(menuEvidence);
  const mappedRows = restaurantCoordinateRows.filter(row => menuEvidence.has(row[0]));
  const filterActive = openNow || priceCap !== "" || (hasLocation && distanceCap !== "");
  const total = primaryResults.length + nearResults.length;

  function resetFilters() {
    setOpenNow(false);
    setPriceCap("");
    setDistanceCap("");
  }

  return (
    <section lang={locale} className={styles.surface} aria-label={t("results")}>
      <div className={styles.filterPanel}>
        <div className={styles.filters} role="group" aria-label={t("filters")}>
          <label className={styles.checkbox}>
            <input type="checkbox" checked={openNow} onChange={(event) => setOpenNow(event.target.checked)} />
            {t("openNow")}
          </label>
          <label className={styles.filterField}>
            {t("maxPrice")}
            <select value={priceCap} onChange={(event) => setPriceCap(event.target.value)}>
              <option value="">{t("allPrices")}</option>
              <option value="15000">150 kr</option>
              <option value="25000">250 kr</option>
              <option value="35000">350 kr</option>
            </select>
          </label>
          {hasLocation ? (
            <label className={styles.filterField}>
              {t("distance")}
              <select value={distanceCap} onChange={(event) => setDistanceCap(event.target.value)}>
                <option value="">{t("allDistances")}</option>
                <option value="1000">{t("within", { km: 1 })}</option>
                <option value="3000">{t("within", { km: 3 })}</option>
                <option value="5000">{t("within", { km: 5 })}</option>
              </select>
            </label>
          ) : null}
          {filterActive ? (
            <button className={styles.reset} type="button" onClick={resetFilters}>{t("reset")}</button>
          ) : null}
        </div>
        <div className={styles.viewControls}>
          <p className={styles.count} role="status" aria-live="polite">
            {t("count", { visible: visibleResults.length, total })}
          </p>
          {showOsloMap ? <button
            className={styles.mapToggle}
            type="button"
            aria-expanded={showMap}
            aria-controls="fysen-search-map"
            onClick={() => setShowMap((value) => !value)}
          >
            {showMap ? t("hideMap") : t("showMap")}
          </button> : null}
        </div>
        <p className={styles.limitNote}>
          {t("filterScope")}
          {searchLimitReached ? t("limit") : "."}
          {" "}{t("unknownFilter")}
        </p>
      </div>

      {showMap && showOsloMap ? (
        <section className={styles.mapPanel} id="fysen-search-map" aria-label={t("mapRegion")}>
          {mappedRows.length ? <RestaurantMap rows={mappedRows} dishQuery={query} evidence={evidence} /> :
            <p className={styles.empty}><MapText message="noSafeMatches" /></p>}
          <p className={styles.mapNote}><MapText message="mapNote" /></p>
        </section>
      ) : null}

      {visibleResults.length === 0 ? (
        <div className={styles.empty} role="status">
          {t("emptyFilter")}
          {filterActive ? <button type="button" onClick={resetFilters}>{t("allFetched")}</button> : null}
        </div>
      ) : null}

      {filteredPrimary.length > 0 ? (
        <div className="resultList">
          {filteredPrimary.map((result) => <DishResult result={result} key={result.menuItemId} />)}
        </div>
      ) : null}

      {filteredNear.length > 0 ? (
        <section className="nearResults" aria-labelledby="near-results-title">
          <h2 id="near-results-title">{t("nearTitle")}</h2>
          <p className="nearResultsLead">
            {t("nearNote")}
          </p>
          <div className="resultList">
            {filteredNear.map((result) => <DishResult result={result} key={result.menuItemId} />)}
          </div>
        </section>
      ) : null}
    </section>
  );
}
