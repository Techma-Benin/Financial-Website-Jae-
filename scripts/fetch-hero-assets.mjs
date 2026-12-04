// Downloads the free (CC0) Poly Haven assets used by /hero-lab into public/.
// Run once: node scripts/fetch-hero-assets.mjs
// Source and licence: https://polyhaven.com/license (CC0, no attribution required).
import { access, mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const UA = { "User-Agent": "gh2-hero-lab-asset-fetch/1.0" };
const MODELS = [
  ["pocket_watch", "2k"],
  ["office_notepads", "1k"],
  ["clipboard", "1k"],
  ["round_spectacles", "1k"],
  ["stationery_supplies", "1k"],
  ["potted_plant_01", "1k"],
  ["magnifying_glass_01", "1k"],
  ["chess_set", "1k"],
  ["seadogs_compass", "2k"],
  ["rock_09", "1k"],
  ["mid_century_lounge_chair", "1k"],
  ["modern_coffee_table_01", "1k"],
  ["side_table_tall_01", "1k"],
];
const HDRIS = [
  ["studio_small_09", "1k"],
  ["lakeside_sunrise", "2k"],
];
const MAPS = { Diffuse: "Diffuse.jpg", nor_gl: "nor_gl.jpg", Rough: "Rough.jpg" };
const WOODS = [
  ["natural_walnut_veneer", "2k", MAPS, "public/textures/oak"],
  ["white_oak_veneer", "2k", MAPS, "public/textures/white-oak"],
];

async function get(url) {
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return Buffer.from(await r.arrayBuffer());
}
async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}
async function save(path, buf) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, buf);
}
const files = async (id) => JSON.parse((await get(`https://api.polyhaven.com/files/${id}`)).toString());

for (const [id, res] of MODELS) {
  const dir = join("public/models", id);
  if (await exists(join(dir, `${id}.gltf`))) continue;
  const g = (await files(id)).gltf[res].gltf;
  await save(join(dir, `${id}.gltf`), await get(g.url));
  for (const [p, v] of Object.entries(g.include ?? {})) await save(join(dir, p), await get(v.url));
  console.log("model", id);
}
for (const [id, res] of HDRIS) {
  if (await exists(join("public/hdri", `${id}_${res}.hdr`))) continue;
  const h = (await files(id)).hdri[res].hdr;
  await save(join("public/hdri", `${id}_${res}.hdr`), await get(h.url));
  console.log("hdri", id);
}
for (const [id, res, maps, dir] of WOODS) {
  const f = await files(id);
  for (const [k, name] of Object.entries(maps)) {
    if (!(await exists(join(dir, name)))) await save(join(dir, name), await get(f[k][res].jpg.url));
  }
  console.log("texture", id);
}
console.log("done");
