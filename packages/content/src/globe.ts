import { feature } from 'topojson-client';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import type { GeometryCollection, Topology } from 'topojson-specification';
import world from './data/world.json';
import dots from './data/dots.json';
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

let dotCache: { code?: string; pts: Float32Array }[] | null = null;

/** Evenly spaced land dots (about 1.2° apart), grouped per country. Coordinates are [lon, lat] pairs in degrees. */
export function landDots(): { code?: string; pts: Float32Array }[] {
  if (dotCache) return dotCache;
  dotCache = Object.entries(dots as Record<string, number[]>).map(([key, raw]) => ({
    code: key.startsWith('n:') ? undefined : numericToAlpha2[key],
    pts: Float32Array.from(raw, (v) => v / 10),
  }));
  return dotCache;
}
