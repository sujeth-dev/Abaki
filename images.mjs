// Makes the web images in dist/img from the high-resolution originals in originals/.
// Each image gets WebP copies at up to three widths, plus a manifest the build reads.
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const ORIG = 'originals';
const OUT = 'dist/img';
const WIDTHS = [480, 960, 1600];
const products = JSON.parse(fs.readFileSync('src/data/products.json', 'utf8'));

const map = {
  'home/hero-desktop': '01-Homepage/A1-Little-Steps-Desktop.png',
  'home/hero-mobile': '01-Homepage/A2-Little-Steps-Mobile.png',
  'home/hero-comfort': '01-Homepage/A3-Comfort.png',
  'home/hero-collections': '01-Homepage/A4-Collections.png',
  'age/newborn': '02-Shop-by-Age/B1-Newborn-0-3m.png',
  'age/infants': '02-Shop-by-Age/B2-Infants-3-12m.png',
  'age/toddlers': '02-Shop-by-Age/B3-Toddlers-1-3y.png',
  'age/kids': '02-Shop-by-Age/B4-Kids-3-6y.png',
  'collections/playwear': '03-Collections/C1-Playwear.png',
  'collections/occasion-wear': '03-Collections/C2-Occasion-Wear.png',
  'collections/everyday-essentials': '03-Collections/C3-Everyday-Essentials.png',
  'collections/new-arrivals': '03-Collections/C4-New-Arrivals.png',
  'story/mother-and-baby': '04-Story/D1-Mother-and-Baby.png',
  'story/puddle-day': '04-Story/D2-Puddle-Day.png',
  'story/crawling': '04-Story/D3-Crawling.png',
  'story/odd-socks': '04-Story/D4-Odd-Socks.png',
  'story/big-hug': '04-Story/D5-Big-Hug.png',
  'story/hide-and-seek': '04-Story/D6-Hide-and-Seek.png',
  'extra/boy-elephant-portrait': '04-Extra/boy-elephant-portrait.png',
  'extra/boy-elephant-wide': '04-Extra/boy-elephant-wide.png',
};
const find = (dir, prefix) => {
  const hit = fs.readdirSync(path.join(ORIG, dir)).find(f => f.startsWith(prefix));
  if (!hit) throw new Error(`No original starting ${prefix} in ${dir}`);
  return path.join(dir, hit);
};
for (const p of products) {
  map[`products/${p.slug}/card`] = find('05-Products', `E${p.id}-`);
  const gal = find('06-Product-Gallery', `${p.id}-`);
  map[`products/${p.slug}/flat-lay`] = path.join(gal, '01-Flat-Lay.png');
  map[`products/${p.slug}/detail`] = path.join(gal, '02-Detail.png');
  map[`products/${p.slug}/worn`] = path.join(gal, '03-Worn.png');
}

const manifest = {};
let made = 0;
await Promise.all(Object.entries(map).map(async ([name, rel]) => {
  const src = path.join(ORIG, rel);
  const meta = await sharp(src).metadata();
  const widths = WIDTHS.filter(w => w < meta.width).concat(meta.width > 1600 ? [] : [meta.width]).slice(0, 3);
  const list = [...new Set(widths.map(w => Math.min(w, 1600)))];
  manifest[name] = { w: meta.width, h: meta.height, widths: list };
  for (const w of list) {
    const out = path.join(OUT, `${name}-${w}.webp`);
    if (fs.existsSync(out) && fs.statSync(out).mtimeMs > fs.statSync(src).mtimeMs) continue;
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await sharp(src).resize({ width: w }).webp({ quality: 82, effort: 5 }).toFile(out);
    made++;
  }
}));
// Social preview image and app icon
await sharp(path.join(ORIG, map['home/hero-desktop'])).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 84 }).toFile(path.join(OUT, 'social-preview.jpg'));
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 1));
console.log(`images: ${Object.keys(manifest).length} images, ${made} files written`);
