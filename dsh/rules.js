import { parse as parseYaml } from 'yaml'
import { inferRole } from './roles.js'
import { checkSemantic } from './semantic.js'
import { resolveStandardRef } from './standard-refs.js'
import { TYPE_ALIASES } from './types.js'

export { applyLayoutConfig, applyTypography } from './layout-config.js'
export { modelToMarkdown } from './markdown-serialize.js'
export { parseMarkdown } from './markdown-parse.js'

const CHECK_ALIAS = {
  'page-size': ['CHK-C018', 'CHK-C042', 'CHK-C001', 'CHK-C011', 'CHK-C002', 'CHK-C003'],
  'page-margin': ['CHK-C001', 'CHK-C011', 'CHK-C002', 'CHK-C003'],
  'body-font': ['CHK-C004'],
  'body-size': ['CHK-C005'],
  'title-font': ['CHK-C007'],
  'title-align': ['CHK-C021'],
  'title-size': ['CHK-C008'],
  'heading1-font': ['CHK-C009'],
  'heading2-font': ['CHK-C010'],
  'heading1-size': ['CHK-C014'],
  'heading2-size': ['CHK-C015'],
  'heading3-font': ['CHK-C019'],
  'heading4-font': ['CHK-C041'],
  'heading4': ['CHK-C041'],
  'CHK-Q001': ['CHK-R001'],
  'CHK-R001': ['CHK-RPT001'],
  'CHK-Y001': ['CHK-RP002'],
  'CHK-L001': ['CHK-L002']
}
const MARGIN_IDS = new Set(['CHK-C001', 'CHK-C002', 'CHK-C003', 'CHK-C011'])
const PAGE_SIZE_IDS = new Set(['CHK-C018', 'CHK-C042'])

export function detectType(filename) {
  const name = String(filename ?? '')
  const found = TYPE_ALIASES.find(([word]) => name.includes(word))
  return found?.[1] ?? 'notice'
}

export function parseRules(text) {
  const rules = parseYaml(String(text ?? ''), { uniqueKeys: true })
  if (rules == null) return {}
  if (typeof rules !== 'object' || Array.isArray(rules)) throw new Error('规则文件根节点必须为对象')
  return rules
}

export function mergeRules(common, specific) {
  return {
    ...common,
    ...specific,
    common: deepMerge(common.common ?? {}, specific.common ?? {}),
    layout: deepMerge(common.layout ?? {}, specific.layout ?? {}),
    structure: specific.structure?.length ? specific.structure : (common.structure ?? []),
    check_rules: dedupeByField([...(common.check_rules ?? []), ...(specific.check_rules ?? [])]),
    fix_rules: [...(common.fix_rules ?? []), ...(specific.fix_rules ?? [])]
  }
}

function dedupeByField(rules) {
  const byField = new Map()
  const rest = []
  for (const rule of rules) {
    const field = rule?.field
    if (!field) {
      rest.push(rule)
      continue
    }
    byField.set(field, rule)
  }
  return [...byField.values(), ...rest]
}

function collapseBlankParagraphs(paragraphs) {
  const next = []
  let index = 0
  while (index < paragraphs.length) {
    if (String(paragraphs[index].text ?? '').trim()) {
      next.push(paragraphs[index])
      index += 1
      continue
    }
    let end = index
    while (end < paragraphs.length && !String(paragraphs[end].text ?? '').trim()) end += 1
    if (end - index > 1) next.push(paragraphs[index])
    index = end
  }
  return next
}

const PUNCT_MAP = { ',': '，', ':': '：', ';': '；', '?': '？', '!': '！', '(': '（', ')': '）', '[': '【', ']': '】' }

function normalizePunctuation(text) {
  let result = ''
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index]
    const mapped = PUNCT_MAP[char]
    if (!mapped) {
      result += char
      continue
    }
    if ('()[]'.includes(char)) {
      result += mapped
      continue
    }
    const prev = text[index - 1] ?? ''
    const next = text[index + 1] ?? ''
    const ascii = value => value !== '' && value.charCodeAt(0) < 128 && value.trim() !== ''
    result += ascii(prev) && ascii(next) ? char : mapped
  }
  return result
    .replace(/([\u4e00-\u9fff])\.(?=[^\d]|$)/g, '$1。')
    .replace(/([，。；：！？）】])\s{2,}/g, '$1')
    .replace(/\s+([，。；：！？])/g, '$1')
}

function normalizeHeadings(model) {
  for (const paragraph of model.paragraphs ?? []) {
    const text = String(paragraph.text ?? '').trim()
    if (!text) continue
    let next = text
    if (paragraph.role === 'heading1') {
      const match = text.match(/^(\d+)[、，](.+)/)
      const cn = match ? arabicToChinese(Number(match[1])) : ''
      if (cn) next = `${cn}、${match[2]}`
    } else if (paragraph.role === 'heading2') {
      const match = text.match(/^\(([一二三四五六七八九十]+)\)(.*)/)
      if (match) next = `（${match[1]}）${match[2]}`
    } else if (paragraph.role === 'heading3') {
      const match = text.match(/^(\d+)[．。](.+)/)
      if (match) next = `${match[1]}.${match[2]}`
    } else if (paragraph.role === 'heading4') {
      const match = text.match(/^\((\d+)\)(.*)/)
      if (match) next = `（${match[1]}）${match[2]}`
    }
    if (next !== text) paragraph.text = next
  }
}

function arabicToChinese(number) {
  if (number < 1 || number > 99) return ''
  const digits = '零一二三四五六七八九十'
  if (number <= 10) return digits[number]
  if (number < 20) return number % 10 ? `十${digits[number % 10]}` : '十'
  const tens = Math.floor(number / 10)
  const ones = number % 10
  return `${digits[tens]}十${ones ? digits[ones] : ''}`
}

function stripMarkdownMarks(text) {
  return text
    .replace(/^#{1,6}\s+/, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/<br\s*\/?>/gi, '')
}

function roleNameOf(target) {
  return {
    doc_title: 'title',
    heading_1: 'heading1',
    heading_2: 'heading2',
    heading_3: 'heading3',
    heading_4: 'heading4'
  }[target] || target
}

function deepMerge(base, extra) {
  const out = { ...base }
  for (const [key, value] of Object.entries(extra)) {
    if (value && typeof value === 'object' && !Array.isArray(value) && base[key] && typeof base[key] === 'object') {
      out[key] = { ...base[key], ...value }
    } else out[key] = value
  }
  return out
}

export function checkModel(model, rules) {
  const issues = []
  for (const rule of rules.check_rules ?? []) {
    if (rule?.id) checkRule(model, rule, issues)
  }

  const roles = new Set((model.paragraphs ?? []).map(item => item.role))
  for (const role of rules.structure ?? []) {
    if (!roles.has(role)) {
      issues.push(issue(`missing-${role}`, 'P1', '结构', `structure.${role}`, `缺少${roleName(role)}`,
        `补充${roleName(role)}`, `文种应包含${roleName(role)}`, '7.3'))
    }
  }

  issues.push(...checkSemantic(model))
  markFixable(issues, rules)
  return issues
}

function checkRule(model, rule, issues) {
  const field = String(rule.field || '')
  if (field === 'ending.check') {
    const lastBody = endingParagraph(model.paragraphs)
    const text = lastBody?.text ?? ''
    const pattern = rule.pattern
      ? new RegExp(rule.pattern)
      : /特此通知|特此报告|请批复|此复|为荷|特此通报|特此通告|特此公告/
    if (text && !pattern.test(text)) {
      issues.push(issue(rule.id, rule.severity || 'P2', rule.name || rule.id, field,
        text.slice(0, 40), rule.expected || '补充规范结语', rule.message || '结语不规范', rule.standard_ref || ''))
    }
    return
  }
  if (field === 'salutation.check') {
    const recipient = (model.paragraphs ?? []).find(item => item.role === 'recipient' && String(item.text || '').trim())
    const text = String(recipient?.text ?? '').replace(/[：:]\s*$/, '').trim()
    if (!text) return
    if (text.length < 3 || !ORG_SUFFIX_RE.test(text)) {
      issues.push(issue(rule.id, rule.severity || 'P1', rule.name || rule.id, field,
        text.slice(0, 40), rule.expected || '使用机关全称或规范化简称', rule.message || '称谓不规范', rule.standard_ref || ''))
    }
    return
  }
  if (field === 'header.recipient') {
    const text = (model.paragraphs ?? []).filter(item => item.role === 'recipient').map(item => item.text).join('、')
    const parts = text.split(/[、，,；;]/).map(item => item.replace(/[：:]\s*$/, '').trim()).filter(Boolean)
    if (parts.length > 1) {
      issues.push(issue(rule.id, rule.severity || 'P1', rule.name || rule.id, field,
        text.slice(0, 40), rule.expected || '主送一个上级机关', rule.message || '请示一般只写一个主送机关', rule.standard_ref || ''))
    }
    return
  }

  const [scope, prop] = field.split('.')
  if (!scope || !prop) return
  if (scope === 'page') {
    const page = model.page ?? {}
    const key = prop === 'width' ? 'widthMm' : prop === 'height' ? 'heightMm' : prop
    const actual = page[key]
    if (actual == null) return
    if (!sameValue(actual, rule.expected, prop)) {
      issues.push(issue(rule.id, rule.severity || 'P1', rule.name || rule.id, field,
        pageLabel(page), String(rule.expected), rule.message || '', rule.standard_ref || '', null, 'document'))
    }
    return
  }
  if (scope === 'pageNumber') {
    const pageNumber = model.page?.pageNumber
    if (!pageNumber) {
      issues.push(issue(rule.id, rule.severity || 'P1', rule.name || rule.id, field,
        '缺少页码', rule.expected || '补充页码', rule.message || '文档缺少页码', rule.standard_ref || '', null, 'page-number'))
      return
    }
    const actual = pageNumber[prop]
    if (actual == null) return
    if (!sameValue(actual, rule.expected, prop)) {
      issues.push(issue(rule.id, rule.severity || 'P1', rule.name || rule.id, field,
        String(actual), String(rule.expected), rule.message || '', rule.standard_ref || '', null, 'page-number'))
    }
    return
  }

  ;(model.paragraphs ?? []).forEach((paragraph, index) => {
    if (paragraph.role !== scope) return
    if (prop === 'bold') {
      const actual = paragraph.bold === true
      const expected = rule.expected === true || rule.expected === 'true'
      if (actual !== expected) {
        issues.push(issue(rule.id, rule.severity || 'P1', rule.name || rule.id, field,
          paragraph.text, expected ? '标题加粗' : '取消加粗', rule.message || '', rule.standard_ref || '', paragraph, `paragraph:${index}`))
      }
      return
    }
    const actual = readProp(paragraph, prop)
    if (actual == null || actual === '') return
    if (!sameValue(actual, rule.expected, prop)) {
      issues.push(issue(rule.id, rule.severity || 'P1', rule.name || rule.id, field,
        paragraph.text, `改为 ${describeExpected(prop, rule.expected)}`, rule.message || '', rule.standard_ref || '', paragraph, `paragraph:${index}`))
    }
  })
}

function readProp(paragraph, prop) {
  if (prop === 'font') return paragraph.font
  if (prop === 'size') return paragraph.size
  if (prop === 'align') return paragraph.align
  if (prop === 'line') return paragraph.line
  if (prop === 'indent') return paragraph.firstLineIndent
  if (prop === 'bold') return paragraph.bold
  return undefined
}

const ORG_SUFFIX_RE = /(委员会|人民政府|办公室|中心|集团|公司|局|厅|部|委|办|院|会|署|府|司|处|科)$/

function measure(value) {
  const number = Number(String(value ?? '').replace(/pt|mm|em/gi, '').trim())
  return Number.isFinite(number) ? number : NaN
}

function sameValue(actual, expected, prop) {
  if (prop === 'font') return sameFont(actual, expected)
  if (prop === 'line') return Math.abs(measure(actual) - measure(expected)) <= 1
  if (prop === 'bold') return Boolean(actual) === (expected === true || expected === 'true')
  if (prop === 'size' || prop === 'indent' || prop === 'top' || prop === 'bottom' || prop === 'left' || prop === 'right' || prop === 'width' || prop === 'height') {
    return Math.abs(measure(actual) - measure(expected)) <= (prop === 'size' ? 0.1 : 0.6)
  }
  return String(actual) === String(expected)
}

function sameFont(actual, expected) {
  const norm = value => String(value ?? '').replace(/_GB2312/g, '').replace(/\s/g, '').toLowerCase()
  return norm(actual) === norm(expected)
}

const SIZE_NAMES = [
  [42, '初号'],
  [36, '小初'],
  [26, '一号'],
  [24, '小一'],
  [22, '二号'],
  [18, '小二'],
  [16, '三号'],
  [15, '小三'],
  [14, '四号'],
  [12, '小四'],
  [10.5, '五号'],
  [9, '小五']
]
const ALIGN_NAMES = { justify: '两端对齐', both: '两端对齐', left: '左对齐', center: '居中', right: '右对齐' }

export function describeExpected(prop, expected) {
  if (prop === 'align') return ALIGN_NAMES[String(expected)] || String(expected)
  if (prop === 'font') return String(expected)
  if (prop === 'indent') {
    const text = formatMeasure(expected)
    return text == null ? String(expected) : `${text} 字符`
  }
  if (prop === 'size') {
    const n = measure(expected)
    const text = formatMeasure(expected)
    if (text == null) return String(expected)
    const named = SIZE_NAMES.find(([size]) => Math.abs(size - n) <= 0.1)
    return named ? `${text} 磅（${named[1]}）` : `${text} 磅`
  }
  return String(expected)
}

function formatMeasure(value) {
  const n = measure(value)
  if (!Number.isFinite(n)) return null
  return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(2)))
}

function endingParagraph(paragraphs) {
  return [...(paragraphs ?? [])].reverse().find(item => {
    if (item.role !== 'body') return false
    const text = String(item.text || '').trim()
    return text && !isTableCaption(text)
  })
}

function isTableCaption(text) {
  const value = String(text).trim().replace(/[。．.]$/, '')
  return /统计表/.test(value) || /(?:表|名单)$/.test(value)
}

function markFixable(issues, rules) {
  const cache = new Map()
  for (const item of issues) {
    const id = item.rule_id || item.id
    if (!cache.has(id)) cache.set(id, ruleIsFixable(id, rules))
    item.fixable = cache.get(id)
  }
}

function ruleIsFixable(id, rules) {
  if (!id) return false
  const allow = expandSelection([id])
  return (rules?.fix_rules ?? []).some(fix => shouldApply(fix, allow))
}

export function summarizeFix(beforeIssues, afterIssues, requestedIds) {
  const before = new Set((beforeIssues ?? []).map(issueKey))
  const after = new Set((afterIssues ?? []).map(issueKey))
  const asked = requestedIds == null
    ? [...before]
    : [...new Set(requestedIds.map(id => String(id ?? '')).filter(Boolean))]
  return {
    cleared: asked.filter(id => before.has(id) && !after.has(id)),
    unfixed: asked.filter(id => after.has(id)),
    remaining: (afterIssues ?? []).length
  }
}

function issueKey(item) {
  return String(item?.rule_id || item?.id || '')
}

export function applyFixes(model, rules, selected = null) {
  const allow = expandSelection(selected)
  const next = structuredClone(model)
  next.meta = { ...(next.meta ?? {}), type: next.type || next.meta?.type }
  const common = rules.common ?? {}
  for (const fix of rules.fix_rules ?? []) {
    if (!shouldApply(fix, allow)) continue
    applyOne(next, fix, common)
  }
  return next
}

function expandSelection(selected) {
  if (!selected) return null
  const allow = new Set()
  for (const id of selected) {
    allow.add(id)
    for (const mapped of CHECK_ALIAS[id] ?? []) allow.add(mapped)
  }
  return allow
}

function shouldApply(fix, allow) {
  if (!allow) return fix.action !== 'heading4'
  if (allow.has(fix.id)) return true
  if (fix.action === 'set_page_margins') return [...MARGIN_IDS].some(id => allow.has(id))
  if (fix.action === 'set_page_size') return [...PAGE_SIZE_IDS].some(id => allow.has(id))
  if (fix.action === 'heading4') return allow.has('CHK-C041') || allow.has('heading4')
  if (fix.action === 'page') return allow.has('page-size') || allow.has('page-margin') || [...MARGIN_IDS, ...PAGE_SIZE_IDS].some(id => allow.has(id))
  if (fix.action === 'body') return allow.has('body-font') || allow.has('body-size') || allow.has('CHK-C004') || allow.has('CHK-C005')
  if (fix.action === 'title') return allow.has('title-font') || allow.has('title-align') || allow.has('title-size')
  if (String(fix.action || '').startsWith('heading') && !fix.ref_check) return allow.has(`${fix.action}-font`) || allow.has(`${fix.action}-size`) || allow.has(fix.action)
  return Boolean(fix.ref_check) && allow.has(fix.ref_check)
}

function applyOne(model, fix, common) {
  const page = common.page ?? {}
  if (fix.action === 'set_page_size' || fix.action === 'page') {
    model.page = {
      ...(model.page ?? {}),
      widthMm: page.width_mm ?? 210,
      heightMm: page.height_mm ?? 297,
      ...(fix.action === 'page'
        ? {
          top: page.margin_top_mm,
          bottom: page.margin_bottom_mm,
          left: page.margin_left_mm,
          right: page.margin_right_mm
        }
        : {})
    }
    if (fix.action === 'page') return
  }
  if (fix.action === 'set_page_margins') {
    model.page = {
      ...(model.page ?? {}),
      top: page.margin_top_mm,
      bottom: page.margin_bottom_mm,
      left: page.margin_left_mm,
      right: page.margin_right_mm
    }
    return
  }
  if (fix.action === 'set_page_number') {
    model.page = {
      ...(model.page ?? {}),
      pageNumber: { ...(model.page?.pageNumber ?? {}), font: '宋体', size: 14, align: 'center', show: true }
    }
    return
  }
  if (fix.action === 'remove_extra_spaces') {
    for (const paragraph of model.paragraphs ?? []) paragraph.text = String(paragraph.text ?? '').replace(/ {2,}/g, ' ')
    return
  }
  if (fix.action === 'remove_extra_blank_lines') {
    model.paragraphs = collapseBlankParagraphs(model.paragraphs ?? [])
    return
  }
  if (fix.action === 'normalize_punctuation') {
    for (const paragraph of model.paragraphs ?? []) paragraph.text = normalizePunctuation(String(paragraph.text ?? ''))
    return
  }
  if (fix.action === 'normalize_headings') {
    normalizeHeadings(model)
    return
  }
  if (fix.action === 'convert_markdown' || fix.action === 'strip_markdown') {
    model.paragraphs = (model.paragraphs ?? []).flatMap(paragraph => {
      const text = stripMarkdownMarks(String(paragraph.text ?? ''))
      if (/^[-*_]{3,}$/.test(text.trim())) return []
      return [{ ...paragraph, text }]
    })
    return
  }
  const legacy = fix.action === 'title' || fix.action === 'body' || /^heading[1-4]$/.test(fix.action || '')
  const role = fix.action === 'heading4' ? 'heading4' : (legacy ? fix.action : roleNameOf(fix.target))
  const spec = common[role] ?? common.heading ?? {}
  for (const paragraph of model.paragraphs ?? []) {
    if (paragraph.role !== role) continue
    if (fix.action === 'set_font' || fix.action === 'heading4') paragraph.font = fix.value || spec.font || '仿宋_GB2312'
    if (fix.action === 'set_size') paragraph.size = Number(String(fix.value).replace(/pt$/, ''))
    if (fix.action === 'set_alignment') paragraph.align = fix.value
    if (fix.action === 'set_line_spacing') paragraph.line = Number(String(fix.value).replace(/pt$/, ''))
    if (fix.action === 'set_indent') paragraph.firstLineIndent = Number(String(fix.value).replace(/em$/, ''))
    if (fix.action === 'set_bold') paragraph.bold = fix.value === true || fix.value === 'true'
    if (legacy && fix.action !== 'heading4') {
      if (spec.font) paragraph.font = spec.font
      if (spec.size_pt) paragraph.size = spec.size_pt
      if (spec.align) paragraph.align = spec.align
      if (spec.line_pt) paragraph.line = spec.line_pt
      if (spec.first_indent_chars != null) paragraph.firstLineIndent = spec.first_indent_chars
    }
  }
}

/** 按规则注入版头/红线/版记；已有版头或版记时不重复注入。 */
export function applyFormalChrome(model, rules = {}) {
  const layout = rules.layout?.formal ?? {}
  if (layout.enabled === false) return model
  const paragraphs = [...(model.paragraphs ?? [])]
  const roles = new Set(paragraphs.map(item => item.role))
  if (!roles.has('header_org') && !roles.has('red_line')) {
    const header = []
    const org = String(layout.issuing_org ?? '××××××文件').trim()
    if (org) {
      header.push({
        role: 'header_org', text: org, font: '方正小标宋简体', size: 30, align: 'center', color: '#E00000'
      })
    }
    const number = String(layout.document_number ?? '').trim()
    if (number) {
      header.push({
        role: 'header_number', text: number, font: '仿宋_GB2312', size: 16, align: 'center'
      })
    }
    header.push({ role: 'red_line', text: '', font: '仿宋_GB2312', size: 16, align: 'center' })
    paragraphs.unshift(...header)
  }
  if (!roles.has('footer_line') && !roles.has('footer_info')) {
    const footer = [{ role: 'footer_line', text: '', font: '仿宋_GB2312', size: 14, align: 'center' }]
    const cc = String(layout.cc ?? '').trim()
    if (cc) {
      footer.push({
        role: 'cc', text: cc.startsWith('抄送') ? cc : `抄送：${cc}`, font: '仿宋_GB2312', size: 14, align: 'left'
      })
    }
    const printer = String(layout.printer ?? '').trim()
    const printDate = String(layout.print_date ?? chineseToday()).trim()
    if (printer || printDate) {
      footer.push({
        role: 'footer_info',
        text: `${printer}${printer && printDate ? '　' : ''}${printDate}印发`,
        font: '仿宋_GB2312',
        size: 14,
        align: 'right'
      })
    }
    paragraphs.push(...footer)
  }
  return {
    ...model,
    paragraphs,
    meta: { ...(model.meta ?? {}), layoutProfile: model.meta?.layoutProfile || 'formal', chrome: true }
  }
}

function chineseToday() {
  const now = new Date()
  return `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`
}

/** 按官方样式模板 sample 生成预览模型；无 sample 时回退到通用示例。 */
export function sampleModel(type, name, styleTemplate = null) {
  const sample = styleTemplate?.sample
  if (sample && (sample.title || (sample.paragraphs && sample.paragraphs.length))) {
    return {
      type,
      page: pageFromStyle(styleTemplate),
      paragraphs: paragraphsFromSample(sample, styleTemplate.styles || {}, type),
      tables: [],
      meta: {
        type,
        layoutProfile: type === 'table_sign' ? 'table_sign' : 'formal',
        templateName: styleTemplate.name || name
      }
    }
  }
  const title = name || '示例公文'
  return {
    type,
    page: standardPage(),
    paragraphs: [
      { role: 'title', text: title, font: '方正小标宋简体', size: 22, align: 'center' },
      { role: 'recipient', text: '各有关单位：', font: '仿宋_GB2312', size: 16, align: 'left' },
      { role: 'body', text: '现将有关事项通知如下。', font: '仿宋_GB2312', size: 16, align: 'justify', line: 28, firstLineIndent: 2 },
      { role: 'body', text: '特此通知。', font: '仿宋_GB2312', size: 16, align: 'justify', line: 28, firstLineIndent: 2 },
      { role: 'signature', text: '发文机关名称', font: '仿宋_GB2312', size: 16, align: 'right' },
      { role: 'date', text: '2026年11月25日', font: '仿宋_GB2312', size: 16, align: 'right' }
    ],
    tables: [],
    meta: { type, layoutProfile: 'formal' }
  }
}

function isSampleRecipient(text) {
  if (!/[:：]$/.test(text)) return false
  if (/[，,；;。！？]/.test(text)) return false
  if (text.length > 36) return false
  if (/^(时间|地点|主持人|出席|缺席|记录)/.test(text)) return false
  if (/^[一二三四五六七八九十\d]/.test(text)) return false
  return true
}

function pageFromStyle(styleTemplate) {
  const margins = styleTemplate?.page?.margins || {}
  return {
    widthMm: 210,
    heightMm: 297,
    top: parseMarginMm(margins.top, 37),
    bottom: parseMarginMm(margins.bottom, 35),
    left: parseMarginMm(margins.left, 28),
    right: parseMarginMm(margins.right, 26)
  }
}

function parsePt(value, fallback = 16) {
  if (value == null || value === '') return fallback
  const n = Number(String(value).replace(/pt/i, '').trim())
  return Number.isFinite(n) ? n : fallback
}

function parseMarginMm(value, fallback) {
  if (value == null || value === '') return fallback
  const text = String(value).trim()
  const n = Number(text.replace(/cm|mm/i, '').trim())
  if (!Number.isFinite(n)) return fallback
  return /cm/i.test(text) ? n * 10 : n
}

function styleFields(def = {}, defaults = {}) {
  const fields = {
    font: def.font_east_asia || defaults.font || '仿宋_GB2312',
    size: parsePt(def.size, defaults.size ?? 16),
    align: def.alignment || defaults.align || 'left'
  }
  if (def.bold ?? defaults.bold) fields.bold = true
  const line = def.line_spacing != null ? parsePt(def.line_spacing, defaults.line ?? 28) : defaults.line
  if (line != null) fields.line = line
  if (def.first_line_indent != null) {
    const raw = String(def.first_line_indent)
    fields.firstLineIndent = /em/i.test(raw)
      ? Number(raw.replace(/em/i, '').trim()) || defaults.firstLineIndent || 2
      : defaults.firstLineIndent
  } else if (defaults.firstLineIndent != null) {
    fields.firstLineIndent = defaults.firstLineIndent
  }
  return fields
}

function paragraphsFromSample(sample, styles, type) {
  const titleStyle = styleFields(styles.title, { font: '方正小标宋简体', size: 22, align: 'center' })
  const bodyStyle = styleFields(styles.body, {
    font: type === 'table_sign' ? '方正小标宋简体' : '仿宋_GB2312',
    size: type === 'table_sign' ? 50 : 16,
    align: type === 'table_sign' ? 'center' : 'justify',
    line: type === 'table_sign' ? undefined : 28,
    firstLineIndent: type === 'table_sign' ? undefined : 2,
    bold: type === 'table_sign'
  })
  const subtitleStyle = styleFields(styles.subtitle, { font: '黑体', size: 16, align: 'left', bold: true, line: 28 })
  const sigStyle = styleFields(styles.signature, { font: '仿宋_GB2312', size: 16, align: 'right' })

  const lines = (sample.paragraphs || []).map(item => String(item ?? ''))
  const trimmed = lines.map(item => item.trim())
  const paragraphs = []

  if (sample.title) {
    paragraphs.push({
      role: 'title',
      text: String(sample.title),
      font: titleStyle.font,
      size: titleStyle.size,
      align: titleStyle.align || 'center',
      ...(titleStyle.bold ? { bold: true } : {})
    })
  }

  if (type === 'table_sign') {
    for (const text of trimmed) {
      if (!text) continue
      paragraphs.push({
        role: 'body',
        text,
        font: bodyStyle.font,
        size: bodyStyle.size,
        align: 'center',
        bold: true
      })
    }
    return paragraphs
  }

  let dateIdx = -1
  let sigIdx = -1
  for (let i = trimmed.length - 1; i >= 0; i -= 1) {
    if (!trimmed[i]) continue
    if (dateIdx < 0 && /年.+月.+日/.test(trimmed[i])) {
      dateIdx = i
      continue
    }
    if (dateIdx >= 0 && sigIdx < 0) {
      sigIdx = i
      break
    }
    if (sigIdx < 0 && /^（单位名称）$/.test(trimmed[i])) {
      sigIdx = i
      break
    }
  }

  for (let i = 0; i < trimmed.length; i += 1) {
    const text = trimmed[i]
    if (!text) continue

    if (i === dateIdx) {
      paragraphs.push({
        role: 'date',
        text,
        font: sigStyle.font,
        size: sigStyle.size,
        align: 'right'
      })
      continue
    }
    if (i === sigIdx) {
      paragraphs.push({
        role: 'signature',
        text,
        font: sigStyle.font,
        size: sigStyle.size,
        align: 'right'
      })
      continue
    }

    const inferred = inferRole(text)
    if (String(inferred.role || '').startsWith('heading')) {
      const level = inferred.level || Number(String(inferred.role).slice(-1)) || 1
      const font = level === 1
        ? (subtitleStyle.font || '黑体')
        : level === 2
          ? '楷体_GB2312'
          : '仿宋_GB2312'
      paragraphs.push({
        role: `heading${level}`,
        headingLevel: level,
        text,
        font,
        size: 16,
        align: 'left',
        ...(level === 1 || level === 3 ? { bold: true } : {}),
        ...(subtitleStyle.line != null ? { line: subtitleStyle.line } : {})
      })
      continue
    }

    if (isSampleRecipient(text)) {
      paragraphs.push({
        role: 'recipient',
        text,
        font: bodyStyle.font,
        size: bodyStyle.size,
        align: 'left'
      })
      continue
    }

    const isMeta = /^(时间|地点|主持人|出席人员|缺席人员|记录人)[:：]/.test(text)
    paragraphs.push({
      role: 'body',
      text,
      font: bodyStyle.font,
      size: bodyStyle.size,
      align: isMeta ? 'left' : (bodyStyle.align || 'justify'),
      ...(bodyStyle.line != null ? { line: bodyStyle.line } : {}),
      ...(!isMeta && bodyStyle.firstLineIndent != null ? { firstLineIndent: bodyStyle.firstLineIndent } : {})
    })
  }

  return paragraphs
}

function standardPage() {
  return { widthMm: 210, heightMm: 297, top: 37, bottom: 35, left: 28, right: 26 }
}

function issue(id, severity, name, field, original, fix, message, standardRef = '', paragraph = null, location = '') {
  return {
    id,
    rule_id: id,
    severity,
    check_type: 'format',
    name,
    field,
    location: location || 'document',
    original: String(original ?? '').slice(0, 120),
    fix,
    suggestion: fix,
    reason: message || fix,
    message: message || fix,
    standard_ref: resolveStandardRef(id, standardRef),
    selected: true
  }
}

function pageLabel(page) {
  return `${page.widthMm || '?'}×${page.heightMm || '?'}mm`
}

function pageMarginLabel(page) {
  return `上${page.top} 下${page.bottom} 左${page.left} 右${page.right}`
}

function roleName(role) {
  return {
    title: '标题',
    recipient: '主送机关',
    body: '正文',
    signature: '署名',
    date: '成文日期',
    heading: '层次标题',
    heading1: '一级标题',
    heading2: '二级标题',
    heading3: '三级标题',
    heading4: '四级标题',
    documentNumber: '发文字号',
    attachment: '附件说明',
    issuer: '签发人',
    colophon: '版记',
    cc: '抄送',
    header_org: '发文机关标志',
    header_number: '发文字号',
    header_signer: '签发人',
    red_line: '红色分隔线',
    footer_line: '版记分隔线',
    footer_info: '印发信息'
  }[role] ?? role
}
