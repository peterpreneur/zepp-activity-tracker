import { createWidget, widget, prop } from '@zos/ui'
import { replace, back } from '@zos/router'
import { onGesture, offGesture, GESTURE_RIGHT, onKey, offKey, KEY_BACK, KEY_EVENT_CLICK } from '@zos/interaction'
import { setPageBrightTime, pauseDropWristScreenOff, resetDropWristScreenOff } from '@zos/display'
import { formatHMS } from '../../utils/time'
import { createStopwatch, elapsedMs, pressTop, pressBottom, LABELS, RUNNING, IDLE } from '../../utils/stopwatch'
import { TITLE, CLOCK, TOP_BUTTON, BOTTOM_BUTTON } from './index.style'

const KEEP_ON_MS = 2147483000 // max brightTime allowed by setPageBrightTime
const DEFAULT_BRIGHT_MS = 10000 // setPageBrightTime default

function parseParams(params) {
  try {
    return JSON.parse(params || '{}')
  } catch (e) {
    return {}
  }
}

Page({
  onInit(params) {
    this.activity = parseParams(params).activity || 'Activity'
    this.sw = createStopwatch()
    this.timer = null
    this.ended = false
  },

  build() {
    createWidget(widget.TEXT, { ...TITLE, text: this.activity })
    this.clock = createWidget(widget.TEXT, { ...CLOCK, text: formatHMS(0) })
    this.topBtn = createWidget(widget.BUTTON, {
      ...TOP_BUTTON,
      text: LABELS[IDLE].top,
      click_func: () => this.onTop(),
    })
    this.bottomBtn = createWidget(widget.BUTTON, {
      ...BOTTOM_BUTTON,
      text: LABELS[IDLE].bottom,
      click_func: () => this.onBottom(),
    })

    // Swipe-right (system back) and the back key: in RUNNING/PAUSED treat as End
    // so a timed session is never dropped silently. In IDLE let the system go back.
    onGesture({
      callback: (event) => {
        if (event === GESTURE_RIGHT && this.sw.state !== IDLE) {
          this.onBottom()
          return true
        }
        return false
      },
    })
    onKey({
      callback: (key, event) => {
        if (key === KEY_BACK && event === KEY_EVENT_CLICK && this.sw.state !== IDLE) {
          this.onBottom()
          return true
        }
        return false
      },
    })
  },

  onTop() {
    pressTop(this.sw, Date.now())
    this.render()
    if (this.sw.state === RUNNING) {
      this.startTicking()
      this.keepScreenOn(true)
    } else {
      this.stopTicking()
      this.keepScreenOn(false)
    }
  },

  onBottom() {
    if (this.ended) return
    const result = pressBottom(this.sw, Date.now())
    if (result.action === 'cancel') {
      back()
      return
    }
    this.ended = true
    this.stopTicking()
    this.keepScreenOn(false)
    // replace() so the stopwatch is not in history behind the confirm screen.
    replace({
      url: 'page/confirm/index.page',
      params: JSON.stringify({
        activity: this.activity,
        startMs: result.startMs,
        durationSec: result.durationSec,
      }),
    })
  },

  startTicking() {
    this.stopTicking()
    // Refresh faster than 1s so the seconds digit never visibly skips.
    this.timer = setInterval(() => this.renderClock(), 250)
  },

  stopTicking() {
    if (this.timer !== null) {
      clearInterval(this.timer)
      this.timer = null
    }
  },

  keepScreenOn(on) {
    if (on) {
      setPageBrightTime({ brightTime: KEEP_ON_MS })
      pauseDropWristScreenOff({ duration: 0 }) // 0 = until reset
    } else {
      setPageBrightTime({ brightTime: DEFAULT_BRIGHT_MS })
      resetDropWristScreenOff()
    }
  },

  renderClock() {
    this.clock.setProperty(prop.TEXT, formatHMS(elapsedMs(this.sw, Date.now()) / 1000))
  },

  render() {
    const labels = LABELS[this.sw.state]
    this.setButtonText(this.topBtn, TOP_BUTTON, labels.top)
    this.setButtonText(this.bottomBtn, BOTTOM_BUTTON, labels.bottom)
    this.renderClock()
  },

  // BUTTON needs x/y/w/h passed with prop.MORE (per the BUTTON docs).
  setButtonText(btn, style, text) {
    btn.setProperty(prop.MORE, { x: style.x, y: style.y, w: style.w, h: style.h, text })
  },

  onDestroy() {
    this.stopTicking()
    offGesture()
    offKey()
    resetDropWristScreenOff()
  },
})
