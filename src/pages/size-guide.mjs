import { esc, img, svgImg, icon } from '../lib.mjs';

// Sample measurements, to be confirmed against the final patterns.
export const sizeTable = [
  ['Babies and toddlers', [
    ['Newborn', '50–56', '2.5–4.5', '40'], ['0–3 months', '56–62', '4–6', '42'], ['3–6 months', '62–68', '6–8', '44'],
    ['6–9 months', '68–74', '8–9', '46'], ['9–12 months', '74–80', '9–10.5', '48'], ['12–18 months', '80–86', '10.5–12', '50'], ['18–24 months', '86–92', '12–13.5', '52'],
  ]],
  ['Kids', [['2–3 years', '92–98', '13.5–15', '53'], ['3–4 years', '98–104', '15–17', '55'], ['4–5 years', '104–110', '17–19', '57'], ['5–6 years', '110–116', '19–21', '59']]],
];
const short = (s) => s.replace(' months', 'm').replace(' years', 'y');

const ageOptions = [['0', 'Under 1 month'], ...Array.from({ length: 23 }, (_, i) => [String(i + 1), `${i + 1} month${i ? 's' : ''}`]), ...[2, 3, 4, 5].map((y) => [String(y * 12), `${y} years`]), ['66', '5½ to 6 years']];

export default () => ({
  urlPath: '/size-guide',
  title: 'Baby and kids size guide by age',
  active: 'size',
  description: 'Find the right abaki size in 30 seconds with the size finder, or check the size tables for height, weight and chest.',
  body: `<section class="bg-mint">
  <div class="wrap py-12 lg:py-20">
    <p class="eyebrow">Help</p>
    <h1 class="mt-3 text-[56px] leading-[58px] lg:text-[96px] lg:leading-[96px]">Size guide</h1>
    <p class="mt-4 max-w-[640px] text-[18px] leading-[28px] lg:text-[21px] lg:leading-[32px]">We size by age, but every child grows at their own pace. Use the finder, or check the tables.</p>
  </div>
</section>
<section id="finder" class="wrap scroll-mt-6 py-12 lg:py-20" aria-labelledby="finder-title">
  <div class="grid gap-8 rounded-[28px] bg-blush p-6 lg:grid-cols-2 lg:gap-14 lg:p-12" data-size-finder>
    <form class="space-y-6" novalidate>
      <p class="eyebrow">Size finder</p>
      <h2 id="finder-title" class="text-[40px] leading-[44px] lg:text-[56px] lg:leading-[58px]">Find their size in 30 seconds</h2>
      <div>
        <label for="sf-age" class="text-[18px] font-bold">Their age today</label>
        <span class="relative mt-2 block"><select id="sf-age" class="h-14 w-full appearance-none rounded-full border-2 border-forest bg-white pl-5 pr-12 text-[18px] text-forest" data-sf-age>${ageOptions.map(([v, l]) => `<option value="${v}"${v === '5' ? ' selected' : ''}>${l}</option>`).join('')}</select><span class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">${icon.down()}</span></span>
      </div>
      <div>
        <label for="sf-height" class="text-[18px] font-bold">Height, if you know it (cm)</label>
        <input id="sf-height" type="number" inputmode="decimal" min="40" max="130" step="0.5" placeholder="For example, 66" class="mt-2 h-14 w-full rounded-full border-2 border-forest bg-white px-5 text-[18px] text-forest placeholder:text-fog" data-sf-height aria-describedby="sf-height-note">
        <p id="sf-height-note" class="mt-2 text-[15px] text-moss" data-sf-error></p>
      </div>
      <fieldset>
        <legend class="text-[18px] font-bold">How should it fit?</legend>
        <div class="mt-2 flex flex-wrap gap-2.5">
          <label class="cursor-pointer"><input type="radio" name="sf-fit" value="right" class="peer sr-only" data-sf-fit><span class="pill peer-checked:bg-forest peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-terra">Just right</span></label>
          <label class="cursor-pointer"><input type="radio" name="sf-fit" value="grow" class="peer sr-only" checked data-sf-fit><span class="pill peer-checked:bg-forest peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-terra">Room to grow</span></label>
        </div>
      </fieldset>
    </form>
    <div class="flex flex-col justify-center rounded-[24px] bg-white p-6 lg:p-10" aria-live="polite" data-sf-result>
      <p class="text-[18px] font-bold text-moss">We suggest</p>
      <p class="display mt-1 text-[52px] leading-[54px] lg:text-[72px] lg:leading-[74px]" data-sf-size>6–9 months</p>
      <p class="mt-3 text-[18px] leading-[28px]" data-sf-note>Roomy now, and it should still fit in three months’ time.</p>
      <a class="btn-terra mt-6 self-start" href="/collections?age=infants" data-sf-shop>Shop <span data-sf-shop-label>6–9 months</span> ${icon.arrow()}</a>
      <p class="mt-6 text-[15px] text-moss">Sample measurements, to be confirmed against the final patterns.</p>
    </div>
  </div>
</section>
<section class="wrap pb-12 lg:pb-20" aria-labelledby="tables-title">
  <h2 id="tables-title" class="text-[40px] leading-[44px] lg:text-[56px] lg:leading-[58px]">Size tables</h2>
  <div class="mt-8 grid gap-10 lg:grid-cols-2">
    ${sizeTable.map(([cap, rows]) => `<div class="overflow-x-auto rounded-[24px] border-2 border-mint" tabindex="0" role="region" aria-label="${cap} sizes"><table class="w-full min-w-[420px] text-left text-[17px]">
      <caption class="display bg-mint px-5 py-4 text-left text-[26px]">${cap}</caption>
      <thead><tr class="border-b-2 border-mint">${['Size', 'Height (cm)', 'Weight (kg)', 'Chest (cm)'].map((h) => `<th scope="col" class="px-5 py-3 font-bold">${h}</th>`).join('')}</tr></thead>
      <tbody>${rows.map((r) => `<tr class="border-b border-mint last:border-0" data-size-row="${esc(r[0])}"><th scope="row" class="px-5 py-3 font-bold">${esc(short(r[0]))}</th>${r.slice(1).map((c) => `<td class="px-5 py-3">${c}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`).join('')}
  </div>
  <p class="mt-4 text-[15px] text-moss">Sample measurements, to be confirmed against the final patterns.</p>
</section>
<section class="bg-cream py-12 lg:py-20" aria-labelledby="measure-title">
  <div class="wrap grid items-center gap-10 lg:grid-cols-2">
    <div>
      <h2 id="measure-title" class="text-[40px] leading-[44px] lg:text-[56px] lg:leading-[58px]">How to measure</h2>
      <ol class="mt-8 space-y-6">
        ${[['Height', 'Lay them flat, then measure from the top of the head to the heel.'], ['Chest', 'Wrap the tape under the arms, around the widest part. Keep it loose.'], ['Weight', 'Use the latest number from a check-up or your home scale.']].map(([h, p], i) => `<li class="grid grid-cols-[48px_1fr] gap-4"><span class="inline-flex h-12 w-12 items-center justify-center rounded-full bg-terra text-[20px] font-extrabold text-white">${i + 1}</span><span><span class="display block text-[26px] leading-[30px]">${h}</span><span class="mt-1 block text-[17px] leading-[26px]">${p}</span></span></li>`).join('')}
      </ol>
    </div>
    <figure class="mx-auto max-w-[420px] text-center">${svgImg('bodysuit-measure.svg', 'A bodysuit with dashed lines across the chest and down the length', 400, 420, 'w-full')}<figcaption class="mt-2 text-[16px] text-moss">Dashed lines: chest and length</figcaption></figure>
  </div>
</section>
<section class="wrap py-12 lg:py-20" aria-labelledby="tips-title">
  <h2 id="tips-title" class="sr-only">Sizing tips</h2>
  <ul class="grid gap-6 lg:grid-cols-3">
    ${[['Between two sizes?', 'Pick the bigger one. Roll the cuffs for now.', ''], ['Buying a gift?', 'Go one size up from their age. Little ones grow fast.', ''], ['Wrong size?', 'Swap it for the right one. See <a class="link" href="/returns">returns and exchanges</a>.', '']].map(([h, p]) => `<li class="rounded-[28px] bg-mint p-6"><h3 class="text-[28px] leading-[32px]">${h}</h3><p class="mt-2 text-[17px] leading-[26px]">${p}</p></li>`).join('')}
  </ul>
</section>`,
});
