// Builds the abaki site into dist/.
// Pages live in src/pages/*.mjs; shared helpers in src/lib.mjs.
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { execSync } from 'child_process';
import { layout, products, site } from './src/lib.mjs';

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
for (const f of fs.readdirSync(pageDir).filter((f) => f.endsWith('.mjs') && !f.startsWith('_')).sort()) {
  const mod = await import(pathToFileURL(path.join(pageDir, f)).href);
  const pages = [].concat(await mod.default());
  for (const p of pages) written.push(write(p.urlPath, layout(p)));
}

// assets
copyDir(path.join(ROOT, 'src/assets/fonts'), path.join(DIST, 'assets/fonts'));
copyDir(path.join(ROOT, 'src/assets/svg'), path.join(DIST, 'assets/svg'));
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
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.siteUrl.replace(/\/$/, '')}/sitemap.xml\n`);
const urls = written.filter((f) => f !== '404.html').map((f) => site.siteUrl.replace(/\/$/, '') + '/' + f.replace(/(index)?\.html$/, ''));
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);

// Tailwind
const css = read('src/css/fonts.css') + '\n' + read('src/css/input.css');
fs.writeFileSync(path.join(ROOT, '.tw-input.css'), css);
execSync(`npx tailwindcss -c tailwind.config.js -i .tw-input.css -o dist/assets/site.css --minify`, { cwd: ROOT, stdio: 'pipe' });
fs.rmSync(path.join(ROOT, '.tw-input.css'));
console.log(`pages: ${written.length} written to dist/`);
