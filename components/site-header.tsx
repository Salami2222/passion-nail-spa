"use client"

import { useEffect, useRef, useState } from "react"
import { Close, Heart } from "@/components/icons"
import { useLooks } from "@/components/looks"
import { NAV } from "@/components/nav"
import { Wordmark } from "@/components/wordmark"
import { BUSINESS } from "@/data/business"
import { useSaved } from "@/lib/saved"

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef<HTMLDialogElement>(null)
  const { openSaved } = useLooks()
  const saved = useSaved()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="site-header" data-scrolled={scrolled || undefined}>
      <div className="wrap flex h-full items-center justify-between gap-4">
        <a href="#top" className="-m-2 p-2" aria-label="Passion Nails Spa, back to top">
          <Wordmark className="h-[2.750rem] w-auto lg:h-[3.250rem]" />
        </a>

        <div className="flex items-center gap-1 sm:gap-3 lg:gap-8">
          <nav aria-label="Main" className="hidden gap-8 lg:flex">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            className="nav-link min-w-11 justify-center gap-2 px-2"
            onClick={openSaved}
            aria-label={`Saved sets, ${saved.length}`}
          >
            <Heart filled={saved.length > 0} />
            <span className="hidden sm:inline">Saved</span>
            {saved.length > 0 && <span className="tabular-nums">{saved.length}</span>}
          </button>
          <a href={BUSINESS.phoneHref} className="btn btn-header hidden md:inline-flex">
            Call to book
          </a>
          <button
            type="button"
            className="nav-link px-2 lg:hidden"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
          >
            Menu
          </button>
        </div>
      </div>

      <dialog ref={menu} className="sheet menu" aria-label="Menu">
        <nav aria-label="Menu" className="flex flex-col gap-2">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="display py-2 text-[2.900rem]"
              onClick={() => menu.current?.close()}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-3">
          <a href={BUSINESS.phoneHref} className="btn btn-pink">
            Call {BUSINESS.phone}
          </a>
          <a href={BUSINESS.directions} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            Get directions
          </a>
        </div>
        <button
          type="button"
          className="round sheet-close"
          onClick={() => menu.current?.close()}
          aria-label="Close menu"
        >
          <Close />
        </button>
      </dialog>
    </header>
  )
}
