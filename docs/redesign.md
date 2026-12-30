# The redesign

## Audit of the original site

- **The hero hid the work.** A photo collage sat under pale overlays of 55% to 90%, so neither the nails nor the text read clearly.
- **It looked like a template.** Pill badge with a sparkle, centered headings with small spaced-out labels, eight identical icon cards, rounded shadowed boxes in every section.
- **The gallery was four collages.** No single set could be enlarged, saved, filtered or asked for by name.
- **The collage photos look AI-redrawn.** The holly set, for example, has a different hand from the Facebook original and no "Salena" signature. One collage also showed a profane nail and another a trademarked character. All four are gone from the site (still in git history).
- **Heavy.** 11.4 MB on first load, almost all of it four PNGs.
- **Missing for local search.** No structured data, canonical address, sitemap, robots file or sharing image.
- **Hidden build errors.** TypeScript errors were ignored, and `npm run lint` could not run because ESLint was not installed.

Kept: every service, the address, phone, hours, Facebook link, in-person payment note, Vercel Analytics and the Next.js/Tailwind setup.

## Direction: lacquer

A deep cherry field instead of the usual pale pink and cream, set in Gloock (a high-contrast display serif) with Figtree for reading.

One motif carries the brand: **the nail shape**. It is the dot on the "i" in the wordmark, the favicon, the five photo windows in the hero (a hand, each finger a different classic shape), the polish tips, the shape guide, the open/close marks in the menu, and the buttons, which are a nail lying on its side.

**Pick your polish** is the signature moment. Eight glossy tips hang from the edge of the hero like the swatches in the salon. Pick one and its color runs down over the whole section, with real sets in that shade.

**Numbered sets** connect the site to the chair. Every photo has a permanent number, can be hearted without an account, shared by link, and pulled up as a "Show us these" list for the nail tech.

## Photo selection

All 243 archive images were reviewed on contact sheets. 40 were chosen for sharpness, light, craft, and range of shape, length, color and skin tone. They are resized and converted to WebP, never enlarged.

The "Salena" lettering has been removed from all 40 at the business's request. Only the pixels under and right beside the letters were repaired; everything else matches the original. The cleaned full-size copies are in `assets/portfolio-retouched/`, and the originals in `assets/facebook-previews/` are unchanged. No unlettered originals of these sets exist in the archive.

Left out on purpose:

- Trademarked characters (cartoon cat and spider-hero designs).
- The set with profanity.
- Promotional graphics with added lettering, flowers and jewels, which look digitally retouched.
- One close-up of a client's face showing lash extensions. It needs that person's permission.
- Holiday greetings, the menu cover, and near-duplicates.

There are no pedicure, lash, waxing or salon interior photos in the archive that could be used, so those services are shown in words.

## Please confirm with the owner

1. **The name.** This site says "Passion Nail Spa". The salon's printed menu, its promo graphics and at least one online directory say "Passion **Nails** Spa". Google rewards an exact match, so use whichever is on the storefront and the Google Business Profile.
2. **Hours**, including holidays. They came from the old site and could not be checked elsewhere.
3. **Salena.** The site credits Salena as the nail artist, based on the lettering on the original photos and the promo graphics. Confirm this, and that Salena is happy to be named. Salena has agreed to the lettering being removed, as confirmed by the site owner on December 30, 2026.
4. **Photo permission** from Salena and clients for website use.
5. **What is included** in the Deluxe Spa Manicure and Paradise Pedicure. The site says to ask.
6. **"Women, men and kids are all welcome"** comes from the menu cover ("For Ladies & Gentlemen") and the children's services.
7. **Which cards or payment types** are accepted. The site only says payment is in person.
8. **The domain.** Search tags use `passion-nail-spa.vercel.app`, the address on the GitHub repository.

Worth adding when available: original full-size photos, interior and pedicure photos, starting prices, and the link to the Google reviews.

## Measured results

Lighthouse on local production builds of both versions, December 2026. One run each, except mobile performance after the redesign (three runs):

| | Before | After |
| --- | --- | --- |
| First-load weight (mobile) | 11.4 MB | 0.6 MB |
| Accessibility | 96 | 100 |
| Performance, mobile | 99 | 94, 99, 100 |
| Performance, desktop | 100 | 100 |
| SEO | 100 | 100 |
| Layout shift | 0 | 0 |

A local test has no real network, so it hides most of the benefit of the lighter page. Best Practices is 96 for both because Vercel's analytics script only exists once deployed.

Also checked: zero axe violations on the page, all eight colors, the photo viewer, saved list and mobile menu; keyboard, swipe, back button and reduced-motion behavior; no sideways scroll from 320 to 1920 pixels.

Screenshots are in [`docs/screenshots`](screenshots).
