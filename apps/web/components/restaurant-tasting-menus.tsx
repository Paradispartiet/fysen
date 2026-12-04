import type { TastingMenuOffer } from "@fysen/contracts";
import { listedTastingMenus, tastingMenuConditions, tastingMenuPriceLabel } from "../lib/restaurant-tasting-menus";
import styles from "./map-restaurant-menu.module.css";

export function RestaurantTastingMenus({ offers, now }: { offers: readonly TastingMenuOffer[]; now: Date }) {
  const visible = listedTastingMenus(offers, now);
  if (!visible.length) return null;
  return <section className={styles.packages} aria-label="Smaksmenyer">
    <h3>Smaksmenyer</h3>
    <p className={styles.visualNote}>Prisen gjelder hele menyen. Se restaurantens vilkår og bekreft tilgjengelighet hos restauranten.</p>
    <ul className={styles.menu}>
      {visible.map(offer => <li className={styles.item} key={offer.id}>
        <div className={styles.packageIdentity}><strong>{offer.name}</strong><span>{tastingMenuPriceLabel(offer)}</span></div>
        <p>{offer.courseCount}{offer.additionalCourses ? "+" : ""} retter</p>
        {tastingMenuConditions(offer).length > 0 && <ul className={styles.packageConditions}>{tastingMenuConditions(offer).map((condition,index)=><li key={index}>{condition}</li>)}</ul>}
        {offer.courses?.length ? <details><summary>Retter i menyen</summary><ol className={styles.packageConditions}>{offer.courses.map((course,index)=><li key={index}>{course.name}{course.description ? " – "+course.description : ""}</li>)}</ol></details> : null}
        <small><time dateTime={offer.observedAt}>{offer.observedAt.slice(0,10)}</time> · <a href={offer.sourceUrl} target="_blank" rel="noopener noreferrer">Menykilde ↗</a></small>
      </li>)}
    </ul>
  </section>;
}
