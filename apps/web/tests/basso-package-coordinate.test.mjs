import { test } from "node:test";
import assert from "node:assert/strict";
import { exactBassoAddressPoint } from "../../../scripts/probe-basso-package-coordinate.mjs";
const hit={adressetekst:"Storgata 10B",kommunenummer:"0301",postnummer:"0155",poststed:"OSLO",representasjonspunkt:{lat:59.91,lon:10.75}};
test("coordinate evidence requires exact registered subunit address",()=>{
  assert.equal(exactBassoAddressPoint({adresser:[hit]}).matchedAddress,"Storgata 10B");
  for(const variant of [{...hit,adressetekst:"Storgata 10"},{...hit,kommunenummer:"0302"},{...hit,postnummer:"0181"},{...hit,representasjonspunkt:{lat:0,lon:0}}])
    assert.throws(()=>exactBassoAddressPoint({adresser:[variant]}));
  assert.throws(()=>exactBassoAddressPoint({adresser:[hit,hit]}));
});
