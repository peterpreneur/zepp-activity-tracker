import { align, text_style } from '@zos/ui'
import { getDeviceInfo } from '@zos/device'
import { px } from '@zos/utils'
import { COLORS } from '../../utils/constants'

// px() scales from app.json designWidth (390 for Bip 6).
export const { width: DEVICE_WIDTH, height: DEVICE_HEIGHT } = getDeviceInfo()

const SIDE = px(24)
const TITLE_Y = px(16)
const TITLE_H = px(56)
const LIST_Y = TITLE_Y + TITLE_H + px(8)
const ITEM_H = px(80)
const ICON = px(48)

export const TITLE_STYLE = {
  x: SIDE,
  y: TITLE_Y,
  w: DEVICE_WIDTH - SIDE * 2,
  h: TITLE_H,
  text: 'Activities',
  color: COLORS.title,
  text_size: px(36),
  align_h: align.LEFT,
  align_v: align.CENTER_V,
  text_style: text_style.NONE
}

export const LIST_STYLE = {
  x: 0,
  y: LIST_Y,
  w: DEVICE_WIDTH,
  h: DEVICE_HEIGHT - LIST_Y,
  item_space: 0,
  item_config: [
    {
      type_id: 1,
      item_height: ITEM_H,
      item_bg_color: COLORS.bg,
      item_bg_radius: 0,
      image_view: [
        { x: SIDE, y: Math.floor((ITEM_H - ICON) / 2), w: ICON, h: ICON, key: 'icon' },
        // Thin divider along the bottom edge of each row.
        { x: SIDE, y: ITEM_H - px(2), w: DEVICE_WIDTH - SIDE * 2, h: px(2), key: 'divider' }
      ],
      image_view_count: 2,
      text_view: [
        {
          x: SIDE + ICON + px(20),
          y: 0,
          w: DEVICE_WIDTH - (SIDE + ICON + px(20)) - SIDE,
          h: ITEM_H,
          key: 'name',
          color: COLORS.text,
          text_size: px(32)
        }
      ],
      text_view_count: 1
    }
  ],
  item_config_count: 1
}
