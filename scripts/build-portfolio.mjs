// Turns the photos named in data/portfolio.ts into web-sized WebP files.
// A retouched copy in assets/portfolio-retouched/ wins over the original.
// Run with `npm run photos` (Node 22.18 or newer).
import { existsSync } from "node:fs"
import { mkdir, readdir, rm } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"
import { PORTFOLIO } from "../data/portfolio.ts"
import { WIDTHS } from "../lib/image-loader.ts"

const SOURCE = "assets/facebook-previews"
const RETOUCHED = "assets/portfolio-retouched"
const OUT = "public/images/portfolio"

await mkdir(OUT, { recursive: true })
const wanted = new Set()

/** The full-size file to build from. */
function master(set) {
  const retouched = path.join(RETOUCHED, `${path.basename(set.image)}.png`)
  return existsSync(retouched) ? retouched : path.join(SOURCE, set.source)
}

await Promise.all(
  PORTFOLIO.flatMap((set) =>
    WIDTHS.map(async (width) => {
      const name = `${path.basename(set.image)}-${width}.webp`
      wanted.add(name)
      // Resizing only. Nothing is ever enlarged.
      await sharp(master(set))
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

const untouched = PORTFOLIO.filter((set) => master(set).startsWith(SOURCE)).map((set) => set.id)
if (untouched.length) console.log(`Using the original, not a retouched copy: ${untouched.join(", ")}`)
console.log(`${PORTFOLIO.length} sets, ${wanted.size} files in ${OUT}`)
