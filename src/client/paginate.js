/**
 * 由各块 offsetTop 与末块高度还原占位高度（含块间 margin）。
 * offsets[i] / sizes[i] 对应第 i 块；末块用自身高度。
 */
export function blockHeightsFromOffsets(offsets, sizes) {
  const tops = offsets || []
  const heights = sizes || []
  return tops.map((top, index) => {
    const next = tops[index + 1]
    if (next != null) return Math.max(0, next - top)
    return Math.max(0, Number(heights[index]) || 0)
  })
}

/** 按块高度贪心装入多页；单块超高时独占一页。 */
export function packPages(heights, maxHeight) {
  const limit = Math.max(1, Number(maxHeight) || 1)
  const pages = []
  let current = []
  let used = 0
  for (let index = 0; index < heights.length; index++) {
    const height = Math.max(0, Number(heights[index]) || 0)
    if (current.length && used + height > limit) {
      pages.push(current)
      current = []
      used = 0
    }
    current.push(index)
    used += height
  }
  if (current.length) pages.push(current)
  return pages.length ? pages : [[]]
}

/** 段落数变化时裁掉越界下标，避免渲染读到 undefined。 */
export function clampPageIndices(pages, count) {
  const total = Math.max(0, Number(count) || 0)
  if (!total) return [[]]
  const next = (pages || [])
    .map(indices => (indices || []).filter(index => Number.isInteger(index) && index >= 0 && index < total))
    .filter(indices => indices.length > 0)
  return next.length ? next : [Array.from({ length: total }, (_, index) => index)]
}

export const A4_WIDTH_MM = 210
export const A4_HEIGHT_MM = 297
export const A4_MARGIN_TOP_MM = 37
export const A4_MARGIN_BOTTOM_MM = 35
export const MM_TO_PX = 96 / 25.4
export const A4_WIDTH_PX = A4_WIDTH_MM * MM_TO_PX
export const A4_HEIGHT_PX = A4_HEIGHT_MM * MM_TO_PX
export const A4_CONTENT_HEIGHT_PX = (A4_HEIGHT_MM - A4_MARGIN_TOP_MM - A4_MARGIN_BOTTOM_MM) * MM_TO_PX
