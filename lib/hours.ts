import { BUSINESS, SPECIAL_HOURS, WEEK, type Hours } from "../data/business.ts"

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

export type Status = { state: "open" | "closing" | "closed" | "holiday"; label: string }

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number)
  return h * 60 + m
}

export function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number)
  const hour = h % 12 || 12
  return `${hour}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "AM" : "PM"}`
}

/** The salon's own date and clock, wherever the visitor is. */
export function salonNow(now: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: BUSINESS.timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  )
  const date = new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day))
  return { date, minutes: +parts.hour * 60 + +parts.minute }
}

const key = (date: Date) => date.toISOString().slice(0, 10)

function easter(year: number) {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const h = (19 * a + b - (b >> 2) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30
  const l = (32 + 2 * (b % 4) + 2 * (c >> 2) - h - (c % 4)) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const n = h + l - 7 * m + 114
  return `${Math.floor(n / 31)}-${(n % 31) + 1}`
}

/** Days when many salons keep different hours. */
export function isHoliday(date: Date) {
  const month = date.getUTCMonth() + 1
  const day = date.getUTCDate()
  const weekday = date.getUTCDay()
  const fixed = ["1-1", "6-19", "7-4", "12-24", "12-25", "12-31"]
  return (
    fixed.includes(`${month}-${day}`) ||
    `${month}-${day}` === easter(date.getUTCFullYear()) ||
    (month === 5 && weekday === 1 && day > 24) || // Memorial Day
    (month === 9 && weekday === 1 && day <= 7) || // Labor Day
    (month === 11 && weekday === 4 && day >= 22 && day <= 28) // Thanksgiving
  )
}

function hoursOn(date: Date): { hours: Hours; confirmed: boolean } {
  if (key(date) in SPECIAL_HOURS) return { hours: SPECIAL_HOURS[key(date)], confirmed: true }
  return { hours: WEEK[date.getUTCDay()], confirmed: !isHoliday(date) }
}

export function getStatus(now: Date): Status {
  const { date, minutes } = salonNow(now)
  const today = hoursOn(date)

  if (!today.confirmed) return { state: "holiday", label: "Holiday hours may differ today. Call first." }

  if (today.hours) {
    const open = toMinutes(today.hours.open)
    const close = toMinutes(today.hours.close)
    if (minutes < open) return { state: "closed", label: `Closed now. Opens at ${formatTime(today.hours.open)}` }
    if (minutes < close) {
      return close - minutes <= 60
        ? { state: "closing", label: `Open, closing at ${formatTime(today.hours.close)}. Call before you come` }
        : { state: "open", label: `Open now until ${formatTime(today.hours.close)}` }
    }
  }

  for (let ahead = 1; ahead <= 7; ahead++) {
    const next = new Date(date.getTime() + ahead * 86_400_000)
    const { hours, confirmed } = hoursOn(next)
    if (!hours) continue
    const day = ahead === 1 ? "tomorrow" : DAYS[next.getUTCDay()]
    return {
      state: "closed",
      label: confirmed
        ? `Closed now. Opens ${day} at ${formatTime(hours.open)}`
        : `Closed now. Holiday hours may differ ${day}`,
    }
  }
  return { state: "closed", label: "Closed now" }
}

/** Groups matching days for display: Monday to Friday, Saturday, Sunday. */
export function weekTable() {
  const order = [1, 2, 3, 4, 5, 6, 0]
  const rows: { days: number[]; hours: Hours }[] = []
  for (const day of order) {
    const last = rows.at(-1)
    if (last && JSON.stringify(last.hours) === JSON.stringify(WEEK[day])) last.days.push(day)
    else rows.push({ days: [day], hours: WEEK[day] })
  }
  return rows.map(({ days, hours }) => ({
    days,
    label: days.length > 1 ? `${DAYS[days[0]]} to ${DAYS[days.at(-1)!]}` : DAYS[days[0]],
    time: hours ? `${formatTime(hours.open)} to ${formatTime(hours.close)}` : "Closed",
  }))
}
