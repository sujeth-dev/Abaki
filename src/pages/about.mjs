import { t, img, svgImg, icon, site, txt, soon } from '../lib.mjs';

const care = [
  ['Skin-friendly fabrics', 'Carefully selected for the softest skin there is.'],
  ['Responsible making', 'Made with responsible manufacturing practices.'],
  ['Thoughtful design', 'Shapes made for how little ones really move.'],
  ['Fair prices', 'Quality clothing, without paying a premium.'],
];
const steps = [['01', 'Sketched', txt('making.sketched')], ['02', 'Cut and sewn', txt('making.sewn')], ['03', 'Checked by hand', txt('making.checked')], ['04', 'Packed with care', txt('making.packed')]];
const people = [
  ['puddle-day', 'A child in yellow boots splashing in a puddle under a red umbrella', 'Puddle jumpers'],
  ['crawling', 'A baby crawling towards a toy elephant on a wooden floor', 'First crawlers'],
  ['odd-socks', 'Two odd socks wiggling on a checked blanket', 'Sock losers'],
  ['big-hug', 'A brother and sister in a big hug', 'Big huggers'],
];
const mail = site.email.startsWith('[') ? t(site.email) : `<a class="link" href="mailto:${site.email}">${site.email}</a>`;

export default () => ({
  urlPath: '/about',
  title: 'Our story',
  active: 'about',
  description: 'abaki makes clothes for children from birth to six. Read why we started and what we care about.',
  body: `<section class="relative overflow-hidden bg-mint">
  <div class="heads pointer-events-none absolute inset-0 opacity-[.08]" aria-hidden="true"></div>
  <div class="wrap relative grid items-center gap-10 py-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-24">
    <div>
      <p class="eyebrow">Our story</p>
      <h1 class="mt-3 text-[52px] leading-[54px] lg:text-[96px] lg:leading-[96px]">Made for the very first years</h1>
      <p class="mt-5 text-[20px] font-medium leading-[30px] lg:text-[24px] lg:leading-[36px]">Clothes for children from birth to six.</p>
      <p class="mt-4 max-w-[560px] text-[18px] leading-[28px]">${t(txt('founderStory'))}</p>
      <div class="mt-8 flex flex-wrap gap-3"><a class="btn-terra" href="/collections">Shop collections ${icon.arrow()}</a><a class="btn-line" href="/size-guide#finder">Find their size</a></div>
    </div>
    <div class="h-[440px] overflow-hidden rounded-[220px_220px_28px_28px] lg:h-[640px] lg:rounded-[320px_320px_28px_28px]">${img('story/mother-and-baby', 'A mother holding her sleeping baby close by a window', { sizes: '(min-width:1024px) 42vw, 100vw', cls: 'h-full w-full object-cover', eager: true })}</div>
  </div>
</section>
<section class="wrap grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-20 lg:py-28" aria-labelledby="why-title">
  <div class="order-last flex justify-center lg:order-first">${svgImg('elephant-peach.svg', 'The abaki elephant', 520, 382, 'w-full max-w-[520px]')}</div>
  <div>
    <p class="eyebrow">Why the elephant</p>
    <h2 id="why-title" class="mt-3 text-[44px] leading-[46px] lg:text-[72px] lg:leading-[74px]">Big ears, gentle steps</h2>
    <p class="mt-5 text-[18px] leading-[28px] lg:text-[21px] lg:leading-[32px]">Elephants are famous for looking after their young. The whole herd slows down so the smallest can keep up.</p>
    <p class="mt-4 text-[18px] leading-[28px]">${t(txt('nameMeaning'))}</p>
  </div>
</section>
<section class="bg-forest py-16 text-blush lg:py-24" aria-labelledby="care-title">
  <div class="wrap">
    <p class="eyebrow !text-sage">What we care about</p>
    <h2 id="care-title" class="mt-3 text-[44px] leading-[46px] lg:text-[72px] lg:leading-[74px]">Comfort, inside and out</h2>
    <ul class="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">${care.map(([h, p], i) => `<li class="border-t-2 border-pine pt-5"><span class="font-sans text-[18px] font-extrabold text-sage">0${i + 1}</span><h3 class="mt-2 text-[28px] leading-[32px] text-peach">${h}</h3><p class="mt-2 text-[17px] leading-[26px]">${p}</p></li>`).join('')}</ul>
    <p class="mt-10 text-[16px] text-sage">${t(txt('makerNote'))}</p>
  </div>
</section>
<section class="wrap py-16 lg:py-28" aria-labelledby="made-title">
  <p class="eyebrow">How a piece is made</p>
  <h2 id="made-title" class="mt-3 text-[44px] leading-[46px] lg:text-[72px] lg:leading-[74px]">From sketch to their first wear</h2>
  <ol class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">${steps.map(([n, h, p]) => `<li class="rounded-[28px] bg-cream p-6"><span class="display text-[40px] leading-[40px] text-terra">${n}</span><h3 class="mt-3 text-[28px] leading-[32px]">${h}</h3><p class="mt-2 text-[17px] leading-[26px]">${t(p)}</p></li>`).join('')}</ol>
  ${soon ? '' : `<div class="mt-10 grid gap-6 lg:grid-cols-2">
    ${['Photo to come: the workshop, hands at the sewing machine', 'Photo to come: the founders with the first collection'].map((c) => `<figure class="flex h-[260px] flex-col items-center justify-center gap-4 rounded-[28px] border-2 border-dashed border-fog bg-mint p-6 text-center lg:h-[340px]" data-placeholder-photo>${svgImg('elephant.svg', '', 120, 88, 'opacity-25')}<figcaption class="text-[17px] text-moss">[${c}]</figcaption></figure>`).join('')}
  </div>`}
</section>
<section class="bg-blush py-16 lg:py-24" aria-labelledby="who-title">
  <div class="wrap">
    <h2 id="who-title" class="text-[44px] leading-[46px] lg:text-[72px] lg:leading-[74px]">Who we make it for</h2>
    <ul class="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-6">${people.map(([n, alt, cap]) => `<li><div class="h-[200px] overflow-hidden rounded-[24px] lg:h-[340px]">${img('story/' + n, alt, { sizes: '(min-width:1024px) 25vw, 50vw', cls: 'h-full w-full object-cover' })}</div></li>`).join('')}</ul>
  </div>
</section>
<section class="wrap py-16 text-center lg:py-24" aria-labelledby="hello-title">
  <h2 id="hello-title" class="text-[44px] leading-[46px] lg:text-[72px] lg:leading-[74px]">Say hello</h2>
  <p class="mx-auto mt-4 max-w-[620px] text-[18px] leading-[28px] lg:text-[21px] lg:leading-[32px]">Questions about sizes, fabrics or a gift? Write to ${mail} or call ${t(site.phone)}.</p>
  <div class="mt-8 flex flex-wrap justify-center gap-3"><a class="btn-terra" href="/collections">Shop collections ${icon.arrow()}</a><a class="btn-line" href="/size-guide">Size guide</a></div>
</section>`,
});
