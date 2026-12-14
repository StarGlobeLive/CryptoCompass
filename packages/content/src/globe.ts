import { feature } from 'topojson-client';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import type { GeometryCollection, Topology } from 'topojson-specification';
import world from './data/world.json';
import { numericToAlpha2 } from './world';

export type WorldFeature = Feature<Geometry, { n: string }> & { id?: string | number; code?: string };

let cache: WorldFeature[] | null = null;

/** Country shapes (Natural Earth 1:50m, public domain), each tagged with an alpha-2 code when covered. */
export function worldFeatures(): WorldFeature[] {
  if (cache) return cache;
  const topo = world as unknown as Topology<{ countries: GeometryCollection<{ n: string }> }>;
  const fc = feature(topo, topo.objects.countries) as FeatureCollection<Geometry, { n: string }>;
  cache = fc.features.map((f) => {
    const id = f.id === undefined ? undefined : String(f.id);
    return Object.assign(f, { code: id ? numericToAlpha2[id] : undefined }) as WorldFeature;
  });
  return cache;
}
