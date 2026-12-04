import { createWidget, widget } from '@zos/ui'
import { push } from '@zos/router'
import { ACTIVITIES, ACTIVITY_ICONS, SUMMARY_ICON, DIVIDER_IMG, PAGES } from '../../utils/constants'
import { TITLE_STYLE, LIST_STYLE } from './index.style'

// One row per activity, plus "Summary" as the last row.
const ROWS = ACTIVITIES.map((name) => ({ name, icon: ACTIVITY_ICONS[name], divider: DIVIDER_IMG }))
  .concat([{ name: 'Summary', icon: SUMMARY_ICON, divider: DIVIDER_IMG }])

function openRow(index) {
  if (index < ACTIVITIES.length) {
    push({ url: PAGES.activity, params: JSON.stringify({ activity: ACTIVITIES[index] }) })
  } else {
    push({ url: PAGES.summary })
  }
}

Page({
  build() {
    createWidget(widget.TEXT, TITLE_STYLE)

    createWidget(widget.SCROLL_LIST, {
      ...LIST_STYLE,
      data_array: ROWS,
      data_count: ROWS.length,
      // end is inclusive.
      data_type_config: [{ start: 0, end: ROWS.length - 1, type_id: 1 }],
      data_type_config_count: 1,
      item_click_func: (list, index) => openRow(index)
    })
  }
})
