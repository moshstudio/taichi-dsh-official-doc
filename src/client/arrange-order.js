/** 红线、版记线是固定分隔，段落只能在相邻分隔之间调整顺序。 */
export const ORDER_ANCHOR_ROLES = new Set(['red_line', 'footer_line'])

export function isOrderAnchor(paragraph) {
  return ORDER_ANCHOR_ROLES.has(paragraph?.role)
}

function segmentBounds(paragraphs, index) {
  let start = 0
  let end = paragraphs.length - 1
  for (let i = index - 1; i >= 0; i--) {
    if (isOrderAnchor(paragraphs[i])) {
      start = i + 1
      break
    }
  }
  for (let i = index + 1; i < paragraphs.length; i++) {
    if (isOrderAnchor(paragraphs[i])) {
      end = i - 1
      break
    }
  }
  return [start, end]
}

/** `to` 是移动后该段应占据的下标。越过分隔线或移动分隔线本身时原样返回。 */
export function canMoveParagraph(paragraphs, from, to) {
  if (!Array.isArray(paragraphs) || from === to) return false
  if (!Number.isInteger(from) || !Number.isInteger(to)) return false
  if (from < 0 || to < 0 || from >= paragraphs.length || to >= paragraphs.length) return false
  if (isOrderAnchor(paragraphs[from]) || isOrderAnchor(paragraphs[to])) return false
  const [start, end] = segmentBounds(paragraphs, from)
  return to >= start && to <= end
}

export function moveParagraph(paragraphs, from, to) {
  if (!canMoveParagraph(paragraphs, from, to)) return paragraphs
  const next = paragraphs.slice()
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  return next
}
