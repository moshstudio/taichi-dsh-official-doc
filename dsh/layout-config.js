/** 编排配置 → 预览/导出模型（浏览器与 Node 共用，无 Node 专有依赖）。 */

const CHROME_ROLES = [
  'header_org', 'header_number', 'header_signer', 'red_line',
  'footer_line', 'cc', 'footer_info'
]

function chineseToday() {
  const now = new Date()
  return `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`
}

function standardPage() {
  return { widthMm: 210, heightMm: 297, top: 37, bottom: 35, left: 28, right: 26 }
}

function textNonEmpty(paragraph) {
  return !!(paragraph?.text && String(paragraph.text).trim())
}

function applyFirstSentenceBold(paragraph) {
  const text = String(paragraph.text || '')
  const cut = text.search(/[。！？；]/)
  if (cut < 0) {
    return { ...paragraph, bold: true, runs: undefined }
  }
  return {
    ...paragraph,
    bold: false,
    runs: [
      { text: text.slice(0, cut + 1), bold: true },
      { text: text.slice(cut + 1), bold: false }
    ]
  }
}

/** 把标题/正文/层级与特殊项写回段落字段，供预览与 docx 共用。 */
export function applyTypography(paragraphs, layout = {}) {
  const special = layout.special || {}
  let firstBodySeen = false
  return (paragraphs || []).map(item => {
    if (item?.tableIndex != null) return item
    let next = { ...item }

    if (item.role === 'title' && layout.title) {
      if (layout.title.fontFamily) next.font = layout.title.fontFamily
      if (layout.title.fontSize != null) next.size = layout.title.fontSize
      if (layout.title.align) next.align = layout.title.align
      if (layout.title.bold) next.bold = true
    } else if (item.role === 'body' && layout.body) {
      if (layout.body.fontFamily) next.font = layout.body.fontFamily
      if (layout.body.fontSize != null) next.size = layout.body.fontSize
      if (layout.body.lineSpacing != null) {
        next.line = layout.body.lineSpacing
        next.lineSpacing = layout.body.lineSpacing
      }
      if (layout.body.firstLineIndent != null) next.firstLineIndent = layout.body.firstLineIndent
      if (layout.body.align) next.align = layout.body.align
      if (!firstBodySeen && textNonEmpty(item)) {
        firstBodySeen = true
        if (special.firstParaBold) next = applyFirstSentenceBold(next)
      }
    } else if (item.role === 'heading1' && layout.heading1) {
      if (layout.heading1.fontFamily) next.font = layout.heading1.fontFamily
      if (layout.heading1.fontSize != null) next.size = layout.heading1.fontSize
      if (layout.heading1.bold) next.bold = true
      next.firstLineIndent = layout.heading1.indent != null ? layout.heading1.indent : 2
    } else if (item.role === 'heading2' && layout.heading2) {
      if (layout.heading2.fontFamily) next.font = layout.heading2.fontFamily
      if (layout.heading2.fontSize != null) next.size = layout.heading2.fontSize
      if (layout.heading2.bold) next.bold = true
      next.firstLineIndent = layout.heading2.indent != null ? layout.heading2.indent : 2
    } else if (item.role === 'heading3') {
      if (layout.heading3?.fontFamily) next.font = layout.heading3.fontFamily
      if (layout.heading3?.fontSize != null) next.size = layout.heading3.fontSize
      if (special.heading3Bold != null) next.bold = !!special.heading3Bold
      else if (layout.heading3?.bold != null) next.bold = !!layout.heading3.bold
      next.firstLineIndent = layout.heading3?.indent != null ? layout.heading3.indent : 2
    } else if (item.role === 'heading4') {
      next.firstLineIndent = 2
    }

    return next
  })
}

/** 用编排配置同步/开关版头版记，并写回页边距与段落样式。 */
export function applyLayoutConfig(model, layout = {}) {
  const next = structuredClone(model || { paragraphs: [], tables: [], page: standardPage() })
  let paragraphs = [...(next.paragraphs ?? [])]
  const header = layout.header || {}
  const footer = layout.footerNote || {}
  const margins = layout.margins || {}

  paragraphs = paragraphs.filter(item => !CHROME_ROLES.includes(item.role))

  if (header.enabled !== false) {
    const head = []
    const org = String(header.orgName ?? '').trim()
    if (org) {
      head.push({
        role: 'header_org', text: org, font: '方正小标宋简体', size: 30, align: 'center', color: '#E00000'
      })
    }
    const number = String(header.docNumber ?? '').trim()
    const signer = String(header.signer ?? '').trim()
    if (number || signer) {
      head.push({
        role: 'header_number',
        text: number,
        font: '仿宋_GB2312',
        size: 16,
        align: signer ? 'both' : 'center',
        signer
      })
    }
    if (head.length) head.push({ role: 'red_line', text: '', font: '仿宋_GB2312', size: 16, align: 'center' })
    paragraphs = [...head, ...paragraphs]
  }

  if (footer.enabled !== false) {
    const tail = [{ role: 'footer_line', text: '', font: '仿宋_GB2312', size: 14, align: 'center' }]
    const cc = String(footer.cc ?? '').trim()
    if (cc) {
      tail.push({
        role: 'cc',
        text: cc.startsWith('抄送') ? cc : `抄送：${cc}`,
        font: '仿宋_GB2312',
        size: 14,
        align: 'left'
      })
    }
    const printer = String(footer.printer ?? '').trim()
    const printDate = String(footer.printDate || chineseToday()).trim()
    if (printer || printDate) {
      tail.push({
        role: 'footer_info',
        text: `${printer}${printer && printDate ? '　' : ''}${printDate}印发`,
        font: '仿宋_GB2312',
        size: 14,
        align: 'right'
      })
    }
    paragraphs = [...paragraphs, ...tail]
  }

  paragraphs = applyTypography(paragraphs, layout)

  next.paragraphs = paragraphs
  next.page = {
    ...(next.page || standardPage()),
    top: margins.top != null ? Math.round(Number(margins.top) * 10) : (next.page?.top ?? 37),
    bottom: margins.bottom != null ? Math.round(Number(margins.bottom) * 10) : (next.page?.bottom ?? 35),
    left: margins.left != null ? Math.round(Number(margins.left) * 10) : (next.page?.left ?? 28),
    right: margins.right != null ? Math.round(Number(margins.right) * 10) : (next.page?.right ?? 26),
    pageNumber: layout.pageNumber?.show === false
      ? undefined
      : { start: 1, position: layout.pageNumber?.position || 'center', font: layout.pageNumber?.font || '宋体' }
  }
  next.meta = {
    ...(next.meta ?? {}),
    chrome: true,
    layout: {
      pageNumber: layout.pageNumber,
      special: layout.special,
      stamp: layout.special?.stamp
        ? { image: layout.special.stampImage || '', page: layout.special.stampPage || 0 }
        : undefined
    }
  }
  return next
}
