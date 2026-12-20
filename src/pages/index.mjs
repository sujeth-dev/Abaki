import { esc, t, img, svgImg, icon, site, ageGroups, collections, siteLd, soon, txt } from '../lib.mjs';

const slides = [
  {
    label: 'Little steps', bg: 'bg-leaf', text: 'text-forest', h1: 'Little steps,<br>big dreams.', p: 'Clothes for children from birth to six.',
    cta: ['Shop by age', '/collections?tab=age', 'btn-terra'],
    media: `<picture class="block h-[410px] lg:absolute lg:inset-0 lg:h-full">
      <source media="(max-width: 1023px)" srcset="/img/home/hero-mobile-480.webp 480w, /img/home/hero-mobile-960.webp 960w, /img/home/hero-mobile-1122.webp 1122w" sizes="100vw">
      ${img('home/hero-desktop', 'A smiling toddler walking in a sage-green room, a toy elephant at his feet', { eager: true, cls: 'h-full w-full object-cover', pos: 'center bottom' })}
    </picture>`,
  },
  {
    label: 'Comfort', bg: 'bg-peach', text: 'text-forest', h1: 'Made for<br>brand-new skin.', p: 'Skin-friendly fabrics, chosen with care.',
    cta: ['Comfort and quality', '#comfort', 'btn-terra'],
    media: `<div class="h-[410px] lg:absolute lg:inset-0 lg:h-full">${img('home/hero-comfort', 'A newborn asleep in a soft swaddle on a cloud, beside a little elephant', { cls: 'h-full w-full object-cover', pos: '70% center' })}</div>`,
  },
  {
    label: 'Collections', bg: 'bg-terra', text: 'text-white', h1: 'Clothes for<br>every kind<br>of day.', p: 'Everyday essentials, playwear, occasion wear and what’s new.',
    cta: ['See the collections', '/collections?tab=collection', 'btn-forest'],
    media: `<div class="h-[410px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[55%]">${img('home/hero-collections', 'Little clothes drying on a washing line', { cls: 'h-full w-full object-cover', pos: 'right center' })}</div>`,
  },
];

const hero = `<section class="relative" data-carousel aria-roledescription="carousel" aria-label="Highlights">
  <div class="relative lg:h-[760px]">
    ${slides.map((s, i) => `<div class="${s.bg} ${s.text} flex flex-col lg:block lg:absolute lg:inset-0" role="group" aria-roledescription="slide" aria-label="${i + 1} of 3: ${s.label}" data-slide data-theme="${s.text === 'text-white' ? 'dark' : 'light'}"${i ? ' hidden' : ''}>
      ${s.media}
      <div class="relative px-5 pb-8 pt-10 lg:wrap lg:flex lg:h-full lg:flex-col lg:justify-center lg:pb-32 lg:pt-0 max-lg:order-first">
        <div class="${i === 2 ? 'lg:max-w-[40%]' : 'lg:max-w-[720px]'}">
          ${i === 0 ? '<h1' : '<h2'} class="text-[47px] leading-[47px] lg:text-[clamp(60px,5.4vw,80px)] lg:leading-[1.02]">${s.h1}${i === 0 ? '</h1>' : '</h2>'}
          <p class="mt-5 max-w-[430px] text-[18px] font-medium leading-[27px] lg:text-[24px] lg:leading-[36px]">${s.p}</p>
          <a class="${s.cta[2]} mt-7" href="${s.cta[1]}">${s.cta[0]} ${icon.arrow()}</a>
        </div>
      </div>
    </div>`).join('')}
  </div>
  <div class="bg-sage-md lg:absolute lg:inset-x-0 lg:bottom-0 lg:bg-transparent">
    <div class="wrap flex items-center justify-between gap-4 py-3 lg:pb-10" data-controls>
      <div class="flex items-center gap-2 lg:gap-6" role="tablist" aria-label="Choose a slide">
        ${slides.map((s, i) => `<button type="button" role="tab" class="group flex flex-col items-start gap-2 text-left lg:w-[168px]" aria-selected="${i === 0}" aria-label="${s.label}" data-goto="${i}">
          <span class="hidden text-[18px] font-bold lg:block" data-slide-label>${s.label}</span>
          <span class="slide-bar relative block h-1.5 overflow-hidden rounded-full bg-white/50 ${i === 0 ? 'w-14' : 'w-6'} lg:w-full"><span class="absolute inset-0 rounded-full bg-forest" style="transform:scaleX(${i === 0 ? 1 : 0})" data-bar></span></span>
        </button>`).join('')}
      </div>
      <div class="flex items-center gap-2 lg:gap-3">
        <button type="button" class="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-forest lg:h-14 lg:w-14" data-prev aria-label="Previous slide">${icon.prev()}</button>
        <button type="button" class="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-forest lg:h-14 lg:w-14" data-pause aria-label="Pause slides"><span data-pause-icon>${icon.pause()}</span><span data-play-icon hidden>${icon.play()}</span></button>
        <button type="button" class="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-forest lg:h-14 lg:w-14" data-next aria-label="Next slide">${icon.next()}</button>
      </div>
    </div>
  </div>
</section>`;

const ageHeights = ['h-[150px] lg:h-[260px]', 'h-[190px] lg:h-[370px]', 'h-[225px] lg:h-[490px]', 'h-[285px] lg:h-[610px]'];
const shopByAge = `<section class="wrap py-16 lg:py-28" aria-labelledby="age-title">
  <div class="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-end">
    <h2 id="age-title" class="text-[48px] leading-[50px] lg:text-[80px] lg:leading-[82px]">Shop by age</h2>
    <p class="text-[18px] leading-[28px] lg:text-[22px] lg:leading-[34px]">Pick the stage they’re at today. They’ll be up a size before you know it.</p>
  </div>
  <div class="mt-10 grid grid-cols-2 items-end gap-x-3 gap-y-6 lg:mt-16 lg:grid-cols-4 lg:gap-6">
    ${ageGroups.map((a, i) => `<a href="/collections?age=${a.key}" class="group block no-underline">
      <h3 class="text-[24px] leading-[28px] lg:text-[36px] lg:leading-[40px]">${a.name}</h3>
      <p class="mb-3 text-[16px] leading-[24px] lg:text-[18px]">${a.range}</p>
      <div class="${ageHeights[i]} overflow-hidden rounded-[24px] lg:rounded-[32px]">${img('age/' + a.key, a.alt, { sizes: '(min-width:1024px) 25vw, 50vw', cls: 'h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]' })}</div>
    </a>`).join('')}
  </div>
</section>`;

const [ever, play, occ] = collections;
const shopLink = (c, label) => `<a class="link mt-4 inline-flex items-center gap-2 text-[18px]" href="/collections?collection=${c.key}">${label} ${icon.arrow(20)}</a>`;
const featured = `<section class="pb-16 lg:pb-28" aria-labelledby="featured-title">
  <div class="wrap"><h2 id="featured-title" class="text-[48px] leading-[50px] lg:text-[80px] lg:leading-[82px]">Featured collections</h2></div>
  <div class="wrap mt-10 grid grid-cols-[minmax(0,1fr)] gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-8">
    <div class="pr-6 lg:col-span-8 lg:pr-0">
      <div class="h-[250px] overflow-hidden rounded-[28px] lg:h-[520px]">${img(play.img, play.alt, { sizes: '(min-width:1024px) 62vw, 90vw', cls: 'h-full w-full object-cover' })}</div>
      <h3 class="mt-6 text-[38px] leading-[40px] lg:text-[48px] lg:leading-[52px]">Playwear</h3>
      <p class="mt-2 text-[18px] leading-[28px]">${play.line}</p>${shopLink(play, 'Shop playwear')}
    </div>
    <div class="pl-[72px] lg:col-span-4 lg:pl-0 lg:pt-24">
      <div class="h-[340px] overflow-hidden rounded-[28px] lg:h-[560px]">${img(occ.img, occ.alt, { sizes: '(min-width:1024px) 30vw, 80vw', cls: 'h-full w-full object-cover' })}</div>
      <h3 class="mt-6 text-[38px] leading-[40px] lg:text-[48px] lg:leading-[52px]">Occasion wear</h3>
      <p class="mt-2 text-[18px] leading-[28px]">${occ.line}</p>${shopLink(occ, 'Shop occasion wear')}
    </div>
    <div class="pr-[72px] lg:col-span-5 lg:pr-0">
      <div class="h-[300px] overflow-hidden rounded-[28px] lg:h-[440px]">${img(ever.img, ever.alt, { sizes: '(min-width:1024px) 38vw, 80vw', cls: 'h-full w-full object-cover' })}</div>
      <h3 class="mt-6 text-[38px] leading-[40px] lg:text-[48px] lg:leading-[52px]">Everyday essentials</h3>
      <p class="mt-2 text-[18px] leading-[28px]">${ever.line}</p>${shopLink(ever, 'Shop everyday essentials')}
    </div>
    <div class="lg:col-span-6 lg:col-start-7 lg:self-end">
      <div class="sprouts grid items-center gap-6 overflow-hidden rounded-[28px] bg-blush p-6 lg:grid-cols-[1.25fr_1fr] lg:p-10">
        <div class="rounded-[24px] bg-terra p-6 text-blush">
          <h3 class="text-[52px] leading-[54px] lg:text-[54px] lg:leading-[56px]">New<br>arrivals</h3>
          <a class="mt-5 inline-flex items-center gap-2 text-[18px] font-bold underline decoration-2 underline-offset-4" href="/collections?collection=new-arrivals">See what’s new ${icon.arrow(20)}</a>
        </div>
        <div class="h-[280px] overflow-hidden rounded-[24px] lg:h-[360px]">${img('collections/new-arrivals', 'A leaf-print romper on a wooden hanger', { sizes: '(min-width:1024px) 24vw, 90vw', cls: 'h-full w-full object-cover' })}</div>
      </div>
    </div>
  </div>
</section>`;

const care = [
  ['Skin-friendly fabrics', 'Carefully selected for the softest skin there is.', 'cat-winterwear.svg'],
  ['Responsible making', 'Made with responsible manufacturing practices.', 'cat-dresses.svg'],
  ['Thoughtful design', 'Shapes made for how little ones really move.', 'cat-ethnic.svg'],
  ['Fair prices', 'Quality clothing, without paying a premium.', 'cat-tops.svg'],
];
const careItem = ([h, p, ic], n) => `<li class="grid grid-cols-[56px_1fr] gap-4 border-t-2 border-pine py-5 lg:grid-cols-1 lg:border-0 lg:py-0">
  <span class="relative block">${svgImg(ic, '', 56, 60, 'h-[60px] w-14 lg:hidden')}<span class="hidden h-12 w-12 items-center justify-center rounded-full bg-peach font-sans text-[20px] font-extrabold text-forest lg:inline-flex" aria-hidden="true">${n}</span></span>
  <span><h3 class="text-[26px] leading-[30px] text-peach lg:mt-4 lg:text-[34px] lg:leading-[38px]">${h}</h3><span class="mt-2 block text-[17px] leading-[26px] text-blush lg:text-[19px] lg:leading-[29px]">${p}</span></span>
</li>`;
const comfort = `<section id="comfort" class="scroll-mt-6 bg-forest py-16 text-blush lg:py-28" aria-labelledby="comfort-title">
  <div class="wrap">
    <h2 id="comfort-title" class="text-[39px] leading-[41px] lg:text-center lg:text-[80px] lg:leading-[82px]">Comfort, inside and out</h2>
    <div class="mt-8 lg:mt-16 lg:grid lg:grid-cols-[1fr_minmax(0,600px)_1fr] lg:items-center lg:gap-12">
      <ul class="lg:space-y-16 lg:text-right">${care.slice(0, 2).map((c, i) => careItem(c, i + 1)).join('')}</ul>
      <div class="relative mx-auto hidden w-full max-w-[600px] lg:block">
        ${svgImg('bodysuit-sprout.svg', 'A bodysuit with four details marked', 600, 630, 'w-full')}
        ${[[24, 30], [76, 30], [30, 70], [70, 70]].map(([x, y], i) => `<span class="absolute inline-flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-forest bg-peach font-sans text-[20px] font-extrabold text-forest" style="left:${x}%;top:${y}%" aria-hidden="true">${i + 1}</span>`).join('')}
      </div>
      <ul class="lg:space-y-16">${care.slice(2).map((c, i) => careItem(c, i + 3)).join('')}</ul>
    </div>
    <p class="mt-8 text-[16px] text-sage lg:mt-14 lg:text-center">${t(txt('makerNote'))}</p>
  </div>
</section>`;

const vision = `<section class="overflow-hidden bg-cream py-16 lg:py-28" aria-labelledby="vision-title">
  <div class="wrap grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
    <div>
      <h2 id="vision-title" class="text-[46px] leading-[48px] lg:text-[80px] lg:leading-[82px]">Our vision</h2>
      <p class="mt-6 text-[20px] font-medium leading-[32px] lg:text-[28px] lg:leading-[42px]">To create a world where every baby experiences the comfort of the purest fabrics, the safety of thoughtful choices, and the joy of quality clothing, without making parents pay a premium for what every child deserves.</p>
    </div>
    <div class="-mx-5 ml-[70px] h-[420px] overflow-hidden rounded-l-[200px] rounded-r-[28px] lg:mx-0 lg:h-[620px] lg:rounded-[320px_320px_28px_28px]">${img('story/mother-and-baby', 'A mother holding her sleeping baby close by a window', { sizes: '(min-width:1024px) 40vw, 80vw', cls: 'h-full w-full object-cover' })}</div>
  </div>
</section>
<section class="hearts bg-mint py-16 lg:py-24" aria-labelledby="mission-title">
  <div class="wrap"><div class="rounded-[28px] bg-white p-6 lg:mx-auto lg:max-w-[980px] lg:p-14">
    <h2 id="mission-title" class="text-[40px] leading-[42px] lg:text-[64px] lg:leading-[66px]">Our mission</h2>
    <p class="mt-5 text-[17px] leading-[26px] lg:text-[22px] lg:leading-[34px]">To design and deliver high-quality baby clothing made with carefully selected, skin-friendly fabrics and responsible manufacturing practices. We are committed to offering hygienic, non-toxic and responsibly made clothing at affordable prices, giving parents confidence that their little ones are dressed in comfort, care and safety.</p>
  </div></div>
</section>`;

const tile = (name, alt, area, extra = '') => `<div class="overflow-hidden rounded-[24px] ${area}">${img('story/' + name, alt, { sizes: '(min-width:1024px) 33vw, 50vw', cls: 'h-full w-full object-cover', ...extra })}</div>`;
const childhood = `<section class="wrap py-16 lg:py-28" aria-labelledby="child-title">
  <div class="grid gap-4 lg:grid-cols-2 lg:items-end">
    <h2 id="child-title" class="text-[44px] leading-[46px] lg:text-[80px] lg:leading-[82px]">Childhood,<br>as it happens</h2>
    <p class="text-[18px] leading-[28px] lg:text-right lg:text-[22px]">Muddy knees, odd socks and the biggest hugs.</p>
  </div>
  <div class="mt-10 grid grid-cols-2 grid-rows-[160px_100px_130px_190px] gap-3 lg:mt-14 lg:grid-cols-12 lg:grid-rows-[260px_200px_260px] lg:gap-6">
    ${tile('puddle-day', 'A child in yellow boots splashing in a puddle under a red umbrella', '[grid-area:1/1/3/2] lg:[grid-area:1/1/3/5]')}
    ${tile('odd-socks', 'Two odd socks wiggling on a checked blanket', '[grid-area:1/2/2/3] lg:[grid-area:1/5/2/9]')}
    ${tile('hide-and-seek', 'A child peeking out of a laundry basket', '[grid-area:2/2/4/3] lg:[grid-area:1/9/3/13]')}
    ${tile('big-hug', 'A brother and sister in a big hug', '[grid-area:3/1/4/2] lg:[grid-area:2/5/4/9]')}
    ${tile('crawling', 'A baby crawling towards a toy elephant on a wooden floor', '[grid-area:4/1/5/3] lg:[grid-area:3/1/4/5]')}
    <div class="hidden rounded-[24px] bg-terra p-8 text-blush lg:flex lg:flex-col lg:justify-between lg:[grid-area:3/9/4/13]">
      <p class="display text-[40px] leading-[42px]">Ready for the next size?</p>
      <a class="btn-cream self-start" href="/size-guide">Find their size ${icon.arrow()}</a>
    </div>
  </div>
</section>`;

export default () => ({
  urlPath: '/',
  title: '',
  active: 'home',
  description: soon ? 'abaki makes soft, thoughtful clothes for babies and children from birth to six. Launching soon from Bengaluru. Browse the first collection.' : 'abaki makes soft, thoughtful clothes for babies and children from birth to six. Shop by age or collection and order on WhatsApp.',
  ld: [siteLd()],
  body: hero + shopByAge + featured + comfort + vision + childhood,
});
