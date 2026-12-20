// Pieces shared by several pages: product cards, order options, the WhatsApp order box and quick view.
import { esc, t, img, icon, rupees, site, slugify, waLink, orderMessage, ageGroups, soon, orderLive, notifyLink, txt } from '../lib.mjs';

export const productUrl = (p) => `/products/${p.slug}`;
export const metaLine = (p) => `${p.ageLabel}, ${p.collection}`;
export const sampleBadge = () => (site.pricesAreSamples ? `<span class="ml-3 inline-block rounded-full bg-blush px-3 py-1 align-middle font-sans text-[13px] font-bold leading-[18px] text-forest">${soon ? 'Price confirmed at launch' : 'Sample price'}</span>` : '');

export function productCard(p, { sizes = '(min-width:1024px) 24vw, (min-width:640px) 45vw, 48vw', headingLevel = 3, quick = true } = {}) {
  const h = `h${headingLevel}`;
  return `<article class="group relative" data-product data-slug="${p.slug}" data-age="${p.ageGroups.join(' ')}" data-category="${slugify(p.category)}" data-collection="${slugify(p.collection)}" data-price="${p.price ?? ''}" data-newest="${p.newest}" data-search="${esc([p.name, p.category, p.collection, p.ageLabel, p.description, ...p.colours.map((c) => c.name)].join(' ').toLowerCase())}">
  <div class="relative">
    <a href="${productUrl(p)}" class="card-img h-[230px] sm:h-[320px] lg:h-[400px]" tabindex="-1" aria-hidden="true">${img(p.images.card, `${p.name}, flat lay`, { sizes, cls: 'h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]' })}</a>
    ${quick ? `<button type="button" class="absolute bottom-3 right-3 inline-flex min-h-12 min-w-12 items-center justify-center gap-2.5 rounded-full bg-white px-4 text-[16px] font-bold text-forest shadow-[0_2px_0_#BFD8C0]" data-quick-view="${p.slug}" aria-haspopup="dialog"><span class="hidden sm:inline">Quick view</span><span class="sm:hidden" aria-hidden="true">${icon.plus(20)}</span><span class="sr-only sm:hidden">Quick view</span><span class="sr-only">: ${esc(p.name)}</span></button>` : ''}
  </div>
  <${h} class="mt-4 font-sans text-[18px] font-bold leading-[26px] lg:text-[20px] lg:leading-[28px]" style="word-spacing:normal"><a href="${productUrl(p)}" class="no-underline">${esc(p.name)}</a></${h}>
  <p class="mt-1 text-[15px] leading-[22px] text-moss lg:text-[16px] lg:leading-[24px]">${esc(metaLine(p))}</p>
  <p class="mt-1 text-[17px] font-bold leading-[26px] lg:text-[18px] lg:leading-[27px]">${rupees(p.price)}</p>
</article>`;
}

// Colour swatches and age pills. JS (order.js) keeps the WhatsApp message in step.
export function orderOptions(p, { idp = 'o', large = true } = {}) {
  const sw = p.colours.map((c, i) => `<button type="button" role="radio" class="swatch" style="background:${c.hex}" aria-checked="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-colour="${esc(c.name)}"><span class="sr-only">${esc(c.name)}</span></button>`).join('');
  const sizes = p.sizes.map((s, i) => `<button type="button" role="radio" class="pill" aria-checked="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-size="${esc(s)}">${esc(s)}</button>`).join('');
  return `<div class="mt-7">
    <p class="text-[18px] font-bold" id="${idp}-colour-label">Colour: <span class="font-normal" data-colour-name>${esc(p.colours[0].name)}</span></p>
    <div class="mt-3 flex flex-wrap gap-3" role="radiogroup" aria-labelledby="${idp}-colour-label" data-colours>${sw}</div>
  </div>
  <div class="mt-7">
    <div class="flex items-baseline justify-between gap-4"><p class="text-[18px] font-bold" id="${idp}-size-label">Age</p><a class="link text-[16px]" href="/size-guide">Size guide</a></div>
    <div class="mt-3 flex flex-wrap gap-2.5" role="radiogroup" aria-labelledby="${idp}-size-label" data-sizes>${sizes}</div>
  </div>`;
}

export function orderBox(p, { idp = 'o' } = {}) {
  if (!orderLive) return `<section id="wa-order" class="mt-8 rounded-[28px] bg-blush p-6" aria-labelledby="${idp}-wa-title">
    <h2 id="${idp}-wa-title" class="text-[28px] leading-[32px]">Launching soon</h2>
    <p class="mt-3 text-[18px] leading-[28px]">Ordering on WhatsApp opens at launch. Pick a colour and age now, and email us to hear the moment the ${esc(p.name)} is ready.</p>
    <a class="btn-terra mt-5 w-full !min-h-[60px] text-[19px]" href="${notifyLink(`Tell me when the ${p.name} launches`)}">Email us to hear first</a>
  </section>`;
  const msg = orderMessage(p, { colour: p.colours[0].name, size: p.sizes[0], qty: 1 });
  return `<section id="wa-order" class="mt-8 rounded-[28px] bg-blush p-6" aria-labelledby="${idp}-wa-title">
    <h2 id="${idp}-wa-title" class="text-[28px] leading-[32px]">Order on WhatsApp</h2>
    <div class="mt-5 flex flex-wrap items-center justify-between gap-4">
      <p class="text-[18px] font-bold" id="${idp}-qty-label">Quantity</p>
      <div class="flex items-center gap-3" role="group" aria-labelledby="${idp}-qty-label">
        <button type="button" class="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-forest bg-white" data-qty="-1" aria-label="One fewer">${icon.minus()}</button>
        <output class="min-w-8 text-center text-[22px] font-bold" aria-live="polite" data-qty-value>1</output>
        <button type="button" class="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-forest bg-white" data-qty="1" aria-label="One more">${icon.plus()}</button>
      </div>
    </div>
    <label class="mt-5 flex cursor-pointer items-start gap-3 text-[18px]">
      <input type="checkbox" class="mt-1 h-6 w-6 shrink-0 accent-forest" data-gift>
      <span><span class="font-bold">Add gift wrap and a note</span><br><span class="text-[16px] text-moss">We will ask what the note should say.</span></span>
    </label>
    <p class="mt-6 text-[14px] font-bold uppercase tracking-[.08em]">Your message</p>
    <div class="bubble mt-2 whitespace-pre-line p-4 text-[17px] leading-[26px]" data-wa-preview>${esc(msg).replace(p.name, `<strong>${esc(p.name)}</strong>`)}</div>
    <a class="btn-terra mt-5 w-full !min-h-[60px] text-[19px]" data-wa-link href="${waLink(msg)}" target="_blank" rel="noopener">${icon.whatsapp(26)} Order on WhatsApp</a>
    <p class="mt-4 text-[15px] leading-[22px] text-moss">Opens WhatsApp with this message ready to send to ${t(site.whatsappDisplay)}. We reply to confirm the price, delivery and how to pay.</p>
  </section>`;
}

export const orderRoot = (p, inner) => `<div data-order data-name="${esc(p.name)}" data-wa="${esc(String(site.whatsappNumber || '').replace(/\D/g, ''))}">${inner}</div>`;

// Quick view content for one product, stored in a <template> and shown in the dialog.
export function quickViewTemplate(p) {
  return `<template id="qv-${p.slug}">
  ${orderRoot(p, `<div class="grid h-full lg:grid-cols-2">
    <div class="grid grid-rows-[1fr_160px] gap-3 bg-mint p-3 lg:grid-rows-[1fr_220px]">
      <div class="overflow-hidden rounded-[24px]">${img(p.images.flat, `${p.name}, flat lay`, { sizes: '(min-width:1024px) 520px, 100vw', cls: 'h-full w-full object-cover' })}</div>
      <div class="grid grid-cols-2 gap-3">
        <div class="overflow-hidden rounded-[20px]">${img(p.images.detail, `${p.name}, close-up of the fabric`, { sizes: '260px', cls: 'h-full w-full object-cover' })}</div>
        <div class="overflow-hidden rounded-[20px]">${img(p.images.worn, `${p.name}, worn by a child`, { sizes: '260px', cls: 'h-full w-full object-cover', pos: 'center top' })}</div>
      </div>
    </div>
    <div class="px-6 pb-10 pt-8 lg:px-12 lg:pb-10 lg:pt-28">
      <p class="text-[17px] leading-[26px] text-moss">${esc(metaLine(p))}</p>
      <h2 class="mt-2 text-[40px] leading-[44px] lg:text-[56px] lg:leading-[58px]" data-qv-title>${esc(p.name)}</h2>
      <p class="mt-3 text-[26px] font-bold leading-[39px]">${rupees(p.price)}${sampleBadge()}</p>
      <p class="mt-4 text-[18px] leading-[28px]">${esc(p.description)}</p>
      ${orderOptions(p, { idp: 'qv-' + p.slug })}
      <div class="mt-7 border-t-2 border-mint pt-5"><p class="text-[18px] font-bold">Fabric and care</p><p class="mt-1 text-[16px] leading-[24px] text-moss">${t(txt('fabricNote'))}</p></div>
      ${orderLive ? `<a class="btn-terra mt-7 w-full" data-wa-link href="${waLink(orderMessage(p, { colour: p.colours[0].name, size: p.sizes[0] }))}" target="_blank" rel="noopener">${icon.whatsapp()} Order on WhatsApp</a>
      <p class="mt-3 text-center text-[15px] text-moss">Sends a message to ${t(site.whatsappDisplay)}.</p>` : `<a class="btn-terra mt-7 w-full" href="${notifyLink(`Tell me when the ${p.name} launches`)}">Launching soon: email us to hear first</a>`}
      <p class="mt-5 text-center"><a class="link text-[17px]" href="${productUrl(p)}">See full details</a></p>
    </div>
  </div>`)}
</template>`;
}

export const quickViewDialog = () => `<dialog id="quick-view" class="m-0 ml-auto h-full w-full bg-white text-forest lg:w-[1060px]" aria-labelledby="qv-heading">
  <h2 id="qv-heading" class="sr-only">Quick view</h2>
  <button type="button" class="absolute right-4 top-4 z-10 inline-flex h-14 w-14 items-center justify-center rounded-full bg-mint lg:right-6 lg:top-6" data-close aria-label="Close quick view">${icon.close()}</button>
  <div data-qv-body class="h-full"></div>
</dialog>`;

export const ageGroupFor = (size) => {
  if (/Newborn|0–3 months/.test(size)) return 'newborn';
  if (/(3–6|6–9|9–12) months/.test(size)) return 'infants';
  if (/(12–18|18–24) months|2–3 years/.test(size)) return 'toddlers';
  return 'kids';
};
export { ageGroups };
