import {
  A4_HEIGHT_MM,
  A4_HEIGHT_PX,
  A4_WIDTH_PX,
  MM_TO_PX,
  blockHeightsFromOffsets,
  clampPageIndices,
  packPages
} from './paginate.js'
import { DEFAULT_CONFIG } from './document-config.js'
import { printA4 } from './print.js'
import { ZoomToolbar, readPreviewZoom } from './ui.js'

export function roleClass(role) {
  if (role === 'title') return 'tod-title'
  if (role === 'recipient') return 'tod-recipient'
  if (role === 'heading' || role === 'heading1') return 'tod-heading'
  if (role === 'heading2') return 'tod-heading-2'
  if (role === 'heading3') return 'tod-heading-3'
  if (role === 'heading4') return 'tod-heading-4'
  if (role === 'signature') return 'tod-signature'
  if (role === 'date') return 'tod-date'
  if (role === 'header_org') return 'tod-header-org'
  if (role === 'header_number') return 'tod-header-number'
  if (role === 'red_line') return 'tod-red-line'
  if (role === 'footer_line') return 'tod-footer-line'
  if (role === 'footer_info') return 'tod-footer-info'
  if (role === 'cc') return 'tod-cc'
  return 'tod-body'
}

const FALLBACK_ZOOM_LABELS = {
  controls: '预览缩放',
  menu: '缩放比例',
  out: '缩小',
  into: '放大',
  value: percent => `${percent}%`
}

const CHROME_ROLES = new Set([
  'header_org', 'header_number', 'header_signer', 'red_line',
  'footer_line', 'cc', 'footer_info'
])

function contentHeightPx(config) {
  const top = (config?.margins?.top ?? 3.7) * 10
  const bottom = (config?.margins?.bottom ?? 3.5) * 10
  return (A4_HEIGHT_MM - top - bottom) * MM_TO_PX
}

function pagePadding(config) {
  const m = config?.margins || DEFAULT_CONFIG.margins
  return `${m.top}cm ${m.right}cm ${m.bottom}cm ${m.left}cm`
}

function roleStyle(role, config, paragraph) {
  const style = {}
  if (role === 'title' && config?.title) {
    style.fontFamily = `"${config.title.fontFamily}", serif`
    style.fontSize = `${config.title.fontSize}pt`
    if (config.title.bold) style.fontWeight = 700
  } else if (role === 'body' && config?.body) {
    style.fontFamily = `"${config.body.fontFamily}", serif`
    style.fontSize = `${config.body.fontSize}pt`
    style.lineHeight = `${config.body.lineSpacing}pt`
    style.textIndent = `${config.body.firstLineIndent}em`
  } else if (role === 'heading1' && config?.heading1) {
    style.fontFamily = `"${config.heading1.fontFamily}", sans-serif`
    style.fontSize = `${config.heading1.fontSize}pt`
  } else if (role === 'heading2' && config?.heading2) {
    style.fontFamily = `"${config.heading2.fontFamily}", serif`
    style.fontSize = `${config.heading2.fontSize}pt`
  } else if (role === 'heading3' && config?.heading3) {
    style.fontFamily = `"${config.heading3.fontFamily}", serif`
    style.fontSize = `${config.heading3.fontSize}pt`
    const bold = config.special?.heading3Bold ?? config.heading3.bold
    style.fontWeight = bold ? 700 : 400
  }
  if (paragraph?.color) style.color = paragraph.color
  return style
}

function renderRuns(React, paragraph, firstParaBold) {
  if (Array.isArray(paragraph.runs) && paragraph.runs.length) {
    return paragraph.runs.map((run, index) =>
      React.createElement(run.bold ? 'strong' : 'span', { key: index }, run.text))
  }
  const text = paragraph.text || ''
  if (firstParaBold && paragraph.role === 'body' && text.trim()) {
    const cut = text.search(/[。！？；]/)
    if (cut >= 0) {
      return [
        React.createElement('strong', { key: 'b' }, text.slice(0, cut + 1)),
        text.slice(cut + 1)
      ]
    }
  }
  return text
}

function labels(t) {
  const read = key => (typeof t === 'function' ? t(key) : FALLBACK_TEXT[key])
  return {
    signer: read('signerLabel'),
    blank: read('previewBlank'),
    stamp: read('stampAlt'),
    slot: read('stampSlot'),
    out: read('zoomOut'),
    into: read('zoomIn'),
    fit: read('fitWidth')
  }
}

const FALLBACK_TEXT = {
  signerLabel: '签发人',
  previewBlank: '暂无预览，请先生成或检查文档。',
  stampAlt: '印章',
  stampSlot: '印章位置',
  zoomGroup: '预览缩放',
  zoomOut: '缩小',
  zoomIn: '放大',
  fitWidth: '适应宽度',
  fit: '适应',
  previewTitle: 'A4 预览',
  printPdf: '打印/导出 PDF',
  close: '关闭'
}

function readLabel(t, key) {
  if (typeof t === 'function') {
    const value = t(key)
    if (value && value !== key) return value
  }
  return FALLBACK_TEXT[key] || key
}

function blockNode(React, paragraph, tables, index, config, bodySeen, t) {
  if (!paragraph) return null
  if (paragraph.tableIndex != null && tables[paragraph.tableIndex]) {
    const table = tables[paragraph.tableIndex]
    return React.createElement('table', { key: `t-${index}`, 'data-tod-block': String(index) },
      React.createElement('thead', null, React.createElement('tr', null,
        (table.headers || []).map((cell, cellIndex) => React.createElement('th', { key: cellIndex }, cell)))),
      React.createElement('tbody', null, (table.rows || []).map((row, rowIndex) =>
        React.createElement('tr', { key: rowIndex }, row.map((cell, cellIndex) =>
          React.createElement('td', { key: cellIndex }, cell))))))
  }
  if (paragraph.role === 'header_number' && paragraph.signer) {
    return React.createElement('div', {
      key: index,
      className: 'tod-header-meta',
      'data-tod-block': String(index)
    },
      React.createElement('span', null, paragraph.text || ''),
      React.createElement('span', { className: 'tod-header-signer' },
        React.createElement('span', null, labels(t).signer),
        React.createElement('span', { className: 'tod-header-signer-name' }, paragraph.signer)))
  }
  const isFirstBody = paragraph.role === 'body' && textNonEmpty(paragraph) && !bodySeen.has('body')
  if (isFirstBody) bodySeen.add('body')
  const className = [
    roleClass(paragraph.role),
    paragraph.bold || (paragraph.role === 'heading3' && config?.special?.heading3Bold) ? 'tod-bold' : ''
  ].filter(Boolean).join(' ')
  return React.createElement('p', {
    key: index,
    className,
    'data-tod-block': String(index),
    style: roleStyle(paragraph.role, config, paragraph)
  }, renderRuns(React, paragraph, isFirstBody && config?.special?.firstParaBold))
}

function textNonEmpty(paragraph) {
  return !!(paragraph.text && String(paragraph.text).trim())
}

function pageNodes(React, paragraphs, tables, blank, indices, config, t) {
  if (blank) {
    return [React.createElement('p', { key: 'blank', className: 'tod-body' }, labels(t).blank)]
  }
  const list = indices == null
    ? paragraphs.map((_, index) => index)
    : indices.filter(index => index >= 0 && index < paragraphs.length)
  const firstBodyIndex = paragraphs.findIndex(item =>
    item && item.role === 'body' && textNonEmpty(item) && item.tableIndex == null)
  return list.map(index => {
    const seen = new Set()
    if (firstBodyIndex >= 0 && index !== firstBodyIndex) seen.add('body')
    return blockNode(React, paragraphs[index], tables, index, config, seen, t)
  }).filter(Boolean)
}

function samePages(left, right) {
  if (left === right) return true
  if (!left || !right || left.length !== right.length) return false
  for (let i = 0; i < left.length; i++) {
    if (left[i].length !== right[i].length) return false
    for (let j = 0; j < left[i].length; j++) {
      if (left[i][j] !== right[i][j]) return false
    }
  }
  return true
}

export function measureFitZoom(stage) {
  if (!stage) return 1
  const styles = window.getComputedStyle(stage)
  const padX = (parseFloat(styles.paddingLeft) || 0) + (parseFloat(styles.paddingRight) || 0)
  const avail = Math.max(120, stage.clientWidth - padX)
  return Math.max(0.25, Math.min(2, Number((avail / A4_WIDTH_PX).toFixed(2))))
}

function visibleParagraphs(paragraphs, config) {
  if (!config) return paragraphs
  return paragraphs.filter(item => {
    if (!CHROME_ROLES.has(item.role)) return true
    if (['header_org', 'header_number', 'header_signer', 'red_line'].includes(item.role)) {
      return config.header?.enabled !== false
    }
    if (['footer_line', 'cc', 'footer_info'].includes(item.role)) {
      return config.footerNote?.enabled !== false
    }
    return true
  })
}

function pageNumberNode(React, pageIndex, total, config, t) {
  if (!config?.pageNumber?.show) return null
  const number = pageIndex + 1
  const odd = number % 2 === 1
  const align = config.pageNumber.position === 'right-left'
    ? (odd ? 'right' : 'left')
    : 'center'
  const m = config.margins || DEFAULT_CONFIG.margins
  return React.createElement('div', {
    className: 'tod-page-number',
    style: {
      textAlign: align,
      fontFamily: `"${config.pageNumber.font || '宋体'}", serif`,
      left: `${m.left}cm`,
      right: `${m.right}cm`
    }
  }, `— ${number} —`)
}

function stampNode(React, pageIndex, total, config, t) {
  if (!config?.special?.stamp) return null
  const target = config.special.stampPage > 0 ? config.special.stampPage - 1 : total - 1
  if (pageIndex !== target) return null
  if (config.special.stampImage) {
    return React.createElement('img', {
      className: 'tod-stamp',
      src: config.special.stampImage,
      alt: labels(t).stamp
    })
  }
  return React.createElement('div', { className: 'tod-stamp-placeholder' }, labels(t).slot)
}

export function A4Preview({
  model, zoom, setZoom, Button, print, empty, ZoomControls, zoomLabels, fit = false, onFit, actions,
  showZoom = true, cssFit = false, config = null, t
}) {
  const React = require('react')
  const stageRef = React.useRef(null)
  const measureRef = React.useRef(null)
  const stackRef = React.useRef(null)
  const [pages, setPages] = React.useState([[]])
  const [stackHeight, setStackHeight] = React.useState(A4_HEIGHT_PX)
  const text = labels(t)
  const cfg = config || DEFAULT_CONFIG
  const paragraphs = visibleParagraphs(model?.paragraphs ?? [], cfg)
  const tables = model?.tables ?? []
  const blank = paragraphs.length === 0
  const effectiveZoom = zoom || 1
  const padding = pagePadding(cfg)

  const nudgeZoom = delta => {
    const next = Math.max(0.25, Math.min(2, Number((readPreviewZoom(stageRef.current, cssFit, effectiveZoom) + delta).toFixed(2))))
    if (onFit) onFit(false)
    setZoom(next)
  }

  React.useLayoutEffect(() => {
    if (blank) {
      setPages(prev => (prev.length === 1 && prev[0].length === 0 ? prev : [[]]))
      return
    }
    const root = measureRef.current
    if (!root) return
    const kids = Array.from(root.querySelectorAll('[data-tod-block]'))
    const heights = blockHeightsFromOffsets(
      kids.map(node => node.offsetTop),
      kids.map(node => node.getBoundingClientRect().height)
    )
    const next = packPages(heights, contentHeightPx(cfg))
    setPages(prev => (samePages(prev, next) ? prev : next))
  }, [model, blank, paragraphs, tables, cfg])

  React.useLayoutEffect(() => {
    if (cssFit) return
    const stack = stackRef.current
    if (!stack) return
    const next = stack.offsetHeight || (pages.length * (A4_HEIGHT_PX + 24))
    setStackHeight(prev => (prev === next ? prev : next))
  }, [pages, model, blank, cssFit, cfg])

  const scaledWidth = A4_WIDTH_PX * effectiveZoom
  const scaledHeight = stackHeight * effectiveZoom
  const zoomControls = !showZoom || (blank && empty) ? null : ZoomControls
    ? React.createElement(ZoomControls, {
      zoom: effectiveZoom,
      visible: true,
      labels: zoomLabels || FALLBACK_ZOOM_LABELS,
      fit: {
        label: text.fit,
        selected: !!cssFit || !!fit,
        onSelect: () => {
          if (onFit) onFit(true)
        }
      },
      onZoom: value => {
        if (onFit) onFit(false)
        setZoom(value)
      },
      onActiveChange: () => {}
    })
    : React.createElement(ZoomToolbar, {
      Button,
      t: key => readLabel(t, key),
      fit: !!cssFit,
      zoom: effectiveZoom,
      onFit: () => { if (onFit) onFit(true) },
      onNudge: nudgeZoom
    })

  const chrome = (actions || zoomControls)
    ? React.createElement('div', { 'data-tod-a4-toolbar': '' },
      actions ? React.createElement('div', { 'data-tod-a4-actions': '' }, actions) : null,
      zoomControls ? React.createElement('div', { 'data-tod-a4-zoom-wrap': '' }, zoomControls) : null)
    : null

  const visiblePages = blank
    ? [[]]
    : clampPageIndices(pages.length ? pages : [[...paragraphs.keys()]], paragraphs.length)
  const pageStyle = { padding }

  const stage = React.createElement('div', { ref: stageRef, 'data-tod-a4-stage': '' },
    React.createElement('div', {
      ref: measureRef,
      'data-tod-a4-measure': '',
      'aria-hidden': 'true',
      style: pageStyle
    }, pageNodes(React, paragraphs, tables, blank, null, cfg, t)),
    React.createElement('div', {
      'data-tod-a4-scaler': '',
      ...(cssFit ? { 'data-fit': '' } : {}),
      style: cssFit ? undefined : { width: `${scaledWidth}px`, height: `${scaledHeight}px` }
    },
      React.createElement('div', {
        ref: stackRef,
        'data-tod-a4-stack': '',
        ...(cssFit ? { 'data-fit': '' } : {}),
        style: cssFit ? undefined : {
          transform: `scale(${effectiveZoom})`,
          transformOrigin: 'top left'
        }
      }, visiblePages.map((indices, pageIndex) =>
        React.createElement('div', {
          key: pageIndex,
          'data-tod-a4-page': '',
          ...(cssFit ? { 'data-fit': '' } : {}),
          style: pageStyle
        },
          pageNodes(React, paragraphs, tables, blank, blank ? null : indices, cfg, t),
          pageNumberNode(React, pageIndex, visiblePages.length, cfg, t),
          stampNode(React, pageIndex, visiblePages.length, cfg, t))))))

  return React.createElement('div', { 'data-tod-a4-wrap': '', ...(print ? { 'data-tod-a4-print': '' } : {}) },
    blank && empty
      ? empty
      : React.createElement(React.Fragment, null, chrome, stage))
}

export function PreviewModal({ model, onClose, Button, config, t }) {
  const React = require('react')
  const { Modal } = require('@deepseek-ai/dsh-client-ui-primitives')
  const [zoom, setZoom] = React.useState(0.75)
  const [fit, setFit] = React.useState(true)
  const previewRef = React.useRef(null)
  const read = key => readLabel(t, key)
  const nudgeZoom = delta => {
    const next = Math.max(0.25, Math.min(2, Number((readPreviewZoom(previewRef.current, fit, zoom) + delta).toFixed(2))))
    setFit(false)
    setZoom(next)
  }
  return React.createElement(Modal, {
    open: true,
    title: read('previewTitle'),
    closeLabel: read('close'),
    className: 'tod-modal-wide tod-modal-preview-shell',
    onClose,
    footer: React.createElement('div', { className: 'tod-modal-actions' },
      React.createElement(ZoomToolbar, {
        Button,
        t: read,
        fit,
        zoom,
        onFit: () => setFit(true),
        onNudge: nudgeZoom
      }),
      React.createElement(Button, { type: 'button', variant: 'outline', onClick: () => printA4(previewRef.current) }, read('printPdf')),
      React.createElement(Button, { type: 'button', variant: 'primary', onClick: onClose }, read('close')))
  },
    React.createElement('div', { ref: previewRef, className: 'tod-md-preview tod-modal-preview' },
      React.createElement(A4Preview, {
        model, zoom, setZoom, Button, print: true, showZoom: false, cssFit: fit, config, t
      })))
}
