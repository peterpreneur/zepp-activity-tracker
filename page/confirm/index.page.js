import { createWidget, widget } from '@zos/ui'
import { back } from '@zos/router'
import { onGesture, offGesture, GESTURE_RIGHT, onKey, offKey, KEY_BACK, KEY_EVENT_CLICK } from '@zos/interaction'
import { addSession } from '../../utils/storage'
import { formatHMS } from '../../utils/time'
import { NAME, DURATION, TOP_BUTTON, BOTTOM_BUTTON } from './index.style'

// The stopwatch reached this page with replace(), so back() returns to Landing.

Page({
  onInit(params) {
    let p = {}
    try {
      p = JSON.parse(params || '{}')
    } catch (e) {}
    this.activity = p.activity || 'Activity'
    this.startMs = p.startMs || Date.now()
    this.durationSec = Math.max(0, Math.floor(p.durationSec || 0))
    this.done = false
  },

  build() {
    createWidget(widget.TEXT, { ...NAME, text: this.activity })
    createWidget(widget.TEXT, { ...DURATION, text: formatHMS(this.durationSec) })
    createWidget(widget.BUTTON, { ...TOP_BUTTON, text: 'Save', click_func: () => this.finish(true) })
    createWidget(widget.BUTTON, { ...BOTTOM_BUTTON, text: 'Discard', click_func: () => this.finish(false) })

    // Ignore back here: the user must pick Save or Discard so nothing is lost by accident.
    onGesture({ callback: (event) => event === GESTURE_RIGHT })
    onKey({ callback: (key, event) => key === KEY_BACK && event === KEY_EVENT_CLICK })
  },

  finish(save) {
    if (this.done) return // guard against double taps
    this.done = true
    if (save) addSession(this.activity, this.startMs, this.durationSec)
    back()
  },

  onDestroy() {
    offGesture()
    offKey()
  },
})
