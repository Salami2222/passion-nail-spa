"use client"

import { useSyncExternalStore } from "react"
import { hasSet } from "@/data/portfolio"

const KEY = "passion-saved-sets"
const EMPTY: string[] = []
const listeners = new Set<() => void>()

let cache: { raw: string | null; ids: string[] } = { raw: null, ids: EMPTY }
// Private browsing can block storage. Saving then lasts until the tab closes.
let memory: string | null = null

function readRaw() {
  try {
    return window.localStorage.getItem(KEY) ?? memory
  } catch {
    return memory
  }
}

function read(): string[] {
  const raw = readRaw()
  if (raw === cache.raw) return cache.ids
  let ids = EMPTY
  try {
    const parsed: unknown = JSON.parse(raw ?? "[]")
    if (Array.isArray(parsed)) ids = parsed.filter((id): id is string => typeof id === "string" && hasSet(id))
  } catch {
    ids = EMPTY
  }
  cache = { raw, ids }
  return ids
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

export function toggleSaved(id: string) {
  const ids = read()
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
  memory = JSON.stringify(next)
  try {
    window.localStorage.setItem(KEY, memory)
  } catch {
    // Kept in memory above.
  }
  listeners.forEach((listener) => listener())
}

/** Saved set numbers, oldest first. Empty while the page is server-rendered. */
export function useSaved() {
  return useSyncExternalStore(subscribe, read, () => EMPTY)
}
