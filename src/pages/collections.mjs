import { esc, img, svgImg, icon, products, ageGroups, categories, collections, breadcrumbLd, soon } from '../lib.mjs';
import { productCard, quickViewTemplate, quickViewDialog } from './_parts.mjs';

const stagger = [13, 31, 44, 51, 54, 51, 44, 31, 13];
const groups = [
  { key: 'category', title: 'Category', items: categories.map((c) => [c.key, c.name]) },
  { key: 'age', title: 'Age', items: ageGroups.map((a) => [a.key, a.label]) },
  { key: 'collection', title: 'Collection', items: collections.map((c) => [c.key, c.name]) },
];
const checks = (g, idp) => g.items.map(([k, label]) => `<label class="flex min-h-12 cursor-pointer items-center gap-3 text-[17px]"><input type="checkbox" class="h-6 w-6 shrink-0 accent-forest" name="${g.key}" value="${k}" id="${idp}-${g.key}-${k}"><span>${esc(label)}</span></label>`).join('');

const tabs = `<div class="wrap pb-2 pt-10 lg:pt-14">
  <div class="flex flex-wrap items-end gap-x-8 gap-y-3">
    <p class="text-[18px] font-medium leading-[30px] lg:text-[20px]">Shop by</p>
    <div role="tablist" aria-label="Shop by" class="flex gap-4 lg:gap-8">
      ${['Category', 'Age', 'Collection'].map((n, i) => `<button type="button" role="tab" id="tab-${n.toLowerCase()}" aria-controls="panel-${n.toLowerCase()}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" class="display group flex flex-col items-center text-[21px] leading-[28px] lg:text-[30px] lg:leading-[36px]" data-tab="${n.toLowerCase()}">${n}<svg aria-hidden="true" class="tab-arc mt-1 ${i === 0 ? '' : 'invisible'}" width="56" height="12" viewBox="0 0 44 12" fill="none"><path d="M4 9C10 1 34 1 40 9" stroke="#A9492A" stroke-width="4.5" stroke-linecap="round"/></svg></button>`).join('')}
    </div>
  </div>
</div>
<div id="panel-category" role="tabpanel" aria-labelledby="tab-category" class="relative">
  <svg aria-hidden="true" class="pointer-events-none absolute inset-x-10 top-[26px] hidden h-[90px] w-[calc(100%-80px)] lg:block" viewBox="0 0 1000 90" preserveAspectRatio="none"><path d="M0 4Q500 90 1000 4" fill="none" stroke="#B98A63" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>
  <ul class="relative flex snap-x gap-3 overflow-x-auto px-5 pb-6 pt-4 lg:grid lg:grid-cols-9 lg:overflow-visible lg:px-10 lg:pt-0">
    ${categories.map((c, i) => `<li class="w-[104px] shrink-0 snap-start lg:w-auto" style="--pt:${stagger[i]}px"><button type="button" class="flex w-full flex-col items-center gap-2 rounded-[20px] p-1 text-center text-[15px] font-bold leading-[20px] lg:pt-[var(--pt)] lg:text-[17px] lg:leading-[22px]" data-quick-filter="category:${c.key}" aria-pressed="false">${svgImg(c.icon, '', 146, 160, 'w-[96px] lg:w-full lg:max-w-[146px]')}<span>${esc(c.name)}</span></button></li>`).join('')}
  </ul>
</div>
<div id="panel-age" role="tabpanel" aria-labelledby="tab-age" hidden>
  <ul class="wrap grid grid-cols-2 gap-3 pb-8 pt-4 lg:grid-cols-4 lg:gap-6">
    ${ageGroups.map((a) => `<li><button type="button" class="group block w-full text-left" data-quick-filter="age:${a.key}" aria-pressed="false"><span class="block h-[180px] overflow-hidden rounded-[24px] lg:h-[300px]">${img('age/' + a.key, a.alt, { sizes: '(min-width:1024px) 25vw, 50vw', cls: 'h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]' })}</span><span class="display mt-3 block text-[26px] leading-[30px] lg:text-[34px] lg:leading-[38px]">${a.name}</span><span class="block text-[16px] lg:text-[18px]">${a.range}</span></button></li>`).join('')}
  </ul>
</div>
<div id="panel-collection" role="tabpanel" aria-labelledby="tab-collection" hidden>
  <ul class="wrap grid grid-cols-2 gap-3 pb-8 pt-4 lg:grid-cols-4 lg:gap-6">
    ${collections.map((c) => `<li><button type="button" class="group block w-full text-left" data-quick-filter="collection:${c.key}" aria-pressed="false"><span class="block h-[180px] overflow-hidden rounded-[24px] lg:h-[300px]">${img(c.img, c.alt, { sizes: '(min-width:1024px) 25vw, 50vw', cls: 'h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]' })}</span><span class="display mt-3 block text-[26px] leading-[30px] lg:text-[34px] lg:leading-[38px]">${esc(c.name)}</span></button></li>`).join('')}
  </ul>
</div>`;

const filterBar = `<div class="sticky top-0 z-30 border-b-2 border-mint bg-white">
  <div class="wrap flex flex-wrap items-center justify-between gap-3 py-3 lg:py-6">
    <div class="flex items-center gap-3">
      <button type="button" class="pill lg:hidden" data-open-filters aria-haspopup="dialog">${icon.filter()} Filters <span class="rounded-full bg-terra px-2 text-[14px] text-white" data-filter-count hidden></span></button>
      ${groups.map((g) => `<div class="relative hidden lg:block" data-popover>
        <button type="button" class="pill" aria-expanded="false" aria-controls="pop-${g.key}" data-popover-button>${g.title} ${icon.down()}</button>
        <div id="pop-${g.key}" class="absolute left-0 top-[calc(100%+8px)] z-40 w-[300px] rounded-[20px] border-2 border-forest bg-white p-4 shadow-[0_6px_0_#BFD8C0]" hidden data-popover-panel>
          <fieldset><legend class="sr-only">${g.title}</legend>${checks(g, 'd')}</fieldset>
        </div>
      </div>`).join('')}
    </div>
    <p class="text-[16px] font-semibold lg:text-[18px]" aria-live="polite" data-count>${products.length} styles</p>
    <label class="flex items-center gap-2 text-[16px] font-bold lg:text-[18px]">Sort:
      <span class="relative"><select class="h-12 appearance-none rounded-full border-2 border-forest bg-white pl-4 pr-10 font-bold text-forest" data-sort>
        <option value="newest">Newest</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="name">Name</option>
      </select><span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">${icon.down(18)}</span></span>
    </label>
  </div>
  <div class="wrap flex flex-wrap items-center gap-2 pb-3" data-chips hidden></div>
</div>`;

const playTile = `<div class="col-span-2 overflow-hidden rounded-[28px]" data-promo>
  <a href="/collections?collection=playwear" class="relative block h-[300px] no-underline lg:h-[400px]">
    ${img('collections/playwear', 'Two children running after a ball outdoors', { sizes: '(min-width:1024px) 50vw, 100vw', cls: 'h-full w-full object-cover' })}
    <span class="absolute bottom-4 left-4 rounded-[22px] bg-white px-6 py-5"><span class="display block text-[40px] leading-[42px] lg:text-[48px] lg:leading-[50px]">Playwear</span><span class="mt-1 inline-flex items-center gap-2 font-bold underline decoration-2 underline-offset-4">Shop playwear ${icon.arrow(20)}</span></span>
  </a>
</div>`;
const newTile = `<div class="sprouts col-span-2 flex items-center rounded-[28px] bg-blush p-5 lg:p-10" data-promo>
  <a href="/collections?collection=new-arrivals" class="block rounded-[24px] bg-terra p-6 text-blush no-underline lg:p-8">
    <span class="display block text-[64px] leading-[62px] lg:text-[88px] lg:leading-[84px]">New<br>arrivals</span>
    <span class="mt-4 inline-flex items-center gap-2 text-[18px] font-bold underline decoration-2 underline-offset-4">See what’s new ${icon.arrow(20)}</span>
  </a>
</div>`;

const sorted = [...products].sort((a, b) => a.newest - b.newest);
const grid = `<section class="wrap pb-24 pt-8 lg:pb-32 lg:pt-14" aria-labelledby="clothes-title">
  <h2 id="clothes-title" class="sr-only">Clothes</h2>
  <div class="grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-16" data-grid>
    ${sorted.map((p, i) => productCard(p) + (i === 3 ? playTile : '') + (i === 7 ? newTile : '')).join('\n')}
  </div>
  <div class="mx-auto max-w-[640px] py-10 text-center" data-empty hidden>
    <div class="mx-auto h-[220px] w-[220px] overflow-hidden rounded-full">${img('story/hide-and-seek', 'A child peeking out of a laundry basket', { sizes: '220px', cls: 'h-full w-full object-cover' })}</div>
    <h2 class="mt-6 text-[40px] leading-[44px] lg:text-[56px] lg:leading-[58px]" data-empty-title>Nothing in here</h2>
    <p class="mt-3 text-[18px] leading-[28px]">Try a shorter word, or start from one of these.</p>
    <div class="mt-6 flex flex-wrap justify-center gap-2">
      <a class="pill no-underline" href="/collections?category=winterwear">Winterwear</a>
      <a class="pill no-underline" href="/collections?category=t-shirts-and-tops">T-shirts &amp; Tops</a>
      <a class="pill no-underline" href="/collections?category=accessories">Accessories</a>
      <a class="pill no-underline" href="/collections?collection=new-arrivals">New Arrivals</a>
    </div>
    <p class="mt-6"><a class="link text-[18px]" href="/collections" data-clear-all>See all clothes</a></p>
  </div>
</section>`;

const sheet = `<dialog id="filters" class="m-0 mt-auto max-h-[92vh] max-h-[92dvh] w-full overflow-y-auto overscroll-contain rounded-t-[28px] bg-white text-forest" aria-labelledby="filters-title">
  <div class="sticky top-0 flex items-center justify-between border-b-2 border-mint bg-white px-5 py-3">
    <h2 id="filters-title" class="text-[30px] leading-[34px]">Filters</h2>
    <button type="button" class="inline-flex h-12 w-12 items-center justify-center rounded-full bg-mint" data-close aria-label="Close filters">${icon.close()}</button>
  </div>
  <div class="space-y-6 px-5 py-5">
    ${[groups[1], groups[0], groups[2]].map((g) => `<fieldset><legend class="display mb-2 text-[24px]">${g.title}</legend>${checks(g, 'm')}</fieldset>`).join('')}
  </div>
  <div class="sticky bottom-0 flex items-center gap-3 border-t-2 border-mint bg-white px-5 py-4">
    <button type="button" class="btn-line flex-1" data-clear-all>Clear all</button>
    <button type="button" class="btn-terra flex-[1.4]" data-close data-show-count>Show ${products.length} styles</button>
  </div>
</dialog>`;

export default () => ({
  urlPath: '/collections',
  title: 'Baby and kids clothes collection',
  active: 'collections',
  description: soon ? 'Browse the first abaki collection for babies and children by category, age or collection. Launching soon.' : 'Browse abaki clothes for babies and children by category, age or collection. Every piece can be ordered on WhatsApp.',
  ld: [breadcrumbLd([['Home', '/'], ['Collections', '/collections']])],
  body: `<div data-collections>
<section class="bg-sage" aria-labelledby="coll-title">
  <div class="wrap flex flex-col gap-6 pb-10 pt-12 lg:flex-row lg:items-end lg:justify-between lg:pb-14 lg:pt-[72px]">
    <h1 id="coll-title" class="text-[54px] leading-[58px] lg:text-[112px] lg:leading-[112px]">Collections</h1>
    <form action="/collections" method="get" role="search" class="relative w-full lg:mb-4 lg:w-[420px]" data-search-form>
      <label for="coll-search" class="sr-only">Search clothes</label>
      <span class="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2">${icon.search(24)}</span>
      <input id="coll-search" type="search" name="q" placeholder="Search clothes" autocomplete="off" class="h-[60px] w-full rounded-full border-2 border-forest bg-white pl-[58px] pr-5 text-[18px] text-forest placeholder:text-moss" data-search>
    </form>
  </div>
</section>
${tabs}
${filterBar}
${grid}
${sheet}
${quickViewDialog()}
${products.map(quickViewTemplate).join('\n')}
</div>`,
});
