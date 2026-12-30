"use client"

import Image from "next/image"
import { SaveButton, useLooks } from "@/components/looks"
import { getSet } from "@/data/portfolio"

/** A photo that opens full size, with its number and a heart. */
export function SetTile({
  id,
  among,
  className = "",
  sizes = "(min-width: 1024px) 240px, 50vw",
}: {
  id: string
  among?: string[]
  className?: string
  sizes?: string
}) {
  const { openSet } = useLooks()
  const set = getSet(id)
  return (
    <div className={`tile ${className}`}>
      <button type="button" className="tile-open" onClick={() => openSet(id, among)}>
        <Image src={set.image} alt={set.alt} width={414} height={414} sizes={sizes} className="tile-image" />
        <span className="tile-label">
          <span className="sr-only">Set </span>
          {id}
          <span className="tile-name">{set.name}</span>
        </span>
      </button>
      <SaveButton id={id} className="tile-save" />
    </div>
  )
}
