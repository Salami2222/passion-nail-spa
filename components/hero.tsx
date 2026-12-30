import { Fragment } from "react"
import { HeroNail } from "@/components/hero-nail"
import { OpenStatus } from "@/components/open-status"
import { BUSINESS } from "@/data/business"

/** Thumb to little finger. Each nail is a different shape, and a different kind of set. */
const HAND = [
  { id: "02", shape: "stiletto", focus: "50% 50%" },
  { id: "04", shape: "oval", focus: "42% 50%" },
  { id: "03", shape: "almond", focus: "61% 50%" },
  { id: "19", shape: "coffin", focus: "50% 50%" },
  { id: "08", shape: "square", focus: "64% 50%" },
] as const

export function Hero() {
  return (
    <section id="top" className="hero">
      <NailShapes />
      <div className="wrap hero-grid">
        <h1 className="display hero-title">
          Nails you can&rsquo;t <br className="hidden sm:block" />
          stop looking at.
        </h1>

        <div className="hero-text">
          <p className="text-[1.0625rem] sm:text-lg">
            Passion is a nail salon in District Heights, Maryland. Simple manicures, long acrylics and everything we can
            paint on them. Walk in any day, or call ahead.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={BUSINESS.phoneHref} className="btn btn-pink">
              Call to book
            </a>
            <a href="#sets" className="link inline-flex min-h-11 items-center">
              Explore our work
            </a>
          </div>
          <OpenStatus className="mt-5" />
        </div>

        <div className="hand">
          {HAND.map((nail) => (
            <HeroNail key={nail.id} {...nail} />
          ))}
        </div>
      </div>
    </section>
  )
}

/** The five classic shapes, as reusable clip paths that stretch to fit. */
function NailShapes() {
  const tops = {
    square: "V.05Q0 .012 .07 .01Q.5-.008 .93 .01Q1 .012 1 .05",
    oval: "V.26C0 .1 .2 0 .5 0S1 .1 1 .26",
    almond: "V.42C.02 .22 .25 0 .5 0S.98 .22 1 .42",
    coffin: "V.4L.2 .03Q.22 0 .3 0H.7Q.78 0 .8 .03L1 .4",
    stiletto: "V.52C.06 .3 .36 .03 .46 .008Q.5-.006 .54 .008C.64 .03 .94 .3 1 .52",
  }
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        {Object.entries(tops).map(([shape, top]) => (
          <Fragment key={shape}>
            <clipPath id={`nail-${shape}`} clipPathUnits="objectBoundingBox">
              <path d={`M0 1${top}V1Z`} />
            </clipPath>
            {/* The same tip with a rounded cuticle end, for a whole nail. */}
            <clipPath id={`nail-${shape}-whole`} clipPathUnits="objectBoundingBox">
              <path d={`M.03 .84L0 .7${top}V.7L.97 .84C.92 .95 .74 1 .5 1S.08 .95 .03 .84Z`} />
            </clipPath>
          </Fragment>
        ))}
      </defs>
    </svg>
  )
}
