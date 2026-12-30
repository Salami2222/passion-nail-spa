"use client"

import { useEffect, useState } from "react"
import { BUSINESS } from "@/data/business"

/** Call and Directions, always under the thumb on phones once the hero buttons scroll away. */
export function ActionBar() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const target = document.querySelector(".hero-text")
    if (!target) return
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting))
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <nav aria-label="Call or get directions" className="action-bar" data-hidden={hidden || undefined}>
      <a href={BUSINESS.phoneHref} className="btn btn-pink">
        Call
      </a>
      <a href={BUSINESS.directions} target="_blank" rel="noopener noreferrer" className="btn btn-line">
        Directions
      </a>
    </nav>
  )
}
