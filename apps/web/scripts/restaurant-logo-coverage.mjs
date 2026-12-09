// Read-only coverage audit. The existing facts and visual resolver are authoritative.
import { existsSync, statSync } from 'node:fs';
import { URL, fileURLToPath, pathToFileURL } from 'node:url';
import process from 'node:process';
import console from 'node:console';
import { resolve } from 'node:path';
import { restaurantProfileFacts } from '../lib/restaurant-profile-facts.ts';
import { restaurantVisuals, restaurantMarkerArtwork } from '../lib/restaurant-visuals.ts';

const publicRoot = fileURLToPath(new URL('../public/', import.meta.url));
function localAssetExists(asset) {
  if (!/^\/restaurants\/[a-z0-9-]+\/[a-z0-9-]+\.(?:svg|png|webp|jpe?g|avif)$/u.test(asset)) return false;
  const path = resolve(publicRoot, '.' + asset);
  return existsSync(path) && statSync(path).isFile();
}

export function logoCoverage(profiles = restaurantProfileFacts, visualFor = restaurantVisuals, assetExists = localAssetExists) {
  const rows = Object.entries(profiles).sort(([a], [b]) => a.localeCompare(b)).map(([slug, facts]) => {
    const identity = { slug, name: facts.name, address: facts.address };
    if (facts.identity) return { ...identity, status: 'identity-hold', reason: facts.identity.status };
    const visuals = visualFor(identity);
    const logo = visuals?.logo ?? null;
    const marker = restaurantMarkerArtwork(visuals)?.logo ?? null;
    return {
      ...identity,
      status: !logo ? 'missing-logo' : assetExists(logo) ? 'has-logo' : 'broken-logo',
      logo,
      marker,
      markerBroken: Boolean(marker && !assetExists(marker)),
      researchUrl: facts.website ?? facts.source ?? null,
    };
  });
  const count = status => rows.filter(row => row.status === status).length;
  const active = rows.length - count('identity-hold');
  const hasLogo = count('has-logo');
  return {
    scope: 'curated restaurant profiles only, not the complete restaurant catalog',
    counts: {
      total: rows.length, active, hasLogo, missingLogo: count('missing-logo'),
      brokenLogo: count('broken-logo'), identityHold: count('identity-hold'),
      brokenMarker: rows.filter(row => row.markerBroken).length,
      uniqueLogos: new Set(rows.filter(row => row.status === 'has-logo').map(row => row.logo)).size,
    },
    rows,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const report = logoCoverage();
  console.log(JSON.stringify(report, null, 2));
  if (report.counts.brokenLogo || report.counts.brokenMarker) process.exitCode = 1;
}
