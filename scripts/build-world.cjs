// Builds packages/content/src/data/world.json from Natural Earth 1:50m (world-atlas, public domain).
// Run: (cd /tmp/wa && npm i world-atlas@2 topojson-simplify topojson-client) && NODE_PATH=/tmp/wa/node_modules node scripts/build-world.cjs
const fs = require('fs');
const path = require('path');
const simplify = require('topojson-simplify');
const topo = JSON.parse(JSON.stringify(require('world-atlas/countries-50m.json')));
delete topo.objects.land;
topo.objects.countries.geometries = topo.objects.countries.geometries
  .filter((g) => g.properties.name !== 'Antarctica')
  .map((g) => ({ type: g.type, arcs: g.arcs, id: g.id ?? (g.properties.name === 'Kosovo' ? 'XK' : undefined), properties: { n: g.properties.name } }));
let t = simplify.presimplify(topo);
t = simplify.simplify(t, simplify.quantile(t, 0.45));
t = simplify.filter(t, simplify.filterWeight(t, 0));
t.arcs = t.arcs.map((arc) => arc.map((p) => [p[0], p[1]]));
t = require('topojson-client').quantize(t, 3e4);
const out = path.join(__dirname, '../packages/content/src/data/world.json');
fs.writeFileSync(out, JSON.stringify(t));
console.log('wrote', out, fs.statSync(out).size, 'bytes');
