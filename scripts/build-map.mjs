// Build-time: project Bangladesh GeoJSON to static SVG paths -> src/data/bd-map.json
// Run: node scripts/build-map.mjs
// Data: geoBoundaries BGD ADM2 (CC BY 3.0 IGO, BBS / OCHA ROAP), ADM1 (CC0), Natural Earth rivers (public domain).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { geoMercator, geoPath, geoContains, geoCentroid, geoBounds } from "d3-geo";
import { DISTRICTS, DIVISIONS } from "./geo-names.mjs";

const load = (f) => JSON.parse(readFileSync(new URL(`../design/geo/${f}`, import.meta.url), "utf8"));
const adm2 = load("bgd-adm2.geojson");
const adm1 = load("bgd-adm1.geojson");
const rivers = load("rivers10m.json");

// geoBoundaries rings are clockwise-wound the "wrong" way for d3 in some files; d3 treats
// a ring covering > hemisphere as inverted. Fix by reversing when area is huge.
import { geoArea } from "d3-geo";
function fixWinding(fc) {
  for (const f of fc.features) {
    if (geoArea(f) > 2 * Math.PI) {
      const g = f.geometry;
      const rev = (poly) => poly.map((r) => r.slice().reverse());
      g.coordinates = g.type === "Polygon" ? rev(g.coordinates) : g.coordinates.map(rev);
    }
  }
}
fixWinding(adm2);
fixWinding(adm1);

const W = 1000, H = 1200;
const projection = geoMercator().fitExtent([[20, 20], [W - 20, H - 20]], adm1);
const rawPath = geoPath(projection).digits(1);
// Shrink SVG: round to 0.5px, drop points closer than `tol` px to the last kept point.
function simplify(d, tol = 1.6) {
  if (!d) return d;
  return d.replace(/M([^MZ]+)(Z?)/g, (_, body, z) => {
    const pts = body.split("L").map((p) => p.split(",").map((n) => Math.round(+n * 2) / 2));
    const kept = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      const [x0, y0] = kept[kept.length - 1];
      if (Math.hypot(pts[i][0] - x0, pts[i][1] - y0) >= tol) kept.push(pts[i]);
    }
    kept.push(pts[pts.length - 1]);
    if (z && kept.length < 4) return "";
    return "M" + kept.map((p) => p.join(",")).join("L") + z;
  });
}
const path = Object.assign((f) => simplify(rawPath(f)), { bounds: (f) => rawPath.bounds(f) });

const round = ([x, y]) => [Math.round(x * 10) / 10, Math.round(y * 10) / 10];

const divisions = adm1.features.map((f) => {
  const name = f.properties.shapeName;
  const meta = DIVISIONS[name];
  if (!meta) throw new Error(`No division meta for ${name}`);
  return { id: meta[0], en: meta[1], bn: meta[2], d: path(f), feature: f };
});

const districts = adm2.features.map((f) => {
  const name = f.properties.shapeName;
  const meta = DISTRICTS[name];
  if (!meta) throw new Error(`No district meta for ${name}`);
  const c = geoCentroid(f);
  // Coastal districts can have a centroid at sea: vote by the district's own vertices.
  const verts = (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates).flat(2).filter((_, i) => i % 5 === 0);
  const votes = divisions.map((v) => verts.filter((p) => geoContains(v.feature, p)).length);
  const div = divisions[votes.indexOf(Math.max(...votes))];
  if (!div) throw new Error(`No division contains ${name}`);
  // Pin point must sit on land inside the district: else use centroid of its largest polygon.
  let pin = c;
  if (!geoContains(f, c) && f.geometry.type === "MultiPolygon") {
    const polys = f.geometry.coordinates.map((p) => ({ type: "Polygon", coordinates: p }));
    polys.sort((a, b) => geoArea(b) - geoArea(a));
    pin = geoCentroid(polys[0]);
  }
  if (!geoContains(f, pin)) console.warn(`pin outside district: ${name}`);
  const [cx, cy] = round(projection(pin));
  const b = path.bounds(f);
  return {
    id: meta[0], en: meta[1], bn: meta[2], division: div.id,
    d: path(f), cx, cy,
    bbox: b.flat().map((n) => Math.round(n)),
  };
});

// Outline = union approximated by the division paths drawn together (no stroke seams needed).
const [[minLon, minLat], [maxLon, maxLat]] = geoBounds(adm1);
const inBox = ([lon, lat]) => lon >= minLon - 0.3 && lon <= maxLon + 0.3 && lat >= minLat - 0.3 && lat <= maxLat + 0.3;
const riverPaths = [];
for (const f of rivers.features) {
  if (!f.geometry) continue;
  const lines = f.geometry.type === "LineString" ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const line of lines) {
    const clipped = line.filter(inBox);
    if (clipped.length < 3) continue;
    const d = path({ type: "LineString", coordinates: clipped });
    if (d) riverPaths.push({ name: f.properties.name ?? null, d });
  }
}

const out = {
  viewBox: `0 0 ${W} ${H}`,
  width: W, height: H,
  attribution: "Boundaries: geoBoundaries (BBS, OCHA ROAP), CC BY 3.0 IGO. Rivers: Natural Earth.",
  divisions: divisions.map(({ feature, ...rest }) => {
    const b = path.bounds(feature);
    return { ...rest, bbox: b.flat().map((n) => Math.round(n)) };
  }),
  districts,
  rivers: riverPaths,
};

// Self-check: 64 districts, 8 divisions, every district inside the viewBox.
console.assert(districts.length === 64, "expected 64 districts");
console.assert(divisions.length === 8, "expected 8 divisions");
for (const d of districts) console.assert(d.cx > 0 && d.cx < W && d.cy > 0 && d.cy < H, `centroid out of box: ${d.id}`);

mkdirSync(new URL("../src/data/", import.meta.url), { recursive: true });
writeFileSync(new URL("../src/data/bd-map.json", import.meta.url), JSON.stringify(out));
// Small meta file for client components (no path data, so it stays out of the JS bundle's weight).
const meta = {
  width: W, height: H,
  districts: districts.map(({ d, ...rest }) => rest),
  divisions: out.divisions.map(({ d, ...rest }) => rest),
};
writeFileSync(new URL("../src/data/bd-meta.json", import.meta.url), JSON.stringify(meta));
console.log(`districts ${districts.length}, divisions ${divisions.length}, rivers ${riverPaths.length}, bytes ${JSON.stringify(out).length}`);
