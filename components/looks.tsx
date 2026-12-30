"use client"

import Image from "next/image"
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react"
import { Chevron, Close, Heart } from "@/components/icons"
import { BUSINESS } from "@/data/business"
import { PORTFOLIO, getSet, hasSet } from "@/data/portfolio"
import { toggleSaved, useSaved } from "@/lib/saved"

const ALL_IDS = PORTFOLIO.map((set) => set.id)

type Looks = {
  /** Opens a set. `among` is the list that previous and next step through. */
  openSet: (id: string, among?: string[]) => void
  openSaved: () => void
}

const LooksContext = createContext<Looks | null>(null)

export function useLooks() {
  const looks = useContext(LooksContext)
  if (!looks) throw new Error("useLooks needs a LooksProvider above it")
  return looks
}

function idFromHash() {
  const id = window.location.hash.match(/^#set-(\d+)$/)?.[1]
  return id && hasSet(id) ? id : null
}

/**
 * Changes the address with the browser's own history methods. Next.js wraps
 * the ones on window.history, and after a plain #visit link its wrapper makes
 * the back button reload the whole page.
 */
function setAddress(method: "pushState" | "replaceState", hash: string) {
  const { pathname, search } = window.location
  const state = method === "replaceState" ? window.history.state : null
  History.prototype[method].call(window.history, state, "", pathname + search + hash)
}

/** Keeps a <dialog> in step with React state. */
function useDialog(open: boolean) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])
  return ref
}

export function LooksProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<string | null>(null)
  const [among, setAmong] = useState(ALL_IDS)
  const [savedOpen, setSavedOpen] = useState(false)
  const pushed = useRef(false)

  // The open set lives in the address (#set-07), so links can be shared and
  // the phone's back button closes the photo instead of leaving the site.
  useEffect(() => {
    const sync = () => {
      const id = idFromHash()
      if (!id) pushed.current = false
      setCurrent(id)
    }
    sync()
    window.addEventListener("popstate", sync)
    window.addEventListener("hashchange", sync)
    return () => {
      window.removeEventListener("popstate", sync)
      window.removeEventListener("hashchange", sync)
    }
  }, [])

  const openSet = useCallback((id: string, list = ALL_IDS) => {
    // Drop a leftover #visit or #services first. Otherwise closing the photo
    // goes back to that address and the page jumps there.
    if (window.location.hash) setAddress("replaceState", "")
    setAddress("pushState", `#set-${id}`)
    pushed.current = true
    setAmong(list)
    setCurrent(id)
  }, [])

  const showSet = useCallback((id: string) => {
    setAddress("replaceState", `#set-${id}`)
    setCurrent(id)
  }, [])

  const closeSet = useCallback(() => {
    if (pushed.current) {
      window.history.back()
    } else {
      setAddress("replaceState", "")
    }
    pushed.current = false
    setCurrent(null)
  }, [])

  const looks = useMemo(() => ({ openSet, openSaved: () => setSavedOpen(true) }), [openSet])

  return (
    <LooksContext.Provider value={looks}>
      {children}
      <SavedDialog open={savedOpen} onClose={() => setSavedOpen(false)} />
      <SetDialog id={current} among={among} onShow={showSet} onClose={closeSet} />
    </LooksContext.Provider>
  )
}

export function SaveButton({ id, className, label }: { id: string; className?: string; label?: boolean }) {
  const saved = useSaved().includes(id)
  return (
    <button
      type="button"
      className={className}
      aria-pressed={saved}
      aria-label={label ? undefined : `Save set ${id}`}
      onClick={() => toggleSaved(id)}
    >
      <Heart filled={saved} />
      {label && <span>{saved ? "Saved" : "Save this set"}</span>}
    </button>
  )
}

function ShareButton({ id }: { id: string }) {
  const [copied, setCopied] = useState(false)

  async function share() {
    const url = `${window.location.origin}/#set-${id}`
    try {
      if (navigator.share) {
        await navigator.share({ title: `Set ${id}, ${getSet(id).name} at ${BUSINESS.name}`, url })
        return
      }
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      // Share sheet dismissed, or clipboard blocked. The link is in the address bar.
    }
  }

  return (
    <button type="button" className="btn btn-line" onClick={share}>
      <span aria-live="polite">{copied ? "Link copied" : "Send to a friend"}</span>
    </button>
  )
}

function SetDialog({
  id,
  among,
  onShow,
  onClose,
}: {
  id: string | null
  among: string[]
  onShow: (id: string) => void
  onClose: () => void
}) {
  const ref = useDialog(id !== null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const [drag, setDrag] = useState(0)

  const list = id && !among.includes(id) ? ALL_IDS : among
  const step = (by: number) => {
    if (!id || list.length < 2) return
    onShow(list[(list.indexOf(id) + by + list.length) % list.length])
  }

  function onPointerMove(event: PointerEvent) {
    if (start.current) setDrag(event.clientX - start.current.x)
  }
  function onPointerEnd(event: PointerEvent) {
    if (!start.current) return
    const dx = event.clientX - start.current.x
    const dy = event.clientY - start.current.y
    start.current = null
    setDrag(0)
    if (event.type === "pointerup" && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
  }

  const set = id ? getSet(id) : null

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="set-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1)
        if (event.key === "ArrowLeft") step(-1)
      }}
    >
      {set && (
        <div className="set-view">
          <div
            className="set-photo"
            onPointerDown={(event) => {
              if (event.pointerType === "mouse") return
              start.current = { x: event.clientX, y: event.clientY }
              event.currentTarget.setPointerCapture(event.pointerId)
            }}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
          >
            <Image
              key={set.id}
              src={set.image}
              alt={set.alt}
              width={414}
              height={414}
              sizes="414px"
              loading="eager"
              draggable={false}
              className="set-image"
              style={{ transform: drag ? `translateX(${drag}px)` : undefined }}
            />
          </div>

          <div className="set-info">
            <div className="set-steps">
              <p className="mr-auto text-lg">Set {set.id}</p>
              <button type="button" className="round" onClick={() => step(-1)} aria-label="Previous set">
                <Chevron back />
              </button>
              <span className="tabular-nums">
                {list.indexOf(set.id) + 1} of {list.length}
              </span>
              <button type="button" className="round" onClick={() => step(1)} aria-label="Next set">
                <Chevron />
              </button>
            </div>
            <h2 id="set-title" className="display text-[2.500rem] sm:text-5xl" aria-live="polite">
              {set.name}
            </h2>
            <p className="mt-3">
              {set.shape} shape, {set.length.toLowerCase()} length. Like it in another color or length? Just ask.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <SaveButton id={set.id} label className="btn btn-solid" />
              <ShareButton id={set.id} />
            </div>
            <p className="mt-5">
              <a className="link" href={BUSINESS.phoneHref}>
                Call {BUSINESS.phone}
              </a>{" "}
              and ask for set {set.id}.
            </p>
          </div>

          <button type="button" className="round sheet-close" onClick={onClose} aria-label="Close photo">
            <Close />
          </button>
        </div>
      )}
    </dialog>
  )
}

function SavedDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useDialog(open)
  const saved = useSaved()

  return (
    <dialog ref={ref} className="sheet" aria-labelledby="saved-title" onClose={onClose}>
      {open && (
        <div className="saved-view">
          <h2 id="saved-title" className="display pr-14 text-[2.750rem] sm:text-6xl">
            {saved.length ? "Show us these." : "Nothing saved yet."}
          </h2>
          <p className="mt-3 max-w-[34rem]">
            {saved.length
              ? "Hold this up for your nail tech when you sit down. It stays on this device until you clear it."
              : "Tap the heart on any set you like. It'll wait here, ready to show your nail tech."}
          </p>

          <ul className="saved-list">
            {saved.map((id) => {
              const set = getSet(id)
              return (
                <li key={id}>
                  <Image src={set.image} alt={set.alt} width={414} height={414} sizes="414px" className="w-full" />
                  <div className="flex items-start justify-between gap-3 pt-3">
                    <p>
                      <strong className="font-semibold">Set {id}</strong>
                      <br />
                      {set.name}. {set.shape}, {set.length.toLowerCase()}.
                    </p>
                    <button
                      type="button"
                      className="link min-h-11 shrink-0"
                      onClick={() => toggleSaved(id)}
                      aria-label={`Remove set ${id}`}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-solid" href={BUSINESS.phoneHref}>
              Call to book
            </a>
            <button type="button" className="btn btn-line" onClick={onClose}>
              Keep looking
            </button>
          </div>

          <button type="button" className="round sheet-close" onClick={onClose} aria-label="Close saved sets">
            <Close />
          </button>
        </div>
      )}
    </dialog>
  )
}
