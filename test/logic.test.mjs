// Run: node --import ./test/register.mjs --test test/*.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatHMS, formatHoursMinutes } from '../utils/time.js'
import { createStopwatch, pressTop, pressBottom, elapsedMs, LABELS, IDLE, RUNNING, PAUSED } from '../utils/stopwatch.js'
import { parseSessions, computeTotals, sortTotals } from '../utils/sessions.js'

test('formatHMS', () => {
  assert.equal(formatHMS(0), '00:00:00')
  assert.equal(formatHMS(3725), '01:02:05')
  assert.equal(formatHMS(59.9), '00:00:59')
  assert.equal(formatHMS(-5), '00:00:00')
})

test('formatHoursMinutes', () => {
  assert.equal(formatHoursMinutes(8100), '2h 15m')
  assert.equal(formatHoursMinutes(0), '0h 0m')
  assert.equal(formatHoursMinutes(59), '0h 0m')
})

test('labels match the state table', () => {
  assert.deepEqual(LABELS[IDLE], { top: 'Start', bottom: 'Cancel' })
  assert.deepEqual(LABELS[RUNNING], { top: 'Pause', bottom: 'End' })
  assert.deepEqual(LABELS[PAUSED], { top: 'Continue', bottom: 'End' })
})

test('IDLE + Cancel', () => {
  const sw = createStopwatch()
  assert.deepEqual(pressBottom(sw, 1000), { action: 'cancel' })
  assert.equal(sw.state, IDLE)
})

test('start, pause, continue, end uses timestamps', () => {
  const sw = createStopwatch()
  assert.equal(pressTop(sw, 1000), RUNNING)
  assert.equal(elapsedMs(sw, 4500), 3500)
  assert.equal(pressTop(sw, 5000), PAUSED) // 4s
  assert.equal(elapsedMs(sw, 99999), 4000) // frozen while paused
  assert.equal(pressTop(sw, 10000), RUNNING)
  const r = pressBottom(sw, 16500) // +6.5s
  assert.deepEqual(r, { action: 'end', startMs: 1000, durationSec: 10 })
})

test('end from PAUSED', () => {
  const sw = createStopwatch()
  pressTop(sw, 0)
  pressTop(sw, 61000)
  assert.equal(pressBottom(sw, 500000).durationSec, 61)
})

test('parseSessions survives bad data', () => {
  assert.deepEqual(parseSessions(''), [])
  assert.deepEqual(parseSessions(undefined), [])
  assert.deepEqual(parseSessions('{oops'), [])
  assert.deepEqual(parseSessions('{"a":1}'), [])
  assert.equal(parseSessions('[{"activity":"Work","start":1,"durationSec":5}]').length, 1)
})

test('totals include zero activities and ignore junk', () => {
  const t = computeTotals([
    { activity: 'Work', start: 1, durationSec: 3600 },
    { activity: 'Work', start: 2, durationSec: 600 },
    { activity: 'Eat', start: 3, durationSec: 60 },
    { activity: 'Gone', start: 4, durationSec: 99 },
    null,
    { activity: 'Sleep' },
  ])
  assert.deepEqual(t, { Work: 4200, Study: 0, Eat: 60, Exercise: 0, Sleep: 0 })
})

test('sort by hours puts zeros last, A-Z is alphabetical', () => {
  const t = { Work: 4200, Study: 0, Eat: 60, Exercise: 0, Sleep: 7200 }
  assert.deepEqual(sortTotals(t, 'hours').map((r) => r.name), ['Sleep', 'Work', 'Eat', 'Exercise', 'Study'])
  assert.deepEqual(sortTotals(t, 'az').map((r) => r.name), ['Eat', 'Exercise', 'Sleep', 'Study', 'Work'])
})
