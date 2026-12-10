import {describe,it,expect} from "vitest";
import {messinnReviewedMenuLink,messinnMenuLinkStatus} from "./nordic-messinn-menu-links.js";
const en="https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/abqrcbbci2UF6MEp_messinnMENUen.pdf";
const is="https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/Z_2vZuvxEdbNPCjS_messinnmat.pdf";
describe("Messinn exact reviewed English PDF",()=>{
 it("accepts only the sole reviewed English link and holds conflicting localization",()=>{
  expect(messinnReviewedMenuLink(new Set([en]),en,true)).toBe(true);
  expect(messinnReviewedMenuLink(new Set([en,is]),en,true)).toBe(false);
  expect(messinnMenuLinkStatus(new Set([en,is]),en,true)).toBe("competing-localized-menu-held");
  expect(messinnMenuLinkStatus(new Set([en]),en,true)).toBe("single-reviewed-source");
  expect(messinnMenuLinkStatus(new Set([en,"https://example.com/menu.pdf"]),en,true)).toBe("unknown-alternate-menu-held");
  expect(messinnMenuLinkStatus(new Set([en,is]),en,false)).toBe("identity-unverified");
 });
 it("rejects different identity, unknown alternate links and wrong address",()=>{
  for(const [links,source,address] of [
   [[is],en,true],[[en,is],is,true],[[en,"https://example.com/menu.pdf"],en,true],
   [[en,is,"https://example.com/menu.pdf"],en,true],[[en,is],en,false],
   [[en+"?other=1"],en,true],[[],en,true]
  ] as const)expect(messinnReviewedMenuLink(new Set(links),source,address)).toBe(false);
 });
});
