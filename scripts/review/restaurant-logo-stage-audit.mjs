// Offline audit of proposed logo release. Never writes to the public directory.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { restaurantCoordinateRows } from '../../apps/web/lib/restaurant-coordinate-data.ts';
import { restaurantVisuals } from '../../apps/web/lib/restaurant-visuals.ts';
import console from 'node:console';
const root=resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const dir='docs/restaurant-logo-originals/staged-20261207/';
const manifest=JSON.parse(readFileSync(resolve(root,dir+'manifest.json'),'utf8'));
const digest=b=>createHash('sha256').update(b).digest('hex');
assert.equal(manifest.activation,false);
assert.equal(manifest.cards.length,18);
const slugs=new Set(), staged=new Set();
for(const row of manifest.cards){
  assert(!slugs.has(row.slug)); slugs.add(row.slug);
  assert.equal(row.activation,false); assert.equal(row.rights,'pending');
  assert(restaurantCoordinateRows.some(([slug,name,address])=>slug===row.slug&&name===row.name&&address===row.address),row.slug+' identity mismatch');
  assert(!restaurantVisuals(row)?.logo,row.slug+' already has a runtime logo');
  for(const asset of [row.card,row.marker].filter(Boolean)){
    assert(asset.stagedPath.startsWith(dir+row.slug+'/'));
    assert(asset.proposedPublicPath.startsWith('/restaurants/'+row.slug+'/'));
    assert(/\.(png|webp|jpg)$/.test(asset.proposedPublicPath));
    assert(!existsSync(resolve(root,'apps/web/public'+asset.proposedPublicPath)),'existing public asset collision');
    const bytes=readFileSync(resolve(root,asset.stagedPath));
    let original=readFileSync(resolve(root,asset.archivePath));
    if(asset.archivePath.endsWith('.b64')) original=Buffer.from(original.toString('utf8').replace(/\s/g,''),'base64');
    assert(bytes.equals(original),asset.stagedPath+' changed bytes');
    assert.equal(digest(bytes),asset.sha256,asset.stagedPath+' digest mismatch');
    staged.add(asset.stagedPath);
  }
  if(row.marker) assert(/\.(png|webp)$/.test(row.marker.proposedPublicPath),'unsupported map asset');
}
assert.equal(staged.size,19);
assert.equal(manifest.cards.filter(r=>r.marker).length,5);
assert.equal(manifest.cards.filter(r=>r.markerHold).length,1);
console.log('18 exact identities; 19 byte-preserved staged assets; 5 native map candidates; 1 map format hold; no activation.');
