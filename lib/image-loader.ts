/** Widths made by `npm run photos`. The originals are 414px, so that is the ceiling. */
export const WIDTHS = [240, 414]

/** Serves the pre-built WebP files, so no paid image optimizer is involved. */
export default function portfolioLoader({ src, width }: { src: string; width: number }) {
  const size = WIDTHS.find((w) => w >= width) ?? WIDTHS[WIDTHS.length - 1]
  return `${src}-${size}.webp`
}
