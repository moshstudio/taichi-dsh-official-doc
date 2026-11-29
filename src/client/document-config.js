/** 公文排版配置（对齐官方 DocumentConfig 字段形状） */

export { applyLayoutConfig, applyTypography } from '../../dsh/layout-config.js'

export const STORAGE_KEY = 'taichi-official-doc:document-config'

export const CN_FONT_OPTIONS = [
  '方正小标宋简体', '黑体', '楷体_GB2312', '仿宋_GB2312', '仿宋', '宋体', '华文中宋'
]

export const FONT_SIZE_OPTIONS = [
  { value: 22, label: '二号 22pt' },
  { value: 16, label: '三号 16pt' },
  { value: 14, label: '四号 14pt' },
  { value: 12, label: '小四 12pt' }
]

export const DEFAULT_CONFIG = {
  margins: { top: 3.7, bottom: 3.5, left: 2.8, right: 2.6 },
  title: { fontFamily: '方正小标宋简体', fontSize: 22, bold: false, align: 'center' },
  heading1: { fontFamily: '黑体', fontSize: 16, bold: false, indent: 2 },
  heading2: { fontFamily: '楷体_GB2312', fontSize: 16, bold: false, indent: 0 },
  heading3: { fontFamily: '仿宋_GB2312', fontSize: 16, bold: true, indent: 0 },
  body: {
    fontFamily: '仿宋_GB2312',
    fontSize: 16,
    lineSpacing: 28.95,
    firstLineIndent: 2,
    align: 'justify'
  },
  header: { enabled: true, orgName: '××××××文件', docNumber: '×××发〔2026〕×号', signer: '' },
  footerNote: { enabled: true, cc: '', printer: '办公室', printDate: '' },
  pageNumber: { show: true, format: 'dash', position: 'center', font: '宋体' },
  special: { firstParaBold: false, heading3Bold: true, stamp: false, stampImage: '', stampPage: 0 }
}

export function deepMerge(base, overlay) {
  const result = { ...base }
  for (const [key, value] of Object.entries(overlay || {})) {
    if (value && typeof value === 'object' && !Array.isArray(value) && base[key] && typeof base[key] === 'object') {
      result[key] = deepMerge(base[key], value)
    } else if (value !== undefined) {
      result[key] = value
    }
  }
  return result
}

export function loadConfig() {
  try {
    const raw = globalThis.localStorage?.getItem(STORAGE_KEY)
    if (raw) return deepMerge(DEFAULT_CONFIG, JSON.parse(raw))
  } catch { /* ignore */ }
  return structuredClone(DEFAULT_CONFIG)
}

export function saveConfig(config) {
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(config))
  } catch { /* ignore quota */ }
}

/** 从预览模型段落回填版头/版记文案（不覆盖用户已改的其它偏好时可只同步文案）。 */
export function syncChromeFields(config, model) {
  const paragraphs = model?.paragraphs ?? []
  const find = role => paragraphs.find(item => item.role === role)?.text || ''
  const org = find('header_org')
  const number = find('header_number')
  const signer = paragraphs.find(item => item.role === 'header_number')?.signer
    || find('header_signer') || find('issuer')
  const cc = find('cc').replace(/^抄送[：:]/, '')
  const footer = find('footer_info')
  let printer = config.footerNote.printer
  let printDate = config.footerNote.printDate
  const printed = footer.match(/^(.*?)(\d{4}年\d{1,2}月\d{1,2}日)印发$/)
  if (printed) {
    printer = printed[1].replace(/　+$/, '') || printer
    printDate = printed[2] || printDate
  }
  return deepMerge(config, {
    header: {
      enabled: !!(org || number || paragraphs.some(item => item.role === 'red_line')),
      orgName: org || config.header.orgName,
      docNumber: number || config.header.docNumber,
      signer: signer || config.header.signer
    },
    footerNote: {
      enabled: !!(cc || footer || paragraphs.some(item => item.role === 'footer_line')),
      cc: cc || config.footerNote.cc,
      printer,
      printDate
    },
    margins: model?.page
      ? {
        top: (model.page.top || 37) / 10,
        bottom: (model.page.bottom || 35) / 10,
        left: (model.page.left || 28) / 10,
        right: (model.page.right || 26) / 10
      }
      : config.margins
  })
}

export function useDocumentConfig() {
  const React = require('react')
  const [config, setConfig] = React.useState(() => loadConfig())

  React.useEffect(() => {
    saveConfig(config)
  }, [config])

  const patch = React.useCallback(partial => {
    setConfig(prev => deepMerge(prev, partial))
  }, [])

  const reset = React.useCallback(() => {
    setConfig(structuredClone(DEFAULT_CONFIG))
  }, [])

  const replace = React.useCallback(next => {
    setConfig(deepMerge(DEFAULT_CONFIG, next || {}))
  }, [])

  return { config, patch, reset, replace }
}

export function cmToMm(value) {
  return Math.round(Number(value || 0) * 10)
}
