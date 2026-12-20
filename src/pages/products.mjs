import { esc, t, img, svgImg, icon, rupees, site, products, slugify, abs, breadcrumbLd, soon, txt } from '../lib.mjs';
import { productCard, orderOptions, orderBox, orderRoot, metaLine, sampleBadge, quickViewTemplate, quickViewDialog } from './_parts.mjs';

const habits = [
  ['Cool, gentle wash', 'Turn it inside out to keep the print bright.', '<path d="M8 20h32l-3 18H11z"/><path d="M12 14c2-3 6-3 8 0s6 3 8 0 6-3 8 0"/>'],
  ['Mild baby detergent', 'Skip the bleach and strong softeners.', '<path d="M18 10h12v6l4 4v18H14V20l4-4z"/><path d="M20 27h8"/>'],
  ['Dry in the shade', 'Lay it flat or hang it out of direct sun.', '<path d="M6 14h36"/><path d="M14 14v4l-4 4 4 16h20l4-16-4-4v-4"/>'],
  ['Low iron, if at all', 'Iron on the back, never on the print.', '<path d="M8 34h32c0-10-6-16-16-16h-6l-2 8"/><circle cx="20" cy="29" r="1.5" fill="currentColor"/><circle cx="27" cy="29" r="1.5" fill="currentColor"/>'],
];

function page(p) {
  const pairs = [...products.filter((o) => o.slug !== p.slug && o.collection === p.collection), ...products.filter((o) => o.slug !== p.slug && o.collection !== p.collection)].slice(0, 4);
  const gallery = [
    [p.images.flat, `${p.name}, flat lay`, ''],
    [p.images.detail, `${p.name}, close-up of the fabric`, ''],
    [p.images.worn, `${p.name}, worn by a child`, 'center top'],
  ];
  const url = abs(`/products/${p.slug}`);
  const ld = {
    '@context': 'https://schema.org', '@type': 'Product', '@id': url + '#product', url, name: p.name, description: p.description, category: p.category,
    color: p.colours.map((c) => c.name).join(', '),
    image: gallery.map((g) => abs(`/img/${g[0]}-960.webp`)), brand: { '@type': 'Brand', name: 'abaki' },
  };
  // A price goes into the page data only when it is a real price, not a sample.
  if (!site.pricesAreSamples && p.price != null) {
    ld.offers = { '@type': 'Offer', url, price: String(p.price), priceCurrency: 'INR', availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition', seller: { '@type': 'Organization', name: 'abaki' } };
  }
  const colours = p.colours.map((c) => c.name.toLowerCase()).join(', ');
  const cta = soon ? 'Launching soon from abaki.' : 'Order on WhatsApp from abaki.';
  const long = `${p.description} For ${p.ageLabel}, in ${colours}. ${cta}`;
  const metaDescription = long.length <= 160 ? long : `${p.description} For ${p.ageLabel}. ${cta}`;
  const body = `<nav aria-label="Breadcrumb" class="wrap py-5 text-[16px]"><ol class="flex flex-wrap items-center gap-2">
    <li><a class="underline underline-offset-4" href="/collections">Collections</a></li><li aria-hidden="true">›</li>
    <li><a class="underline underline-offset-4" href="/collections?collection=${slugify(p.collection)}">${esc(p.collection)}</a></li><li aria-hidden="true">›</li>
    <li aria-current="page">${esc(p.name)}</li></ol></nav>
  ${orderRoot(p, `<div class="wrap grid gap-10 pb-20 pt-2 lg:grid-cols-[7fr_5fr] lg:gap-[72px] lg:pb-[104px]">
    <div data-gallery>
      <div class="h-[440px] overflow-hidden rounded-[220px_220px_24px_24px] bg-mint sm:h-[560px] lg:h-[700px] lg:rounded-[360px_360px_28px_28px]" data-gallery-main>${img(gallery[0][0], gallery[0][1], { sizes: '(min-width:1024px) 55vw, 100vw', cls: 'h-full w-full object-cover', eager: true })}</div>
      <div class="mt-3 grid grid-cols-3 gap-3 lg:mt-6 lg:gap-6">
        ${gallery.map(([name, alt, pos], i) => `<button type="button" class="h-[110px] overflow-hidden rounded-[20px] bg-mint ring-forest ring-offset-2 aria-[current=true]:ring-4 sm:h-[180px] lg:h-[240px] lg:rounded-[28px]" data-thumb aria-label="Show photo ${i + 1}: ${esc(alt)}" aria-current="${i === 0}" data-src="${name}" data-pos="${pos}">${img(name, '', { sizes: '(min-width:1024px) 18vw, 33vw', cls: 'h-full w-full object-cover', pos })}</button>`).join('')}
      </div>
    </div>
    <div>
      <p class="text-[17px] font-medium leading-[26px] text-moss">${esc(metaLine(p))}</p>
      <h1 class="mt-2 text-[44px] leading-[46px] lg:text-[64px] lg:leading-[66px]">${esc(p.name)}</h1>
      <p class="mt-3 text-[26px] font-bold leading-[38px] lg:text-[28px] lg:leading-[40px]">${rupees(p.price)}${sampleBadge()}</p>
      <p class="mt-4 text-[18px] leading-[28px] lg:text-[19px] lg:leading-[29px]">${esc(p.description)}</p>
      ${orderOptions(p, { idp: 'p' })}
      <div class="mt-6 rounded-[20px] bg-mint p-5 text-[17px] leading-[26px]">Between two sizes? Pick the bigger one. It will last a little longer. <a class="link" href="/size-guide#finder">Find their size in 30 seconds</a></div>
      ${orderBox(p, { idp: 'p' })}
      <ul class="mt-8 space-y-3 text-[17px] leading-[26px]">
        <li class="flex gap-3"><span class="text-terra">${icon.check()}</span><span>${soon ? 'Delivery across India, with timings shared at launch' : `Delivery across India in ${t(site.deliveryDays)} working days`}</span></li>
        <li class="flex gap-3"><span class="text-terra">${icon.check()}</span><span>${soon ? 'Size exchanges, unworn with tags (rules shared at launch)' : `Size exchange within ${t(site.exchangeDays)} days, unworn with tags`}</span></li>
        <li class="flex gap-3"><span class="text-terra">${icon.check()}</span><span>Gift wrap with a note, just ask in your message</span></li>
      </ul>
      <div class="mt-8 border-b-2 border-mint">
        ${[['Fabric', t(txt('fabricNote')), true], ['Size and fit', esc(p.sizeFit) + ` <a class="link" href="/size-guide">See the size guide</a>`], ['Delivery and returns', `${t(txt('deliveryCharges'))}. Size exchanges are explained on our <a class="link" href="/returns">returns page</a>.`]].map(([h, b, open]) => `<details class="group border-t-2 border-mint"${open ? ' open' : ''}><summary class="flex min-h-14 items-center justify-between py-3 text-[19px] font-bold">${h}<span class="transition group-open:rotate-180">${icon.down()}</span></summary><div class="pb-5 text-[17px] leading-[26px]">${b}</div></details>`).join('')}
      </div>
    </div>
  </div>`)}
  <section class="relative overflow-hidden bg-forest py-16 text-blush lg:py-[88px]" aria-labelledby="care-title">
    ${svgImg('deco-loops.svg', '', 640, 470, 'pointer-events-none absolute -right-[200px] -top-[160px] opacity-30')}
    <div class="wrap relative">
      <h2 id="care-title" class="text-[48px] leading-[50px] text-blush lg:text-[72px] lg:leading-[76px]">Love it longer</h2>
      <p class="mt-4 max-w-[640px] text-[18px] leading-[28px] lg:text-[20px] lg:leading-[30px]">Four small habits that keep it soft wash after wash, and ready for a younger sibling one day.</p>
      <ul class="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        ${habits.map(([h, b, d]) => `<li><span class="inline-flex h-[76px] w-[76px] items-center justify-center rounded-full bg-blush text-forest"><svg aria-hidden="true" width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${d}</svg></span><h3 class="mt-4 text-[26px] leading-[30px] text-peach lg:text-[28px] lg:leading-[31px]">${h}</h3><p class="mt-2 text-[17px] leading-[26px]">${b}</p></li>`).join('')}
      </ul>
      <p class="mt-10 text-[16px] text-sage">${t(txt('careNote'))}</p>
    </div>
  </section>
  <section class="wrap py-16 lg:py-24" aria-labelledby="pairs-title">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <h2 id="pairs-title" class="text-[40px] leading-[44px] lg:text-[56px] lg:leading-[58px]">Pairs well with</h2>
      <a class="link inline-flex items-center gap-2 text-[18px]" href="/collections?collection=${slugify(p.collection)}">See all ${esc(p.collection)} ${icon.arrow(20)}</a>
    </div>
    <div class="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4 lg:gap-6">${pairs.map((o) => productCard(o)).join('')}</div>
  </section>
  ${quickViewDialog()}
  ${pairs.map(quickViewTemplate).join('')}`;
  return {
    urlPath: `/products/${p.slug}`,
    title: `${p.name} for ${p.ageLabel}`,
    active: 'collections',
    description: metaDescription,
    ogType: 'product',
    ogExtra: !site.pricesAreSamples && p.price != null ? `\n<meta property="product:price:amount" content="${p.price}">\n<meta property="product:price:currency" content="INR">` : '',
    image: `/img/${p.images.flat}-960.webp`,
    ld: [ld, breadcrumbLd([['Home', '/'], ['Collections', '/collections'], [p.name, `/products/${p.slug}`]])],
    body,
  };
}

export default () => products.map(page);
