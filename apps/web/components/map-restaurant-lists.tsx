"use client";
import { useState } from "react";
import { addRestaurantList, maxRestaurantLists, toggleRestaurantInList, type RestaurantList } from "../lib/map-restaurant-lists.mjs";
import styles from "./restaurant-map.module.css";

export function MapRestaurantLists({ slug, lists, onChange }: {slug: string; lists: RestaurantList[]; onChange: (next: RestaurantList[]) => void}) {
  const [open,setOpen] = useState(false);
  const [name,setName] = useState("");
  const [notice,setNotice] = useState("");
  function create() {
    const next=addRestaurantList(lists,name,slug);
    if (next===lists) {setNotice("Velg et nytt listenavn, eller bruk en eksisterende liste."); return;}
    onChange(next); setName(""); setNotice("Restauranten er lagt til i listen.");
  }
  return <section className={styles.personalLists} aria-label="Personlige restaurantlister">
    <button className={styles.more} type="button" aria-expanded={open} onClick={()=>setOpen(value=>!value)}>Mine lister{lists.some(list=>list.slugs.includes(slug))?" ✓":""}</button>
    {open && <>
      <p>Listene lagres på denne enheten.</p>
      <div className={styles.exploreActions}>{lists.map(list=><button className={styles.more} key={list.name} type="button" aria-pressed={list.slugs.includes(slug)} onClick={()=>onChange(toggleRestaurantInList(lists,list.name,slug))}>{list.name}</button>)}</div>
      {lists.length<maxRestaurantLists && <form onSubmit={event=>{event.preventDefault();create();}} className={styles.listCreate}>
        <label>Ny liste<input value={name} onChange={event=>{setName(event.target.value);setNotice("");}} maxLength={40} required placeholder="F.eks. Vil prøve"/></label>
        <button className={styles.more} type="submit">Opprett og legg til</button>
      </form>}
      {notice && <p role="status">{notice}</p>}
    </>}
  </section>;
}
