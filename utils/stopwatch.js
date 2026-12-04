// Stopwatch state machine. Pure logic; the page owns widgets and timers.
// Elapsed time comes from timestamps, never from counting ticks.

export const IDLE = 'IDLE'
export const RUNNING = 'RUNNING'
export const PAUSED = 'PAUSED'

// Button labels per state: [top-right, bottom-right].
export const LABELS = {
  [IDLE]: { top: 'Start', bottom: 'Cancel' },
  [RUNNING]: { top: 'Pause', bottom: 'End' },
  [PAUSED]: { top: 'Continue', bottom: 'End' },
}

export function createStopwatch() {
  return {
    state: IDLE,
    accumulatedMs: 0,
    segmentStart: 0, // timestamp of the current RUNNING segment
    firstStart: 0, // timestamp of the very first Start, stored with the session
  }
}

export function elapsedMs(sw, now) {
  if (sw.state === RUNNING) return sw.accumulatedMs + Math.max(0, now - sw.segmentStart)
  return sw.accumulatedMs
}

// IDLE + Start -> RUNNING, PAUSED + Continue -> RUNNING, RUNNING + Pause -> PAUSED.
export function pressTop(sw, now) {
  if (sw.state === IDLE) {
    sw.state = RUNNING
    sw.segmentStart = now
    sw.firstStart = now
  } else if (sw.state === RUNNING) {
    sw.accumulatedMs += Math.max(0, now - sw.segmentStart)
    sw.state = PAUSED
  } else if (sw.state === PAUSED) {
    sw.state = RUNNING
    sw.segmentStart = now
  }
  return sw.state
}

// Returns what the page should do: 'cancel' (IDLE) or 'end' with the final totals.
export function pressBottom(sw, now) {
  if (sw.state === IDLE) return { action: 'cancel' }
  const totalMs = elapsedMs(sw, now)
  sw.accumulatedMs = totalMs
  sw.state = PAUSED
  return {
    action: 'end',
    startMs: sw.firstStart,
    durationSec: Math.floor(totalMs / 1000),
  }
}
