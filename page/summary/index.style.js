// Summary layout in design units (designWidth 390, screen 390x450).
import { px } from '@zos/utils'
import { align, text_style } from '@zos/ui'
import { COLORS } from '../../utils/constants'

export const ROW_TOP = 88
export const ROW_STEP = 52

export const TITLE = {
  x: px(20),
  y: px(24),
  w: px(350),
  h: px(56),
  color: COLORS.title,
  text_size: px(40),
  align_h: align.CENTER_H,
  align_v: align.CENTER_V,
  text_style: text_style.NONE,
}

export function nameStyle(i) {
  return {
    x: px(36),
    y: px(ROW_TOP + i * ROW_STEP),
    w: px(180),
    h: px(48),
    color: COLORS.text,
    text_size: px(30),
    align_h: align.LEFT,
    align_v: align.CENTER_V,
    text_style: text_style.NONE,
  }
}

export function valueStyle(i) {
  return {
    x: px(200),
    y: px(ROW_TOP + i * ROW_STEP),
    w: px(154),
    h: px(48),
    color: COLORS.accent,
    text_size: px(30),
    align_h: align.RIGHT,
    align_v: align.CENTER_V,
    text_style: text_style.NONE,
  }
}

export function dividerStyle(i) {
  return {
    x: px(36),
    y: px(ROW_TOP + i * ROW_STEP + 49),
    w: px(318),
    h: 1,
    color: COLORS.divider,
  }
}

export const SORT_BUTTON = {
  x: px(95),
  y: px(362),
  w: px(200),
  h: px(56),
  radius: px(28),
  text_size: px(28),
  color: COLORS.text,
  normal_color: COLORS.divider,
  press_color: COLORS.accent,
}
