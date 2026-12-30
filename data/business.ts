/**
 * Every fact about the salon lives here. The page, the open/closed sign, the
 * Google structured data and the sitemap all read from this file, so a change
 * here changes it everywhere.
 */

export const BUSINESS = {
  name: "Passion Nails Spa",
  phone: "(301) 736-0001",
  phoneHref: "tel:+13017360001",
  phoneE164: "+1-301-736-0001",
  street: "5756 Silver Hill Rd",
  city: "District Heights",
  state: "MD",
  zip: "20747",
  facebook: "https://www.facebook.com/KimsPassionateNails",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Passion+Nails+Spa%2C+5756+Silver+Hill+Rd%2C+District+Heights%2C+MD+20747",
  timeZone: "America/New_York",
} as const

/** Set NEXT_PUBLIC_SITE_URL in Vercel once the salon has its own domain. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://passion-nail-spa.vercel.app"
).replace(/\/$/, "")

export type Hours = { open: string; close: string } | null

/** 24-hour times, Sunday first. Use null for a day the salon is closed. */
export const WEEK: Hours[] = [
  { open: "11:00", close: "17:00" }, // Sunday
  { open: "10:00", close: "20:00" }, // Monday
  { open: "10:00", close: "20:00" }, // Tuesday
  { open: "10:00", close: "20:00" }, // Wednesday
  { open: "10:00", close: "20:00" }, // Thursday
  { open: "10:00", close: "20:00" }, // Friday
  { open: "09:00", close: "19:00" }, // Saturday
]

/**
 * One-off changes, by date. Example:
 *   "2027-11-25": null,                               closed all day
 *   "2027-12-24": { open: "09:00", close: "15:00" },  short day
 * Holidays with no entry here keep the normal hours. On those days the
 * open/closed sign adds HOLIDAY_NOTE.
 */
export const SPECIAL_HOURS: Record<string, Hours> = {}

/** Shown with the opening hours all year. */
export const HOLIDAY_NOTE = "Holidays can affect our hours, so please call first."
