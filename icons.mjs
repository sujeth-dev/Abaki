// Makes the favicon files from src/assets/favicon.svg: favicon.ico, icon-192.png, icon-512.png.
// Run `npm run icons` after changing the favicon. The results are committed in src/assets/.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const A = path.join(ROOT, 'src/assets');
const svg = fs.readFileSync(path.join(A, 'favicon.svg'));
const png = (n) => sharp(svg, { density: 384 }).resize(n, n).png().toBuffer();

for (const n of [192, 512]) fs.writeFileSync(path.join(A, `icon-${n}.png`), await png(n));

// ICO holding PNG images at 16, 32 and 48 px
const sizes = [16, 32, 48];
const imgs = await Promise.all(sizes.map(png));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let off = head.length;
sizes.forEach((n, i) => {
  const o = 6 + 16 * i;
  head[o] = n; head[o + 1] = n; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
  head.writeUInt32LE(imgs[i].length, o + 8); head.writeUInt32LE(off, o + 12);
  off += imgs[i].length;
});
fs.writeFileSync(path.join(A, 'favicon.ico'), Buffer.concat([head, ...imgs]));
console.log('icons written to src/assets/');
