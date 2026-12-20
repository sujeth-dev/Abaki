import { esc, t, img, icon, site, waLink, soon, orderLive, chatButton, txt } from '../lib.mjs';

const sample = 'Hi abaki, I’d like to swap a size.\nName: (your name)\nItem: Sprout bodysuit, 0–3 months\nSwap for: 3–6 months';
const mail = site.email.startsWith('[') ? t(site.email) : `<a class="link" href="mailto:${esc(site.email)}">${esc(site.email)}</a>`;

// FAQ rich-result data is added only once every answer is real, not a [placeholder].
const faqReady = !soon && site.faq.every(([, a]) => !String(a).includes('['));
const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: site.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };

export default () => ({
  urlPath: '/returns',
  ld: faqReady ? [faqLd] : [],
  title: 'Returns and exchanges',
  active: 'returns',
  description: soon ? 'How size swaps and returns will work at abaki. Full rules will be published before launch.' : 'How to swap a size or return an abaki order: message us on WhatsApp and we arrange the rest.',
  body: `<section class="bg-blush">
  <div class="wrap grid items-center gap-10 py-12 lg:grid-cols-[1.2fr_1fr] lg:py-20">
    <div>
      <p class="eyebrow">Help</p>
      <h1 class="mt-3 text-[52px] leading-[54px] lg:text-[88px] lg:leading-[90px]">Returns and exchanges</h1>
      <p class="mt-5 text-[19px] font-medium leading-[30px] lg:text-[22px] lg:leading-[34px]">Outgrown it before it arrived? It happens. Swapping sizes should be easy.</p>
      <p class="mt-4 text-[17px] leading-[26px]">${t(txt('returnsIntro'))}</p>
    </div>
    <div class="h-[300px] overflow-hidden rounded-[28px] lg:h-[440px]">${img('story/odd-socks', 'Two odd socks wiggling on a checked blanket', { sizes: '(min-width:1024px) 40vw, 100vw', cls: 'h-full w-full object-cover', eager: true })}</div>
  </div>
</section>
<section class="wrap py-14 lg:py-20" aria-labelledby="steps-title">
  <h2 id="steps-title" class="text-[40px] leading-[44px] lg:text-[64px] lg:leading-[66px]">Three easy steps</h2>
  <ol class="mt-8 grid gap-6 lg:grid-cols-3">
    ${[['Message us', 'Send us a WhatsApp message with your name and what you ordered.'], ['Pack it up', soon ? 'Unworn, with tags on. Pickup details will be shared at launch.' : `Unworn, with tags on. We’ll arrange a pickup from your door: ${t(site.pickupDetails)}.`], ['Swap or refund', soon ? 'Get the next size up, or your money back. Refund timing will be shared at launch.' : `Get the next size up, or your money back ${t(site.refundTiming)}.`]].map(([h, p], i) => `<li class="rounded-[28px] bg-mint p-6 lg:p-8"><span class="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest text-[20px] font-extrabold text-white">${i + 1}</span><h3 class="mt-4 text-[30px] leading-[34px]">${h}</h3><p class="mt-2 text-[17px] leading-[26px]">${p}</p></li>`).join('')}
  </ol>
</section>
<section class="bg-forest py-14 text-blush lg:py-20" aria-labelledby="short-title">
  <div class="wrap">
    <h2 id="short-title" class="text-[40px] leading-[44px] lg:text-[64px] lg:leading-[66px]">The short version</h2>
    <dl class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      ${(soon ? [['Size swaps', 'rules shared at launch'], ['Pickup', 'details at launch'], ['Tags on', 'unworn and unwashed, please'], ['Refunds', 'timing at launch']] : [[t(site.returnWindow), 'to ask for a swap or return'], [t(site.pickupCost), 'pickup from your door'], ['Tags on', 'unworn and unwashed, please'], ['One free size swap', t(site.oneFreeSwap)]]).map(([a, b]) => `<div class="border-t-2 border-pine pt-4"><dt class="display text-[30px] leading-[34px] text-peach">${a}</dt><dd class="mt-1 text-[17px] leading-[26px]">${b}</dd></div>`).join('')}
    </dl>
  </div>
</section>
<section class="wrap grid gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20" aria-labelledby="start-title">
  <div>
    <h2 id="start-title" class="text-[40px] leading-[44px] lg:text-[56px] lg:leading-[58px]">Start a swap or return</h2>
    <p class="mt-4 text-[18px] leading-[28px]">${orderLive ? 'Message us on WhatsApp. A short note like this one is all we need, and we’ll reply with the next steps.' : 'Swaps open once we launch. Until then, email us with any question about sizes.'}</p>
    ${chatButton('Hi abaki, I’d like to swap a size.\nName: \nItem: \nSwap for: ', { cls: 'btn-terra mt-6', attrs: 'data-returns-wa' })}
    ${orderLive ? `<p class="mt-4 text-[16px] text-moss">Our number: ${t(site.whatsappDisplay)}</p>` : ''}
  </div>
  <div class="rounded-[28px] bg-blush p-6 lg:p-8">
    <p class="text-[14px] font-bold uppercase tracking-[.08em]">Sample message</p>
    <div class="bubble mt-3 whitespace-pre-line p-4 text-[17px] leading-[26px]">${t(sample)}</div>
  </div>
</section>
<section class="bg-cream py-14 lg:py-20" aria-labelledby="faq-title">
  <div class="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
    <div>
      <h2 id="faq-title" class="text-[40px] leading-[44px] lg:text-[56px] lg:leading-[58px]">Questions</h2>
      <p class="mt-4 text-[18px] leading-[28px]">Still stuck? Write to ${mail} or call ${t(site.phone)}.</p>
      <p class="mt-4"><a class="link text-[18px]" href="/size-guide">See the size guide</a></p>
    </div>
    <div class="border-b-2 border-leaf">
      ${soon ? '<p class="py-5 text-[18px] leading-[28px]">Answers to common questions will be published here before launch.</p>' : site.faq.map(([q, a]) => `<details class="group border-t-2 border-leaf"><summary class="flex min-h-14 items-center justify-between gap-4 py-3 text-[19px] font-bold">${esc(q)}<span class="shrink-0 transition group-open:rotate-180">${icon.down()}</span></summary><p class="pb-5 text-[17px] leading-[26px]">${t(a)}</p></details>`).join('')}
    </div>
  </div>
</section>`,
});
