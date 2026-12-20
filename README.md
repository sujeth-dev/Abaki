# abaki website

A static website for abaki: plain HTML, Tailwind CSS and a little JavaScript.
There is no cart or checkout. Every "Order on WhatsApp" button opens WhatsApp
with the order message already written.

The `dist/` folder is the finished website. It is ready to put on Vercel as it is.

## What is in this folder

| Folder or file | What it is |
| --- | --- |
| `dist/` | The finished website. Upload this to deploy. |
| `originals/` | The high-resolution photos (PNG), as made. Not needed to run the site. |
| `src/data/site.json` | Every placeholder in one place: WhatsApp number, contact details, policies, founder story. |
| `src/data/products.json` | The 12 products: names, prices, sizes, colours, descriptions. |
| `src/pages/` | The page templates. |
| `src/js/` | Filters, search, quick view, hero slides, size finder, WhatsApp message. |
| `src/css/`, `tailwind.config.js` | Styles and brand colours. |
| `src/assets/` | Fonts (self-hosted, with their licences), logos, icons and patterns (SVG). |
| `images.mjs` | Turns `originals/` into WebP images in three widths, in `dist/img/`. |
| `build.mjs` | Builds the pages, CSS and JavaScript into `dist/`. |
| `vercel.json` | Vercel settings: clean addresses (`/about`, not `/about.html`) and caching. |

## Deploy to Vercel

Pick one way.

1. **Upload the folder.** In Vercel, choose Add New, then Project, and upload or
   drag in the `dist/` folder. No build settings are needed. `dist/vercel.json`
   is already inside it.
2. **From the command line.** Install the Vercel CLI, then from this folder run
   `npx vercel deploy dist --prod`.
3. **From GitHub.** Push this folder (with `dist/`) to a repository and import it in
   Vercel. The root `vercel.json` tells Vercel to run `npm run pages`, which rebuilds
   the pages from `site.json` and `products.json`, and to serve `dist/`. The
   `originals/` folder is 132 MB, so leave it out of the repository if you like;
   the web images are already in `dist/img/`.

After the first deploy, put your real address in `siteUrl` in `src/data/site.json`
and rebuild, so the sitemap and link previews use it. Then connect your domain in
Vercel's project settings.

## Change the placeholders

Everything in square brackets on the site, like `[email address]`, is a placeholder.
They all live in `src/data/site.json`, apart from prices, which are in
`src/data/products.json`.

1. Install Node.js 18 or newer.
2. In this folder, run `npm install` once.
3. Edit `src/data/site.json` and `src/data/products.json`.
4. Run `npm run pages` to rebuild the pages (a few seconds).
   Run `npm run build` instead if you changed or added photos in `originals/`.
5. Run `npm run serve` and open http://localhost:4321 to check.
6. Deploy `dist/` again.

### Launching-soon mode

`launchingSoon` in `src/data/site.json` is `true`. While it is on, the site shows a
"Launching soon" bar, swaps every `[placeholder]` for plain wording from the
`launch` block in the same file, hides the "Photo to come" panels, and keeps the
About, Returns, Delivery, Privacy and Terms pages out of Google (`noindex`, not in
the sitemap). The Order buttons say "Email us to hear first" until `whatsappNumber`
is set, then switch to WhatsApp by themselves.

At launch: fill in the values below, set `whatsappNumber`, set `pricesAreSamples` and
`launchingSoon` to `false`, run `npm run pages`, and deploy.

### Placeholders still to fill in

In `src/data/site.json`:

- `whatsappNumber`: the number orders go to, digits only with country code, like
  `919876543210`. **Until this is set, the WhatsApp buttons open WhatsApp without a
  recipient.** Also set `whatsappDisplay`, the number as people should read it.
- `email`, `phone`, `city`, and the `social` links (Instagram, Facebook, YouTube).
- `siteUrl`: the website's real address.
- Delivery and returns: `deliveryDays`, `exchangeDays`, `returnWindow`, `pickupCost`,
  `pickupDetails`, `refundTiming`, `oneFreeSwap`, `deliveryCharges`, `returnsIntro`,
  and the five `faq` answers.
- Fabric and care: `fabricNote`, `makerNote`, `careNote`.
- About page: `founderStory`, `nameMeaning`, and the four `making` steps. The two
  "[Photo to come]" panels on the About page are waiting for real photos.
- `policyNote`: the text for the Shipping, Privacy and Terms pages.
- `footerNote`: remove or change it once the placeholders are filled in.

In `src/data/products.json`:

- Each `price` is a sample. When the real prices are in, set `pricesAreSamples` to
  `false` in `site.json` to remove the "Sample price" tags.
- Size charts on the Size guide page are sample measurements, in
  `src/pages/size-guide.mjs`.

## Before launch

- The photos and illustrations are AI-made stand-ins. Swap in real product photos
  when you have them: put them in `originals/` with the same names and run
  `npm run build`.
- Claims such as "purest fabrics", "non-toxic" and "hygienic" (home page vision and
  mission) need proof, such as fabric test certificates, before the site goes live.
- Privacy, Terms and Shipping pages hold placeholder text and need real policies.

## Adding a product

Add an entry to `src/data/products.json` (copy an existing one and give it the next
`id`, such as `13`). Add its card photo to `originals/05-Products/` named
`E13-<anything>.png`, and a folder `originals/06-Product-Gallery/13-<Name>/` holding
`01-Flat-Lay.png`, `02-Detail.png` and `03-Worn.png`. Then run `npm run build`. The new product appears on Collections, gets
its own page, and is included in search and filters.
