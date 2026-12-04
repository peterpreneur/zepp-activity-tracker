// Time formatting helpers. Pure functions, no Zepp OS imports.

function pad2(n) {
  return n < 10 ? '0' + n : String(n)
}

// 3725 -> "01:02:05". Hours keep counting past 99.
export function formatHMS(totalSec) {
  const s = Math.max(0, Math.floor(totalSec))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  return pad2(h) + ':' + pad2(m) + ':' + pad2(s % 60)
}

// 8100 -> "2h 15m", 0 -> "0h 0m". Minutes are floored.
export function formatHoursMinutes(totalSec) {
  const s = Math.max(0, Math.floor(totalSec))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  return h + 'h ' + m + 'm'
}
