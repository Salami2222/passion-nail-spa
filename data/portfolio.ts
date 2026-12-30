/**
 * The curated portfolio: 40 sets chosen from the 243 photos in
 * assets/facebook-previews/.
 *
 * To add a photo:
 *   1. Drop the original into assets/facebook-previews/ (bigger is better).
 *   2. Add an entry below with the next free id and `source` set to its filename.
 *   3. If the photo has lettering on it, save a cleaned copy as
 *      assets/portfolio-retouched/<name in `image`>.png. The original stays as is.
 *   4. Run `npm run photos` to create the web versions.
 *
 * `id` is the number customers read out to a nail tech ("I like set 12") and
 * is part of shared links, so never reuse or renumber one. The order of this
 * list is the order of the gallery.
 */

export type Shape = "Square" | "Coffin" | "Almond" | "Stiletto"
export type Length = "Short" | "Medium" | "Long"

export type StyleId =
  | "everyday"
  | "french"
  | "short"
  | "art"
  | "glam"
  | "bold"
  | "seasonal"

export type ShadeId =
  | "barely"
  | "ballet"
  | "cherry"
  | "cocoa"
  | "midnight"
  | "blue"
  | "gold"
  | "bold"

export type NailSet = {
  /** Reference number, permanent. */
  id: string
  name: string
  alt: string
  /** Path without size or extension. See lib/image-loader.ts. */
  image: string
  shape: Shape
  length: Length
  styles: StyleId[]
  /** Which polish tips in "Pick your polish" bring this set up. */
  shades: ShadeId[]
  /** Untouched original in assets/facebook-previews/. */
  source: string
}

export const STYLE_FILTERS: { id: StyleId | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "everyday", label: "Everyday" },
  { id: "short", label: "Short" },
  { id: "french", label: "French" },
  { id: "art", label: "Nail art" },
  { id: "glam", label: "Glam" },
  { id: "bold", label: "Bold" },
  { id: "seasonal", label: "Holidays" },
]

/**
 * `polish` paints the glossy tip, `ground` the whole section behind it, and
 * `ink` the text on that ground (keep it at 4.5:1 or better).
 */
export const SHADES: {
  id: ShadeId
  name: string
  short: string
  note: string
  /** The set shown largest when this shade is picked. */
  lead: string
  polish: string
  ground: string
  ink: string
}[] = [
  {
    id: "barely",
    name: "Barely There",
    short: "Bare",
    note: "Milky pinks, nudes and clean white. Goes with everything you own.",
    lead: "04",
    polish: "linear-gradient(#f0cdc2, #e6b5a9)",
    ground: "#f1d9cf",
    ink: "#4a0a1a",
  },
  {
    id: "ballet",
    name: "Ballet Pink",
    short: "Pink",
    note: "From a sheer blush to a proper hot pink.",
    lead: "16",
    polish: "linear-gradient(#f59cb4, #e8698f)",
    ground: "#f7b3c4",
    ink: "#4a0a1a",
  },
  {
    id: "cherry",
    name: "Cherry Red",
    short: "Cherry",
    note: "The one you always come back to.",
    lead: "03",
    polish: "linear-gradient(#d01030, #9c0522)",
    ground: "#a80a28",
    ink: "#fff1ee",
  },
  {
    id: "cocoa",
    name: "Cocoa",
    short: "Cocoa",
    note: "Chocolate, caramel, tortoiseshell and a little leopard.",
    lead: "27",
    polish: "linear-gradient(#7a4630, #4a2417)",
    ground: "#5b3021",
    ink: "#fbe9dd",
  },
  {
    id: "midnight",
    name: "Midnight",
    short: "Night",
    note: "Black goes with gold, crystals and most outfits.",
    lead: "23",
    polish: "linear-gradient(#34303a, #0d0b10)",
    ground: "#1b181f",
    ink: "#f3ecf2",
  },
  {
    id: "blue",
    name: "Deep Blue",
    short: "Blue",
    note: "Navy, teal and sky, plain or marbled.",
    lead: "19",
    polish: "linear-gradient(#1f55a8, #0c2c6b)",
    ground: "#123a80",
    ink: "#eaf2ff",
  },
  {
    id: "gold",
    name: "Molten Gold",
    short: "Gold",
    note: "Foil, chrome and raised gold that catches the light.",
    lead: "09",
    polish: "linear-gradient(115deg, #a86f12, #f6d777 38%, #c48a1e 58%, #fbe7a0 76%, #a06a10)",
    ground: "#dca832",
    ink: "#3a0813",
  },
  {
    id: "bold",
    name: "Go Bold",
    short: "Bold",
    note: "Neon, marble and mint. Subtle is for another day.",
    lead: "05",
    polish:
      "radial-gradient(60% 22% at 85% 12%, #ffe11f, transparent), radial-gradient(70% 20% at 10% 30%, #2aa8ff, transparent), radial-gradient(80% 18% at 80% 48%, #ff8a1f, transparent), radial-gradient(70% 20% at 20% 68%, #ffe11f, transparent), radial-gradient(80% 22% at 75% 90%, #8b3dff, transparent), linear-gradient(#ff2f92, #ff2f92)",
    ground: "#ff5a3c",
    ink: "#2e0610",
  },
]

export const PORTFOLIO: NailSet[] = [
  {
    id: "01",
    name: "White bows and pearls",
    alt: "Long square nails with white tips, silver glitter lines, sculpted white bows and pearl borders",
    image: "/images/portfolio/01-white-bows",
    shape: "Square",
    length: "Long",
    styles: ["french", "art", "glam"],
    shades: ["barely"],
    source: "7a0f54879db73132.jpg",
  },
  {
    id: "02",
    name: "Teal cat eye",
    alt: "Short square nails in deep metallic teal with a soft band of light across each one",
    image: "/images/portfolio/02-teal-cat-eye",
    shape: "Square",
    length: "Short",
    styles: ["everyday", "short", "bold"],
    shades: ["blue"],
    source: "fa476bc5bb838573.jpg",
  },
  {
    id: "03",
    name: "Cherry cat eye",
    alt: "Almond nails in glowing cherry red cat-eye polish that fades to black at the tips",
    image: "/images/portfolio/03-cherry-cat-eye",
    shape: "Almond",
    length: "Medium",
    styles: ["bold"],
    shades: ["cherry"],
    source: "4f4776a74ea6cc50.jpg",
  },
  {
    id: "04",
    name: "Soft pink, stacked rings",
    alt: "Glossy soft pink almond nails with tiny gold, silver and pearl bands stacked on one finger",
    image: "/images/portfolio/04-stacked-rings",
    shape: "Almond",
    length: "Medium",
    styles: ["everyday", "glam"],
    shades: ["barely"],
    source: "5a5bc541726d94bf.jpg",
  },
  {
    id: "05",
    name: "Neon marble",
    alt: "Almond nails swirled in neon pink, yellow, orange and blue with fine glitter",
    image: "/images/portfolio/05-neon-marble",
    shape: "Almond",
    length: "Medium",
    styles: ["art", "bold"],
    shades: ["bold"],
    source: "a1d4574c0d2dc308.jpg",
  },
  {
    id: "06",
    name: "Black and white swirl tips",
    alt: "Nude almond nails with French tips painted as black and white swirls",
    image: "/images/portfolio/06-black-white-swirl",
    shape: "Almond",
    length: "Medium",
    styles: ["french", "everyday", "art"],
    shades: ["midnight"],
    source: "403ee4083d6d6ece.jpg",
  },
  {
    id: "07",
    name: "Pink with fine black lines",
    alt: "Short pink almond nails with clear bands and thin black lines near the cuticle",
    image: "/images/portfolio/07-pink-black-lines",
    shape: "Almond",
    length: "Short",
    styles: ["everyday", "short", "art"],
    shades: ["ballet"],
    source: "70edf357b2c5112a.jpg",
  },
  {
    id: "08",
    name: "Yellow tips, 3D orchid",
    alt: "Square nails with bright yellow French tips and a sculpted yellow orchid on two fingers",
    image: "/images/portfolio/08-yellow-orchid",
    shape: "Square",
    length: "Long",
    styles: ["french", "art", "glam", "bold"],
    shades: ["bold"],
    source: "d42645cb102b6a12.jpg",
  },
  {
    id: "09",
    name: "Liquid gold ribbon",
    alt: "Nude stiletto nails with raised gold ribbons curling over each tip",
    image: "/images/portfolio/09-gold-ribbon",
    shape: "Stiletto",
    length: "Long",
    styles: ["art", "glam"],
    shades: ["gold"],
    source: "1d97deac58f36b34.jpg",
  },
  {
    id: "10",
    name: "French with little hearts",
    alt: "Classic white French tips on almond nails with ribbon hearts and two pink accent nails",
    image: "/images/portfolio/10-french-hearts",
    shape: "Almond",
    length: "Medium",
    styles: ["french", "everyday"],
    shades: ["ballet"],
    source: "f3f3ce84f8f46b10.jpg",
  },
  {
    id: "11",
    name: "Navy mosaic",
    alt: "Almond nails in glossy navy, with mosaic patterns, navy tips and small pearls",
    image: "/images/portfolio/11-navy-mosaic",
    shape: "Almond",
    length: "Medium",
    styles: ["art", "bold"],
    shades: ["blue"],
    source: "426f22916a1bed9a.jpg",
  },
  {
    id: "12",
    name: "Plum orchids",
    alt: "Square nails in plum and white with sculpted orchids and gold beads",
    image: "/images/portfolio/12-plum-orchids",
    shape: "Square",
    length: "Medium",
    styles: ["art", "glam"],
    shades: ["midnight"],
    source: "8464b30e513b0b93.jpg",
  },
  {
    id: "13",
    name: "Comic-book hearts",
    alt: "Red almond nails outlined in black, with painted hearts, drips and small crystals",
    image: "/images/portfolio/13-comic-hearts",
    shape: "Almond",
    length: "Medium",
    styles: ["art", "bold", "seasonal"],
    shades: ["cherry"],
    source: "c492016163b2a865.jpg",
  },
  {
    id: "14",
    name: "Pink with gold squiggles",
    alt: "Milky pink almond nails with loose gold squiggle lines",
    image: "/images/portfolio/14-gold-squiggle",
    shape: "Almond",
    length: "Medium",
    styles: ["everyday", "art"],
    shades: ["barely"],
    source: "3dca1a12ae4917f1.jpg",
  },
  {
    id: "15",
    name: "Mint chevron tips",
    alt: "Long stiletto nails with pastel mint tips and crossed chevron lines over pink",
    image: "/images/portfolio/15-mint-chevron",
    shape: "Stiletto",
    length: "Long",
    styles: ["french", "art", "bold"],
    shades: ["bold"],
    source: "2046d1709c7379e5.jpg",
  },
  {
    id: "16",
    name: "Blush with glass flowers",
    alt: "Sheer blush almond nails with a clear sculpted flower and gold center on two fingers",
    image: "/images/portfolio/16-glass-flower",
    shape: "Almond",
    length: "Long",
    styles: ["everyday", "art"],
    shades: ["ballet"],
    source: "d5cba1e256321b3b.jpg",
  },
  {
    id: "17",
    name: "Navy French, white daisies",
    alt: "Long square nails with navy French tips and white sculpted daisies with blue stones",
    image: "/images/portfolio/17-navy-daisy",
    shape: "Square",
    length: "Long",
    styles: ["french", "art", "glam"],
    shades: ["blue"],
    source: "76f6e37344c9c53b.jpg",
  },
  {
    id: "18",
    name: "Tortoiseshell tips",
    alt: "Almond nails with tortoiseshell French tips outlined in hot pink",
    image: "/images/portfolio/18-tortoise-tips",
    shape: "Almond",
    length: "Medium",
    styles: ["french", "everyday", "art"],
    shades: ["cocoa"],
    source: "60b3730e055f9ff6.jpg",
  },
  {
    id: "19",
    name: "Blue marble, silver veins",
    alt: "Almond nails in blue and violet marble with silver veins",
    image: "/images/portfolio/19-blue-marble",
    shape: "Almond",
    length: "Long",
    styles: ["art", "bold"],
    shades: ["blue"],
    source: "33a560c78a515d9f.jpg",
  },
  {
    id: "20",
    name: "Little cherries",
    alt: "Short square nails mixing French tips, pink stripes and tiny painted cherries",
    image: "/images/portfolio/20-cherries",
    shape: "Square",
    length: "Short",
    styles: ["french", "short", "art"],
    shades: ["cherry"],
    source: "aea603e5ff4790c0.jpg",
  },
  {
    id: "21",
    name: "Nude with gold leaf",
    alt: "Glossy nude almond nails with soft brushes of gold at the edges",
    image: "/images/portfolio/21-gold-leaf",
    shape: "Almond",
    length: "Medium",
    styles: ["everyday"],
    shades: ["barely", "gold"],
    source: "860b0b0d4f003aaa.jpg",
  },
  {
    id: "22",
    name: "Hot pink fade",
    alt: "Short coffin nails fading from soft pink to hot pink",
    image: "/images/portfolio/22-hot-pink-fade",
    shape: "Coffin",
    length: "Short",
    styles: ["everyday", "short", "bold"],
    shades: ["ballet"],
    source: "acb039d427cb8bee.jpg",
  },
  {
    id: "23",
    name: "Black dipped in gold",
    alt: "Glossy black almond nails with gold tips edged in silver",
    image: "/images/portfolio/23-black-gold-dip",
    shape: "Almond",
    length: "Medium",
    styles: ["bold", "glam"],
    shades: ["midnight", "gold"],
    source: "b5b18ae17c481f29.jpg",
  },
  {
    id: "24",
    name: "Black French, gold frames",
    alt: "Nude almond nails with thin black French tips and two gold-framed crystal nails",
    image: "/images/portfolio/24-black-french-gold",
    shape: "Almond",
    length: "Medium",
    styles: ["french", "glam"],
    shades: ["midnight"],
    source: "a88cc2c77a27ae84.jpg",
  },
  {
    id: "25",
    name: "Sky blue swirl tips",
    alt: "Almond nails with sky blue French tips and silver swirls",
    image: "/images/portfolio/25-sky-swirl",
    shape: "Almond",
    length: "Medium",
    styles: ["french", "everyday", "art"],
    shades: ["blue"],
    source: "7fda6a4988cf9567.jpg",
  },
  {
    id: "26",
    name: "Watercolor cat eye",
    alt: "Almond nails in soft shimmering yellow, coral and blue with a crystal at each cuticle",
    image: "/images/portfolio/26-watercolor-cat-eye",
    shape: "Almond",
    length: "Medium",
    styles: ["bold"],
    shades: ["bold"],
    source: "57dcb691d33cd0a8.jpg",
  },
  {
    id: "27",
    name: "Chocolate and gold",
    alt: "Almond nails in chocolate brown with gold foil, gold stars, pearls and a small bow",
    image: "/images/portfolio/27-chocolate-gold",
    shape: "Almond",
    length: "Medium",
    styles: ["art", "glam"],
    shades: ["cocoa"],
    source: "47237fc457eddd2b.jpg",
  },
  {
    id: "28",
    name: "Coral swirl",
    alt: "Glossy pink almond nails with bright coral swirls",
    image: "/images/portfolio/28-coral-swirl",
    shape: "Almond",
    length: "Medium",
    styles: ["everyday", "art", "bold"],
    shades: ["bold"],
    source: "82e40b65d463419e.jpg",
  },
  {
    id: "29",
    name: "White French, crystal lines",
    alt: "Long coffin nails with angled white tips, crystal lines and silver marble",
    image: "/images/portfolio/29-crystal-french",
    shape: "Coffin",
    length: "Long",
    styles: ["french", "glam"],
    shades: ["barely"],
    source: "7674ac3ff5ae30ba.jpg",
  },
  {
    id: "30",
    name: "Leopard and black tips",
    alt: "Nude almond nails with French tips in leopard print and solid black",
    image: "/images/portfolio/30-leopard-tips",
    shape: "Almond",
    length: "Medium",
    styles: ["french", "everyday", "art"],
    shades: ["cocoa"],
    source: "ff9fb6ffc1015e48.jpg",
  },
  {
    id: "31",
    name: "Red petals",
    alt: "Pink stiletto nails with sheer red petals and red glitter centers",
    image: "/images/portfolio/31-red-petals",
    shape: "Stiletto",
    length: "Long",
    styles: ["art", "seasonal"],
    shades: ["cherry"],
    source: "9af2f060a965af56.jpg",
  },
  {
    id: "32",
    name: "Caramel, marble and glitter",
    alt: "Almond nails in caramel brown with gold-veined marble and champagne glitter accents",
    image: "/images/portfolio/32-caramel-marble",
    shape: "Almond",
    length: "Long",
    styles: ["everyday", "art"],
    shades: ["cocoa"],
    source: "25b0c8115bdfc2b3.jpg",
  },
  {
    id: "33",
    name: "Holly and berries",
    alt: "Pink stiletto nails with white tips, painted holly leaves and red stone berries",
    image: "/images/portfolio/33-holly",
    shape: "Stiletto",
    length: "Long",
    styles: ["seasonal", "art"],
    shades: [],
    source: "17f738ba5e059855.jpg",
  },
  {
    id: "34",
    name: "Amber with gold ovals",
    alt: "Almond nails with amber glitter centers framed by raised gold ovals",
    image: "/images/portfolio/34-amber-gold",
    shape: "Almond",
    length: "Medium",
    styles: ["art", "glam"],
    shades: ["gold"],
    source: "f082b736ea65ad4e.jpg",
  },
  {
    id: "35",
    name: "Plaid and candy cane",
    alt: "Almond nails in red plaid, candy cane stripes and red French tips",
    image: "/images/portfolio/35-plaid-candy-cane",
    shape: "Almond",
    length: "Medium",
    styles: ["seasonal", "art"],
    shades: ["cherry"],
    source: "fcaaa580cea6fe18.jpg",
  },
  {
    id: "36",
    name: "Mocha petals",
    alt: "Square nails fading from nude to mocha with sculpted petals and flowers",
    image: "/images/portfolio/36-mocha-petals",
    shape: "Square",
    length: "Long",
    styles: ["art"],
    shades: ["cocoa"],
    source: "99fe8a408c0f9403.jpg",
  },
  {
    id: "37",
    name: "Burgundy stripe, gold flower",
    alt: "Almond nails with burgundy and cream stripes, gold beads and a gold flower",
    image: "/images/portfolio/37-burgundy-stripe",
    shape: "Almond",
    length: "Long",
    styles: ["art", "seasonal", "glam"],
    shades: ["gold"],
    source: "c90628d1a49f6bb7.jpg",
  },
  {
    id: "38",
    name: "Spiderweb tips",
    alt: "Coffin nails with black and white spiderwebs and white glitter tips",
    image: "/images/portfolio/38-spiderweb",
    shape: "Coffin",
    length: "Long",
    styles: ["seasonal", "art", "french"],
    shades: ["midnight"],
    source: "371be56b819c1a95.jpg",
  },
  {
    id: "39",
    name: "Green and gold chrome",
    alt: "Almond nails in shifting green chrome with gold leaf tips",
    image: "/images/portfolio/39-green-chrome",
    shape: "Almond",
    length: "Medium",
    styles: ["bold", "art"],
    shades: ["gold"],
    source: "6244534bd39dd13c.jpg",
  },
  {
    id: "40",
    name: "Lace-up French",
    alt: "Square nails with white French tips, white lace-up lines and sculpted bows over pink",
    image: "/images/portfolio/40-lace-up-french",
    shape: "Square",
    length: "Medium",
    styles: ["french", "art"],
    shades: ["ballet"],
    source: "848fe20b3177b34b.jpg",
  },
]

const BY_ID = new Map(PORTFOLIO.map((set) => [set.id, set]))

export function getSet(id: string): NailSet {
  const set = BY_ID.get(id)
  if (!set) throw new Error(`No nail set with id ${id}`)
  return set
}

export function hasSet(id: string): boolean {
  return BY_ID.has(id)
}
