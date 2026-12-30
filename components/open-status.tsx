"use client"

import { useSyncExternalStore } from "react"
import { getStatus, salonNow, weekTable } from "@/lib/hours"

function subscribe(tick: () => void) {
  const timer = window.setInterval(tick, 20_000)
  document.addEventListener("visibilitychange", tick)
  return () => {
    window.clearInterval(timer)
    document.removeEventListener("visibilitychange", tick)
  }
}

// Rounded to the minute so the value only changes when the sign could.
const minute = () => Math.floor(Date.now() / 60_000)

/** The visitor's current minute, or null while server-rendering. */
function useMinute() {
  return useSyncExternalStore<number | null>(subscribe, minute, () => null)
}

export function OpenStatus({ className = "" }: { className?: string }) {
  const now = useMinute()
  const status = now === null ? null : getStatus(new Date(now * 60_000))
  return (
    <p className={`status ${className}`} data-state={status?.state}>
      {status?.label ?? "Open seven days a week"}
    </p>
  )
}

export function HoursTable() {
  const now = useMinute()
  const today = now === null ? null : salonNow(new Date(now * 60_000)).date.getUTCDay()
  return (
    <table className="hours">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {weekTable().map((row) => {
          const isToday = today !== null && row.days.includes(today)
          return (
            <tr key={row.label} data-today={isToday || undefined}>
              <th scope="row">
                {row.label}
                {isToday && <span className="sr-only"> (today)</span>}
              </th>
              <td>{row.time}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
