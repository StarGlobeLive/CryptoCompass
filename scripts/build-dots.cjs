// Builds packages/content/src/data/dots.json: an evenly spaced dot grid over land (Stripe/GitHub globe style),
// grouped by country id so covered jurisdictions can be drawn solid and the rest as dots.
// Run from repo root: node scripts/build-dots.cjs
const fs = require('fs');
const path = require('path');
const req = (m, from) => require(require.resolve(m, { paths: [path.join(__dirname, '..', from)] }));
const { feature } = req('topojson-client', 'packages/content');
const { geoContains, geoBounds } = req('d3-geo', 'apps/web');
const topo = require('../packages/content/src/data/world.json');
const fc = feature(topo, topo.objects.countries);
const STEP = 1.2;
const out = {};
let n = 0;
for (const f of fc.features) {
  const key = f.id !== undefined ? String(f.id) : 'n:' + f.properties.n;
  let [[x0, y0], [x1, y1]] = geoBounds(f);
  if (x1 < x0) { x0 = -180; x1 = 180; }
  const pts = [];
  for (let lat = -84 + STEP / 2; lat < 84; lat += STEP) {
    if (lat < y0 - STEP || lat > y1 + STEP) continue;
    const ring = Math.max(1, Math.round((360 * Math.cos((lat * Math.PI) / 180)) / STEP));
    const dl = 360 / ring;
    for (let i = 0; i < ring; i++) {
      const lon = -180 + (i + (Math.round(lat / STEP) % 2 ? 0.5 : 0)) * dl;
      if (lon < x0 - dl || lon > x1 + dl) continue;
      if (geoContains(f, [lon, lat])) pts.push(Math.round(lon * 10), Math.round(lat * 10));
    }
  }
  if (pts.length) { out[key] = (out[key] || []).concat(pts); n += pts.length / 2; }
}
const file = path.join(__dirname, '../packages/content/src/data/dots.json');
fs.writeFileSync(file, JSON.stringify(out));
console.log('dots', n, 'bytes', fs.statSync(file).size);
