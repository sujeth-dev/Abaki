// Contact, delivery, privacy, terms and the 404 page.
import { esc, t, img, icon, site, waLink, soon, orderLive, chatButton, txt } from '../lib.mjs';

const mark = (s) => s.replace(/(?<!>)\[([^\]<]+)\](?!<\/span>)/g, '<span data-placeholder>[$1]</span>');
const simple = (urlPath, title, intro, sections, description) => ({
  urlPath, title, description,
  body: `<section class="bg-mint"><div class="wrap py-12 lg:py-20"><p class="eyebrow">Help</p><h1 class="mt-3 text-[52px] leading-[54px] lg:text-[88px] lg:leading-[90px]">${title}</h1><p class="mt-4 max-w-[680px] text-[18px] leading-[28px] lg:text-[21px] lg:leading-[32px]">${mark(intro)}</p></div></section>
<section class="wrap max-w-[900px] py-12 lg:py-20">${sections.map(([h, p]) => `<h2 class="mt-10 text-[30px] leading-[34px] first:mt-0 lg:text-[36px] lg:leading-[40px]">${h}</h2><p class="mt-3 text-[18px] leading-[28px]">${mark(p)}</p>`).join('')}</section>`,
});

const mail = site.email.startsWith('[') ? t(site.email) : `<a class="link" href="mailto:${esc(site.email)}">${esc(site.email)}</a>`;
const phone = site.phone.startsWith('[') ? t(site.phone) : `<a class="link" href="tel:${esc(site.phone.replace(/\s/g, ''))}">${esc(site.phone)}</a>`;

const contact = {
  urlPath: '/contact', title: 'Contact', active: 'contact',
  description: soon ? 'Get in touch with abaki about sizes, fabrics, gifts and our launch. Write or call us.' : 'Message abaki on WhatsApp, or write or call us about sizes, fabrics, gifts and orders.',
  body: `<section class="bg-blush"><div class="wrap grid items-center gap-10 py-12 lg:grid-cols-[1.2fr_1fr] lg:py-20">
  <div>
    <p class="eyebrow">Contact</p>
    <h1 class="mt-3 text-[52px] leading-[54px] lg:text-[88px] lg:leading-[90px]">Say hello</h1>
    <p class="mt-4 text-[19px] leading-[30px] lg:text-[22px] lg:leading-[34px]">${soon && !orderLive ? 'Questions about sizes, fabrics or our launch? Write or call us. We are launching soon and happy to hear from you.' : 'Questions about sizes, fabrics or a gift? The quickest way to reach us is WhatsApp.'}</p>
    ${chatButton('Hi abaki! I have a question.', { cls: 'btn-terra mt-7' })}
    <dl class="mt-10 grid gap-5 text-[18px] sm:grid-cols-2">
      ${orderLive ? `<div><dt class="font-bold">WhatsApp</dt><dd>${t(site.whatsappDisplay)}</dd></div>` : ''}
      <div><dt class="font-bold">Email</dt><dd>${mail}</dd></div>
      <div><dt class="font-bold">Phone</dt><dd>${phone}</dd></div>
      <div><dt class="font-bold">Address</dt><dd>${t(site.city)}</dd></div>
    </dl>
  </div>
  <div class="h-[340px] overflow-hidden rounded-[28px] lg:h-[520px]">${img('story/big-hug', 'A brother and sister in a big hug', { sizes: '(min-width:1024px) 40vw, 100vw', cls: 'h-full w-full object-cover', eager: true })}</div>
</div></section>`,
};

const shipping = simple('/shipping', 'Delivery', soon ? 'We plan to deliver across India. Delivery times and charges will be published here before launch.' : `We deliver across India in ${t(site.deliveryDays)} working days.`, [
  ['How ordering works', soon ? 'Ordering opens at launch. Then you choose a piece, pick a colour and age, and send us a WhatsApp message. We reply to confirm the price, delivery and how to pay.' : 'Choose a piece, pick a colour and age, and tap Order on WhatsApp. We reply to confirm the price, delivery and how to pay.'],
  ['Delivery times and charges', `${t(txt('deliveryCharges'))}.`],
  ['Gift wrap', 'Gift wrap with a note is available on every order. Just ask in your message.'],
  ['Wrong size?', 'Swaps are easy. See <a class="link" href="/returns">returns and exchanges</a>.'],
], 'How abaki orders are delivered across India.');

const privacy = simple('/privacy', 'Privacy', t(txt('policyNote')), [
  ['What we collect', 'This website has no accounts, cart or checkout. When you order, you send us a WhatsApp message, and we use your name, number and address only to complete your order.'],
  ['Cookies', 'The website itself sets no tracking cookies.'],
  ['Questions', `Write to ${mail}.`],
], 'How abaki handles your details.');

const terms = simple('/terms', 'Terms', t(txt('policyNote')), [
  ['Prices', 'Prices on this website may change before launch. We confirm the final price before you pay.'],
  ['Orders', 'An order is confirmed once we have replied and payment is received. Ordering opens at launch.'],
  ['Returns', 'See <a class="link" href="/returns">returns and exchanges</a>.'],
], 'Terms for ordering from abaki.');

const notFound = {
  urlPath: '/404', title: 'Page not found',
  description: 'This page could not be found.',
  body: `<section class="wrap grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-24">
  <div>
    <p class="eyebrow">Page not found</p>
    <h1 class="mt-3 text-[52px] leading-[54px] lg:text-[88px] lg:leading-[90px]">This little one wandered off</h1>
    <p class="mt-4 text-[19px] leading-[30px]">The page you were looking for isn’t here. Let’s get you back on track.</p>
    <div class="mt-8 flex flex-wrap gap-3"><a class="btn-terra" href="/">Go home ${icon.arrow()}</a><a class="btn-line" href="/collections">See all clothes</a></div>
  </div>
  <div class="h-[320px] overflow-hidden rounded-[28px] lg:h-[460px]">${img('extra/boy-elephant-wide', 'A toddler walking with a toy elephant', { sizes: '(min-width:1024px) 45vw, 100vw', cls: 'h-full w-full object-cover', pos: 'right center' })}</div>
</section>`,
};

export default () => [contact, shipping, privacy, terms, notFound];
