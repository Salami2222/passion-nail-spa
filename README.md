# Passion Nails Spa

The website for Passion Nails Spa, 5756 Silver Hill Rd, District Heights, MD.
Built with Next.js, TypeScript and Tailwind CSS. Everything merged to `main`
deploys automatically.

The repository is also linked to a
[v0 project](https://v0.app/chat/projects/prj_D7JN6g85C5PeqXiigj0fp8hF3nji).
Changes made there are pushed straight to this repository.

## Changing things

| To change | Edit |
| --- | --- |
| Phone, address, Facebook link | `data/business.ts` |
| Weekly hours | `WEEK` in `data/business.ts` |
| Holiday or one-day hours | `SPECIAL_HOURS` in `data/business.ts` |
| Services and their descriptions | `data/services.ts` |
| Photos, names, filters and polish colors | `data/portfolio.ts` |

Hours, phone and address feed the page, the open/closed sign and the data
Google reads, so each is changed in one place only.

### Holiday hours

Add a line with the date. `null` means closed.

```ts
export const SPECIAL_HOURS: Record<string, Hours> = {
  "2027-11-25": null,
  "2027-12-24": { open: "09:00", close: "15:00" },
}
```

Holidays with no entry keep the normal hours. On major holidays the open/closed
sign adds "Holidays can affect our hours, so please call first." The same note
sits under the hours all year. Change its wording with `HOLIDAY_NOTE`.

### Adding a photo

1. Put the original in `assets/facebook-previews/`. Bigger is better: the
   current ones are only 414 pixels wide, which limits how large they can be shown.
2. Add an entry at the end of `PORTFOLIO` in `data/portfolio.ts` with the next number.
3. If the photo has lettering on it, save a cleaned copy in
   `assets/portfolio-retouched/`, named like the others. The site uses that
   copy; the original stays untouched.
4. Run `npm run photos` (Node 22.18 or newer) and commit the new files.

Never reuse a number. Customers read them out, and shared links point to them.
If larger originals become available, also raise `WIDTHS` in
`lib/image-loader.ts` and the sizes in `next.config.mjs`.

### Moving to a custom domain

Set `NEXT_PUBLIC_SITE_URL` (for example `https://www.example.com`) in the
Vercel project settings and redeploy. Search and sharing links follow it.

## Commands

```bash
npm run dev        # local site at http://localhost:3000
npm run build      # production build
npm run typecheck
npm run lint
npm test           # opening-hours logic
npm run photos     # rebuild web photos from the originals
```

The audit, design rationale, photo selection and owner checklist are in
[docs/redesign.md](docs/redesign.md).
