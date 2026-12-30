import assert from "node:assert/strict"
import { test } from "node:test"
import { SPECIAL_HOURS } from "../data/business.ts"
import { getStatus, isHoliday, weekTable } from "../lib/hours.ts"

// Times are written in UTC. Maryland is UTC-5 in winter and UTC-4 in summer.
const label = (iso) => getStatus(new Date(iso)).label

test("weekday opens at 10:00 on the dot and closes at 20:00", () => {
  assert.equal(label("2027-01-12T14:59:00Z"), "Closed now. Opens at 10 AM")
  assert.equal(label("2027-01-12T15:00:00Z"), "Open now until 8 PM")
  assert.match(label("2027-01-13T00:00:00Z"), /^Open, closing at 8 PM/)
  assert.match(label("2027-01-13T00:59:00Z"), /^Open, closing at 8 PM/)
  assert.equal(label("2027-01-13T01:00:00Z"), "Closed now. Opens tomorrow at 10 AM")
})

test("follows daylight saving time", () => {
  assert.equal(label("2027-07-13T13:59:00Z"), "Closed now. Opens at 10 AM")
  assert.equal(label("2027-07-13T14:00:00Z"), "Open now until 8 PM")
})

test("Friday, Saturday and Sunday nights point at the right next opening", () => {
  assert.equal(label("2027-01-16T02:00:00Z"), "Closed now. Opens tomorrow at 9 AM")
  assert.equal(label("2027-01-17T00:30:00Z"), "Closed now. Opens tomorrow at 11 AM")
  assert.equal(label("2027-01-17T22:00:00Z"), "Closed now. Opens tomorrow at 10 AM")
})

test("keeps normal hours on a holiday and flags it", () => {
  const newYear = getStatus(new Date("2027-01-01T18:00:00Z"))
  assert.deepEqual(newYear, { state: "open", label: "Open now until 8 PM", holiday: true })
  assert.equal(getStatus(new Date("2027-01-12T18:00:00Z")).holiday, false)
})

test("flags a holiday the night before", () => {
  const eve = getStatus(new Date("2027-11-25T03:00:00Z"))
  assert.deepEqual(eve, { state: "closed", label: "Closed now. Opens tomorrow at 10 AM", holiday: true })
})

test("knows the moving holidays", () => {
  const day = (iso) => isHoliday(new Date(`${iso}T00:00:00Z`))
  for (const iso of ["2027-03-28", "2028-04-16", "2027-05-31", "2027-09-06", "2027-11-25"]) assert.ok(day(iso), iso)
  for (const iso of ["2027-03-21", "2027-05-24", "2027-09-13", "2027-11-18"]) assert.ok(!day(iso), iso)
})

test("special hours win over the normal week and the holiday note", () => {
  SPECIAL_HOURS["2027-12-24"] = { open: "09:00", close: "15:00" }
  SPECIAL_HOURS["2027-12-25"] = null
  try {
    assert.equal(label("2027-12-24T15:00:00Z"), "Open now until 3 PM")
    assert.equal(getStatus(new Date("2027-12-24T15:00:00Z")).holiday, false)
    assert.equal(label("2027-12-24T21:00:00Z"), "Closed now. Opens Sunday at 11 AM")
  } finally {
    delete SPECIAL_HOURS["2027-12-24"]
    delete SPECIAL_HOURS["2027-12-25"]
  }
})

test("groups matching days", () => {
  assert.deepEqual(
    weekTable().map((row) => `${row.label}: ${row.time}`),
    ["Monday to Friday: 10 AM to 8 PM", "Saturday: 9 AM to 7 PM", "Sunday: 11 AM to 5 PM"],
  )
})
