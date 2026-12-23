// node tests/sheet.mjs <out> <column width> <slice height> <names in tests/output, no extension>... : long screenshots cut into columns, side by side
import sharp from 'sharp';
const [out, w, step, ...names] = process.argv.slice(2), W = +w, S = +step, tiles = [];
for (const n of names) {
  const buf = await sharp(`tests/output/${n}.jpg`).resize({ width: W }).toBuffer(), { height } = await sharp(buf).metadata();
  for (let y = 0; y < height; y += S) tiles.push(await sharp(buf).extract({ left: 0, top: y, width: W, height: Math.min(S, height - y) }).toBuffer());
}
await sharp({ create: { width: tiles.length * (W + 16), height: S, channels: 3, background: '#f0f' } }).composite(tiles.map((input, i) => ({ input, left: i * (W + 16), top: 0 }))).jpeg({ quality: 78 }).toFile(`tests/output/${out}.jpg`);
console.log(out, tiles.length);
