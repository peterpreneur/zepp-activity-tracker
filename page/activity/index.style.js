// Layout in design units (designWidth 390, Bip 6 is 390x450), scaled with px().
import { px } from '@zos/utils'
import { align, text_style } from '@zos/ui'
import { COLORS } from '../../utils/constants'

const BTN_X = 210
const BTN_W = 150
const BTN_H = 70

export const TITLE = {
  x: px(20),
  y: px(30),
  w: px(350),
  h: px(56),
  color: COLORS.title,
  text_size: px(40),
  align_h: align.CENTER_H,
  align_v: align.CENTER_V,
  text_style: text_style.NONE,
}

export const CLOCK = {
  x: 0,
  y: px(192),
  w: px(390),
  h: px(86),
  color: COLORS.text,
  text_size: px(64),
  align_h: align.CENTER_H,
  align_v: align.CENTER_V,
  text_style: text_style.NONE,
}

const BUTTON = {
  x: px(BTN_X),
  w: px(BTN_W),
  h: px(BTN_H),
  radius: px(BTN_H / 2),
  text_size: px(30),
  color: COLORS.text,
}

export const TOP_BUTTON = {
  ...BUTTON,
  y: px(104),
  normal_color: COLORS.accent,
  press_color: COLORS.title,
}

export const BOTTOM_BUTTON = {
  ...BUTTON,
  y: px(292),
  normal_color: COLORS.divider,
  press_color: COLORS.accent,
}
