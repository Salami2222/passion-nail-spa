"use client"

import { useState } from "react"
import { SetTile } from "@/components/set-tile"
import { PORTFOLIO, SHADES, type ShadeId } from "@/data/portfolio"

/** Every set in a shade, with the lead photo first. */
function setsIn(shade: ShadeId) {
  const { lead } = SHADES.find((s) => s.id === shade)!
  const ids = PORTFOLIO.filter((set) => set.shades.includes(shade)).map((set) => set.id)
  return [lead, ...ids.filter((id) => id !== lead)]
}

export function PolishPicker() {
  const [[shadeId, previousId], setPicked] = useState<[ShadeId, ShadeId]>(["gold", "gold"])
  const shade = SHADES.find((s) => s.id === shadeId)!
  const previous = SHADES.find((s) => s.id === previousId)!
  const ids = setsIn(shadeId)

  return (
    <section className="picker" style={{ color: shade.ink, backgroundColor: previous.ground }} aria-labelledby="picker-title">
      {/* The new color runs down from the tips like a fresh coat. */}
      <div key={shadeId} className="picker-coat" style={{ backgroundColor: shade.ground }} aria-hidden="true" />

      <fieldset className="tips">
        <legend className="sr-only">Choose a polish color</legend>
        {SHADES.map((option) => (
          <label key={option.id} className="tip">
            <input
              type="radio"
              name="polish"
              value={option.id}
              checked={option.id === shadeId}
              onChange={() => setPicked([option.id, shadeId])}
            />
            <span className="tip-nail" style={{ background: option.polish }} />
            <span className="tip-name">
              <span className="sm:hidden" aria-hidden="true">
                {option.short}
              </span>
              <span className="sr-only sm:not-sr-only">{option.name}</span>
            </span>
          </label>
        ))}
      </fieldset>

      <div className="wrap picker-body">
        <div className="picker-text">
          <h2 id="picker-title" className="text-xl font-medium sm:text-2xl">
            Pick your polish
          </h2>
          <div aria-live="polite">
            <p className="display picker-name">{shade.name}</p>
            <p className="mt-4 min-h-[3.100em] max-w-[22rem] text-pretty text-lg">{shade.note}</p>
            <p className="sr-only">Showing {Math.min(ids.length, 5)} sets.</p>
          </div>
        </div>
        <div key={shadeId} className="picker-photos">
          {ids.slice(0, 5).map((id, index) => (
            <SetTile key={id} id={id} among={ids} sizes={index === 0 ? "414px" : "240px"} />
          ))}
        </div>
      </div>
    </section>
  )
}
