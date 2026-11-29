"use client";

import { useState } from "react";
import { editorialRestaurantLists, filterEditorialRestaurants } from "../lib/map-editorial-lists.mjs";
import type { MapFeature } from "../lib/fysen-map-foundation.mjs";
import { restaurantVisuals } from "../lib/restaurant-visuals";
import { withPublicBasePath } from "../lib/public-path";
import { ExploreRestaurantPhoto, restaurantExplorePhoto } from "./explore-restaurant-photo";
import styles from "./restaurant-map.module.css";

function GuideCover({features}:{features:MapFeature[]}) {
  const photo = features.find(feature=>restaurantExplorePhoto(feature.properties));
  const logo = features.map(feature=>restaurantVisuals(feature.properties)?.logo).find(value=>Boolean(value));
  const [failed,setFailed] = useState(false);
  if(photo) return <ExploreRestaurantPhoto key={photo.id} restaurant={photo.properties}/>;
  if(logo && !failed) return <img className={styles.guideLogo} src={withPublicBasePath(logo)} alt="Restaurantlogo fra guiden" width={96} height={48} loading="lazy" decoding="async" onError={()=>setFailed(true)}/>;
  return null;
}

export function EditorialRestaurantGuides({features,selected,onSelect}:{features:MapFeature[];selected:string;onSelect:(id:string)=>void}) {
  const [open,setOpen]=useState(false);
  return <div className={styles.editorialGuides}>
    <button className={styles.more} type="button" aria-expanded={open} onClick={()=>setOpen(value=>!value)}>{open?"Skjul restaurantguider":"Vis restaurantguider"}</button>
    {open && <div className={styles.guideGrid}>
      {editorialRestaurantLists.map(list=>{
        const eligible=filterEditorialRestaurants(features,list.id);
        return <button className={styles.guideCard} key={list.id} type="button" aria-pressed={selected===list.id} disabled={!eligible.length} onClick={()=>onSelect(selected===list.id?"":list.id)}>
          <GuideCover key={eligible.map(feature=>feature.id).join(",")} features={eligible}/>
          <strong>{list.name}</strong>
          <small>{list.description}</small>
          <small>{eligible.length} av {list.slugs.length} steder passer filtrene</small>
        </button>;
      })}
    </div>}
  </div>;
}
