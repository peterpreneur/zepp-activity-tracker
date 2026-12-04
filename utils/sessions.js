// Pure session helpers, kept separate from storage so they can be unit tested.
import { ACTIVITIES } from './constants'

export function parseSessions(raw) {
  if (typeof raw !== 'string' || raw === '') return []
  try {
    const list = JSON.parse(raw)
    return Array.isArray(list) ? list : []
  } catch (e) {
    return []
  }
}

// { Work: sec, Study: sec, ... } with every activity present, even at 0.
export function computeTotals(sessions) {
  const totals = {}
  ACTIVITIES.forEach((name) => {
    totals[name] = 0
  })
  sessions.forEach((s) => {
    // Skip malformed records and activities no longer in the list.
    if (!s || typeof s.durationSec !== 'number' || !(s.activity in totals)) return
    totals[s.activity] += s.durationSec
  })
  return totals
}

// mode 'hours': descending total, ties A-Z. mode 'az': alphabetical.
export function sortTotals(totals, mode) {
  const rows = Object.keys(totals).map((name) => ({ name, sec: totals[name] }))
  const byName = (a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0)
  if (mode === 'az') return rows.sort(byName)
  return rows.sort((a, b) => b.sec - a.sec || byName(a, b))
}
