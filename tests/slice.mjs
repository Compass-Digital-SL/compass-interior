// node tests/slice.mjs <file in tests/output, no extension> <out width> <slice height> : cuts a long screenshot into readable pieces
import sharp from 'sharp';
const [n, w = 900, step = 3600] = process.argv.slice(2), f = `tests/output/${n}.jpg`, m = await sharp(f).metadata();
await Promise.all(Array.from({ length: Math.ceil(m.height / step) }, (_, i) => sharp(f).extract({ left: 0, top: i * step, width: m.width, height: Math.min(step, m.height - i * step) }).resize({ width: Math.min(+w, m.width) }).jpeg({ quality: 72 }).toFile(`tests/output/${n}-${i}.jpg`)));
console.log(m.width, m.height);
