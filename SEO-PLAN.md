# abaki.in: SEO and launch plan

Audit date: 19 Dec 2026. Checked the live site (https://www.abaki.in) and this repo.

## 0. What the audit found

| Area | Status |
| --- | --- |
| Hosting | Vercel. HTTPS works. `abaki.in` redirects (308) to `www.abaki.in`, so **www is the canonical host**. |
| All 15 pages | Return 200. A bad URL returns a real 404. Titles and meta descriptions are unique. Every image has width/height and alt text. |
| **Canonical tags** | **Broken.** Every page says `https://www.example.com/...`. `siteUrl` in `src/data/site.json` was never changed. |
| **sitemap.xml** | **Broken.** It lists `www.example.com` URLs, so Search Console would reject it. |
| **robots.txt** | **Broken.** It points to `https://www.example.com/sitemap.xml`. |
| Open Graph / product JSON-LD image URLs | Point to `example.com`, so link previews and rich results fail. |
| Placeholder content | `[bracketed]` text is live on all 7 info pages. The WhatsApp number is empty (`wa.me/` with no number), so **the site cannot take orders yet**. Prices are samples. Social links are empty. |
| Structured data | Only a bare `Product` block (no price, availability or offers). Nothing else. |
| `/favicon.ico` | 404. Only an SVG favicon exists. |
| Analytics / Search Console | None found in the page source. |
| Indexing status | **Not verified.** My search lookups were blocked. Check Search Console. |

Because every canonical points to example.com, Google is being told these pages belong to another site. Fix Phase 1 before anything else.

---

## Phase 1: Blockers (do first, about 1 hour of code)

1. **Set `siteUrl` to `https://www.abaki.in`** in `src/data/site.json`, run `npm run pages`, and deploy. This fixes canonical, og:url, og:image, sitemap, robots and JSON-LD together.
2. **Fill in the WhatsApp number** (`whatsappNumber`, `whatsappDisplay`). Every "Order" button depends on it.
3. **Decide what Google sees while content is unfinished.** The pages currently contain "[to be confirmed]" text and sample prices. Either finish Phase 4 content quickly, or add `<meta name="robots" content="noindex">` to the placeholder pages (returns, shipping, privacy, terms, about) until they are real. Do not let Google's first impression be placeholder text.
4. **Verify the domain in Google Search Console** (Domain property, DNS TXT record) and **Bing Webmaster Tools** (you can import from GSC). Submit `https://www.abaki.in/sitemap.xml`.
5. Add `/favicon.ico` plus a 48x48 and 192x192 PNG icon, and a `site.webmanifest`. Google's favicon rules prefer a multiple of 48px, and the SVG alone is not enough everywhere.
6. Re-test after deploy: `curl -s https://www.abaki.in/ | grep canonical` must show `abaki.in`, and `grep -c example.com` on the built `dist/` must be 0.

## Phase 2: On-page and structured data (code, about half a day)

**Titles and descriptions**
- Home: `abaki | Soft cotton clothes for babies and kids (0-6 years), India`. Keep it under about 60 characters, so trim to fit.
- Product pages currently use only the product name (`Sprout bodysuit | abaki`). Use `{name} for {age} | abaki`, e.g. `Sprout bodysuit for newborns (0-3 months) | abaki`, with a unique description that includes fabric, sizes and "Order on WhatsApp".
- Collections: give each its own static page (see Phase 3) with its own title and description.

**Structured data (JSON-LD), added in `src/lib.mjs` and `src/pages/products.mjs`**
- `Organization` + `WebSite` on the home page: name, URL, logo, email, phone, address (Bengaluru), `sameAs` social links.
- `LocalBusiness` or `ClothingStore` only if customers can visit. If it is online only, use `Organization`.
- `Product` needs an `offers` block, or Google shows no price: `price`, `priceCurrency: "INR"`, `availability`, `url`, plus `sku`, `color`, `size` and `material` once real. Add `shippingDetails` and `hasMerchantReturnPolicy` after the policies are real.
- `BreadcrumbList` on product and collection pages (the breadcrumb markup already exists).
- `FAQPage` markup on the returns page once the FAQ answers are real.
- Validate with Google's Rich Results Test and the Schema Markup Validator.

**Open Graph and sharing**
- Add `og:site_name`, `og:locale` (`en_IN`), `twitter:title`, `twitter:description` and `twitter:image`.
- Product pages use `og:type=website`. Use `og:type=product` plus `product:price:amount` and `product:price:currency`.
- Make a 1200x630 `social-preview.jpg` and check it renders on WhatsApp, Instagram and Facebook. WhatsApp is the main sharing channel here, so test it there first.

**Headings and content**
- Home and product pages have a single `<h1>`. Good. Footer column titles are `<h3>` with no parent `<h2>`, so change them to `<p>` or a landmark label to keep a clean outline.
- Add 150 to 300 words of real, parent-focused copy to each product page: fabric, fit, care, who it suits, occasions. Right now the pages are mostly UI plus one short sentence.
- Descriptive alt text everywhere. Thumbnails in the gallery have empty alt text, which is fine since the buttons carry labels.
- Keep the real hero image eager and loaded with `fetchpriority="high"`. The header logo is currently `loading="lazy"`; make it eager.

## Phase 3: Site structure and keyword targets (about 1 to 2 days)

Today, filters on `/collections` use query strings (`?collection=playwear`). Google treats these as one page. Create **static, crawlable landing pages**, generated by `build.mjs`:

| New URL | Target idea |
| --- | --- |
| `/collections/playwear`, `/everyday-essentials`, `/occasion-wear`, `/new-arrivals` | collection pages |
| `/baby-clothes/newborn`, `/infants`, `/toddlers`, `/kids` | age pages, e.g. "newborn baby clothes India" |
| `/category/bodysuits-and-rompers`, `/dresses-and-frocks`, `/ethnic-wear` ... | product-type pages, e.g. "baby bodysuits", "kids kurta", "girls frocks" |

Each page needs its own `<h1>`, a short intro paragraph (60 to 120 words), a product grid in plain HTML, internal links and a `BreadcrumbList`. Keep `/collections` as the hub page. Make sure the sitemap lists the new URLs, and keep query-string variants canonical to the clean page.

**Keyword themes to research and confirm** (I did not pull volumes; run these through Search Console, Google Keyword Planner or Ahrefs):
- baby clothes online India, newborn clothes, baby bodysuit / romper, kids ethnic wear / kurta, baby girl frocks, cotton co-ord sets for kids, baby gift sets, kids winterwear.
- Add "cotton" or "organic" only once you can prove it (see Phase 4).
- Local: "baby clothes Bengaluru" / "RR Nagar".
- Brand: "abaki" is a short, unusual word. Make sure brand searches (`abaki`, `abaki kids`, `abaki.in`) land on the home page, and add the founder and name-meaning story on About so Google can connect the brand to the site.

**Blog or guide section** (long-term traffic, publish 2 to 4 posts a month):
- "Baby clothing size guide by age (0-6 years)", "What to pack in a hospital bag for a newborn", "How to wash baby clothes", "Festive outfit ideas for kids", "Newborn clothing checklist: how many bodysuits do you need".
- Link each post to the relevant product and collection pages.

**Internal linking**
- Home, collections, product and "pairs well with" links already exist. Add links from size guide, returns and posts to product pages. Add "recently viewed" or "more in this collection" only as plain links, since crawlers must see them in the HTML.

## Phase 4: Content, trust and compliance (you, not code)

Google and parents both look for proof that this is a real, trustworthy shop. Also needed:
- Real founder story, name meaning, and making process on About. Real photos of the team and the clothes (the README says all current photos are AI-made stand-ins, and two panels say "[Photo to come]"). Replace them with real product photography. It is the largest single trust and conversion factor for kids' clothing.
- Real prices, sizes and colours. Set `pricesAreSamples` to `false`.
- Real Delivery, Returns, Privacy and Terms pages. Indian rules to check with an adviser: Consumer Protection (E-Commerce) Rules 2020 (seller name and address, grievance officer, return policy), DPDP Act 2023 (privacy policy), Legal Metrology labelling for garments, and GST number if registered.
- **Verify or remove claims** such as "purest fabrics", "non-toxic" and "hygienic". Unproven claims risk a complaint under consumer-advertising rules and weaken trust. Get fabric test reports if you keep them.
- Reviews and testimonials from real customers only. Do not publish fake ones.
- Business email on your own domain (e.g. `hello@abaki.in`) instead of Gmail: add MX, SPF, DKIM and DMARC records for deliverability.

## Phase 5: Technical and performance

- `vercel.json`: add security and hygiene headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and a Content-Security-Policy once analytics scripts are chosen. HSTS is already set by Vercel.
- `/assets/site.css` and `/assets/site.js` use `?v=` cache-busting, so serve them with `Cache-Control: public, max-age=31536000, immutable`. They currently revalidate on every visit.
- `/img` is cached for 7 days; raise to 30 days or more since filenames are stable per build.
- `sitemap.xml`: add `<lastmod>`, and add images for product pages. Exclude utility pages if you wish. Keep `404` out (already done).
- `/collections` is 129 KB of HTML because all products and quick-view templates are inlined. Fine for 12 products, but move quick-view templates out or lazy-load them as the catalogue grows.
- Run PageSpeed Insights / Lighthouse on home, a product page and collections for mobile. Targets: LCP under 2.5 s, CLS under 0.1, INP under 200 ms. Check the hero image and font preloads (two fonts are preloaded, which is fine).
- Serve images as WebP (done). Consider AVIF as well, and make sure `sizes` values match the layout.
- Add `hreflang` only if you add a Hindi or other-language version later; for now `lang="en-IN"` is correct.
- Consider a small **custom 404** with links to collections (exists) and make sure it returns 404 (it does).
- Accessibility check (contrast, focus order, dialogs) also helps rankings indirectly. Run an axe or Lighthouse pass.

## Phase 6: Off-site and local presence

1. **Google Business Profile** for the Bengaluru address (if customers or couriers visit; otherwise service-area business). Add photos, hours, WhatsApp number and the website link.
2. **Google Merchant Center + free product listings**. Product schema with offers is the base; add a product feed (the existing `products.json` can be converted). Free listings are available in India.
3. **Instagram, Facebook, Pinterest, YouTube** accounts. Fill `social` in `site.json` so they appear in footer and `sameAs`. Pinterest and Instagram are strong discovery channels for kids' fashion.
4. **WhatsApp Business**: set a catalogue, greeting and away messages, quick replies, and a "click to chat" link from the site (already there). Use the same number everywhere.
5. Use consistent **NAP** (name, address, phone) on the site, Google profile and social accounts.
6. Backlinks: parenting bloggers and mom influencers (gifting for honest reviews), baby shower and birth-announcement gift roundups, Indian parenting forums and listicles, local Bengaluru parent groups, directories (IndiaMART or similar only if relevant), press for the founder story.
7. Marketplace presence (Amazon, Myntra, FirstCry) can build brand awareness but sends the sale away; decide strategically.

## Phase 7: Measurement and ongoing work

- **Google Analytics 4** (or Plausible or Umami for lighter, cookie-less tracking). Track events: `order_whatsapp_click` (with product, size and colour), search use, size-finder use, collection filters.
- **Microsoft Clarity** or Hotjar for heatmaps, if you want them.
- Update the **Privacy page** and add a consent notice if you use cookie-based analytics (the page currently says no tracking cookies).
- Search Console weekly: coverage, canonical issues, queries, CTR, Core Web Vitals report.
- Monthly: Lighthouse run, broken-link check, refresh seasonal copy (festivals, winter, school season), add new products with the README steps.
- Quarterly: keyword review and add pages for queries where you rank 8 to 30.

---

## Suggested order and timing

| When | What |
| --- | --- |
| Day 1 | Phase 1 (siteUrl, WhatsApp number, noindex decision, Search Console, Bing, favicons) |
| Week 1 | Phase 2 (titles, schema, OG) and start Phase 4 content (policies, prices, photos) |
| Weeks 2-3 | Phase 3 landing pages, Phase 5 headers and caching, analytics |
| Month 1 | Launch off-site work (Business Profile, Merchant Center, social, WhatsApp catalogue) |
| Month 2+ | Blog, backlinks, reviews, monthly reporting |

## Items I could not verify

- Whether Google has indexed anything yet (needs Search Console).
- Whether the DNS has email records, and whether `www.abaki.in` is the Vercel primary domain (the redirect suggests so).
- Page speed numbers (no Lighthouse run was possible from this environment).
- Search volumes and competitor rankings (no SEO tool was connected).

Phases 1, 2, 3 and most of 5 are code changes in this repo that can be done in one pass.
