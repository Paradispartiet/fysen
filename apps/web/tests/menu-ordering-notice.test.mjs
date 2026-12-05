import assert from "node:assert/strict";
import test from "node:test";
import { menuOrderingNotice, keyserOrderingSource } from "../lib/menu-ordering-notice.ts";
test("Keyser ordering restriction is scoped to exact venue and source", () => {
  assert.match(menuOrderingNotice("keyser-social-oslo","nb"), /mandag–onsdag/u);
  assert.match(menuOrderingNotice("keyser-social-oslo","en"), /Monday–Wednesday only/u);
  assert.match(menuOrderingNotice("keyser-social-oslo","se"), /Monday–Wednesday only/u);
  assert.equal(menuOrderingNotice("kanpai-izakaya-oslo","nb"), null);
  assert.equal(menuOrderingNotice("keyser-social-other","nb"), null);
  assert.equal(keyserOrderingSource, "https://keysersocial.no/meny");
});
