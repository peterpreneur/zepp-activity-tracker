import { createWidget, widget, prop } from '@zos/ui'
import { getTotals } from '../../utils/storage'
import { sortTotals } from '../../utils/sessions'
import { formatHoursMinutes } from '../../utils/time'
import { TITLE, SORT_BUTTON, nameStyle, valueStyle, dividerStyle } from './index.style'

// Button shows the mode you are currently in; tapping switches to the other.
const MODE_LABEL = { hours: 'By hours', az: 'A–Z' }

Page({
  onInit() {
    this.mode = 'hours'
    this.totals = getTotals() // read once; storage survives app restarts
    this.rows = []
  },

  build() {
    createWidget(widget.TEXT, { ...TITLE, text: 'Summary' })
    Object.keys(this.totals).forEach((_, i) => {
      this.rows.push({
        name: createWidget(widget.TEXT, { ...nameStyle(i), text: '' }),
        value: createWidget(widget.TEXT, { ...valueStyle(i), text: '' }),
      })
      createWidget(widget.FILL_RECT, dividerStyle(i))
    })
    this.sortBtn = createWidget(widget.BUTTON, {
      ...SORT_BUTTON,
      text: MODE_LABEL[this.mode],
      click_func: () => this.toggleSort(),
    })
    this.render()
  },

  toggleSort() {
    this.mode = this.mode === 'hours' ? 'az' : 'hours'
    const s = SORT_BUTTON
    this.sortBtn.setProperty(prop.MORE, { x: s.x, y: s.y, w: s.w, h: s.h, text: MODE_LABEL[this.mode] })
    this.render()
  },

  render() {
    sortTotals(this.totals, this.mode).forEach((row, i) => {
      this.rows[i].name.setProperty(prop.TEXT, row.name)
      this.rows[i].value.setProperty(prop.TEXT, formatHoursMinutes(row.sec))
    })
  },
})
