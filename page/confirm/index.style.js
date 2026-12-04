// Same right-side button layout as the stopwatch screen (designWidth 390).
import { px } from '@zos/utils'
import { align, text_style } from '@zos/ui'
import { COLORS } from '../../utils/constants'

export { TOP_BUTTON, BOTTOM_BUTTON } from '../activity/index.style'

export const NAME = {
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

export const DURATION = {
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
