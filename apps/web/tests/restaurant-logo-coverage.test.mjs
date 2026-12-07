import assert from 'node:assert/strict';
import test from 'node:test';
import { logoCoverage } from '../scripts/restaurant-logo-coverage.mjs';

test('coverage separates missing artwork, broken paths and unresolved identities', () => {
  const make = name => ({ name, address: 'Test 1', source: 'https://example.com' });
  const profiles = { a: make('A'), b: make('B'), c: make('C'), d: { ...make('D'), identity: { status: 'former-name' } }, e: make('E') };
  const assets = {
    A: { logo: '/restaurants/brand/logo.png' },
    B: { logo: '/restaurants/brand/logo.png', markerLogo: '/restaurants/brand/marker.png' },
    C: { logo: '/restaurants/other/logo.svg' },
    E: null,
  };
  const report = logoCoverage(profiles, ({ name }) => { assert.notEqual(name, 'D'); return assets[name]; }, path => path === '/restaurants/brand/logo.png');
  assert.deepEqual(report.counts, { total: 5, active: 4, hasLogo: 2, missingLogo: 1, brokenLogo: 1, identityHold: 1, brokenMarker: 2, uniqueLogos: 1 });
  assert.equal(report.rows.find(row => row.slug === 'd').reason, 'former-name');
});

test('existing curated profiles resolve existing assets without inventing missing logos', () => {
  const report = logoCoverage();
  assert.equal(report.counts.brokenLogo, 0);
  assert.equal(report.counts.brokenMarker, 0);
  assert.equal(report.counts.active, report.counts.hasLogo + report.counts.missingLogo);
  assert.equal(report.rows.find(row => row.slug === 'lorry-restaurant-oslo').logo, '/restaurants/lorry/logo.png');
  for (const slug of ['big-horn-steakhouse-aker-brygge-oslo', 'feniqia-oslo', 'indi-spice-welhavens-gate-oslo']) {
    assert.ok(report.rows.some(row => row.slug === slug && ['missing-logo', 'has-logo'].includes(row.status)));
  }
  assert.equal(report.rows.find(row => row.slug === 'miss-gin-grunerlokka-oslo').status, 'identity-hold');
});
