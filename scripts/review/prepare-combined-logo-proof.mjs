/* global process, console */
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { restaurantCoordinateRows } from '../../apps/web/lib/restaurant-coordinate-data.ts';
import { restaurantVisuals as originalVisuals } from '../../apps/web/lib/restaurant-visuals.ts';
const root=process.cwd();
const plan=JSON.parse(readFileSync('docs/restaurant-logo-originals/combined-integration-plan-20261207.json','utf8'));
assert.equal(plan.activation,false); assert.equal(plan.cards.length,40);
const manifest=plan.cards, slugs=new Set(manifest.map(r=>r.slug));
assert.equal(slugs.size,40);
const original=restaurantCoordinateRows.map(([slug,name,address])=>({slug,name,address,visual:originalVisuals({name,address})}));
const files=new Map();
for(const row of manifest){
  assert.equal(row.rights,'pending'); assert.equal(row.activation,false);
  assert(original.some(r=>r.slug===row.slug&&r.name===row.name&&r.address===row.address&&!r.visual?.logo),row.slug);
  for(const a of [row.card,row.marker].filter(Boolean)){
    assert(/^\/restaurants\/[a-z0-9-]+\/(logo|marker)\.(png|webp|jpg)$/.test(a.publicPath));
    assert(a.stagedPath.startsWith('docs/restaurant-logo-originals/'));
    if(files.has(a.publicPath)){assert.equal(files.get(a.publicPath),a.sha256);continue;}
    const data=readFileSync(a.stagedPath);
    assert.equal(createHash('sha256').update(data).digest('hex'),a.sha256);
    const dest=resolve(root,'apps/web/public'+a.publicPath);
    assert(!existsSync(dest),dest);mkdirSync(dirname(dest),{recursive:true});writeFileSync(dest,data);
    files.set(a.publicPath,a.sha256);
  }
}
assert.equal(files.size,42);
const registry=manifest.map(r=>({name:r.name,address:r.address,visual:{logo:r.card.publicPath,logoSourceUrl:r.card.sourceUrl,cardBacking:r.card.backing,markerLogo:r.marker?.publicPath??null,...(r.marker?{markerBacking:r.marker.backing}:{})}}));
const src='apps/web/lib/restaurant-visuals.ts';
let code=readFileSync(src,'utf8');
const anchor='export function restaurantVisuals(restaurant: RestaurantIdentity) {';
assert.equal(code.split(anchor).length,2);
code=code.replace(anchor,'function baseRestaurantVisuals(restaurant: RestaurantIdentity) {');
const wrapper='\nconst localReviewRegistry = '+JSON.stringify(registry,null,2)+' as const;\nexport function restaurantVisuals(restaurant: RestaurantIdentity) {\n  const base = baseRestaurantVisuals(restaurant);\n  const reviewed = localReviewRegistry.find(r => normalized(r.name) === normalized(restaurant.name) && normalized(r.address) === normalized(restaurant.address));\n  if (!reviewed || base?.logo) return base;\n  return { ...(base ?? { exterior: null, interior: null, sourceUrl: reviewed.visual.logoSourceUrl }), ...reviewed.visual };\n}\n';
writeFileSync(src,code+wrapper);
writeFileSync('apps/web/tests/combined-logo-isolated-proof.test.mjs',`import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { restaurantVisuals, restaurantMarkerArtwork, restaurantCardLogoBackground } from '../lib/restaurant-visuals.ts';
const before=JSON.parse(readFileSync(new URL('../review-baseline.json',import.meta.url),'utf8'));
const plan=JSON.parse(readFileSync(new URL('../../../docs/restaurant-logo-originals/combined-integration-plan-20261207.json',import.meta.url),'utf8'));
test('40 candidate bindings, 28 marker candidates and untouched original identities',()=>{
 const bySlug=new Map(plan.cards.map(r=>[r.slug,r])); let markers=0, cards=0;
 for(const r of before){
  const v=restaurantVisuals(r); const p=bySlug.get(r.slug);
  if(!p){assert.deepEqual(v,r.visual,r.slug);continue;}
  assert.equal(v.logo,p.card.publicPath,r.slug);cards++;
  assert.equal(restaurantCardLogoBackground(v),p.card.backing==='dark'?'#242424':'#f5f2ec');
  const m=restaurantMarkerArtwork(v);assert.equal(m?.logo??null,p.marker?.publicPath??null);if(m)markers++;
  assert.equal(restaurantVisuals({name:r.name,address:'Unrelated test address 999'})?.logo??null,null);
  if(r.visual) for(const [key,value] of Object.entries(r.visual)) if(!['logo','logoSourceUrl','cardBacking','markerLogo','markerBacking'].includes(key))assert.deepEqual(v[key],value,r.slug+': '+key);
 }
 assert.equal(cards,40);assert.equal(markers,28);
});
`);
writeFileSync('apps/web/review-baseline.json',JSON.stringify(original));
console.log('Temporary local-only integration generated: 40 bindings, 42 files. No source branch changes.');
