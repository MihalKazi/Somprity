// Build-time: crop deck illustrations (design/source/pptx-media) to web assets in public/art.
// Provenance: Team Nirbhoy proposal deck illustrations, used with the team's permission.
import sharp from "sharp";
const src = (n) => `design/source/pptx-media/image${n}.png`;
const jobs = [
  // name, source, crop {left, top, width, height} in 1672x941 source px
  ["faiths-map", 11, { left: 660, top: 40, width: 1012, height: 901 }],
  ["youth-table", 13, { left: 600, top: 250, width: 1072, height: 691 }],
  ["fact-check", 10, { left: 600, top: 370, width: 1072, height: 571 }],
  ["campaign-reel", 21, { left: 700, top: 330, width: 972, height: 611 }],
  ["community-books", 7, { left: 560, top: 0, width: 1112, height: 941 }],
  ["reel-photos", 6, { left: 520, top: 360, width: 1152, height: 581 }],
  ["community-board", 12, { left: 1000, top: 260, width: 672, height: 681 }],
  ["desk-band", 16, { left: 0, top: 560, width: 1672, height: 381 }],
  ["polaroid-river", 20, { left: 30, top: 650, width: 440, height: 291 }],
  ["polaroid-alley", 20, { left: 1285, top: 55, width: 340, height: 365 }],
  ["hero-people-bw", 9, { left: 0, top: 0, width: 1672, height: 941 }],
  ["hero-people-bw-m", 9, { left: 700, top: 180, width: 972, height: 761 }],
  ["v-claim", 10, { left: 600, top: 400, width: 300, height: 330 }],
  ["v-check", 10, { left: 740, top: 470, width: 540, height: 420 }],
  ["v-books", 10, { left: 1120, top: 370, width: 552, height: 540 }],
  ["v-faiths", 11, { left: 810, top: 110, width: 862, height: 195 }],
  ["map-scene", 20, { left: 0, top: 0, width: 1672, height: 941 }],
];
for (const [name, n, crop] of jobs) {
  const m = await sharp(src(n)).metadata();
  crop.width = Math.min(crop.width, m.width - crop.left);
  crop.height = Math.min(crop.height, m.height - crop.top);
  const img = sharp(src(n)).extract(crop);
  await img.clone().webp({ quality: 80 }).toFile(`public/art/${name}.webp`);
  await img.clone().avif({ quality: 55 }).toFile(`public/art/${name}.avif`);
}
const team = [["jobair", 19], ["rohan", 18], ["fahim", 14], ["alif", 17]];
for (const [name, n] of team) {
  const meta = await sharp(src(n)).metadata();
  // rohan's source has coloured blocks at the bottom: keep the top 72% only
  const usableH = name === "rohan" ? Math.round(meta.height * 0.72) : meta.height;
  const side = Math.min(meta.width, usableH);
  await sharp(src(n)).extract({ left: Math.round((meta.width - side) / 2), top: 0, width: side, height: side })
    .resize(480, 480).webp({ quality: 82 }).toFile(`public/team/${name}.webp`);
}
console.log("art done");
