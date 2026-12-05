import { download, request } from './api.js'
import { AiModelSelect } from './ai-model.js'
import { runAi } from './session.js'
import { aiAnalyzePrompt, concisePrompt, deaiPrompt, formalPrompt, polishPrompt } from './prompts.js'
import { A4Preview } from './preview.js'
import { printA4 } from './print.js'
import {
  CN_FONT_OPTIONS, FONT_SIZE_OPTIONS, applyLayoutConfig, syncChromeFields, useDocumentConfig
} from './document-config.js'
import { modelToMarkdown } from '../../dsh/markdown-serialize.js'
import { parseMarkdown } from '../../dsh/markdown-parse.js'
import { canMoveParagraph, isOrderAnchor, moveParagraph } from './arrange-order.js'
import {
  DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors
} from '@dnd-kit/core'
import { restrictToParentElement, restrictToVerticalAxis } from '@dnd-kit/modifiers'
import {
  SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy
} from '@dnd-kit/sortable'
import { CSS as DndCss } from '@dnd-kit/utilities'
import {
  BoldGlyph, DropdownSelect, EmptyState, Field, Filters, HistoryGlyph, IconToolButton, OverflowMenu, PageShell, PrintGlyph, UnboldGlyph, ZoomToolbar, fill, primitives, readPreviewZoom
} from './ui.js'

const ACTION_ICON = {
  process: 'M7 3h7l5 5v13H7zM14 3v5h5M9 13h6M9 17h6',
  templates: 'M7 4h8l4 4v12H7zM15 4v4h4M9 12h6M9 16h4',
  review: 'M8 4h8v3a4 4 0 0 1-8 0zM6 20l2.2-6h7.6L18 20M9 20h6'
}

const STATUS_KEY = {
  uploaded: 'statusUploaded',
  checked: 'statusChecked',
  optimized: 'statusOptimized',
  failed: 'statusFailed'
}

const AI_EMPTY = '模型没有返回可用内容'

function lineIcon(React, d) {
  return React.createElement('svg', {
    viewBox: '0 0 24 24', width: 16, height: 16, fill: 'none', stroke: 'currentColor',
    strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true
  }, React.createElement('path', { d }))
}

function statusText(t, status) {
  return t(STATUS_KEY[status] || 'statusChecked')
}

function roleLabel(t, role) {
  const key = `role_${role || 'paragraph'}`
  const text = t(key)
  return text && text !== key ? text : t('role_paragraph')
}

function aiErrorText(t, error) {
  const message = error?.message || ''
  if (message === AI_EMPTY) return t('aiEmptyResult')
  return message || t('aiFailed')
}

export function Workspace({ history, stats, controller, t, Button }) {
  const React = require('react')
  const cards = [
    ['statDocs', stats?.documents ?? 0],
    ['statChecks', stats?.checks ?? 0],
    ['statIssues', stats?.issues ?? 0],
    ['statOptimized', stats?.optimized ?? 0]
  ]
  const actions = [
    ['process', true, 'actionUpload', 'actionUploadHint'],
    ['templates', false, 'actionTemplates', 'actionTemplatesHint'],
    ['review', false, 'actionReview', 'actionReviewHint']
  ]
  return React.createElement(PageShell, {
    title: t('workspaceTitle')
  },
    React.createElement('section', { className: 'tod-section' },
      React.createElement('h2', null, t('overview')),
      React.createElement('div', { className: 'tod-stats-grid' }, cards.map(([key, value]) =>
        React.createElement('div', { key, className: 'tod-stat' },
          React.createElement('span', null, t(key)),
          React.createElement('strong', null, value))))),
    React.createElement('section', { className: 'tod-section' },
      React.createElement('h2', null, t('quickActions')),
      React.createElement('div', { className: 'tod-actions-grid' }, actions.map(([id, primary, title, hint]) =>
        React.createElement(Button, {
          key: id,
          type: 'button',
          variant: 'ghost',
          className: 'tod-action-card',
          'data-primary': primary ? 'true' : 'false',
          onClick: () => controller.choose(id)
        },
          lineIcon(React, ACTION_ICON[id]),
          React.createElement('span', { className: 'tod-action-copy' },
            React.createElement('strong', null, t(title)),
            React.createElement('span', null, t(hint))))))),
    React.createElement('section', { className: 'tod-section' },
      React.createElement('div', { className: 'tod-section-head' },
        React.createElement('h2', null, t('recentDocs')),
        React.createElement(Button, {
          type: 'button',
          variant: 'ghost',
          size: 'sm',
          onClick: () => controller.choose('review')
        }, t('viewAll'))),
      history.length === 0
        ? React.createElement(EmptyState, {
          title: t('emptyDocs'),
          action: React.createElement(Button, {
            type: 'button',
            variant: 'primary',
            size: 'sm',
            onClick: () => controller.choose('process')
          }, t('goUpload'))
        })
        : React.createElement('div', { className: 'tod-doc-list' },
          history.slice(0, 6).map(item => {
            const count = item.issueCount ?? item.issues ?? 0
            const meta = item.type
              ? fill(t('issueMeta'), { type: item.type, n: count })
              : fill(t('issueMetaBare'), { n: count })
            return React.createElement('button', {
              key: item.id,
              type: 'button',
              className: 'tod-doc-row',
              onClick: () => controller.choose('review', item.id)
            },
              React.createElement('span', { className: 'tod-doc-name' }, item.name || t('unnamed')),
              React.createElement('span', { className: 'tod-badge' }, statusText(t, item.status)),
              React.createElement('span', { className: 'tod-doc-meta' }, meta))
          }))))
}

const UPLOAD_ICON = 'M12 16V4M12 4l-4 4M12 4l4 4M4 20h16'
const FILE_ICON = 'M7 3h7l5 5v13H7zM14 3v5h5'
const ARROW_ICON = 'M5 12h12M13 6l6 6-6 6'
const EYE_ICON = 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6'
const FALLBACK_TYPES = [{ id: 'notice', name: '通知' }]

function successMark(React) {
  return React.createElement('span', { className: 'tod-done-mark', 'aria-hidden': true },
    React.createElement('svg', {
      viewBox: '0 0 24 24', width: 22, height: 22, fill: 'none',
      stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round'
    }, React.createElement('path', { d: 'M5.5 12.5l4 4 9-9' })))
}

function formatFileSize(size) {
  if (size < 1024) return `${size} B`
  return `${(size / 1024).toFixed(size < 10240 ? 2 : 0)} KB`
}

function TypeCombobox({
  types = [],
  value,
  onChange,
  disabled = false,
  t,
  label,
  placeholder
}) {
  const React = require('react')
  const {
    Button, Menu, MenuItemButton, Input, IconChevronDownOutlineRegular
  } = primitives()
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState('')
  const typeLabel = label || t('docType')
  const typePlaceholder = placeholder || t('typeSearch')
  const options = types.length ? types : FALLBACK_TYPES
  const current = options.find(item => item.id === value) || options[0]
  const needle = query.trim().toLowerCase()
  const filtered = needle
    ? options.filter(item =>
      item.name.toLowerCase().includes(needle) || String(item.id).toLowerCase().includes(needle))
    : options

  const close = () => {
    setOpen(false)
    setQuery('')
  }

  return React.createElement(Field, { label: typeLabel },
    React.createElement('div', { className: 'tod-combobox' },
      React.createElement(Menu, {
        open: open && !disabled,
        onClose: close,
        selectedId: current?.id,
        items: [],
        autoFocus: false,
        align: 'start',
        side: 'bottom',
        portal: true,
        minWidthFromAnchor: true,
        dense: true,
        className: 'tod-combobox-menu',
        anchor: React.createElement(Button, {
          type: 'button',
          variant: 'outline',
          className: 'tod-type-trigger',
          disabled,
          'aria-label': typeLabel,
          'aria-expanded': open ? 'true' : 'false',
          'aria-haspopup': 'menu',
          'data-open': open ? '' : undefined,
          onClick: () => { if (!disabled) setOpen(prev => !prev) },
          onKeyDown: event => {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault()
              if (!disabled) setOpen(true)
            }
          }
        },
          React.createElement('span', { className: 'tod-type-value' }, current?.name || typePlaceholder),
          React.createElement(IconChevronDownOutlineRegular, { size: 12 })),
        children: React.createElement(React.Fragment, null,
          React.createElement(Input, {
            value: query,
            placeholder: typePlaceholder,
            'aria-label': typePlaceholder,
            spellCheck: false,
            autoComplete: 'off',
            onChange: event => setQuery(event.target.value),
            onMouseDown: event => event.stopPropagation()
          }),
          filtered.length === 0
            ? React.createElement('span', { className: 'tod-type-empty', role: 'status' }, t('typeEmpty'))
            : filtered.map(item => React.createElement(MenuItemButton, {
              key: item.id,
              current: item.id === current?.id,
              onSelect: () => { onChange(item.id); close() }
            }, item.name)))
      })))
}

export function ProcessView({ types = [], run, notify, setResult, setPreviewModel, setShowPreview, controller, Button, t }) {
  const React = require('react')
  const [file, setFile] = React.useState(null)
  const [type, setType] = React.useState('notice')
  const [phase, setPhase] = React.useState('')
  const [jobId, setJobId] = React.useState(null)
  const [dragging, setDragging] = React.useState(false)
  const inputRef = React.useRef(null)
  const pickingRef = React.useRef(false)
  const busy = phase === 'upload' || phase === 'check'
  const done = phase === 'done'

  const openPicker = () => {
    if (pickingRef.current || !inputRef.current) return
    pickingRef.current = true
    try { inputRef.current.click() } finally { pickingRef.current = false }
  }

  const onFile = next => {
    if (!next) return
    if (/\.(doc|wps)$/i.test(next.name)) {
      setFile(null)
      setJobId(null)
      setPhase('')
      notify?.error?.(t('saveAsDocx'))
      return
    }
    setFile(next)
    setJobId(null)
    setPhase('')
  }

  const resetFile = () => {
    setFile(null)
    setJobId(null)
    setPhase('')
    if (inputRef.current) inputRef.current.value = ''
    openPicker()
  }

  const startCheck = () => {
    if (!file || busy) return
    setPhase('upload')
    file.arrayBuffer().then(buffer => {
      setPhase('check')
      return run(() => request('POST', '/api/plugin/taichi_official_doc/check', {
        filename: file.name,
        type,
        bytes: Array.from(new Uint8Array(buffer))
      }))
    }).then(payload => {
      setResult(payload)
      setPreviewModel(payload.model)
      setJobId(payload?.id || null)
      setPhase('done')
      notify?.success?.(t('checkDone'))
    }).catch(() => setPhase(''))
  }

  const fileInput = React.createElement('input', {
    ref: inputRef,
    className: 'tod-file-input',
    type: 'file',
    accept: '.docx,.doc,.wps',
    'aria-label': t('chooseFile'),
    onClick: event => event.stopPropagation(),
    onChange: event => onFile(event.target.files?.[0])
  })

  const uploadSection = file
    ? React.createElement('div', { className: 'tod-card tod-file-row' },
      lineIcon(React, FILE_ICON),
      React.createElement('div', { className: 'tod-file-copy' },
        React.createElement('strong', null, file.name),
        React.createElement('span', null, formatFileSize(file.size))),
      React.createElement(Button, {
        type: 'button',
        variant: 'ghost',
        size: 'sm',
        disabled: busy,
        onClick: resetFile
      }, t('reselect')),
      fileInput)
    : React.createElement('div', {
      className: 'tod-drop',
      role: 'button',
      tabIndex: 0,
      'data-active': dragging ? 'true' : 'false',
      'aria-label': t('dropAria'),
      onClick: event => {
        if (event.target === inputRef.current || pickingRef.current) return
        openPicker()
      },
      onKeyDown: event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          openPicker()
        }
      },
      onDragOver: event => { event.preventDefault(); setDragging(true) },
      onDragLeave: () => setDragging(false),
      onDrop: event => {
        event.preventDefault()
        setDragging(false)
        onFile(event.dataTransfer.files?.[0])
      }
    },
      lineIcon(React, UPLOAD_ICON),
      React.createElement('p', { className: 'tod-drop-title' }, t('dropTitle')),
      React.createElement('p', { className: 'tod-drop-hint' }, t('dropHint')),
      React.createElement('p', { className: 'tod-drop-meta' }, t('dropMeta')),
      fileInput)

  const checkLabel = phase === 'upload' ? t('uploading') : phase === 'check' ? t('checking') : t('startCheck')

  return React.createElement(PageShell, {
    title: t('processTitle')
  },
    React.createElement('section', { className: 'tod-section' },
      React.createElement('h2', null, t('uploadDoc')),
      uploadSection),
    React.createElement('section', { className: 'tod-section' },
      React.createElement('div', { className: 'tod-card' },
        React.createElement(TypeCombobox, {
          types, value: type, onChange: setType, disabled: busy || done, t
        }))),
    done
      ? React.createElement('section', {
        className: 'tod-card tod-done-card',
        role: 'status',
        'aria-live': 'polite'
      },
        React.createElement('div', { className: 'tod-done-head' },
          successMark(React),
          React.createElement('div', { className: 'tod-done-copy' },
            React.createElement('strong', null, t('checkDone')),
            React.createElement('span', null, file?.name || t('unnamed')))),
        React.createElement('div', { className: 'tod-done-actions' },
          React.createElement(Button, {
            type: 'button',
            variant: 'primary',
            onClick: () => controller.choose('review', jobId || undefined)
          }, lineIcon(React, ARROW_ICON), t('viewResult')),
          React.createElement(Button, {
            type: 'button',
            variant: 'outline',
            onClick: () => setShowPreview(true)
          }, lineIcon(React, EYE_ICON), t('previewA4'))))
      : React.createElement('div', { className: 'tod-actions' },
        React.createElement(Button, {
          type: 'button',
          variant: 'primary',
          disabled: !file || busy,
          onClick: startCheck
        }, checkLabel)))
}

export function groupIssues(issues) {
  const map = new Map()
  for (const issue of issues) {
    const key = issue.rule_id || issue.id || issue.name
    if (!map.has(key)) {
      map.set(key, {
        key,
        severity: issue.severity,
        name: issue.name,
        check_type: issue.check_type || 'format',
        rule_id: issue.rule_id || issue.id,
        fix: issue.fix || issue.suggestion || '',
        reason: issue.reason || issue.message || '',
        standard_ref: issue.standard_ref || '',
        fixable: issue.fixable !== false,
        items: []
      })
    }
    map.get(key).items.push(issue)
  }
  return [...map.values()]
}

export function applicableAiIndexes(issues) {
  const indexes = []
  ;(issues ?? []).forEach((item, index) => {
    if (item?.original && item?.suggestion) indexes.push(index)
  })
  return indexes
}

export function applyAiSelection(result, payload, aiIssues, selected) {
  const chosen = new Set(selected)
  const nextResult = payload && (payload.issues || payload.model)
    ? {
      ...result,
      id: payload.id || result?.id,
      issues: payload.issues ?? result?.issues,
      model: payload.model ?? result?.model
    }
    : result
  return {
    result: nextResult,
    aiIssues: aiIssues.filter((_, index) => !chosen.has(index)),
    aiSelected: []
  }
}

export function Review({
  result, setResult, setPreviewModel, setShowPreview, run, busy, notify, Button, controller, t,
  aiGroups = [], aiSelection = null, setAiSelection, aiModelsLoading = false
}) {
  const React = require('react')
  const [filter, setFilter] = React.useState('all')
  const [selected, setSelected] = React.useState(() => new Set())
  const [expanded, setExpanded] = React.useState(() => new Set())
  const [darkHits, setDarkHits] = React.useState(null)
  const [analysis, setAnalysis] = React.useState('')
  const [aiSummary, setAiSummary] = React.useState('')
  const [aiIssues, setAiIssues] = React.useState([])
  const [aiSelected, setAiSelected] = React.useState(() => new Set())
  const [aiBusy, setAiBusy] = React.useState(false)
  const [aiError, setAiError] = React.useState('')
  const [fixedFile, setFixedFile] = React.useState(null)

  React.useEffect(() => {
    setSelected(new Set())
    setExpanded(new Set())
    setAnalysis('')
    setAiSummary('')
    setAiIssues([])
    setAiSelected(new Set())
    setAiBusy(false)
    setAiError('')
    setFixedFile(null)
    setDarkHits(null)
  }, [result?.id])

  if (!result?.id) {
    return React.createElement(PageShell, {
      title: t('reviewTitle')
    }, React.createElement(EmptyState, { title: t('reviewEmpty') }))
  }

  const all = result?.issues ?? []
  const counts = {
    all: all.length,
    P0: all.filter(item => item.severity === 'P0').length,
    P1: all.filter(item => item.severity === 'P1').length,
    P2: all.filter(item => item.severity === 'P2').length
  }
  const issues = all.filter(item => filter === 'all' || item.severity === filter)
  const groups = groupIssues(issues)
  const fixableIds = groups.filter(group => group.fixable !== false).map(group => group.key)
  const fixableRuleIds = [...new Set(all.filter(item => item.fixable !== false).map(item => item.rule_id || item.id))]
  const allVisibleSelected = fixableIds.length > 0 && fixableIds.every(id => selected.has(id))
  const applicableAi = applicableAiIndexes(aiIssues)
  const allAiSelected = applicableAi.length > 0 && applicableAi.every(index => aiSelected.has(index))

  const toggle = id => {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const applyIds = ids => run(() => request('POST', '/api/plugin/taichi_official_doc/fix', {
    id: result.id, issues: ids
  }).then(file => {
    setFixedFile(file)
    setPreviewModel(file.model)
    setSelected(new Set())
    const report = file.report || {}
    const unfixed = report.unfixed?.length ?? 0
    notify?.success?.(fill(t(unfixed ? 'fixResultUnfixed' : 'fixResult'), {
      cleared: report.cleared?.length ?? 0,
      remaining: report.remaining ?? file.issues?.length ?? 0,
      unfixed
    }))
    return file
  }))

  const filters = [
    { value: 'all', label: fill(t('filterAll'), { n: counts.all }) },
    { value: 'P0', label: fill(t('filterP0'), { n: counts.P0 }) },
    { value: 'P1', label: fill(t('filterP1'), { n: counts.P1 }) },
    { value: 'P2', label: fill(t('filterP2'), { n: counts.P2 }) }
  ]

  return React.createElement(PageShell, {
    title: t('reviewTitle'),
    fill: true,
    actions: React.createElement(React.Fragment, null,
      React.createElement(Button, {
        type: 'button', variant: 'primary', disabled: selected.size === 0 || busy,
        onClick: () => applyIds([...selected])
      }, busy ? t('processing') : selected.size ? fill(t('applySelectedCount'), { n: selected.size }) : t('applySelected')),
      React.createElement(Button, {
        type: 'button', variant: 'outline', disabled: fixableRuleIds.length === 0 || busy,
        onClick: () => applyIds(fixableRuleIds)
      }, busy ? t('processing') : t('fixAll')),
      React.createElement(Button, {
        type: 'button', variant: 'outline', disabled: !fixedFile,
        onClick: () => {
          if (!fixedFile) return
          download(fixedFile)
          notify?.success?.(t('downloadedOk'))
        }
      }, t('downloadFixed')),
      React.createElement(OverflowMenu, {
        label: t('more'),
        items: [
          { id: 'print', label: t('printPdf'), onSelect: () => printA4() },
          { id: 'preview', label: t('previewA4'), onSelect: () => setShowPreview(true) },
          { id: 'layout', label: t('liveLayout'), onSelect: () => controller?.choose?.('arrange') },
          {
            id: 'dark',
            label: t('darkScan'),
            disabled: busy,
            onSelect: () => run(() => request('POST', '/api/plugin/taichi_official_doc/dark-bid', { id: result.id })
              .then(payload => { setDarkHits(payload.hits || []); return payload }), { success: t('darkScanOk') })
          }
        ]
      })),
    toolbar: React.createElement(React.Fragment, null,
      React.createElement(Filters, {
        id: 'tod-review-filter',
        label: t('filterLabel'),
        value: filter,
        options: filters,
        onChange: setFilter
      }),
      React.createElement(Button, {
        type: 'button', variant: 'ghost', size: 'sm',
        disabled: fixableIds.length === 0,
        onClick: () => setSelected(prev => {
          const next = new Set(prev)
          if (allVisibleSelected) fixableIds.forEach(id => next.delete(id))
          else fixableIds.forEach(id => next.add(id))
          return next
        })
      }, allVisibleSelected ? t('clearSelection') : t('selectAll')))
  },
    React.createElement('div', { className: 'tod-review' },
      darkHits ? React.createElement('div', { className: 'tod-card' },
        React.createElement('div', { className: 'tod-review-row' },
          React.createElement('h2', null, fill(t('darkTitle'), { n: darkHits.length })),
          React.createElement(Button, { type: 'button', variant: 'ghost', size: 'sm', onClick: () => setDarkHits(null) }, t('darkClose'))),
        darkHits.length === 0
          ? React.createElement('p', null, t('darkClean'))
          : darkHits.map((hit, index) => React.createElement('p', { key: index }, fill(t('darkHit'), hit))),
        React.createElement(Button, {
          type: 'button', variant: 'primary', size: 'sm',
          disabled: busy,
          onClick: () => run(() => request('POST', '/api/plugin/taichi_official_doc/dark-bid/redact', { id: result.id })
            .then(file => { download(file); setPreviewModel(file.model); return file }), { success: t('darkRedactOk') })
        }, busy ? t('processing') : t('darkRedact'))) : null,
      React.createElement('div', { className: 'tod-review-split' },
        React.createElement('div', { className: 'tod-review-list' },
          groups.length === 0
            ? React.createElement(EmptyState, { title: t('noMatch') })
            : groups.map(group => React.createElement('div', {
              key: group.key,
              className: group.fixable === false ? 'tod-issue-group tod-issue-hint' : 'tod-issue-group'
            },
              React.createElement('label', { className: 'tod-issue-main' },
                React.createElement('input', {
                  type: 'checkbox',
                  checked: group.fixable !== false && selected.has(group.key),
                  disabled: group.fixable === false,
                  onChange: () => { if (group.fixable !== false) toggle(group.key) }
                }),
                React.createElement('span', { className: `tod-sev tod-sev-${String(group.severity || 'P2').toLowerCase()}` }, group.severity || 'P2'),
                React.createElement('strong', null, group.name || group.check_type),
                group.items.length > 1 ? React.createElement('span', { className: 'tod-count' }, fill(t('places'), { n: group.items.length })) : null,
                group.standard_ref ? React.createElement('span', { className: 'tod-ref' }, fill(t('clause'), { ref: group.standard_ref })) : null,
                React.createElement('span', { className: 'tod-rule' }, group.rule_id || ''),
                group.fixable === false ? React.createElement('span', { className: 'tod-ref' }, t('hintOnly')) : null),
              group.fix ? React.createElement('p', { className: 'tod-fix' }, `→ ${group.fix}`) : null,
              group.reason ? React.createElement('p', { className: 'tod-reason' }, group.reason) : null,
              group.items.length > 1 ? React.createElement('button', {
                type: 'button',
                className: 'tod-linkish',
                onClick: () => setExpanded(prev => {
                  const next = new Set(prev)
                  if (next.has(group.key)) next.delete(group.key)
                  else next.add(group.key)
                  return next
                })
              }, expanded.has(group.key) ? t('collapseDetails') : fill(t('expandDetails'), { n: group.items.length })) : null,
              group.items.length === 1 && group.items[0].original
                ? React.createElement('p', { className: 'tod-original' }, fill(t('originalQuote'), { text: group.items[0].original }))
                : null,
              expanded.has(group.key) ? group.items.map((item, index) => React.createElement('p', {
                key: `${group.key}-${index}`,
                className: 'tod-original'
              }, `${item.location || ''} ${item.original || ''}`)) : null))),
        React.createElement('div', { className: 'tod-review-ai' },
          React.createElement('div', { className: 'tod-card tod-ai-panel-card' },
            React.createElement('strong', null, t('aiTitle')),
            React.createElement('div', { className: 'tod-ai-model-field' },
              React.createElement('span', null, t('aiModel')),
              React.createElement(AiModelSelect, {
                groups: aiGroups,
                value: aiSelection,
                onChange: setAiSelection,
                t,
                loading: aiModelsLoading,
                fullWidth: true
              })),
            React.createElement('div', { className: 'tod-ai-analyze-row' },
              React.createElement(Button, {
                type: 'button', variant: 'primary', size: 'sm',
                disabled: aiBusy || busy || !aiSelection,
                onClick: () => {
                  setAiBusy(true)
                  setAiError('')
                  run(() => runAi('analyze', aiAnalyzePrompt(result), aiSelection)
                    .catch(error => {
                      const text = aiErrorText(t, error)
                      setAiError(text)
                      setAnalysis('')
                      setAiSummary('')
                      setAiIssues([])
                      throw new Error(text)
                    })
                    .then(payload => {
                      setAnalysis(payload.text || '')
                      setAiSummary(payload.summary || '')
                      setAiIssues(payload.issues || [])
                      setAiSelected(new Set())
                      return payload
                    }), { success: t('analyzedOk') })
                    .finally(() => setAiBusy(false))
                }
              }, aiBusy ? t('analyzing') : (aiIssues.length || aiSummary ? t('aiRetry') : t('startAnalyze'))))),
          aiBusy ? React.createElement('div', { className: 'tod-card tod-ai-panel-card' },
            React.createElement('div', { className: 'tod-ai-loading' },
              React.createElement('strong', null, t('analyzing')),
              React.createElement('p', null, t('analyzingHint')))) : null,
          aiError && !aiBusy ? React.createElement('div', { className: 'tod-card tod-ai-panel-card' },
            React.createElement('strong', null, t('aiFailedTitle')),
            React.createElement('p', { className: 'tod-reason' }, aiError)) : null,
          !aiBusy && aiSummary ? React.createElement('div', { className: 'tod-card tod-ai-panel-card' },
            React.createElement('strong', null, t('aiSummary')),
            React.createElement('p', { className: 'tod-ai-summary' }, aiSummary)) : null,
          !aiBusy && aiIssues.length ? React.createElement('div', { className: 'tod-card tod-ai-panel-card' },
            React.createElement('div', { className: 'tod-review-row' },
              React.createElement('h2', null, fill(t('aiFound'), { n: aiIssues.length })),
              React.createElement('div', { className: 'tod-ai-actions' },
              React.createElement(Button, {
                type: 'button', variant: 'ghost', size: 'sm', disabled: applicableAi.length === 0 || busy,
                onClick: () => setAiSelected(allAiSelected ? new Set() : new Set(applicableAi))
              }, allAiSelected ? t('clearSelection') : t('selectAll')),
              React.createElement(Button, {
                type: 'button', variant: 'primary', size: 'sm', disabled: aiSelected.size === 0 || busy,
                onClick: () => {
                  const selected = [...aiSelected]
                  const suggestions = selected.map(index => aiIssues[index]).filter(item => item.original && item.suggestion)
                  run(() => request('POST', '/api/plugin/taichi_official_doc/ai', {
                    action: 'apply', id: result.id, suggestions
                  }).then(payload => {
                    const next = applyAiSelection(result, payload, aiIssues, selected)
                    setResult?.(next.result)
                    if (next.result?.model) setPreviewModel(next.result.model)
                    setAiIssues(next.aiIssues)
                    setAiSelected(new Set(next.aiSelected))
                    return payload
                  }), { success: t('fixedOk') })
                }
              }, aiSelected.size ? fill(t('applySelectedCount'), { n: aiSelected.size }) : t('applySelected')))),
            aiIssues.map((item, index) => {
              const applicable = Boolean(item.original && item.suggestion)
              return React.createElement('label', { key: index, className: 'tod-ai-item' },
              React.createElement('input', {
                type: 'checkbox',
                checked: applicable && aiSelected.has(index),
                disabled: !applicable,
                onChange: () => {
                  if (!applicable) return
                  setAiSelected(prev => {
                    const next = new Set(prev)
                    if (next.has(index)) next.delete(index)
                    else next.add(index)
                    return next
                  })
                }
              }),
              React.createElement('span', null,
                React.createElement('strong', null, fill(t('aiItem'), {
                  n: index + 1,
                  type: item.type || '',
                  severity: item.severity || ''
                })),
                item.location ? React.createElement('p', { className: 'tod-reason' }, item.location) : null,
                item.original ? React.createElement('p', null, item.original) : null,
                item.suggestion ? React.createElement('p', { className: 'tod-fix' }, `→ ${item.suggestion}`) : null,
                item.reason ? React.createElement('p', { className: 'tod-reason' }, item.reason) : null))
            })) : null,
          !aiBusy && !aiError && (aiSummary || analysis) && !aiIssues.length
            ? React.createElement('div', { className: 'tod-card tod-ai-panel-card' },
              React.createElement('p', null, t('aiClean')))
            : null,
          !aiBusy && !aiError && !aiSummary && !aiIssues.length && analysis
            ? React.createElement('div', { className: 'tod-card tod-ai-panel-card', 'data-tod-analysis': '' },
              React.createElement('h2', null, t('aiReport')),
              React.createElement('pre', { className: 'tod-analysis' }, analysis))
            : null,
          !aiBusy && !aiError && !analysis && !aiIssues.length && !aiSummary
            ? React.createElement(EmptyState, { title: t('aiEmpty') })
            : null))))
}

const EDITABLE_ROLES = [
  'title', 'recipient', 'body', 'heading1', 'heading2', 'heading3', 'heading4',
  'signature', 'date', 'header_org', 'header_number', 'footer_info', 'cc',
  'attachment', 'issuer', 'documentNumber'
]

const ROLE_STYLE = {
  title: { font: '方正小标宋简体', size: 22, align: 'center' },
  recipient: { font: '仿宋_GB2312', size: 16, align: 'left' },
  body: { font: '仿宋_GB2312', size: 16, align: 'justify', line: 28, firstLineIndent: 2 },
  heading1: { font: '黑体', size: 16, align: 'left', headingLevel: 1 },
  heading2: { font: '楷体_GB2312', size: 16, align: 'left', headingLevel: 2 },
  heading3: { font: '仿宋_GB2312', size: 16, align: 'left', headingLevel: 3, bold: true },
  heading4: { font: '仿宋_GB2312', size: 16, align: 'left', headingLevel: 4 },
  signature: { font: '仿宋_GB2312', size: 16, align: 'right' },
  date: { font: '仿宋_GB2312', size: 16, align: 'right' },
  header_org: { font: '方正小标宋简体', size: 30, align: 'center', color: '#E00000' },
  header_number: { font: '仿宋_GB2312', size: 16, align: 'center' },
  footer_info: { font: '仿宋_GB2312', size: 14, align: 'right' },
  cc: { font: '仿宋_GB2312', size: 14, align: 'left' },
  attachment: { font: '仿宋_GB2312', size: 16, align: 'left' },
  issuer: { font: '楷体_GB2312', size: 16, align: 'right' },
  documentNumber: { font: '仿宋_GB2312', size: 16, align: 'center' }
}

function styledRole(role, text = '') {
  const style = ROLE_STYLE[role] || ROLE_STYLE.body
  return { role, text, ...style }
}

function insertBeforeFooter(paragraphs, item) {
  const index = paragraphs.findIndex(paragraph =>
    paragraph.role === 'footer_line' || paragraph.role === 'footer_info' || paragraph.role === 'cc')
  if (index < 0) return [...paragraphs, item]
  return [...paragraphs.slice(0, index), item, ...paragraphs.slice(index)]
}

let arrangeRowSeq = 0
function nextArrangeKey() {
  arrangeRowSeq += 1
  return `arrange-${arrangeRowSeq}`
}

const ARRANGE_HISTORY_LIMIT = 50
const ARRANGE_TYPE_WINDOW = 800

function cloneArrangeModel(model) {
  if (typeof structuredClone === 'function') return structuredClone(model)
  return JSON.parse(JSON.stringify(model))
}

function arrangeGrip(React) {
  return React.createElement('svg', {
    width: 14, height: 14, viewBox: '0 0 16 16', 'aria-hidden': true
  }, [[5, 4], [11, 4], [5, 8], [11, 8], [5, 12], [11, 12]].map(([cx, cy], i) =>
    React.createElement('circle', { key: i, cx, cy, r: 1.15, fill: 'currentColor' })))
}

function arrangeBlocks(paragraphs, keys) {
  const blocks = []
  paragraphs.forEach((paragraph, index) => {
    const item = { paragraph, index, rowKey: keys[index] }
    if (isOrderAnchor(paragraph)) {
      blocks.push({ kind: 'anchor', item })
      return
    }
    const last = blocks[blocks.length - 1]
    if (last?.kind === 'items') last.items.push(item)
    else blocks.push({ kind: 'items', items: [item] })
  })
  return blocks
}

function arrangeItemBody(React, {
  paragraph, index, rowKey, tables, t, Button,
  onRole, onBold, onDelete, onText,
  itemRef, handleRef, handleProps, style, isDragging, isOver
}) {
  const { IconTrashOutlineRegular } = primitives()
  const anchor = isOrderAnchor(paragraph)
  const textLocked = anchor || paragraph.tableIndex != null
  const label = paragraph.tableIndex != null
    ? fill(t('tableLabel'), { n: paragraph.tableIndex + 1 })
    : roleLabel(t, paragraph.role)
  const roleOptions = EDITABLE_ROLES.includes(paragraph.role)
    ? EDITABLE_ROLES
    : [paragraph.role, ...EDITABLE_ROLES]
  const moveControls = anchor ? null : React.createElement('div', { className: 'tod-arrange-move' },
    React.createElement('button', {
      type: 'button',
      className: 'tod-arrange-grip',
      ref: handleRef,
      ...handleProps,
      'aria-label': t('dragReorder')
    }, arrangeGrip(React)))
  return React.createElement('div', {
    key: rowKey,
    ref: itemRef,
    className: 'tod-arrange-item',
    'data-role': paragraph.role || 'body',
    'data-arrange-index': index,
    ...(style ? { style } : {}),
    ...(textLocked ? { 'data-locked': '' } : {}),
    ...(isDragging ? { 'data-dragging': '' } : {}),
    ...(isOver && !isDragging ? { 'data-drop': '' } : {})
  },
  React.createElement('div', { className: 'tod-arrange-item-head' },
    moveControls,
    textLocked
      ? React.createElement('span', { className: 'tod-arrange-item-label' }, label)
      : React.createElement('div', { className: 'tod-arrange-item-tools' },
        React.createElement(DropdownSelect, {
          label: fill(t('roleAria'), { label }),
          value: paragraph.role || 'body',
          options: roleOptions.map(role => ({ value: role, label: roleLabel(t, role) })),
          onChange: role => onRole(index, role),
          className: 'tod-dropdown-role'
        }),
        React.createElement(IconToolButton, {
          Button,
          label: paragraph.bold ? t('unbold') : t('bold'),
          icon: React.createElement(paragraph.bold ? UnboldGlyph : BoldGlyph, { size: 16 }),
          pressed: !!paragraph.bold,
          onClick: () => onBold(index)
        }),
        React.createElement(IconToolButton, {
          Button,
          label: t('delete'),
          icon: React.createElement(IconTrashOutlineRegular, { size: 16 }),
          className: 'tod-icon-btn-danger',
          onClick: () => onDelete(index)
        })),
    React.createElement('span', { className: 'tod-arrange-item-index' }, fill(t('paraIndex'), { n: index + 1 }))),
  textLocked
    ? React.createElement('p', { className: 'tod-md-help' },
      paragraph.tableIndex != null
        ? ((tables[paragraph.tableIndex]?.headers || []).join(' / ') || t('tableHint'))
        : (paragraph.role === 'red_line' ? t('redLineHint') : t('footerLineHint')))
    : React.createElement('textarea', {
      'aria-label': label,
      value: paragraph.text || '',
      onChange: event => onText(index, event.target.value)
    }))
}

function ArrangeSortableItem(props) {
  const React = require('react')
  const {
    attributes, listeners, setNodeRef, setActivatorNodeRef,
    transform, transition, isDragging, isOver
  } = useSortable({ id: props.rowKey })
  return arrangeItemBody(React, {
    ...props,
    itemRef: setNodeRef,
    handleRef: setActivatorNodeRef,
    handleProps: { ...attributes, ...listeners },
    style: {
      transform: DndCss.Transform.toString(transform),
      transition
    },
    isDragging,
    isOver
  })
}

export function MarkdownView({
  markdown, setMarkdown, markdownType, setMarkdownType, types, previewModel, setPreviewModel,
  run, busy, Button, controller, t,
  aiDrafting = false,
  aiGroups = [], aiSelection = null, setAiSelection, aiModelsLoading = false
}) {
  const React = require('react')
  const {
    DisclosureRow, Tooltip,
    IconListPenOutlineRegular, IconRefreshOutlineRegular,
    IconDownloadOutlineRegular, IconInfoOutlineRegular
  } = primitives()
  const { config } = useDocumentConfig()
  const [zoom, setZoom] = React.useState(0.75)
  const [fit, setFit] = React.useState(true)
  const [help, setHelp] = React.useState(false)
  const previewRef = React.useRef(null)
  const hydratedRef = React.useRef(false)
  const allowClearRef = React.useRef(false)
  const hasContent = !!String(markdown || '').trim()
  const liveModel = React.useMemo(() => {
    if (!hasContent) return null
    return applyLayoutConfig(parseMarkdown(markdown, markdownType || 'notice'), config)
  }, [markdown, markdownType, config, hasContent])
  const displayModel = liveModel || (!hasContent ? previewModel : null)
  const hasPreview = !!(displayModel?.paragraphs?.length)

  // 从编排/模板进入时预览有 model、编辑区可能仍为空：用 model 回填 Markdown
  React.useEffect(() => {
    if (aiDrafting) return
    if (hydratedRef.current) return
    if (String(markdown || '').trim()) {
      hydratedRef.current = true
      return
    }
    if (!previewModel?.paragraphs?.length) return
    hydratedRef.current = true
    setMarkdown(modelToMarkdown(previewModel))
    if (previewModel.type) setMarkdownType(previewModel.type)
  }, [aiDrafting, markdown, previewModel, setMarkdown, setMarkdownType])

  React.useEffect(() => {
    if (liveModel) {
      setPreviewModel(liveModel)
      return
    }
    if (allowClearRef.current) setPreviewModel(null)
  }, [liveModel, setPreviewModel])

  const nudgeZoom = delta => {
    const next = Math.max(0.25, Math.min(2, Number((readPreviewZoom(previewRef.current, fit, zoom) + delta).toFixed(2))))
    setFit(false)
    setZoom(next)
  }

  const markEdited = next => {
    allowClearRef.current = true
    setMarkdown(next)
  }

  const empty = aiDrafting
    ? React.createElement('div', { className: 'tod-md-empty', role: 'status' },
      React.createElement('strong', null, t('drafting')),
      React.createElement('span', null, t('draftingHint')))
    : React.createElement('div', { className: 'tod-md-empty', role: 'status' },
      React.createElement('strong', null, t('previewEmpty')),
      React.createElement('span', null, t('previewEmptyHint')))

  const locked = busy || aiDrafting

  const iconButton = (label, icon, onClick) => React.createElement(Tooltip, { label, side: 'bottom' },
    React.createElement(Button, {
      type: 'button',
      variant: 'ghost',
      size: 'sm',
      'aria-label': label,
      icon,
      onClick
    }))

  return React.createElement(PageShell, {
    title: t('markdownTitle'),
    fill: true,
    actions: hasPreview ? React.createElement('div', { className: 'tod-page-actions' },
      React.createElement(ZoomToolbar, {
        Button, t, fit, zoom,
        onFit: () => setFit(true),
        onNudge: nudgeZoom
      }),
      iconButton(t('downloadDocx'), React.createElement(IconDownloadOutlineRegular, { size: 16 }), () =>
        run(() => request('POST', '/api/plugin/taichi_official_doc/markdown/download', {
          model: displayModel, type: markdownType || displayModel?.type, layout: config
        }).then(download), { success: t('downloadedOk') }))) : null
  },
    React.createElement('div', { className: 'tod-split', 'aria-busy': aiDrafting ? 'true' : undefined },
      React.createElement('div', { className: 'tod-md-pane' },
        React.createElement('div', { className: 'tod-md-editor' },
          React.createElement(TypeCombobox, {
            types, value: markdownType, onChange: setMarkdownType, t, label: t('chooseType')
          }),
          React.createElement(Field, { label: t('pasteMarkdown'), children: React.createElement('div', { className: 'tod-md-editor-body' },
            aiDrafting
              ? React.createElement('div', { className: 'tod-ai-loading tod-md-drafting', role: 'status' },
                React.createElement('strong', null, t('drafting')),
                React.createElement('p', null, t('draftingHint')))
              : React.createElement('textarea', {
                'aria-label': t('pasteMarkdown'),
                placeholder: t('markdownPlaceholder'),
                value: markdown,
                spellCheck: false,
                onChange: event => markEdited(event.target.value)
              })) }),
          React.createElement('div', { className: 'tod-md-toolbar' },
            React.createElement('div', { className: 'tod-md-actions-primary' },
              React.createElement(AiModelSelect, {
                groups: aiGroups,
                value: aiSelection,
                onChange: setAiSelection,
                t,
                loading: aiModelsLoading
              }),
              React.createElement(Button, {
                type: 'button', variant: 'outline', size: 'sm',
                icon: React.createElement(IconListPenOutlineRegular, { size: 14 }),
                disabled: locked || !hasContent,
                onClick: () => run(() => runAi('polish', polishPrompt(markdown), aiSelection)
                  .catch(error => { throw new Error(aiErrorText(t, error)) })
                  .then(payload => { markEdited(payload.text); return payload }), { success: t('polishedOk') })
              }, locked ? t('processing') : t('polish')),
              React.createElement(Button, {
                type: 'button', variant: 'ghost', size: 'sm',
                icon: React.createElement(IconRefreshOutlineRegular, { size: 14 }),
                disabled: locked || !hasContent,
                onClick: () => run(() => runAi('deai', deaiPrompt(markdown), aiSelection)
                  .catch(error => { throw new Error(aiErrorText(t, error)) })
                  .then(payload => { markEdited(payload.text); return payload }), { success: t('polishedOk') })
              }, locked ? t('processing') : t('deai')),
              React.createElement(Button, {
                type: 'button', variant: 'ghost', size: 'sm',
                disabled: locked || !hasContent,
                onClick: () => run(() => runAi('concise', concisePrompt(markdown), aiSelection)
                  .catch(error => { throw new Error(aiErrorText(t, error)) })
                  .then(payload => { markEdited(payload.text); return payload }), { success: t('polishedOk') })
              }, locked ? t('processing') : t('concise')),
              React.createElement(Button, {
                type: 'button', variant: 'ghost', size: 'sm',
                disabled: locked || !hasContent,
                onClick: () => run(() => runAi('formal', formalPrompt(markdown), aiSelection)
                  .catch(error => { throw new Error(aiErrorText(t, error)) })
                  .then(payload => { markEdited(payload.text); return payload }), { success: t('polishedOk') })
              }, locked ? t('processing') : t('formal'))),
            React.createElement('div', { className: 'tod-md-actions-preview' },
              React.createElement(Button, {
                type: 'button', variant: 'primary', size: 'sm',
                disabled: locked || !hasPreview,
                onClick: () => controller?.choose?.('arrange')
              }, t('sendArrange'))),
            React.createElement(DisclosureRow, {
              icon: React.createElement(IconInfoOutlineRegular, { size: 16 }),
              title: t('syntaxTitle'),
              open: help,
              expandable: true,
              expandOnRowClick: true,
              onToggle: () => setHelp(value => !value)
            },
              React.createElement('p', { className: 'tod-md-help' }, t('syntaxHelp')))))),
      React.createElement('div', { ref: previewRef, className: 'tod-md-preview' },
        React.createElement(A4Preview, {
          model: displayModel, zoom, setZoom, Button, empty, showZoom: false, cssFit: fit, config, t
        }))))
}

function NumberField({ label, value, onChange, min, max, step = 0.1, suffix }) {
  const React = require('react')
  return React.createElement('label', { className: 'tod-cfg-field' },
    React.createElement('span', null, label),
    React.createElement('input', {
      type: 'number', value, min, max, step,
      onChange: event => onChange(parseFloat(event.target.value) || 0)
    }),
    suffix ? React.createElement('em', null, suffix) : null)
}

function SelectField({ label, value, options, onChange }) {
  const React = require('react')
  return React.createElement('label', { className: 'tod-cfg-field' },
    React.createElement('span', null, label),
    React.createElement(DropdownSelect, { label, value, options, onChange }))
}

function TextField({ label, value, onChange, placeholder }) {
  const React = require('react')
  return React.createElement('label', { className: 'tod-cfg-field tod-cfg-field-wide' },
    React.createElement('span', null, label),
    React.createElement('input', {
      type: 'text', value: value || '', placeholder,
      onChange: event => onChange(event.target.value)
    }))
}

function CheckField({ label, checked, onChange }) {
  const React = require('react')
  const Checkbox = primitives().Checkbox
  if (typeof Checkbox === 'function') {
    return React.createElement('label', { className: 'tod-cfg-check' },
      React.createElement(Checkbox, {
        checked: !!checked,
        onChange: event => onChange(typeof event === 'boolean' ? event : !!event?.target?.checked)
      }),
      React.createElement('span', null, label))
  }
  return React.createElement('label', { className: 'tod-cfg-check' },
    React.createElement('input', {
      type: 'checkbox', checked: !!checked,
      onChange: event => onChange(event.target.checked)
    }),
    React.createElement('span', null, label))
}

function FormatSettings({ config, patch, reset, Button, t }) {
  const React = require('react')
  const [advanced, setAdvanced] = React.useState(false)
  const cfg = config
  return React.createElement('div', { className: 'tod-cfg' },
    React.createElement('h2', null, t('formatTitle')),
    React.createElement('section', { className: 'tod-cfg-section' },
      React.createElement('h3', null, t('margins')),
      React.createElement('div', { className: 'tod-cfg-grid' },
        React.createElement(NumberField, { label: t('marginTop'), value: cfg.margins.top, min: 1, max: 5, onChange: v => patch({ margins: { ...cfg.margins, top: v } }) }),
        React.createElement(NumberField, { label: t('marginBottom'), value: cfg.margins.bottom, min: 1, max: 5, onChange: v => patch({ margins: { ...cfg.margins, bottom: v } }) }),
        React.createElement(NumberField, { label: t('marginLeft'), value: cfg.margins.left, min: 1, max: 5, onChange: v => patch({ margins: { ...cfg.margins, left: v } }) }),
        React.createElement(NumberField, { label: t('marginRight'), value: cfg.margins.right, min: 1, max: 5, onChange: v => patch({ margins: { ...cfg.margins, right: v } }) }))),
    React.createElement('section', { className: 'tod-cfg-section' },
      React.createElement('h3', null, t('docTitle')),
      React.createElement(SelectField, {
        label: t('font'), value: cfg.title.fontFamily, options: CN_FONT_OPTIONS,
        onChange: v => patch({ title: { ...cfg.title, fontFamily: v } })
      }),
      React.createElement(SelectField, {
        label: t('fontSize'), value: cfg.title.fontSize, options: FONT_SIZE_OPTIONS,
        onChange: v => patch({ title: { ...cfg.title, fontSize: Number(v) } })
      })),
    React.createElement('section', { className: 'tod-cfg-section' },
      React.createElement('h3', null, t('body')),
      React.createElement(SelectField, {
        label: t('font'), value: cfg.body.fontFamily, options: CN_FONT_OPTIONS.slice(2),
        onChange: v => patch({ body: { ...cfg.body, fontFamily: v } })
      }),
      React.createElement(SelectField, {
        label: t('fontSize'), value: cfg.body.fontSize, options: FONT_SIZE_OPTIONS,
        onChange: v => patch({ body: { ...cfg.body, fontSize: Number(v) } })
      }),
      React.createElement(NumberField, {
        label: t('lineSpacing'), value: cfg.body.lineSpacing, min: 20, max: 40, step: 0.5, suffix: 'pt',
        onChange: v => patch({ body: { ...cfg.body, lineSpacing: v } })
      }),
      React.createElement(NumberField, {
        label: t('indent'), value: cfg.body.firstLineIndent, min: 0, max: 4, step: 0.5, suffix: 'em',
        onChange: v => patch({ body: { ...cfg.body, firstLineIndent: v } })
      })),
    React.createElement('section', { className: 'tod-cfg-section' },
      React.createElement('h3', null, t('pageNumber')),
      React.createElement(CheckField, {
        label: t('showPageNumber'), checked: cfg.pageNumber.show,
        onChange: v => patch({ pageNumber: { ...cfg.pageNumber, show: v } })
      }),
      cfg.pageNumber.show ? React.createElement(React.Fragment, null,
        React.createElement(SelectField, {
          label: t('font'), value: cfg.pageNumber.font, options: ['宋体', 'Times New Roman'],
          onChange: v => patch({ pageNumber: { ...cfg.pageNumber, font: v } })
        }),
        React.createElement(SelectField, {
          label: t('style'), value: cfg.pageNumber.position,
          options: [
            { value: 'center', label: t('pageCenter') },
            { value: 'right-left', label: t('pageGb') }
          ],
          onChange: v => patch({ pageNumber: { ...cfg.pageNumber, position: v } })
        })) : null),
    React.createElement(Button, {
      type: 'button', variant: 'ghost', size: 'sm',
      onClick: () => setAdvanced(value => !value)
    }, advanced ? t('advancedHide') : t('advancedShow')),
    advanced ? React.createElement(React.Fragment, null,
      React.createElement('section', { className: 'tod-cfg-section' },
        React.createElement('h3', null, t('headerBlock')),
        React.createElement(CheckField, {
          label: t('headerOn'), checked: cfg.header.enabled,
          onChange: v => patch({ header: { ...cfg.header, enabled: v } })
        }),
        cfg.header.enabled ? React.createElement(React.Fragment, null,
          React.createElement(TextField, {
            label: t('orgName'), value: cfg.header.orgName, placeholder: t('orgPh'),
            onChange: v => patch({ header: { ...cfg.header, orgName: v } })
          }),
          React.createElement(TextField, {
            label: t('docNumber'), value: cfg.header.docNumber, placeholder: t('numberPh'),
            onChange: v => patch({ header: { ...cfg.header, docNumber: v } })
          }),
          React.createElement(TextField, {
            label: t('signer'), value: cfg.header.signer, placeholder: t('signerPh'),
            onChange: v => patch({ header: { ...cfg.header, signer: v } })
          })) : null),
      React.createElement('section', { className: 'tod-cfg-section' },
        React.createElement('h3', null, t('footerBlock')),
        React.createElement(CheckField, {
          label: t('footerOn'), checked: cfg.footerNote.enabled,
          onChange: v => patch({ footerNote: { ...cfg.footerNote, enabled: v } })
        }),
        cfg.footerNote.enabled ? React.createElement(React.Fragment, null,
          React.createElement(TextField, {
            label: t('cc'), value: cfg.footerNote.cc, placeholder: t('ccPh'),
            onChange: v => patch({ footerNote: { ...cfg.footerNote, cc: v } })
          }),
          React.createElement(TextField, {
            label: t('printer'), value: cfg.footerNote.printer,
            onChange: v => patch({ footerNote: { ...cfg.footerNote, printer: v } })
          }),
          React.createElement(TextField, {
            label: t('printDate'), value: cfg.footerNote.printDate, placeholder: t('printDatePh'),
            onChange: v => patch({ footerNote: { ...cfg.footerNote, printDate: v } })
          })) : null),
      React.createElement('section', { className: 'tod-cfg-section' },
        React.createElement('h3', null, t('special')),
        React.createElement(CheckField, {
          label: t('firstBold'), checked: cfg.special.firstParaBold,
          onChange: v => patch({ special: { ...cfg.special, firstParaBold: v } })
        }),
        React.createElement(CheckField, {
          label: t('h3Bold'), checked: cfg.special.heading3Bold,
          onChange: v => patch({ special: { ...cfg.special, heading3Bold: v } })
        }),
        React.createElement(CheckField, {
          label: t('stamp'), checked: cfg.special.stamp,
          onChange: v => patch({ special: { ...cfg.special, stamp: v } })
        }),
        cfg.special.stamp ? React.createElement(React.Fragment, null,
          React.createElement('label', { className: 'tod-cfg-field tod-cfg-field-wide' },
            React.createElement('span', null, t('stampPng')),
            React.createElement('input', {
              type: 'file', accept: 'image/png',
              'aria-label': t('stampPng'),
              onChange: event => {
                const file = event.target.files?.[0]
                if (!file) return
                const reader = new FileReader()
                reader.onload = () => patch({ special: { ...cfg.special, stampImage: reader.result } })
                reader.readAsDataURL(file)
              }
            })),
          cfg.special.stampImage
            ? React.createElement('div', { className: 'tod-cfg-stamp' },
              React.createElement('img', { src: cfg.special.stampImage, alt: t('stampAlt') }),
              React.createElement(Button, {
                type: 'button', variant: 'ghost', size: 'sm',
                onClick: () => patch({ special: { ...cfg.special, stampImage: '' } })
              }, t('remove')))
            : null,
          React.createElement(NumberField, {
            label: t('stampPage'), value: cfg.special.stampPage, min: 0, max: 99, step: 1, suffix: t('stampPageSuffix'),
            onChange: v => patch({ special: { ...cfg.special, stampPage: Math.round(v) } })
          })) : null)) : null,
    React.createElement(Button, {
      type: 'button',
      variant: 'outline',
      className: 'tod-cfg-reset',
      onClick: reset
    }, t('resetDefault')))
}

export function ArrangeView({
  previewModel, setPreviewModel, setMarkdown, setMarkdownType, run, busy, Button, controller, t
}) {
  const React = require('react')
  const { Tooltip, IconDownloadOutlineRegular } = primitives()
  const { config, patch, reset, replace } = useDocumentConfig()
  const [zoom, setZoom] = React.useState(0.75)
  const [fit, setFit] = React.useState(true)
  const [tab, setTab] = React.useState('format')
  const syncedRef = React.useRef(null)
  const previewRef = React.useRef(null)
  const orderKeys = React.useRef([])
  const pastRef = React.useRef([])
  const futureRef = React.useRef([])
  const modelRef = React.useRef(previewModel)
  const writtenRef = React.useRef(null)
  const coalesceRef = React.useRef(null)
  const undoRef = React.useRef(() => {})
  const redoRef = React.useRef(() => {})
  const [historyRev, setHistoryRev] = React.useState(0)
  modelRef.current = previewModel
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )
  const nudgeZoom = delta => {
    const next = Math.max(0.25, Math.min(2, Number((readPreviewZoom(previewRef.current, fit, zoom) + delta).toFixed(2))))
    setFit(false)
    setZoom(next)
  }
  const goMarkdown = () => {
    if (previewModel?.paragraphs?.length && setMarkdown) {
      setMarkdown(modelToMarkdown(previewModel))
      if (previewModel.type && setMarkdownType) setMarkdownType(previewModel.type)
    }
    controller?.choose?.('markdown')
  }
  // 预览按编排配置注入版头/版记；内容列表仍用原始 model，避免下标错位
  const layoutModel = React.useMemo(
    () => (previewModel ? applyLayoutConfig(previewModel, config) : null),
    [previewModel, config]
  )
  const paragraphs = previewModel?.paragraphs ?? []
  const tables = previewModel?.tables ?? []
  const hasContent = paragraphs.length > 0
  if (orderKeys.current.length !== paragraphs.length) {
    orderKeys.current = paragraphs.map(() => nextArrangeKey())
  }

  React.useEffect(() => {
    if (!previewModel || syncedRef.current === previewModel) return
    syncedRef.current = previewModel
    replace(syncChromeFields(config, previewModel))
  }, [previewModel]) // eslint-disable-line react-hooks/exhaustive-deps

  React.useEffect(() => {
    if (previewModel === writtenRef.current) return
    pastRef.current = []
    futureRef.current = []
    coalesceRef.current = null
    setHistoryRev(value => value + 1)
  }, [previewModel])

  React.useEffect(() => {
    const onKey = event => {
      if (!(event.metaKey || event.ctrlKey) || event.altKey) return
      const key = event.key.toLowerCase()
      const undoKey = key === 'z' && !event.shiftKey
      const redoKey = key === 'y' || (key === 'z' && event.shiftKey)
      if (!undoKey && !redoKey) return
      const host = event.target?.closest?.('[data-taichi-official-doc]')
      if (!host) return
      const field = event.target?.closest?.('input, textarea, [contenteditable="true"]')
      if (field && !field.closest('.tod-arrange-list')) return
      event.preventDefault()
      if (undoKey) undoRef.current()
      else redoRef.current()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const publish = next => {
    writtenRef.current = next
    modelRef.current = next
    setPreviewModel(next)
  }

  const commit = (produce, historyKey) => {
    const model = modelRef.current
    if (!model?.paragraphs) return
    const keysBefore = orderKeys.current.slice()
    const next = produce(model)
    if (!next || next === model) return
    const now = Date.now()
    const burst = coalesceRef.current
    const merged = historyKey && burst?.key === historyKey && now < burst.until
    if (!merged) {
      pastRef.current = [...pastRef.current, { model: cloneArrangeModel(model), keys: keysBefore }].slice(-ARRANGE_HISTORY_LIMIT)
      futureRef.current = []
      setHistoryRev(value => value + 1)
    }
    coalesceRef.current = historyKey ? { key: historyKey, until: now + ARRANGE_TYPE_WINDOW } : null
    publish(next)
  }

  const restore = entry => {
    orderKeys.current = entry.keys.slice()
    coalesceRef.current = null
    publish(entry.model)
    setHistoryRev(value => value + 1)
  }

  const undo = () => {
    const current = modelRef.current
    const past = pastRef.current
    if (!past.length || !current) return
    const previous = past[past.length - 1]
    pastRef.current = past.slice(0, -1)
    futureRef.current = [...futureRef.current, {
      model: cloneArrangeModel(current),
      keys: orderKeys.current.slice()
    }].slice(-ARRANGE_HISTORY_LIMIT)
    restore(previous)
  }

  const redo = () => {
    const current = modelRef.current
    const future = futureRef.current
    if (!future.length || !current) return
    const next = future[future.length - 1]
    futureRef.current = future.slice(0, -1)
    pastRef.current = [...pastRef.current, {
      model: cloneArrangeModel(current),
      keys: orderKeys.current.slice()
    }].slice(-ARRANGE_HISTORY_LIMIT)
    restore(next)
  }
  undoRef.current = undo
  redoRef.current = redo
  const canUndo = pastRef.current.length > 0
  const canRedo = futureRef.current.length > 0
  void historyRev

  const patchParagraph = (index, nextPatch, historyKey) => {
    commit(model => ({
      ...model,
      paragraphs: model.paragraphs.map((item, i) => (i === index ? { ...item, ...nextPatch } : item))
    }), historyKey)
  }

  const changeRole = (index, role) => {
    commit(model => ({
      ...model,
      paragraphs: model.paragraphs.map((item, i) => {
        if (i !== index) return item
        const next = styledRole(role, item.text || '')
        if (item.tableIndex != null) next.tableIndex = item.tableIndex
        return next
      })
    }))
  }

  const removeParagraph = index => {
    commit(model => ({
      ...model,
      paragraphs: model.paragraphs.filter((_, i) => i !== index)
    }))
  }

  const moveTo = (from, to) => {
    commit(model => {
      if (!canMoveParagraph(model.paragraphs, from, to)) return model
      const next = moveParagraph(model.paragraphs, from, to)
      if (next === model.paragraphs) return model
      const keys = orderKeys.current.map((key, i) => key || nextArrangeKey())
      const [moved] = keys.splice(from, 1)
      keys.splice(to, 0, moved)
      orderKeys.current = keys
      return { ...model, paragraphs: next }
    })
  }

  const addParagraph = (role = 'body') => {
    commit(model => ({
      ...model,
      paragraphs: insertBeforeFooter(model.paragraphs, styledRole(role, role === 'body' ? t('newParagraph') : ''))
    }))
  }

  // 无预览内容时展示引导；删光段落但仍可撤销时留在编辑器里
  if (!previewModel || (!hasContent && !canUndo)) {
    return React.createElement(PageShell, {
      title: t('arrangeTitle'),
      actions: React.createElement(React.Fragment, null,
        React.createElement(Button, {
          type: 'button', variant: 'outline', size: 'sm',
          onClick: () => controller?.choose?.('templates')
        }, t('goTemplates')),
        React.createElement(Button, {
          type: 'button', variant: 'ghost', size: 'sm',
          onClick: goMarkdown
        }, t('backMarkdown')))
    }, React.createElement(EmptyState, {
      title: t('arrangeEmpty'),
      hint: t('arrangeEmptyHint'),
      action: React.createElement('div', { className: 'tod-empty-actions' },
        React.createElement(Button, {
          type: 'button', variant: 'primary', size: 'sm',
          onClick: () => controller?.choose?.('templates')
        }, t('goTemplates')),
        React.createElement(Button, {
          type: 'button', variant: 'outline', size: 'sm',
          onClick: goMarkdown
        }, t('backMarkdown')))
    }))
  }

  return React.createElement(PageShell, {
    title: t('arrangeTitle'),
    fill: true,
    actions: React.createElement('div', { className: 'tod-page-actions' },
      React.createElement(ZoomToolbar, {
        Button, t, fit, zoom,
        onFit: () => setFit(true),
        onNudge: nudgeZoom
      }),
      React.createElement(Button, {
        type: 'button', variant: 'ghost', size: 'sm',
        onClick: () => controller?.choose?.('templates')
      }, t('goTemplates')),
      React.createElement(Button, {
        type: 'button', variant: 'ghost', size: 'sm',
        onClick: goMarkdown
      }, t('backMarkdown')),
      React.createElement(Tooltip, { label: t('downloadDocx'), side: 'bottom' },
        React.createElement(Button, {
          type: 'button', variant: 'outline', size: 'sm', 'aria-label': t('downloadDocx'),
          icon: React.createElement(IconDownloadOutlineRegular, { size: 16 }),
          disabled: busy,
          onClick: () => run(() => request('POST', '/api/plugin/taichi_official_doc/markdown/download', {
            model: layoutModel || previewModel, type: previewModel?.type, layout: config
          }).then(download), { success: t('downloadedOk') })
        })),
      React.createElement(Tooltip, { label: t('printPdf'), side: 'bottom' },
        React.createElement(Button, {
          type: 'button', variant: 'outline', size: 'sm', 'aria-label': t('printPdf'),
          icon: React.createElement(PrintGlyph, { size: 16 }),
          onClick: () => printA4(previewRef.current)
        })))
  },
    React.createElement('div', { className: 'tod-split' },
      React.createElement('div', { className: 'tod-md-pane' },
        React.createElement(Filters, {
          id: 'tod-arrange-tabs',
          label: t('paneTabs'),
          value: tab,
          options: [
            { value: 'format', label: t('formatTab') },
            { value: 'content', label: t('contentTab') }
          ],
          onChange: setTab
        }),
        tab === 'format'
          ? React.createElement(FormatSettings, { config, patch, reset, Button, t })
          : React.createElement(React.Fragment, null,
            React.createElement('div', { className: 'tod-arrange-toolbar' },
              React.createElement(Button, {
                type: 'button', variant: 'outline', size: 'sm',
                onClick: () => addParagraph('body')
              }, t('addBody')),
              React.createElement(Button, {
                type: 'button', variant: 'ghost', size: 'sm',
                onClick: () => addParagraph('heading1')
              }, t('addHeading')),
              React.createElement('div', { className: 'tod-arrange-history', role: 'group', 'aria-label': `${t('undo')}/${t('redo')}` },
                React.createElement(IconToolButton, {
                  Button,
                  label: t('undo'),
                  icon: React.createElement(HistoryGlyph, { kind: 'undo', size: 16 }),
                  disabled: !canUndo,
                  onClick: undo
                }),
                React.createElement(IconToolButton, {
                  Button,
                  label: t('redo'),
                  icon: React.createElement(HistoryGlyph, { kind: 'redo', size: 16 }),
                  disabled: !canRedo,
                  onClick: redo
                }))),
            React.createElement('div', { className: 'tod-arrange-list' },
              arrangeBlocks(paragraphs, orderKeys.current).map(block => {
                const shared = {
                  tables, t, Button,
                  onRole: changeRole,
                  onBold: index => patchParagraph(index, { bold: !paragraphs[index]?.bold }),
                  onDelete: removeParagraph,
                  onText: (index, text) => patchParagraph(index, { text }, `text:${index}`)
                }
                if (block.kind === 'anchor') return arrangeItemBody(React, { ...shared, ...block.item })
                const ids = block.items.map(item => item.rowKey)
                return React.createElement('div', {
                  key: ids.slice().sort().join('|'),
                  className: 'tod-arrange-segment'
                }, React.createElement(DndContext, {
                  sensors,
                  collisionDetection: closestCenter,
                  modifiers: [restrictToVerticalAxis, restrictToParentElement],
                  onDragEnd: event => {
                    const { active, over } = event
                    if (!over || active.id === over.id) return
                    moveTo(orderKeys.current.indexOf(active.id), orderKeys.current.indexOf(over.id))
                  }
                }, React.createElement(SortableContext, {
                  items: ids,
                  strategy: verticalListSortingStrategy
                }, block.items.map(item => React.createElement(ArrangeSortableItem, {
                  key: item.rowKey,
                  ...shared,
                  ...item
                })))))
              })))),
      React.createElement('div', { ref: previewRef, className: 'tod-md-preview' },
        React.createElement(A4Preview, {
          model: layoutModel || previewModel, zoom, setZoom, Button, showZoom: false, cssFit: fit, config, t
        }))))
}
