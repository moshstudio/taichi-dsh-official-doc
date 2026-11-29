import { createZip, readZipEntries, replaceZipEntries } from './zip.js'
import { inferRole } from './roles.js'

export async function readDocx(bytes) {
  const entries = readZipEntries(bytes)
  const xmlBytes = entries.get('word/document.xml')
  if (!xmlBytes) throw new Error('docx 文件没有正文 XML')
  const xml = decoder().decode(xmlBytes)
  const section = xml.match(/<w:sectPr\b[\s\S]*?<\/w:sectPr>/)?.[0] ?? ''
  const paragraphsXml = blocksOutsideTables(xml, /<w:p\b[\s\S]*?<\/w:p>/g)
  const paragraphs = paragraphsXml.map((paragraphXml, index) => ({ ...readParagraph(paragraphXml), id: `p${index}` }))
  const page = {
    widthMm: twipToMm(attr(section, 'w:pgSz', 'w:w')),
    heightMm: twipToMm(attr(section, 'w:pgSz', 'w:h')),
    top: twipToMm(attr(section, 'w:pgMar', 'w:top')),
    bottom: twipToMm(attr(section, 'w:pgMar', 'w:bottom')),
    left: twipToMm(attr(section, 'w:pgMar', 'w:left')),
    right: twipToMm(attr(section, 'w:pgMar', 'w:right'))
  }
  const pageNumber = readPageNumber(entries, section)
  if (pageNumber) page.pageNumber = pageNumber
  const originalParagraphs = paragraphs.map(({ xmlOriginal, original, id }) => ({ id, xml: xmlOriginal, original }))
  return {
    page,
    paragraphs: paragraphs.map(({ xmlOriginal, original, ...paragraph }) => paragraph),
    tables: readTables(xml),
    meta: {
      source: 'docx',
      originalPage: page,
      originalParagraphs: paragraphs.map(({ xmlOriginal, original, id }) => ({ id, xml: xmlOriginal, original }))
    }
  }
}

export async function writeDocx(model) {
  const prepared = applyDocumentParts(model)
  const sourceBytes = prepared?.meta?.sourceBytes
  if (sourceBytes) return patchDocx(Buffer.from(sourceBytes, 'base64'), prepared)
  const parts = prepared.meta?.parts ?? []
  const settingsXml = prepared.meta?.settingsXml
  const body = [
    writeBody(prepared),
    writeSection(prepared.page ?? {}, parts)
  ].join('')
  const entries = [
    ['[Content_Types].xml', contentTypes(parts, { settings: !!settingsXml })],
    ['_rels/.rels', rootRels()],
    ['word/document.xml', documentXml(body)],
    ['word/_rels/document.xml.rels', documentRels(parts, { settings: !!settingsXml })],
    ...parts,
    ...(settingsXml ? [['word/settings.xml', settingsXml]] : [])
  ]
  return createZip(entries)
}

export async function patchDocx(bytes, model) {
  const entries = readZipEntries(bytes)
  const source = entries.get('word/document.xml')
  if (!source) throw new Error('docx 中没有正文')
  const prepared = applyDocumentParts(model)
  const parts = prepared.meta?.parts ?? []
  let xml = patchDocumentXml(decoder().decode(source), prepared)
  const rels = mergeDocumentRels(entries.get('word/_rels/document.xml.rels')?.toString() ?? '', parts)
  if (parts.length) xml = ensureSectionChrome(xml, rels.refs, prepared.page?.pageNumber)
  const replacements = new Map([['word/document.xml', Buffer.from(xml)]])
  if (parts.length) {
    for (const [name, content] of parts) replacements.set(name, Buffer.from(content))
    replacements.set('[Content_Types].xml', Buffer.from(mergeContentTypes(entries.get('[Content_Types].xml')?.toString() ?? '', parts)))
    replacements.set('word/_rels/document.xml.rels', Buffer.from(rels.xml))
  }
  return replaceZipEntries(bytes, replacements)
}

function blocksOutsideTables(xml, expression) {
  const withoutTables = xml.replace(/<w:tbl\b[\s\S]*?<\/w:tbl>/g, table => ' '.repeat(table.length))
  return [...withoutTables.matchAll(expression)].map(match => match[0])
}

function readParagraph(xml) {
  const text = [...xml.matchAll(/<w:t\b[^>]*>([\s\S]*?)<\/w:t>/g)].map(match => decodeXml(match[1])).join('')
  const font = attr(xml, 'w:rFonts', 'w:eastAsia') || attr(xml, 'w:rFonts', 'w:ascii') || ''
  const size = Number(attr(xml, 'w:sz', 'w:val') || 0) / 2
  const align = attr(xml, 'w:jc', 'w:val') || 'left'
  const indent = Number(attr(xml, 'w:ind', 'w:firstLine') || 0)
  const roleInfo = inferRole(text, align, size)
  return {
    role: roleInfo.role, level: roleInfo.level, text, font, size, align,
    firstLineIndent: indent ? Math.round(indent / 480) : 0,
    lineSpacing: Number(attr(xml, 'w:spacing', 'w:line') || 0) / 20 || undefined,
    xmlOriginal: xml,
    original: { text, font, size, align, firstLineIndent: indent ? Math.round(indent / 480) : 0 }
  }
}

function readTables(xml) {
  return [...xml.matchAll(/<w:tbl\b[\s\S]*?<\/w:tbl>/g)].map(match => readTable(match[0]))
}

function readTable(xml) {
  const rows = [...xml.matchAll(/<w:tr\b[\s\S]*?<\/w:tr>/g)].map(row =>
    [...row[0].matchAll(/<w:tc\b[\s\S]*?<\/w:tc>/g)].map(cell =>
      [...cell[0].matchAll(/<w:t\b[^>]*>([\s\S]*?)<\/w:t>/g)].map(text => decodeXml(text[1])).join('')
    )
  )
  return { headers: rows[0] ?? [], rows: rows.slice(1) }
}

function patchDocumentXml(xml, model) {
  const paragraphById = new Map((model.paragraphs ?? []).map(item => [item.id, item]))
  const originalById = new Map((model.meta?.originalParagraphs ?? []).map(item => [item.id, item]))
  const tables = model.tables ?? []
  let paragraphIndex = 0
  let tableIndex = 0
  let output = ''
  let offset = 0
  for (const table of xml.matchAll(/<w:tbl\b[\s\S]*?<\/w:tbl>/g)) {
    output += patchParagraphs(xml.slice(offset, table.index), paragraphById, originalById, () => paragraphIndex++)
    output += patchTable(table[0], tables[tableIndex] ?? readTable(table[0]))
    tableIndex += 1
    offset = table.index + table[0].length
  }
  output += patchParagraphs(xml.slice(offset), paragraphById, originalById, () => paragraphIndex++)
  return output
}

function patchParagraphs(xml, paragraphs, originals, nextIndex) {
  return xml.replace(/<w:p\b[\s\S]*?<\/w:p>/g, paragraphXml => {
    const id = `p${nextIndex()}`
    const paragraph = paragraphs.get(id)
    const original = originals.get(id)?.original
    return paragraph && original ? patchParagraph(paragraphXml, paragraph, original) : paragraphXml
  })
}

function patchParagraph(xml, paragraph, original) {
  let next = xml
  if (paragraph.text !== original.text && /<w:t\b/.test(next)) {
    let first = true
    next = next.replace(/(<w:t\b[^>]*>)[\s\S]*?(<\/w:t>)/g, (_match, open, close) => {
      if (!first) return `${open}${close}`
      first = false
      return `${open}${escapeXml(paragraph.text)}${close}`
    })
  }
  if (paragraph.font !== original.font || paragraph.size !== original.size) {
    next = next.replace(/<w:rPr\b[^>]*>[\s\S]*?<\/w:rPr>/g, run => patchRunProperties(run, paragraph))
  }
  if (paragraph.align !== original.align && /<w:jc\b[^>]*\/>/.test(next)) {
    next = next.replace(/<w:jc\b[^>]*\/>/, `<w:jc w:val="${escapeXml(docxAlign(paragraph.align))}"/>`)
  }
  if (paragraph.firstLineIndent !== original.firstLineIndent && /<w:ind\b[^>]*\/>/.test(next)) {
    next = next.replace(/<w:ind\b[^>]*\/>/, `<w:ind w:firstLine="${Math.round(Number(paragraph.firstLineIndent) * 480)}"/>`)
  }
  return next
}

function patchRunProperties(xml, paragraph) {
  let next = xml
  if (paragraph.font !== undefined && /<w:rFonts\b[^>]*\/>/.test(next)) {
    const value = escapeXml(paragraph.font)
    next = next.replace(/<w:rFonts\b[^>]*\/>/, `<w:rFonts w:eastAsia="${value}" w:ascii="${value}" w:hAnsi="${value}"/>`)
  }
  if (paragraph.size !== undefined) {
    const value = Math.round(Number(paragraph.size) * 2)
    next = next.replace(/<w:sz\b[^>]*\/>/, `<w:sz w:val="${value}"/>`).replace(/<w:szCs\b[^>]*\/>/, `<w:szCs w:val="${value}"/>`)
  }
  return next
}

function patchTable(xml, table) {
  const values = [table.headers ?? [], ...(table.rows ?? [])].flat()
  let index = 0
  return xml.replace(/<w:t\b([^>]*)>[\s\S]*?<\/w:t>/g, (_match, attributes) => {
    const value = values[index++]
    return value == null ? `<w:t${attributes}></w:t>` : `<w:t${attributes}>${escapeXml(value)}</w:t>`
  })
}

function writeBody(model) {
  const paragraphs = model.paragraphs ?? []
  const tables = model.tables ?? []
  const used = new Set()
  const stampXml = model.meta?.stampRel?.id ? writeStampParagraph(model.meta.stampRel.id) : ''
  const stampPage = Number(model.meta?.layout?.stamp?.page || 0)
  let stampPlaced = false
  let output = ''
  for (const item of paragraphs) {
    if (item.tableIndex != null && tables[item.tableIndex]) {
      output += writeTable(tables[item.tableIndex])
      used.add(item.tableIndex)
      continue
    }
    output += writeParagraph(item)
    // stampPage=1：挂在版头红线后，浮动到首页；其余（含 0=末页）仍放正文末
    if (stampXml && stampPage === 1 && item.role === 'red_line') {
      output += stampXml
      stampPlaced = true
    }
  }
  for (let index = 0; index < tables.length; index++) {
    if (!used.has(index)) output += writeTable(tables[index])
  }
  if (stampXml && !stampPlaced) output += stampXml
  return output
}

function writeRun(text, { font, size, bold, color } = {}) {
  const east = escapeXml(font ?? '')
  const sz = Math.round(Number(size ?? 16) * 2)
  const b = bold ? '<w:b/><w:bCs/>' : ''
  const c = color
    ? `<w:color w:val="${escapeXml(String(color).replace(/^#/, '').toUpperCase())}"/>`
    : ''
  return `<w:r><w:rPr><w:rFonts w:eastAsia="${east}" w:ascii="Times New Roman" w:hAnsi="Times New Roman"/>${b}${c}<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr><w:t xml:space="preserve">${escapeXml(text ?? '')}</w:t></w:r>`
}

function paragraphBorder(item) {
  if (item.role === 'red_line') {
    // 2.25pt 红线（sz 单位为 1/8 pt）；与预览 .tod-red-line 对齐
    return '<w:pBdr><w:bottom w:val="single" w:sz="18" w:space="1" w:color="C00000"/></w:pBdr>'
  }
  if (item.role === 'footer_line') {
    return '<w:pBdr><w:top w:val="single" w:sz="12" w:space="1" w:color="000000"/></w:pBdr>'
  }
  return ''
}

/** 默认版心宽（210-28-26mm）twips，签发人右对齐制表位。 */
const SIGNER_RIGHT_TAB_TWIPS = 8845

function writeParagraph(item) {
  const font = item.font ?? ''
  const size = item.size ?? 16
  const first = item.firstLineIndent != null && Number(item.firstLineIndent) > 0
    ? ` w:firstLine="${Math.round(Number(item.firstLineIndent) * 480)}"`
    : ''
  const left = item.leftIndent != null && Number(item.leftIndent) > 0
    ? ` w:left="${Math.round(Number(item.leftIndent) * 480)}"`
    : ''
  const indent = first || left ? `<w:ind${left}${first}/>` : ''
  const line = item.lineSpacing ?? item.line
  const spacing = line != null && Number(line) > 0
    ? `<w:spacing w:line="${Math.round(Number(line) * 20)}" w:lineRule="exact"/>`
    : (item.role === 'red_line'
      ? '<w:spacing w:before="160" w:after="360"/>'
      : (item.role === 'footer_line' ? '<w:spacing w:before="360" w:after="160"/>' : ''))
  const border = paragraphBorder(item)
  const align = docxAlign(item.align, { signer: item.signer })
  const tabs = item.signer
    ? `<w:tabs><w:tab w:val="right" w:pos="${SIGNER_RIGHT_TAB_TWIPS}"/></w:tabs>`
    : ''
  let runsXml = ''
  if (item.signer) {
    runsXml = writeRun(item.text || '', { font, size, bold: item.bold, color: item.color })
      + '<w:r><w:tab/></w:r>'
      + writeRun(`签发人：${item.signer}`, { font, size })
  } else if (Array.isArray(item.runs) && item.runs.length) {
    runsXml = item.runs.map(run => writeRun(run.text, {
      font, size, bold: run.bold || item.bold, color: item.color
    })).join('')
  } else {
    runsXml = writeRun(item.text ?? '', { font, size, bold: item.bold, color: item.color })
  }
  return `<w:p><w:pPr>${tabs}<w:jc w:val="${escapeXml(align)}"/>${indent}${spacing}${border}</w:pPr>${runsXml}</w:p>`
}

/** 模型侧常用 CSS justify；OOXML 两端对齐必须是 both，否则 Word 打不开。 */
function docxAlign(value, { signer } = {}) {
  if (signer) return 'both'
  const align = value || 'left'
  return align === 'justify' || align === 'both' ? 'both' : align
}

function writeTable(table) {
  return `<w:tbl>${[table.headers ?? [], ...(table.rows ?? [])].map(row => `<w:tr>${row.map(cell => `<w:tc><w:p><w:r><w:t>${escapeXml(cell)}</w:t></w:r></w:p></w:tc>`).join('')}</w:tr>`).join('')}</w:tbl>`
}

function partReference(name, index) {
  if (name.startsWith('word/media/')) return ''
  const id = `rId${index + 2}`
  if (name.includes('header')) return `<w:headerReference w:type="default" r:id="${id}"/>`
  if (/footer2|even/i.test(name)) return `<w:footerReference w:type="even" r:id="${id}"/>`
  if (name.includes('footer')) return `<w:footerReference w:type="default" r:id="${id}"/>`
  return ''
}

function writeSection(page, parts = []) {
  const twips = value => Math.round(Number(value || 0) * 56.7)
  const pageNumber = page.pageNumber
    ? `<w:pgNumType w:start="${Number(page.pageNumber.start || 1)}"/>`
    : ''
  const refs = parts.map(([name], index) => partReference(name, index)).join('')
  return `<w:sectPr>${refs}${pageNumber}<w:pgSz w:w="${twips(page.widthMm ?? 210)}" w:h="${twips(page.heightMm ?? 297)}"/><w:pgMar w:top="${twips(page.top)}" w:bottom="${twips(page.bottom)}" w:left="${twips(page.left)}" w:right="${twips(page.right)}" w:header="${twips(15)}" w:footer="${twips(25)}"/></w:sectPr>`
}

function readPageNumber(entries, section) {
  for (const name of footerNames(entries)) {
    const xml = decoder().decode(entries.get(name))
    if (!/PAGE/.test(xml)) continue
    const paragraph = xml.match(/<w:p\b[\s\S]*?PAGE[\s\S]*?<\/w:p>/)?.[0] ?? xml
    const align = attr(paragraph, 'w:jc', 'w:val') || 'center'
    return {
      font: attr(paragraph, 'w:rFonts', 'w:eastAsia') || attr(paragraph, 'w:rFonts', 'w:ascii') || '宋体',
      size: Number(attr(paragraph, 'w:sz', 'w:val') || 28) / 2,
      align: align === 'both' ? 'justify' : align,
      show: true,
      start: Number(attr(section, 'w:pgNumType', 'w:start') || 1)
    }
  }
  return null
}

function footerNames(entries) {
  const rels = entries.get('word/_rels/document.xml.rels')
  const xml = rels ? decoder().decode(rels) : ''
  const linked = [...xml.matchAll(/Target="([^"]*footer[^"]*)"/g)].map(match => {
    const target = match[1].replace(/^\//, '').replace(/^\.\//, '')
    return target.startsWith('word/') ? target : `word/${target}`
  }).filter(name => entries.has(name))
  if (linked.length) return linked
  return [...entries.keys()].filter(name => /^word\/footer\d+\.xml$/.test(name))
}

function mergeContentTypes(xml, parts) {
  let next = xml || '<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"></Types>'
  for (const [name] of parts) {
    if (next.includes(`/${name}`)) continue
    const type = name.includes('header') ? 'header' : 'footer'
    const override = `<Override PartName="/${name}" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.${type}+xml"/>`
    if (next.includes('</Types>')) next = next.replace('</Types>', `${override}</Types>`)
    else next = next.replace(/<Types\b([^>]*)\/>/, `<Types$1>${override}</Types>`)
  }
  return next
}

function mergeDocumentRels(xml, parts) {
  let next = xml || '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"></Relationships>'
  const ids = new Set([...next.matchAll(/Id="([^"]+)"/g)].map(match => match[1]))
  let serial = 1
  const nextId = () => {
    while (ids.has(`rId${serial}`)) serial += 1
    const id = `rId${serial}`
    ids.add(id)
    serial += 1
    return id
  }
  const refs = []
  const additions = []
  for (const [name] of parts) {
    const target = name.replace(/^word\//, '')
    const refType = name.includes('header')
      ? 'header'
      : (/footer2|even/i.test(name) ? 'footerEven' : 'footer')
    const existing = next.match(new RegExp(`Id="([^"]+)"[^>]*Target="${target}"`))?.[1]
      || next.match(new RegExp(`Target="${target}"[^>]*Id="([^"]+)"`))?.[1]
    if (existing) {
      refs.push({ type: refType, id: existing })
      continue
    }
    const id = nextId()
    const relationship = name.includes('header') ? 'header' : 'footer'
    additions.push(`<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/${relationship}" Target="${target}"/>`)
    refs.push({ type: refType, id })
  }
  if (additions.length) {
    if (next.includes('</Relationships>')) next = next.replace('</Relationships>', `${additions.join('')}</Relationships>`)
    else next = next.replace(/<Relationships\b([^>]*)\/>/, `<Relationships$1>${additions.join('')}</Relationships>`)
  }
  return { xml: next, refs }
}

function ensureSectionChrome(xml, refs, pageNumber) {
  const extra = [
    ...refs.filter(ref => {
      if (ref.type === 'footerEven') return !/w:footerReference[^>]*w:type="even"/.test(xml)
      if (ref.type === 'footer') return !/w:footerReference[^>]*w:type="default"/.test(xml) && !xml.includes('w:ftrReference')
      if (ref.type === 'header') return !xml.includes('w:headerReference') && !xml.includes('w:hdrReference')
      return !xml.includes(`${ref.type}Reference`)
    }).map(ref => {
      if (ref.type === 'footerEven') return `<w:footerReference w:type="even" r:id="${ref.id}"/>`
      if (ref.type === 'footer') return `<w:footerReference w:type="default" r:id="${ref.id}"/>`
      if (ref.type === 'header') return `<w:headerReference w:type="default" r:id="${ref.id}"/>`
      return `<w:${ref.type}Reference w:type="default" r:id="${ref.id}"/>`
    }),
    pageNumber && !xml.includes('w:pgNumType') ? `<w:pgNumType w:start="${Number(pageNumber.start || 1)}"/>` : ''
  ].join('')
  if (!extra) return xml
  if (/<w:sectPr\b[^>]*\/>/.test(xml)) return xml.replace(/<w:sectPr\b([^>]*)\/>/, `<w:sectPr$1>${extra}</w:sectPr>`)
  if (/<w:sectPr\b/.test(xml)) return xml.replace(/<w:sectPr\b([^>]*)>/, `<w:sectPr$1>${extra}`)
  return xml.replace('</w:body>', `<w:sectPr>${extra}</w:sectPr></w:body>`)
}

function headerFooter(kind, text, color) {
  const colorXml = color ? `<w:color w:val="${escapeXml(color)}"/>` : ''
  return `<?xml version="1.0" encoding="UTF-8"?><w:${kind} xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:p><w:r><w:rPr>${colorXml}</w:rPr><w:t>${escapeXml(text)}</w:t></w:r></w:p></w:${kind}>`
}

function pageNumberParagraph(config = {}) {
  const font = escapeXml(config.font || '宋体')
  const align = config.align
    || (config.position === 'right-left' ? 'right' : 'center')
  const runPr = `<w:rPr><w:rFonts w:eastAsia="${font}" w:ascii="${font}"/><w:sz w:val="28"/></w:rPr>`
  // begin/instr/separate/result/end：缺 separate 时 Word/WPS 常不显示页码
  return `<w:p><w:pPr><w:jc w:val="${align}"/></w:pPr>`
    + `<w:r>${runPr}<w:t>— </w:t></w:r>`
    + '<w:r><w:fldChar w:fldCharType="begin"/></w:r>'
    + '<w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r>'
    + '<w:r><w:fldChar w:fldCharType="separate"/></w:r>'
    + `<w:r>${runPr}<w:t>1</w:t></w:r>`
    + '<w:r><w:fldChar w:fldCharType="end"/></w:r>'
    + `<w:r>${runPr}<w:t> —</w:t></w:r></w:p>`
}

function buildFooterXml({ text, color, pageNumber }) {
  const colorXml = color ? `<w:color w:val="${escapeXml(color)}"/>` : ''
  const note = text
    ? `<w:p><w:r><w:rPr>${colorXml}</w:rPr><w:t>${escapeXml(text)}</w:t></w:r></w:p>`
    : ''
  const page = pageNumber ? pageNumberParagraph(pageNumber) : ''
  return `<?xml version="1.0" encoding="UTF-8"?><w:ftr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">${note}${page}</w:ftr>`
}

function settingsXmlEvenOdd() {
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:settings xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:evenAndOddHeaders/></w:settings>'
}

export function applyDocumentParts(model) {
  const next = structuredClone(model)
  const parts = []
  const pageNumber = next.page?.pageNumber
  const oddEven = pageNumber?.position === 'right-left'
  if (next.header?.text) parts.push(['word/header1.xml', headerFooter('hdr', next.header.text, next.header.color)])
  if (pageNumber || next.footer?.text) {
    parts.push(['word/footer1.xml', buildFooterXml({
      text: next.footer?.text,
      color: next.footer?.color,
      pageNumber: pageNumber
        ? { ...pageNumber, align: oddEven ? 'right' : 'center' }
        : null
    })])
    if (oddEven && pageNumber) {
      parts.push(['word/footer2.xml', buildFooterXml({
        pageNumber: { ...pageNumber, align: 'left' }
      })])
    }
  }
  const stamp = next.meta?.layout?.stamp
  let stampRel = null
  if (stamp?.image) {
    const media = decodeDataUrlImage(stamp.image)
    if (media) {
      const path = `word/media/stamp.${media.ext}`
      parts.push([path, media.bytes])
      stampRel = { id: `rId${parts.length + 1}`, target: path.replace(/^word\//, ''), ext: media.ext }
    }
  }
  next.meta = {
    ...(next.meta ?? {}),
    parts,
    stampRel,
    settingsXml: oddEven ? settingsXmlEvenOdd() : null
  }
  return next
}

function decodeDataUrlImage(value) {
  const text = String(value || '')
  const match = text.match(/^data:image\/(png|jpeg|jpg);base64,(.+)$/i)
  if (!match) return null
  const ext = match[1].toLowerCase() === 'jpg' ? 'jpeg' : match[1].toLowerCase()
  try {
    return { ext: ext === 'jpeg' ? 'jpeg' : 'png', bytes: Buffer.from(match[2], 'base64') }
  } catch {
    return null
  }
}

/** 页内右下角浮动印章（约 42mm），挂在正文末尾。 */
function writeStampParagraph(relId) {
  const cx = 1333500
  const cy = 1333500
  const x = 4500000
  const y = 7000000
  return `<w:p><w:r><w:drawing><wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="251658240" behindDoc="0" locked="0" layoutInCell="1" allowOverlap="1"><wp:simplePos x="0" y="0"/><wp:positionH relativeFrom="page"><wp:posOffset>${x}</wp:posOffset></wp:positionH><wp:positionV relativeFrom="page"><wp:posOffset>${y}</wp:posOffset></wp:positionV><wp:extent cx="${cx}" cy="${cy}"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:wrapNone/><wp:docPr id="1" name="印章"/><wp:cNvGraphicFramePr/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="0" name="stamp"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${escapeXml(relId)}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:anchor></w:drawing></w:r></w:p>`
}

function documentXml(body) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"><w:body>${body}</w:body></w:document>`
}

function contentTypes(parts = [], { settings } = {}) {
  const defaults = new Set()
  const overrides = []
  for (const [name] of parts) {
    if (name.startsWith('word/media/')) {
      const ext = name.split('.').pop()?.toLowerCase()
      if (ext === 'png') defaults.add('<Default Extension="png" ContentType="image/png"/>')
      if (ext === 'jpeg' || ext === 'jpg') defaults.add('<Default Extension="jpeg" ContentType="image/jpeg"/>')
      continue
    }
    const type = name.includes('header') ? 'header' : 'footer'
    overrides.push(`<Override PartName="/${name}" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.${type}+xml"/>`)
  }
  if (settings) {
    overrides.push('<Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/>')
  }
  return `<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${[...defaults].join('')}<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>${overrides.join('')}</Types>`
}

function documentRels(parts = [], { settings } = {}) {
  const settingsRel = settings
    ? '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/>'
    : ''
  const rels = parts.map(([name], index) => {
    const id = `rId${index + 2}`
    if (name.startsWith('word/media/')) {
      return `<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="${name.replace('word/', '')}"/>`
    }
    const type = name.includes('header') ? 'header' : 'footer'
    return `<Relationship Id="${id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/${type}" Target="${name.replace('word/', '')}"/>`
  }).join('')
  return `<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${settingsRel}${rels}</Relationships>`
}

function rootRels() {
  return '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'
}

function attr(xml, tag, name) {
  const tagText = xml.match(new RegExp(`<${tag}\\b[^>]*>`))?.[0] ?? ''
  return tagText.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? ''
}

function twipToMm(value) { return value ? Math.round(Number(value) / 56.7) : 0 }
function escapeXml(value) { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char]) }
function decodeXml(value) { return value.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&') }
function decoder() { return new TextDecoder('utf-8') }