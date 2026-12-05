"use client";
import { usePreviewLocale } from "./language-preview";
import { keyserOrderingSource, menuOrderingNotice } from "../lib/menu-ordering-notice";

export function MenuOrderingNotice({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const locale = usePreviewLocale();
  const notice = menuOrderingNotice(slug, locale);
  if (!notice) return null;
  // The compact variant lives inside a map list button; no nested links.
  if (compact) return <span>{notice}</span>;
  return <p><strong>{notice}</strong>{" "}<a href={keyserOrderingSource} target="_blank" rel="noopener noreferrer">↗</a></p>;
}
