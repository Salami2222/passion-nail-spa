// Turns the originals named in data/portfolio.ts into web-sized WebP files.
// Run with `npm run photos` (Node 22.18 or newer).
import { mkdir, readdir, rm } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"
import { PORTFOLIO } from "../data/portfolio.ts"
import { WIDTHS } from "../lib/image-loader.ts"

const SOURCE = "assets/facebook-previews"
const OUT = "public/images/portfolio"

await mkdir(OUT, { recursive: true })
const wanted = new Set()

await Promise.all(
  PORTFOLIO.flatMap((set) =>
    WIDTHS.map(async (width) => {
      const name = `${path.basename(set.image)}-${width}.webp`
      wanted.add(name)
      // Resizing only. No retouching, and nothing is ever enlarged.
      await sharp(path.join(SOURCE, set.source))
        .resize({ width, height: width, fit: "cover", withoutEnlargement: true })
        .webp({ quality: 82, effort: 6 })
        .toFile(path.join(OUT, name))
    }),
  ),
)

// Clear out files for sets that are no longer listed.
for (const file of await readdir(OUT)) {
  if (file.endsWith(".webp") && !wanted.has(file)) await rm(path.join(OUT, file))
}

console.log(`${PORTFOLIO.length} sets, ${wanted.size} files in ${OUT}`)
