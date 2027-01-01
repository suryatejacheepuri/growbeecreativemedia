import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "/cursor/stores/self/media/logos";
const OUT = "public/logos";
const MAX_WIDTH = 512;

const files = [
  ["growbee.jpg", "growbee"],
  ["rayudu-gari-military-hotel.jpg", "rayudu-gari-military-hotel"],
  ["zeeshan-rajahmundry.jpg", "zeeshan-rajahmundry"],
  ["fisherman-catch.jpg", "fisherman-catch"],
  ["andhra-military-hotel.jpg", "andhra-military-hotel"],
];

const dimensions = {};

await fs.mkdir(OUT, { recursive: true });

for (const [srcName, base] of files) {
  const input = path.join(SRC, srcName);
  const pipeline = sharp(input).rotate().resize({
    width: MAX_WIDTH,
    withoutEnlargement: true,
  });
  const meta = await pipeline.clone().metadata();
  dimensions[base] = { width: meta.width, height: meta.height };

  await pipeline
    .clone()
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(OUT, `${base}.jpg`));
  await pipeline.clone().webp({ quality: 86 }).toFile(path.join(OUT, `${base}.webp`));
  await pipeline.clone().avif({ quality: 65 }).toFile(path.join(OUT, `${base}.avif`));
}

console.log(JSON.stringify(dimensions, null, 2));