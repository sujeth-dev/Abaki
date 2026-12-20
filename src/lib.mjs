// Shared helpers, header, footer and page layout for the abaki site.
// Placeholders (WhatsApp number, email, policies...) live in src/data/site.json.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
export const site = JSON.parse(read('src/data/site.json'));
export const products = JSON.parse(read('src/data/products.json'));
const manifestPath = path.join(DIST, 'img/manifest.json');
if (!fs.existsSync(manifestPath)) {
  console.error('dist/img is missing. Run `npm run images` first (or `npm run build`).');
  process.exit(1);
}
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

const BUILD_ID = Date.now().toString(36);

// ---------- helpers ----------
export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Escape text and mark every [bracketed placeholder] so it is easy to find.
export const t = (s = '') => esc(s).replace(/\[([^\]]+)\]/g, '<span data-placeholder>[$1]</span>');
export const slugify = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const rupees = (n) => (n == null ? '₹ [price]' : '₹ ' + Number(n).toLocaleString('en-IN'));

export function img(name, alt, { sizes = '100vw', cls = '', style = '', eager = false, pos = '' } = {}) {
  const m = manifest[name];
  if (!m) throw new Error('Unknown image ' + name);
  const largest = m.widths[m.widths.length - 1];
  const srcset = m.widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ');
  const st = [style, pos ? `object-position:${pos}` : ''].filter(Boolean).join(';');
  return `<img src="/img/${name}-${largest}.webp" srcset="${srcset}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''}${st ? ` style="${st}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
export const svgImg = (file, alt, w, h, cls = '', eager = false) => `<img src="/assets/svg/${file}" alt="${esc(alt)}" width="${w}" height="${h}"${cls ? ` class="${cls}"` : ''}${eager ? '' : ' loading="lazy"'}>`;

export function waLink(message) {
  const num = String(site.whatsappNumber || '').replace(/\D/g, '');
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}
// Launch mode. `soon` swaps placeholder text for plain "shared at launch" wording.
// Order buttons use WhatsApp once a number is set; until then they email us instead.
export const soon = !!site.launchingSoon;
export const orderLive = String(site.whatsappNumber || '').replace(/\D/g, '').length > 0;
export const txt = (key) => {
  const get = (o) => key.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  const v = soon ? get(site.launch || {}) : undefined;
  return v !== undefined ? v : get(site);
};
export const notifyLink = (subject = 'Tell me when abaki launches') => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
export function chatButton(message, { cls = 'btn-terra', label = 'Message us on WhatsApp', attrs = '' } = {}) {
  return orderLive
    ? `<a class="${cls}" href="${waLink(message)}" target="_blank" rel="noopener"${attrs ? ' ' + attrs : ''}>${icon.whatsapp()} ${label}</a>`
    : `<a class="${cls}" href="${notifyLink()}">Email us to hear first</a>`;
}
export const orderMessage = (p, { colour, size, qty = 1, gift = false } = {}) =>
  `Hi abaki! I would like to order:\n${p.name}\nColour: ${colour}\nAge: ${size}\nQuantity: ${qty}` + (gift ? '\nGift wrap with a note: yes' : '');

export const ageGroups = [
  { key: 'newborn', name: 'Newborn', range: '0–3 months', label: 'Newborn (0–3 months)', alt: 'A newborn asleep in a sage swaddle' },
  { key: 'infants', name: 'Infants', range: '3–12 months', label: 'Infants (3–12 months)', alt: 'A baby sitting up, hugging a toy elephant' },
  { key: 'toddlers', name: 'Toddlers', range: '1–3 years', label: 'Toddlers (1–3 years)', alt: 'A toddler walking with arms out in a striped tee' },
  { key: 'kids', name: 'Kids', range: '3–6 years', label: 'Kids (3–6 years)', alt: 'A little girl mid-jump in a heart-print frock' },
];
export const categories = [
  ['Bodysuits & Rompers', 'cat-bodysuits.svg'], ['T-shirts & Tops', 'cat-tops.svg'], ['Shorts & Bottoms', 'cat-bottoms.svg'],
  ['Dresses & Frocks', 'cat-dresses.svg'], ['Co-ord Sets', 'cat-coords.svg'], ['Sleepwear', 'cat-sleepwear.svg'],
  ['Ethnic Wear', 'cat-ethnic.svg'], ['Winterwear', 'cat-winterwear.svg'], ['Accessories', 'cat-accessories.svg'],
].map(([name, icon]) => ({ name, icon, key: slugify(name) }));
export const collections = [
  { name: 'Everyday Essentials', key: 'everyday-essentials', img: 'collections/everyday-essentials', alt: 'Folded everyday clothes, a knit cap and socks on a wooden bench', line: 'The pieces you reach for first, every morning.' },
  { name: 'Playwear', key: 'playwear', img: 'collections/playwear', alt: 'Two children running after a ball outdoors', line: 'Room to run, climb and roll down hills.' },
  { name: 'Occasion Wear', key: 'occasion-wear', img: 'collections/occasion-wear', alt: 'A boy in a kurta and a girl in a frock under a marigold arch', line: 'Festivals, birthdays and every photo in between.' },
  { name: 'New Arrivals', key: 'new-arrivals', img: 'collections/new-arrivals', alt: 'A leaf-print romper on a wooden hanger', line: 'Fresh prints and new favourites.' },
];

// ---------- icons ----------
const ic = (d, size = 24, extra = '') => `<svg aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"${extra}>${d}</svg>`;
export const icon = {
  arrow: (s = 22) => ic('<path d="M5 12h14M13 6l6 6-6 6"/>', s),
  back: (s = 22) => ic('<path d="M19 12H5M11 6l-6 6 6 6"/>', s),
  search: (s = 26) => ic('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20"/>', s),
  menu: (s = 28) => ic('<path d="M4 7h16M4 12h16M4 17h10"/>', s),
  close: (s = 26) => ic('<path d="M6 6l12 12M18 6 6 18"/>', s),
  down: (s = 20) => ic('<path d="m6 9 6 6 6-6"/>', s),
  plus: (s = 22) => ic('<path d="M12 5v14M5 12h14"/>', s),
  minus: (s = 22) => ic('<path d="M5 12h14"/>', s),
  check: (s = 20) => ic('<path d="m5 12 5 5 9-10"/>', s),
  pause: (s = 22) => ic('<path d="M9 5v14M15 5v14"/>', s),
  play: (s = 22) => ic('<path d="M7 5l12 7-12 7z" fill="currentColor"/>', s),
  prev: (s = 22) => ic('<path d="m15 5-7 7 7 7"/>', s),
  next: (s = 22) => ic('<path d="m9 5 7 7-7 7"/>', s),
  filter: (s = 22) => ic('<path d="M4 6h16M7 12h10M10 18h4"/>', s),
  whatsapp: (s = 24) => `<svg aria-hidden="true" focusable="false" width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.4Z"/></svg>`,
};
export const navArc = (w = 44) => `<svg class="nav-arc" aria-hidden="true" width="${w}" height="12" viewBox="0 0 44 12" fill="none"><path d="M4 9C10 1 34 1 40 9" stroke="#A9492A" stroke-width="4.5" stroke-linecap="round"/></svg>`;

// ---------- shared header and footer ----------
function header(active) {
  const link = (href, label, key) => `<a class="nav-link" href="${href}"${active === key ? ' aria-current="page"' : ''}>${label}${navArc()}</a>`;
  return `<a href="#main" class="sr-only-focusable fixed left-4 top-4 z-[100] rounded-full bg-forest px-5 py-3 font-bold text-white">Skip to content</a>
${soon ? `<div class="bg-forest px-4 py-2 text-center text-[15px] font-semibold text-blush" role="note">Launching soon. Ordering opens at launch. <a class="underline underline-offset-4" href="${notifyLink()}">Email us to hear first</a></div>` : ''}
<header class="relative z-40 bg-white">
  <div class="wrap hidden grid-cols-[1fr_auto_1fr] items-center py-4 lg:grid">
    <nav aria-label="Main" class="flex items-center gap-8">${link('/', 'Home', 'home')}${link('/collections', 'Collections', 'collections')}</nav>
    <a href="/" class="block" aria-label="abaki home">${svgImg('logo-horizontal.svg', 'abaki', 196, 64, 'h-16 w-[196px]', true)}</a>
    <div class="flex items-center justify-end gap-8">
      <nav aria-label="More" class="flex items-center gap-8">${link('/about', 'About', 'about')}${link('/contact', 'Contact', 'contact')}</nav>
      <button type="button" class="inline-flex h-14 w-14 items-center justify-center rounded-full bg-mint" data-open-search aria-label="Search">${icon.search()}</button>
    </div>
  </div>
  <div class="flex items-center justify-between px-4 py-2.5 lg:hidden">
    <button type="button" class="inline-flex h-12 w-12 items-center justify-center rounded-full" data-open-menu aria-label="Menu" aria-controls="mobile-menu" aria-expanded="false">${icon.menu()}</button>
    <a href="/" aria-label="abaki home">${svgImg('logo-horizontal.svg', 'abaki', 140, 46, 'h-[46px] w-[140px]', true)}</a>
    <button type="button" class="inline-flex h-12 w-12 items-center justify-center rounded-full bg-mint" data-open-search aria-label="Search">${icon.search(24)}</button>
  </div>
</header>
<dialog id="mobile-menu" class="m-0 h-full w-full bg-white text-forest" aria-label="Menu">
  <div class="flex items-center justify-between px-4 py-2.5">
    <p class="display text-[24px]">Menu</p>
    <button type="button" class="inline-flex h-12 w-12 items-center justify-center rounded-full bg-mint" data-close aria-label="Close menu">${icon.close()}</button>
  </div>
  <nav aria-label="Mobile" class="flex flex-col gap-2 px-6 pt-6">
    ${[['/', 'Home', 'home'], ['/collections', 'Collections', 'collections'], ['/about', 'About', 'about'], ['/contact', 'Contact', 'contact'], ['/size-guide', 'Size guide', 'size'], ['/returns', 'Returns', 'returns']].map(([h, l, k]) => `<a href="${h}" class="display flex items-center justify-between border-b-2 border-mint py-4 text-[38px] leading-[44px] no-underline"${active === k ? ' aria-current="page"' : ''}>${l}${active === k ? `<svg aria-hidden="true" width="44" height="12" viewBox="0 0 44 12" fill="none"><path d="M4 9C10 1 34 1 40 9" stroke="#A9492A" stroke-width="4.5" stroke-linecap="round"/></svg>` : ''}</a>`).join('')}
  </nav>
  <div class="px-6 pt-10">${chatButton('Hi abaki! I have a question.', { cls: 'btn-terra w-full' })}</div>
  ${svgImg('elephant.svg', '', 170, 125, 'mx-auto mt-12 opacity-20')}
</dialog>
<dialog id="search" class="m-0 w-full max-w-none bg-white text-forest" aria-label="Search">
  <form action="/collections" method="get" role="search" class="wrap flex items-center gap-3 py-6">
    <label for="search-input" class="sr-only">Search clothes</label>
    <div class="relative flex-1">
      <span class="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2">${icon.search(24)}</span>
      <input id="search-input" name="q" type="search" placeholder="Search clothes" autocomplete="off" class="h-[60px] w-full rounded-full border-2 border-forest bg-white pl-[58px] pr-5 text-[18px] text-forest placeholder:text-moss">
    </div>
    <button class="btn-forest hidden sm:inline-flex" type="submit">Search</button>
    <button type="button" class="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-mint" data-close aria-label="Close search">${icon.close()}</button>
  </form>
  <div class="wrap pb-6"><p class="mb-3 text-[16px] font-semibold">Popular</p><div class="flex flex-wrap gap-2">${['Bodysuits & Rompers', 'Occasion Wear', 'Winterwear', 'New Arrivals'].map((c) => `<a class="pill no-underline" href="/collections?${c === 'Occasion Wear' || c === 'New Arrivals' ? 'collection' : 'category'}=${slugify(c)}">${esc(c)}</a>`).join('')}</div></div>
</dialog>`;
}

function footer() {
  const social = ['instagram', 'facebook', 'youtube'].map((k) => {
    const label = k === 'youtube' ? 'YouTube' : k[0].toUpperCase() + k.slice(1);
    return site.social[k] ? `<li><a href="${esc(site.social[k])}" target="_blank" rel="noopener">${label}</a></li>` : (soon ? '' : `<li><span title="Link to come">${label} <span data-placeholder>[link]</span></span></li>`);
  }).join('');
  const mail = site.email.startsWith('[') ? t(site.email) : `<a href="mailto:${esc(site.email)}">${esc(site.email)}</a>`;
  const phone = site.phone.startsWith('[') ? t(site.phone) : `<a href="tel:${esc(site.phone.replace(/\s/g, ''))}">${esc(site.phone)}</a>`;
  const col = (title, items) => `<div><h3 class="mb-4 font-sans text-[16px] font-bold uppercase tracking-[.08em] text-peach" style="word-spacing:normal">${title}</h3><ul class="space-y-3 text-[18px] leading-[26px]">${items}</ul></div>`;
  return `<div class="ears h-[120px]" aria-hidden="true"></div>
<footer id="contact" class="bg-terra text-blush">
  <div class="wrap grid gap-12 pb-7 pt-12 lg:grid-cols-[1.1fr_2fr] lg:pb-10 lg:pt-20">
    <div>
      <h2 class="text-[46px] leading-[47px] lg:text-[72px] lg:leading-[74px]">Little steps,<br>big dreams.</h2>
      ${svgImg('elephant-light.svg', '', 170, 125, 'mt-8 w-[170px]')}
    </div>
    <div class="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 [&_a]:no-underline [&_a:hover]:underline">
      ${col('Shop', `<li><a href="/collections">All collections</a></li><li><a href="/collections?tab=category">By category</a></li><li><a href="/collections?tab=age">By age</a></li><li><a href="/collections?collection=new-arrivals">New arrivals</a></li>`)}
      ${col('abaki', `<li><a href="/">Home</a></li><li><a href="/about">Our story</a></li><li><a href="/#comfort">Comfort and quality</a></li><li><a href="/contact">Contact</a></li>`)}
      ${col('Help', `<li><a href="/size-guide">Size guide</a></li><li><a href="/returns">Returns and exchanges</a></li><li><a href="/shipping">Delivery</a></li><li><a href="/privacy">Privacy</a></li><li><a href="/terms">Terms</a></li>`)}
      ${col('Contact', `${orderLive ? `<li><a href="${waLink('Hi abaki! I have a question.')}" target="_blank" rel="noopener">WhatsApp</a></li>` : ''}<li>${mail}</li><li>${phone}</li><li>${t(site.city)}</li>${social}`)}
    </div>
  </div>
  <div class="wrap flex flex-col gap-2 border-t-2 border-clay py-6 text-[15px] md:flex-row md:justify-between">
    <p>© ${new Date().getFullYear()} abaki</p>
    ${txt('footerNote') ? `<p>${t(txt('footerNote'))}</p>` : ''}
  </div>
</footer>`;
}

// ---------- SEO helpers ----------
export const abs = (u = '') => site.siteUrl.replace(/\/$/, '') + u;
export const DEFAULT_TITLE = 'abaki | Baby and kids clothes from birth to six, India';

// Info pages are kept out of Google (noindex, and left out of the sitemap) while
// the site is in launching-soon mode or the page still holds [bracketed] text.
const HIDE_WHILE_PLACEHOLDER = ['/about', '/returns', '/shipping', '/privacy', '/terms'];
export const isNoindex = (p) => p.urlPath === '/404' || (HIDE_WHILE_PLACEHOLDER.includes(p.urlPath) && (soon || p.body.includes('data-placeholder')));

export const breadcrumbLd = (items) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, urlPath], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(urlPath) })),
});
export function siteLd() {
  const real = (v) => v && !String(v).startsWith('[');
  const org = { '@type': 'Organization', '@id': abs('/#organization'), name: 'abaki', url: abs('/'), logo: abs('/assets/icon-512.png'), description: 'Soft, thoughtful clothes for babies and children from birth to six.' };
  if (real(site.email)) org.email = site.email;
  if (real(site.phone)) org.telephone = site.phone;
  if (site.address) org.address = { '@type': 'PostalAddress', ...site.address };
  const sameAs = Object.values(site.social || {}).filter(Boolean);
  if (sameAs.length) org.sameAs = sameAs;
  return { '@context': 'https://schema.org', '@graph': [org, { '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: 'abaki', inLanguage: 'en-IN', publisher: { '@id': abs('/#organization') } }] };
}
const ldScript = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

export function layout({ title, description, urlPath, body, active = '', image = '/img/social-preview.jpg', head = '', json = '', ogType = 'website', ld = [], ogExtra = '' }) {
  const full = title ? `${title} | abaki` : DEFAULT_TITLE;
  const canonical = abs(urlPath === '/' ? '/' : urlPath);
  const robots = isNoindex({ urlPath, body }) ? 'noindex, follow' : 'index, follow, max-image-preview:large';
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="abaki">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${esc(abs(image))}">
<meta property="og:url" content="${esc(canonical)}">${ogExtra}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(full)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(abs(image))}">
<meta name="theme-color" content="#1B452D">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/assets/svg/favicon.svg" type="image/svg+xml" sizes="any">
<link rel="icon" href="/assets/icon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/sniglet-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/nunito-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${BUILD_ID}">
${head}
${ld.map(ldScript).join('\n')}
</head>
<body>
${header(active)}
<main id="main">
${body}
</main>
${footer()}
${json}
<script src="/assets/site.js?v=${BUILD_ID}" defer></script>
</body>
</html>
`;
}
