// node tools/drawings.mjs : turns photographs into the ink drawings used for "form".
// Dividing a photo by its own blur leaves only edges, which read as pencil line on paper.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const names = process.argv.slice(2).length ? process.argv.slice(2) : ['hero', 'dark-room', 'walnut-living', 'court-living'];
mkdirSync('src/assets/drawings', { recursive: true });
const ink = [48, 37, 31], paper = [248, 246, 240];

await Promise.all(names.map(async (n) => {
  const base = sharp(`src/assets/photos/${n}.jpg`).resize(2000, 2000, { fit: 'inside' }).greyscale().median(5);
  const { data: a, info } = await base.clone().raw().toBuffer({ resolveWithObject: true });
  const b = await sharp(a, { raw: { width: info.width, height: info.height, channels: 1 } }).blur(5).toColourspace('b-w').raw().toBuffer();
  const out = Buffer.alloc(a.length * 3);
  for (let i = 0; i < a.length; i++) {
    const line = Math.min(1, (a[i] + 14) / (b[i] + 14));           // 1 on flat areas, lower on edges
    const t = Math.min(1, Math.max(0, (line - 0.62) / 0.33)) ** 1.5; // push faint noise back to paper
    const wash = n === 'hero' ? 0 : 0.1, shade = 1 - wash * (1 - b[i] / 255); // a thin wash keeps depth; the hero sits on bare paper
    for (let c = 0; c < 3; c++) out[i * 3 + c] = ink[c] + (paper[c] * shade - ink[c]) * t;
  }
  await sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } }).webp({ quality: 70 }).toFile(`src/assets/drawings/${n}.webp`);
  console.log(n, info.width, info.height);
}));
