"use client"

import Image from "next/image"
import { useLooks } from "@/components/looks"
import { getSet } from "@/data/portfolio"

export function HeroNail({ id, shape, focus }: { id: string; shape: string; focus: string }) {
  const { openSet } = useLooks()
  const set = getSet(id)
  return (
    <button type="button" className="hero-nail" onClick={() => openSet(id)}>
      <span style={{ clipPath: `url(#nail-${shape})` }}>
        <Image
          src={set.image}
          alt={`Set ${id}: ${set.alt}`}
          width={414}
          height={414}
          sizes="414px"
          loading="eager"
          style={{ objectPosition: focus }}
        />
      </span>
    </button>
  )
}
