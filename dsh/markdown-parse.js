/** Markdown → 预览模型（浏览器与 Node 共用，无 Node / yaml 依赖）。 */

import { inferRole } from './roles.js'

const MD_HR_RE = /^[-*_]{3,}$/
const MD_CODE_FENCE_RE = /^`{3,}/
const MD_LINK_RE = /\[([^\]]+)\]\([^)]+\)/g
const MD_HTML_BR_RE = /<br\s*\/?>/gi

export function parseMarkdown(markdown, type = 'notice') {
  const lines = String(markdown ?? '').replace(/\r\n/g, '\n').split('\n')
  const paragraphs = []
  const tables = []
  let index = 0
  let inCode = false
  while (index < lines.length) {
    const rawLine = lines[index]
    const text = rawLine.trim()
    if (MD_CODE_FENCE_RE.test(text)) {
      inCode = !inCode
      index += 1
      continue
    }
    if (inCode) { index += 1; continue }
    if (!text || MD_HR_RE.test(text)) { index += 1; continue }
    if (text.includes('|') && index + 1 < lines.length && /^\|?\s*:?-{3,}/.test(lines[index + 1].trim())) {
      const headers = splitRow(text)
      index += 2
      const rows = []
      while (index < lines.length && lines[index].includes('|')) {
        rows.push(splitRow(lines[index++].trim()).map(cell => stripMd(cell)))
      }
      tables.push({ headers: headers.map(cell => stripMd(cell)), rows })
      paragraphs.push({
        role: 'body',
        text: `[表格 ${headers.map(cell => stripMd(cell)).join(' / ')}]`,
        font: '仿宋_GB2312',
        size: 16,
        align: 'left',
        tableIndex: tables.length - 1
      })
      continue
    }
    const heading = text.match(/^(#{1,6})\s+(.*)$/)
    if (heading) {
      const level = heading[1].length
      const inline = takeInline(heading[2])
      if (level === 1) {
        paragraphs.push({
          role: 'title', text: inline.text, font: '方正小标宋简体', size: 22, align: 'center',
          runs: inline.runs
        })
        paragraphs.push({
          role: 'body', text: '', font: '仿宋_GB2312', size: 16, align: 'justify', line: 28.95
        })
      } else {
        const headingLevel = Math.min(level - 1, 4)
        const font = headingLevel === 1 ? '黑体' : headingLevel === 2 ? '楷体_GB2312' : '仿宋_GB2312'
        paragraphs.push({
          role: `heading${headingLevel}`,
          headingLevel,
          text: inline.text,
          font,
          size: 16,
          align: 'left',
          runs: inline.runs,
          ...(headingLevel === 3 ? { bold: true } : {})
        })
      }
      index += 1
      continue
    }
    const list = text.match(/^[-*+]\s+(.*)$/)
    if (list) {
      const inline = takeInline(list[1])
      paragraphs.push({
        role: 'body',
        text: inline.text,
        font: '仿宋_GB2312',
        size: 16,
        align: 'justify',
        line: 28.95,
        firstLineIndent: 2,
        leftIndent: 2,
        runs: inline.runs,
        ...(inline.bold ? { bold: true } : {})
      })
      index += 1
      continue
    }
    const inline = takeInline(text)
    const para = roleFromText(inline.text, 'left', inline.bold)
    para.runs = inline.runs
    paragraphs.push(para)
    index += 1
  }
  splitInlineTitles(paragraphs)
  promoteTrailingSignatures(paragraphs)
  return { type, page: standardPage(), paragraphs, tables, meta: { type, layoutProfile: 'formal' } }
}

/** 日期前的短行提升为署名，避免全文 align=null 误伤短正文。 */
function promoteTrailingSignatures(paragraphs) {
  for (let i = 0; i < paragraphs.length; i++) {
    if (paragraphs[i].role !== 'date') continue
    const prev = paragraphs[i - 1]
    if (!prev || prev.role !== 'body' || prev.tableIndex != null) continue
    const text = String(prev.text ?? '').trim()
    if (!text || text.length > 40 || /[。！？]$/.test(text)) continue
    paragraphs[i - 1] = { role: 'signature', text, font: '仿宋_GB2312', size: 16, align: 'right' }
  }
}

function splitInlineTitles(paragraphs) {
  for (let i = 0; i < paragraphs.length; i++) {
    const para = paragraphs[i]
    if (para.role !== 'title') continue
    const match = String(para.text || '').match(/^(.{2,60}[。；])\s*(.{4,})$/)
    if (!match) continue
    para.text = match[1].replace(/[。；]$/, '')
    para.runs = [{ text: para.text, bold: false }]
    paragraphs.splice(i + 1, 0, {
      role: 'body',
      text: match[2],
      font: '仿宋_GB2312',
      size: 16,
      align: 'justify',
      line: 28.95,
      firstLineIndent: 2,
      runs: [{ text: match[2], bold: false }]
    })
    break
  }
}

function takeInline(text) {
  let raw = String(text ?? '').replace(MD_HTML_BR_RE, '').replace(MD_LINK_RE, '$1')
  const runs = []
  const pattern = /(\*\*[^*]+\*\*|__[^_]+__)/g
  let last = 0
  let match
  let anyBold = false
  while ((match = pattern.exec(raw))) {
    if (match.index > last) {
      const chunk = stripMd(raw.slice(last, match.index))
      if (chunk) runs.push({ text: chunk, bold: false })
    }
    const inner = stripMd(match[0].replace(/^\*\*|\*\*$/g, '').replace(/^__|__$/g, ''))
    if (inner) {
      runs.push({ text: inner, bold: true })
      anyBold = true
    }
    last = match.index + match[0].length
  }
  if (last < raw.length) {
    const chunk = stripMd(raw.slice(last))
    if (chunk) runs.push({ text: chunk, bold: false })
  }
  const plain = stripMd(raw)
  if (!runs.length && plain) runs.push({ text: plain, bold: false })
  return { text: plain, bold: anyBold && runs.length === 1, runs }
}

function splitRow(line) {
  return line.replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => stripMd(cell.trim()))
}

function stripMd(text) {
  return String(text).replace(/\*\*(.*?)\*\*/g, '$1').replace(/\*(.*?)\*/g, '$1').replace(/`([^`]+)`/g, '$1')
}

function roleFromText(text, align = 'left', bold = false) {
  const value = String(text ?? '').trim()
  const role = inferRole(value, align).role
  const heading = /^heading([1-4])$/.exec(role)
  if (heading) {
    const level = Number(heading[1])
    const font = level === 1 ? '黑体' : level === 2 ? '楷体_GB2312' : '仿宋_GB2312'
    return {
      role, headingLevel: level, text: value, font, size: 16, align: 'left',
      ...(level === 3 || bold ? { bold: true } : {})
    }
  }
  const styled = {
    title: { font: '方正小标宋简体', size: 22, align: 'center' },
    issuer: { font: '楷体_GB2312', size: 16, align: 'right' },
    date: { font: '仿宋_GB2312', size: 16, align: 'right' },
    signature: { font: '仿宋_GB2312', size: 16, align: 'right' }
  }[role]
  if (styled) return { role, text: value, ...styled, ...(bold ? { bold: true } : {}) }
  if (role === 'body') {
    return {
      role, text: value, font: '仿宋_GB2312', size: 16, align: 'justify', line: 28, firstLineIndent: 2,
      ...(bold ? { bold: true } : {})
    }
  }
  return { role, text: value, font: '仿宋_GB2312', size: 16, align: 'left', ...(bold ? { bold: true } : {}) }
}

function standardPage() {
  return { widthMm: 210, heightMm: 297, top: 37, bottom: 35, left: 28, right: 26 }
}
