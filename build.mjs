// Builds the abaki site into dist/.
// Pages live in src/pages/*.mjs; shared helpers in src/lib.mjs.
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { execSync } from 'child_process';
import { layout, products, site, isNoindex, abs } from './src/lib.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, 'dist');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

// ---------- build ----------
function write(urlPath, html) {
  const file = urlPath === '/' ? 'index.html' : urlPath.replace(/^\//, '') + '.html';
  const out = path.join(DIST, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  return file;
}
function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const f of fs.readdirSync(from)) {
    const s = path.join(from, f), d = path.join(to, f);
    if (fs.statSync(s).isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}

const pageDir = path.join(ROOT, 'src/pages');
const written = [];
const indexable = [];
for (const f of fs.readdirSync(pageDir).filter((f) => f.endsWith('.mjs') && !f.startsWith('_')).sort()) {
  const mod = await import(pathToFileURL(path.join(pageDir, f)).href);
  const pages = [].concat(await mod.default());
  for (const p of pages) {
    written.push(write(p.urlPath, layout(p)));
    if (!isNoindex(p)) indexable.push(p.urlPath);
  }
}

// assets
copyDir(path.join(ROOT, 'src/assets/fonts'), path.join(DIST, 'assets/fonts'));
copyDir(path.join(ROOT, 'src/assets/svg'), path.join(DIST, 'assets/svg'));
for (const f of ['icon-192.png', 'icon-512.png']) fs.copyFileSync(path.join(ROOT, 'src/assets', f), path.join(DIST, 'assets', f));
fs.copyFileSync(path.join(ROOT, 'src/assets/favicon.ico'), path.join(DIST, 'favicon.ico'));
fs.writeFileSync(path.join(DIST, 'site.webmanifest'), JSON.stringify({ name: 'abaki', short_name: 'abaki', description: 'Baby and kids clothes from birth to six.', start_url: '/', display: 'standalone', theme_color: '#1B452D', background_color: '#FCEDE2', icons: [{ src: '/assets/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/assets/icon-512.png', sizes: '512x512', type: 'image/png' }] }, null, 2) + '\n');
for (const f of ['favicon.svg', 'apple-touch-icon.png']) if (fs.existsSync(path.join(ROOT, 'src/assets', f))) fs.copyFileSync(path.join(ROOT, 'src/assets', f), path.join(DIST, 'assets', f === 'favicon.svg' ? 'svg/favicon.svg' : f));
const js = fs.readdirSync(path.join(ROOT, 'src/js')).sort().map((f) => `// ${f}\n` + read('src/js/' + f)).join('\n');
fs.writeFileSync(path.join(DIST, 'assets/site.js'), `(function(){'use strict';\n${js}\n})();\n`);
fs.writeFileSync(path.join(DIST, 'products.json'), JSON.stringify(products, null, 1));
// dist/ gets the same routing and caching rules, without the build steps, so the
// folder can be uploaded to Vercel on its own.
{
  const v = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  for (const k of ['installCommand', 'buildCommand', 'outputDirectory']) delete v[k];
  fs.writeFileSync(path.join(DIST, 'vercel.json'), JSON.stringify(v, null, 2) + '\n');
}
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`);
// The sitemap lists only pages that Google may index (not the 404, not pages still holding placeholders).
const urls = indexable.sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b))).map((u) => abs(u));
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);

// Tailwind
const css = read('src/css/fonts.css') + '\n' + read('src/css/input.css');
fs.writeFileSync(path.join(ROOT, '.tw-input.css'), css);
execSync(`npx tailwindcss -c tailwind.config.js -i .tw-input.css -o dist/assets/site.css --minify`, { cwd: ROOT, stdio: 'pipe' });
fs.rmSync(path.join(ROOT, '.tw-input.css'));
console.log(`pages: ${written.length} written to dist/`);
