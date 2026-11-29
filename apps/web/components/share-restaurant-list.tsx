"use client";
import { useEffect, useState } from "react";
import { encodeSharedRestaurantList, decodeSharedRestaurantList, type RestaurantList } from "../lib/map-restaurant-lists.mjs";
import { withPublicBasePath } from "../lib/public-path";
import styles from "./restaurant-map.module.css";

export function ShareRestaurantList({list}:{list:RestaurantList}) {
  const [link,setLink]=useState("");
  const [notice,setNotice]=useState("");
  async function share() {
    const hash=encodeSharedRestaurantList(list);
    if(!hash){setNotice("Deling krever 1–50 restauranter og en kort nok lenke.");return;}
    const url=new URL(withPublicBasePath("/kart/"),window.location.origin);
    url.hash=hash;
    const value=url.href;
    setLink(value);
    try {await navigator.clipboard.writeText(value);setNotice("Lenken er kopiert.");}
    catch {setNotice("Kopier lenken i feltet under.");}
  }
  return <div className={styles.listCreate}>
    <button type="button" className={styles.more} onClick={share}>Del liste</button>
    {link && <label>Delingslenke<input readOnly value={link} onFocus={event=>event.target.select()}/></label>}
    {notice && <p role="status">{notice}</p>}
    <small>Lenken inneholder listenavnet og restaurant-ID-ene. Alle med lenken kan lese den.</small>
  </div>;
}

export function ImportRestaurantList({onImport}:{onImport:(list:RestaurantList)=>boolean}) {
  const [incoming,setIncoming]=useState<RestaurantList|null>(null);
  const [notice,setNotice]=useState("");
  useEffect(()=>{
    function read(){setIncoming(decodeSharedRestaurantList(window.location.hash));setNotice("");}
    read();window.addEventListener("hashchange",read);
    return ()=>window.removeEventListener("hashchange",read);
  },[]);
  function close(){
    window.history.replaceState(null,"",window.location.pathname+window.location.search);
    setIncoming(null);
  }
  if(!incoming)return null;
  return <section className={styles.sharedListPrompt} aria-label="Delt restaurantliste">
    <strong>{incoming.name}</strong>
    <p>{incoming.slugs.length} restaurant-ID-er i den delte listen. Lagre kjente steder på denne enheten?</p>
    <div className={styles.exploreActions}>
      <button type="button" className={styles.more} onClick={()=>{if(onImport(incoming))close();else setNotice("Listen kunne ikke lagres. Ingen kjente steder, eller listegrensen er nådd.");}}>Lagre liste</button>
      <button type="button" className={styles.more} onClick={close}>Avvis</button>
    </div>
    {notice && <p role="status">{notice}</p>}
  </section>;
}
