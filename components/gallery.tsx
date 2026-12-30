"use client"

import { useState } from "react"
import { flushSync } from "react-dom"
import { SetTile } from "@/components/set-tile"
import { BUSINESS } from "@/data/business"
import { PORTFOLIO, STYLE_FILTERS, type StyleId } from "@/data/portfolio"

// How many sets show before "See all". CSS trims phones to PHONE_FIRST.
const FIRST = 15
const PHONE_FIRST = 9
// Which tiles in each run of 15 are double size, so the wall never looks like a plain grid.
const LARGE = new Set([0, 3, 8])

/** Cross-fades the change where the browser can, and just changes where it can't. */
function withTransition(update: () => void) {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (calm || !document.startViewTransition) return update()
  document.startViewTransition(() => flushSync(update))
}

export function Gallery() {
  const [style, setStyle] = useState<StyleId | "all">("all")
  const [showAll, setShowAll] = useState(false)

  const matches = PORTFOLIO.filter((set) => style === "all" || set.styles.includes(style))
  const ids = matches.map((set) => set.id)
  const visible = showAll ? ids : ids.slice(0, FIRST)

  return (
    <section id="sets" className="section bg-porcelain">
      <div className="wrap">
        <div className="gallery-head">
          <h2 className="display text-[clamp(3rem,8vw,7rem)]">Find your next set.</h2>
          <p className="max-w-[25rem] text-lg">
            Every photo is real work from our tables. Heart the ones you like, then show us your list, or just tell us
            the number.
          </p>
        </div>

        <div className="filters" role="group" aria-label="Filter sets by style">
          {STYLE_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className="filter"
              aria-pressed={style === filter.id}
              onClick={() =>
                withTransition(() => {
                  setStyle(filter.id)
                  setShowAll(false)
                })
              }
            >
              {filter.label}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {ids.length} sets
        </p>

        <div className="wall" data-all={showAll || undefined}>
          {visible.map((id, index) => {
            const large = LARGE.has(index % 15)
            return (
              <SetTile
                key={id}
                id={id}
                among={ids}
                className={large ? "tile-large" : ""}
                sizes={large ? "414px" : "240px"}
              />
            )
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          {!showAll && ids.length > PHONE_FIRST && (
            <button
              type="button"
              className={`btn btn-solid ${ids.length <= FIRST ? "sm:hidden" : ""}`}
              onClick={() => withTransition(() => setShowAll(true))}
            >
              See all {ids.length} sets
            </button>
          )}
          <a className="link inline-flex min-h-11 items-center" href={BUSINESS.facebook} target="_blank" rel="noopener noreferrer">
            More on our Facebook page
          </a>
        </div>
      </div>
    </section>
  )
}
