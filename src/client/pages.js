import { download, request } from './api.js'
import { draftPrompt } from './prompts.js'
import { runAi } from './session.js'
import {
  AppModal, EmptyState, Field, Filters, LoadingState, OverflowMenu, PageShell, fill, modalActions, primitives
} from './ui.js'

const FIELD_OPTIONS = [
  ['title.font', 'field_title_font'],
  ['title.size', 'field_title_size'],
  ['title.align', 'field_title_align'],
  ['body.font', 'field_body_font'],
  ['body.size', 'field_body_size'],
  ['body.first_line_indent', 'field_body_indent'],
  ['body.line_spacing', 'field_body_line'],
  ['signature.font', 'field_signature_font'],
  ['page.margin_top', 'field_margin_top'],
  ['page.margin_bottom', 'field_margin_bottom'],
  ['page.margin_left', 'field_margin_left'],
  ['page.margin_right', 'field_margin_right']
]

const CAT_GOV = '政府机关'
const CAT_COMMON = '其他常用'
const CAT_CUSTOM = '自定义'

const emptyCheckRule = (index = 0, name = '新规则') => ({
  id: `CHK-${String(index + 1).padStart(3, '0')}`,
  name,
  severity: 'P1',
  field: 'title.font',
  expected: '',
  message: ''
})

function categoryOf(item) {
  return item.category || (item.builtin || item.source === 'official' ? CAT_GOV : CAT_CUSTOM)
}

function buildRulesYaml(name, documentType, checkRules) {
  const lines = [
    `name: ${name}`,
    `document_type: ${documentType}`,
    'structure:',
    '  - title',
    '  - body',
    '  - signature',
    '  - date',
    'check_rules:'
  ]
  for (const rule of checkRules) {
    lines.push(`  - id: ${rule.id || 'CHK-001'}`)
    lines.push(`    name: ${JSON.stringify(rule.name || '')}`)
    lines.push(`    severity: ${rule.severity || 'P1'}`)
    lines.push(`    field: ${rule.field || ''}`)
    lines.push(`    expected: ${JSON.stringify(rule.expected || '')}`)
    lines.push(`    message: ${JSON.stringify(rule.message || '')}`)
  }
  lines.push('fix_rules: []')
  return `${lines.join('\n')}\n`
}

function docMark(React) {
  return React.createElement('span', { className: 'tod-tpl-mark', 'aria-hidden': true },
    React.createElement('svg', {
      viewBox: '0 0 24 24', width: 22, height: 22, fill: 'none', stroke: 'currentColor',
      strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round'
    }, React.createElement('path', { d: 'M7 3h7l5 5v13H7zM14 3v5h5M9 13h6M9 17h6' })))
}

export function TemplatesBrowse({
  templates, run, busy, notify, Button, setPreviewModel, setShowPreview, setMarkdown, setAiDrafting, controller, refresh, t,
  aiSelection = null
}) {
  const React = require('react')
  const { flushSync } = require('react-dom')
  const {
    Tooltip,
    IconUploadOutlineRegular, IconPlusOutlineRegular, IconDeliverDocRegular,
    IconDownloadOutlineRegular, IconEyeOutlineRegular, IconEllipsisOutlineRegular
  } = primitives()
  const [category, setCategory] = React.useState('all')
  const [creating, setCreating] = React.useState(false)
  const [busyId, setBusyId] = React.useState(null)
  const government = templates.filter(item => categoryOf(item) === CAT_GOV)
  const common = templates.filter(item => categoryOf(item) === CAT_COMMON)
  const custom = templates.filter(item => categoryOf(item) === CAT_CUSTOM || item.source === 'user' || item.builtin === false)
  const chips = [
    { value: 'all', label: fill(t('catCount'), { label: t('catAll'), n: templates.length }) },
    { value: CAT_GOV, label: fill(t('catCount'), { label: t('catGov'), n: government.length }) },
    { value: CAT_COMMON, label: fill(t('catCount'), { label: t('catCommon'), n: common.length }) }
  ]
  if (custom.length) chips.push({ value: CAT_CUSTOM, label: fill(t('catCount'), { label: t('catCustom'), n: custom.length }) })

  const list = category === 'all'
    ? templates
    : category === CAT_CUSTOM
      ? custom
      : templates.filter(item => categoryOf(item) === category)

  const iconBtn = (label, icon, onClick, extra = {}) => React.createElement('span', { className: 'tod-icon-btn' },
    React.createElement(Tooltip, { label, side: 'bottom' },
      React.createElement(Button, {
        type: 'button',
        variant: 'ghost',
        size: 'sm',
        'aria-label': label,
        icon,
        onClick,
        ...extra
      })))

  return React.createElement(PageShell, {
    title: t('templatesTitle'),
    actions: React.createElement('div', {
      className: 'tod-page-actions',
      role: 'group',
      'aria-label': t('templatesTitle')
    },
      iconBtn(
        t('importTemplate'),
        React.createElement(IconUploadOutlineRegular, { size: 16 }),
        () => controller.choose('templates-import'),
        { variant: 'outline' }
      ),
      React.createElement('span', { className: 'tod-icon-btn' },
        React.createElement(Tooltip, { label: t('createTemplate'), side: 'bottom' },
          React.createElement(Button, {
            type: 'button',
            variant: 'primary',
            size: 'sm',
            'aria-label': t('createTemplate'),
            icon: React.createElement(IconPlusOutlineRegular, { size: 16 }),
            onClick: () => setCreating(true)
          })))),
    toolbar: React.createElement(Filters, {
      id: 'tod-template-cats',
      label: t('catLabel'),
      value: category,
      options: chips,
      onChange: setCategory
    })
  },
    list.length === 0
      ? React.createElement(EmptyState, { title: t('emptyCategory') })
      : React.createElement('div', { className: 'tod-grid' }, list.map(item =>
        React.createElement('div', { key: item.id, className: 'tod-card tod-tpl-card' },
          React.createElement('div', { className: 'tod-tpl-card-head' },
            docMark(React),
            React.createElement('span', { className: 'tod-badge' }, item.has_rules ? t('configured') : t('incomplete'))),
          React.createElement('h2', null, item.name),
          item.description ? React.createElement('p', null, item.description) : null,
          React.createElement('div', { className: 'tod-tpl-actions' },
            React.createElement(Button, {
              type: 'button',
              variant: 'primary',
              size: 'sm',
              className: 'tod-tpl-primary',
              disabled: !!busyId || busy,
              icon: React.createElement(IconDeliverDocRegular, { size: 14 }),
              onClick: () => {
                if (busyId || busy) return
                setBusyId(item.id)
                run(() => request('POST', '/api/plugin/taichi_official_doc/templates/apply', { id: item.id })
                  .then(file => {
                    // flushSync：先提交 previewModel，再切到 arrange，避免空内容竞态误跳 Markdown
                    flushSync(() => setPreviewModel(file.model))
                    controller.choose('arrange')
                    return file
                  }))
                  .finally(() => setBusyId(null))
              }
            }, busyId === item.id ? t('processing') : t('liveLayout')),
            React.createElement('div', { className: 'tod-tpl-icon-group', role: 'group' },
              iconBtn(
                t('downloadTemplate'),
                React.createElement(IconDownloadOutlineRegular, { size: 16 }),
                () => run(() => request('POST', '/api/plugin/taichi_official_doc/templates/apply', { id: item.id })
                  .then(file => { download(file); return file }), { success: t('downloadedOk') }),
                { disabled: !!busyId || busy }
              ),
              iconBtn(
                t('viewDetail'),
                React.createElement(IconEyeOutlineRegular, { size: 16 }),
                () => run(() => request('POST', '/api/plugin/taichi_official_doc/templates/apply', { id: item.id })
                  .then(file => { setPreviewModel(file.model); setShowPreview(true); return file })),
                { disabled: !!busyId || busy }
              ),
              React.createElement('span', { className: 'tod-icon-btn' },
                React.createElement(OverflowMenu, {
                  label: t('more'),
                  variant: 'ghost',
                  icon: React.createElement(IconEllipsisOutlineRegular, { size: 16 }),
                  items: [
                    { id: 'rules', label: t('editRules'), onSelect: () => controller.choose('templates-rules', item.id) },
                    {
                      id: 'draft',
                      label: t('aiDraft'),
                      disabled: busy,
                      onSelect: () => {
                        if (busy) return
                        setMarkdown?.('')
                        setPreviewModel?.(null)
                        setAiDrafting?.(true)
                        controller?.choose?.('markdown')
                        run(() => runAi('draft', draftPrompt(item.name), aiSelection).then(payload => {
                          setMarkdown?.(payload.text)
                          return payload
                        }).finally(() => setAiDrafting?.(false)))
                      }
                    },
                    !item.builtin && item.source !== 'official'
                      ? {
                        id: 'delete',
                        label: t('delete'),
                        danger: true,
                        onSelect: () => run(() => request('POST', '/api/plugin/taichi_official_doc/templates/delete', { id: item.id })
                          .then(value => { refresh?.(); return value }), { success: t('deletedOk') })
                      }
                      : null
                  ]
                }))))))),
    React.createElement(CreateTemplateDialog, {
      open: creating, Button, run, refresh, t,
      onClose: () => setCreating(false)
    }))
}

function CreateTemplateDialog({ open, Button, run, refresh, onClose, t }) {
  const React = require('react')
  const { Input } = primitives()
  const [step, setStep] = React.useState(1)
  const [name, setName] = React.useState('')
  const [documentType, setDocumentType] = React.useState('')
  const [description, setDescription] = React.useState('')
  const [icon, setIcon] = React.useState('')
  const [customRules, setCustomRules] = React.useState(false)
  const [rules, setRules] = React.useState(() => [emptyCheckRule(0)])
  const [busy, setBusy] = React.useState(false)

  React.useEffect(() => {
    if (!open) return
    setStep(1)
    setBusy(false)
    setRules([emptyCheckRule(0, t('newRule'))])
  }, [open, t])

  const ready = name.trim() && documentType.trim() && description.trim()
  const rulesReady = !customRules || rules.every(rule => rule.field && rule.expected && rule.message)

  const submit = () => {
    if (!ready || !rulesReady || busy) return
    setBusy(true)
    const payload = {
      name: name.trim(),
      id: documentType.trim(),
      description: description.trim(),
      icon: icon || '📄',
      category: CAT_CUSTOM,
      rules: customRules
        ? buildRulesYaml(name.trim(), documentType.trim(), rules)
        : undefined,
      check_rules: customRules ? rules : undefined
    }
    run(() => request('POST', '/api/plugin/taichi_official_doc/templates/create', payload)
      .then(value => {
        refresh?.()
        onClose()
        return value
      })
      .finally(() => setBusy(false)), { success: t('createdOk') })
  }

  const footer = step === 1
    ? modalActions([
      React.createElement(Button, { key: 'cancel', type: 'button', variant: 'outline', disabled: busy, onClick: onClose }, t('cancel')),
      customRules
        ? React.createElement(Button, {
          key: 'next', type: 'button', variant: 'primary', disabled: !ready,
          onClick: () => setStep(2)
        }, t('nextRules'))
        : React.createElement(Button, {
          key: 'done', type: 'button', variant: 'primary', disabled: busy || !ready, onClick: submit
        }, busy ? t('creating') : t('createDone'))
    ])
    : modalActions([
      React.createElement(Button, { key: 'back', type: 'button', variant: 'outline', disabled: busy, onClick: () => setStep(1) }, t('prevStep')),
      React.createElement(Button, {
        key: 'done', type: 'button', variant: 'primary', disabled: busy || !rulesReady, onClick: submit
      }, busy ? t('creating') : t('createDone'))
    ])

  return React.createElement(AppModal, {
    open,
    title: step === 1 ? t('createStep1') : t('createStep2'),
    description: step === 1 ? t('createStep1Hint') : fill(t('createStep2Hint'), { name }),
    closeLabel: t('close'),
    wide: step === 2,
    footer,
    onClose: () => { if (!busy) onClose() }
  },
    step === 1 ? React.createElement(React.Fragment, null,
      React.createElement(Field, { label: t('fieldName') },
        React.createElement(Input, {
          value: name, required: true, placeholder: t('fieldNamePh'),
          onChange: event => setName(event.target.value)
        })),
      React.createElement(Field, { label: t('fieldTypeId') },
        React.createElement(Input, {
          value: documentType, required: true, placeholder: t('fieldTypePh'),
          onChange: event => setDocumentType(event.target.value)
        })),
      React.createElement(Field, { label: t('fieldDesc') },
        React.createElement('textarea', {
          value: description, required: true, placeholder: t('fieldDescPh'),
          onChange: event => setDescription(event.target.value)
        })),
      React.createElement(Field, { label: t('fieldIcon') },
        React.createElement(Input, {
          value: icon, maxLength: 2,
          onChange: event => setIcon(event.target.value)
        })),
      React.createElement('label', { className: 'tod-check' },
        React.createElement('input', {
          type: 'checkbox', checked: customRules,
          onChange: event => setCustomRules(event.target.checked)
        }),
        t('customRules')))
      : React.createElement(React.Fragment, null,
        rules.map((rule, index) => React.createElement('div', { key: rule.id || index, className: 'tod-rule-row' },
          React.createElement('div', { className: 'tod-review-row' },
            React.createElement('strong', null, fill(t('ruleN'), { n: index + 1 })),
            rules.length > 1 ? React.createElement(Button, {
              type: 'button', variant: 'ghost', size: 'sm',
              onClick: () => setRules(rules.filter((_, i) => i !== index))
            }, t('delete')) : null),
          React.createElement('div', { className: 'tod-cfg-grid' },
            React.createElement(Field, { label: t('ruleName') },
              React.createElement(Input, {
                value: rule.name,
                onChange: event => setRules(patchRule(rules, index, 'name', event.target.value))
              })),
            React.createElement(Field, { label: t('severity') },
              React.createElement('select', {
                value: rule.severity,
                'aria-label': t('severity'),
                onChange: event => setRules(patchRule(rules, index, 'severity', event.target.value))
              },
                React.createElement('option', { value: 'P0' }, t('sevP0')),
                React.createElement('option', { value: 'P1' }, t('sevP1')),
                React.createElement('option', { value: 'P2' }, t('sevP2')))),
            React.createElement(Field, { label: t('field') },
              React.createElement('select', {
                value: rule.field,
                'aria-label': t('field'),
                onChange: event => setRules(patchRule(rules, index, 'field', event.target.value))
              }, FIELD_OPTIONS.map(([value, key]) =>
                React.createElement('option', { key: value, value }, t(key))))),
            React.createElement(Field, { label: t('expected') },
              React.createElement(Input, {
                value: rule.expected,
                onChange: event => setRules(patchRule(rules, index, 'expected', event.target.value))
              }))),
          React.createElement(Field, { label: t('message') },
            React.createElement(Input, {
              value: rule.message,
              onChange: event => setRules(patchRule(rules, index, 'message', event.target.value))
            })))),
        React.createElement(Button, {
          type: 'button', variant: 'outline', size: 'sm',
          onClick: () => setRules([...rules, emptyCheckRule(rules.length, t('newRule'))])
        }, t('addRule'))))
}

function patchRule(rules, index, key, value) {
  return rules.map((rule, i) => i === index ? { ...rule, [key]: value } : rule)
}

export function ImportTemplate({ types, run, busy, notify, Button, controller, refresh, t }) {
  const React = require('react')
  const { Input } = primitives()
  const inputRef = React.useRef(null)
  const [file, setFile] = React.useState(null)
  const [result, setResult] = React.useState(null)
  const [templateName, setTemplateName] = React.useState('')
  const [documentType, setDocumentType] = React.useState('')
  const [drag, setDrag] = React.useState(false)

  const pickFile = chosen => {
    if (!chosen) return
    if (!/\.docx$/i.test(chosen.name)) {
      notify?.error?.(t('extractDropHint'))
      return
    }
    setFile(chosen)
    setResult(null)
  }

  const extract = () => {
    if (!file || busy) return
    file.arrayBuffer().then(buffer => run(() => request('POST', '/api/plugin/taichi_official_doc/templates/extract', {
      filename: file.name,
      name: file.name.replace(/\.docx$/i, ''),
      bytes: Array.from(new Uint8Array(buffer))
    }).then(payload => {
      setResult(payload)
      setTemplateName(payload.template_name || payload.name || '')
      setDocumentType(payload.document_type || payload.id || '')
      return payload
    }), { success: t('extractedOk') }))
  }

  const save = () => {
    if (!result || !templateName.trim() || !documentType.trim()) return
    run(() => request('POST', '/api/plugin/taichi_official_doc/templates/create', {
      name: templateName.trim(),
      id: documentType.trim(),
      description: result.description || fill(t('extractDesc'), { name: templateName.trim() }),
      category: CAT_CUSTOM,
      icon: '📋',
      rules: result.rules || result.yaml_preview,
      yaml_content: result.yaml_content
    }).then(value => {
      refresh?.()
      controller.choose('templates')
      return value
    }), { success: t('createdOk') })
  }

  return React.createElement(PageShell, {
    title: t('importTitle')
  },
    React.createElement('div', { className: 'tod-card' },
      React.createElement('div', {
        className: 'tod-drop',
        role: 'button',
        tabIndex: 0,
        'data-active': drag ? 'true' : 'false',
        onClick: () => inputRef.current?.click(),
        onKeyDown: event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            inputRef.current?.click()
          }
        },
        onDragOver: event => { event.preventDefault(); setDrag(true) },
        onDragLeave: () => setDrag(false),
        onDrop: event => {
          event.preventDefault()
          setDrag(false)
          pickFile(event.dataTransfer.files?.[0])
        }
      },
        React.createElement('input', {
          ref: inputRef,
          className: 'tod-file-input',
          type: 'file',
          accept: '.docx',
          'aria-label': t('extractAria'),
          onChange: event => pickFile(event.target.files?.[0])
        }),
        file
          ? React.createElement(React.Fragment, null,
            React.createElement('strong', { className: 'tod-drop-title' }, file.name),
            React.createElement('span', { className: 'tod-drop-hint' }, `${(file.size / 1024).toFixed(1)} KB`))
          : React.createElement(React.Fragment, null,
            React.createElement('strong', { className: 'tod-drop-title' }, t('extractDrop')),
            React.createElement('span', { className: 'tod-drop-hint' }, t('extractDropHint')))),
      React.createElement('div', { className: 'tod-actions' },
        React.createElement(Button, {
          type: 'button', variant: 'primary', disabled: !file || busy, onClick: extract
        }, busy ? t('processing') : t('extractAction')))),
    result ? React.createElement(React.Fragment, null,
      React.createElement('div', { className: 'tod-card tod-section' },
        React.createElement('div', { className: 'tod-section-head' },
          React.createElement('h2', null, t('extracted')),
          React.createElement('span', { className: 'tod-badge' },
            fill(t('rulesCount'), {
              check: result.check_rules_count || 0,
              fix: result.fix_rules_count || 0
            }))),
        React.createElement('div', { className: 'tod-format-grid' },
          Object.entries(result.format_info || {}).map(([key, info]) =>
            React.createElement('div', { key, className: 'tod-format-chip' },
              React.createElement('strong', null, info.label || key),
              React.createElement('span', null, info.format || ''),
              info.count ? React.createElement('span', null, fill(t('segmentCount'), { n: info.count })) : null))),
        React.createElement('details', null,
          React.createElement('summary', null, t('yamlDetails')),
          React.createElement('pre', { className: 'tod-yaml' }, result.yaml_preview || result.rules || ''))),
      React.createElement('div', { className: 'tod-card tod-section' },
        React.createElement('h2', null, t('saveCustom')),
        React.createElement('div', { className: 'tod-cfg-grid' },
          React.createElement(Field, { label: t('templateName') },
            React.createElement(Input, {
              value: templateName, onChange: event => setTemplateName(event.target.value)
            })),
          React.createElement(Field, { label: t('typeId') },
            React.createElement(Input, {
              value: documentType,
              list: 'tod-doc-types',
              placeholder: t('typePlaceholder'),
              onChange: event => setDocumentType(event.target.value)
            }))),
        React.createElement('datalist', { id: 'tod-doc-types' },
          (types || []).map(item => React.createElement('option', {
            key: item.id, value: item.id
          }, item.name || item.id))),
        React.createElement('div', { className: 'tod-actions' },
          React.createElement(Button, {
            type: 'button', variant: 'primary',
            disabled: busy || !templateName.trim() || !documentType.trim(),
            onClick: save
          }, busy ? t('processing') : t('saveRules'))))) : null)
}

export function TemplateRulesEdit({ templateId, templates, run, busy, notify, Button, controller, refresh, t }) {
  const React = require('react')
  const meta = (templates || []).find(item => item.id === templateId)
  const [yamlText, setYamlText] = React.useState('')
  const [loading, setLoading] = React.useState(true)
  const [loadFailed, setLoadFailed] = React.useState(false)

  React.useEffect(() => {
    if (!templateId) return
    let cancelled = false
    setLoading(true)
    setLoadFailed(false)
    request('GET', `/api/plugin/taichi_official_doc/templates/rule?id=${encodeURIComponent(templateId)}`)
      .then(payload => {
        if (cancelled) return
        setYamlText(payload.yaml_text || '')
        setLoading(false)
      })
      .catch(err => {
        if (cancelled) return
        setLoadFailed(true)
        setLoading(false)
        notify?.error?.(err instanceof Error ? err.message : t('loadFailed'))
      })
    return () => { cancelled = true }
  }, [templateId, t, notify])

  if (!templateId) {
    return React.createElement(PageShell, {
      title: t('templates-rules'),
      actions: React.createElement(Button, {
        type: 'button', variant: 'outline', onClick: () => controller.choose('templates')
      }, t('back'))
    }, React.createElement(EmptyState, { title: t('noTemplate') }))
  }

  return React.createElement(PageShell, {
    title: fill(t('rulesEditTitle'), { name: meta?.name || templateId }),
    actions: React.createElement(React.Fragment, null,
      React.createElement(Button, {
        type: 'button', variant: 'ghost',
        onClick: () => controller.choose('templates')
      }, t('back')),
      React.createElement(Button, {
        type: 'button', variant: 'primary',
        disabled: loading || loadFailed || busy,
        onClick: () => run(() => request('POST', '/api/plugin/taichi_official_doc/templates/rules', {
          id: templateId,
          rules: yamlText
        }).then(value => { refresh?.(); return value }), { success: t('savedOk') })
      }, busy ? t('processing') : t('save')))
  },
    React.createElement('div', { className: 'tod-card tod-rule-meta' },
      React.createElement('div', null,
        React.createElement('span', null, t('templateNameLabel')),
        React.createElement('strong', null, meta?.name || templateId)),
      React.createElement('div', null,
        React.createElement('span', null, t('docTypeLabel')),
        React.createElement('strong', null, templateId))),
    loading ? React.createElement(LoadingState, { text: t('loadingRules') })
      : loadFailed ? React.createElement(EmptyState, { title: t('loadFailed') })
        : React.createElement('textarea', {
          className: 'tod-yaml-edit',
          'aria-label': t('yamlAria'),
          value: yamlText,
          onChange: event => setYamlText(event.target.value)
        }))
}

export function RulesManage({ Button, run, busy, notify, refresh, t }) {
  const React = require('react')
  const { Input } = primitives()
  const [source, setSource] = React.useState('all')
  const [rules, setRules] = React.useState([])
  const [loading, setLoading] = React.useState(true)
  const [detail, setDetail] = React.useState(null)
  const [importOpen, setImportOpen] = React.useState(false)
  const [importKey, setImportKey] = React.useState('')
  const [importYaml, setImportYaml] = React.useState('')

  const load = React.useCallback(() => {
    setLoading(true)
    request('GET', `/api/plugin/taichi_official_doc/rules?source=${encodeURIComponent(source)}`)
      .then(payload => {
        setRules(payload.rules || [])
        setLoading(false)
      })
      .catch(error => {
        setRules([])
        setLoading(false)
        notify?.error?.(error instanceof Error ? error.message : t('loadFailed'))
      })
  }, [source, notify, t])

  React.useEffect(() => { load() }, [load])

  const exportRuleFile = rule => run(() => request('POST', '/api/plugin/taichi_official_doc/rules/export', {
    key: rule.key,
    source_type: rule.source_type
  }).then(payload => {
    const blob = new Blob([payload.yaml_text || ''], { type: 'text/yaml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${rule.key}.yaml`
    a.click()
    URL.revokeObjectURL(url)
    return payload
  }), { success: t('downloadedOk') })

  const sourceName = value => (value === 'official' ? t('sourceOfficial') : t('sourceUser'))

  return React.createElement(PageShell, {
    title: t('rulesTitle'),
    actions: React.createElement(Button, {
      type: 'button', variant: 'outline', onClick: () => setImportOpen(true)
    }, t('importRules')),
    toolbar: React.createElement(Filters, {
      id: 'tod-rule-source',
      label: t('sourceLabel'),
      value: source,
      options: [
        { value: 'all', label: t('sourceAll') },
        { value: 'official', label: t('sourceOfficial') },
        { value: 'user', label: t('sourceUser') }
      ],
      onChange: setSource
    })
  },
    loading ? React.createElement(LoadingState, { text: t('loading') })
      : rules.length === 0
        ? React.createElement(EmptyState, { title: t('emptyRules'), hint: t('emptyRulesHint') })
        : React.createElement('div', { className: 'tod-grid' }, rules.map(rule =>
          React.createElement('div', { key: `${rule.source_type}-${rule.key}`, className: 'tod-card tod-tpl-card' },
            React.createElement('div', { className: 'tod-tpl-card-head' },
              React.createElement('span', { className: `tod-badge tod-source-${rule.source_type}` }, sourceName(rule.source_type)),
              React.createElement('span', { className: 'tod-badge' }, rule.enabled ? t('enabled') : t('disabled'))),
            React.createElement('h2', null, rule.name),
            React.createElement('p', null, fill(t('keyLabel'), { key: rule.key })),
            React.createElement('p', null, fill(t('sizeLabel'), { size: (rule.size / 1024).toFixed(2) })),
            React.createElement('div', { className: 'tod-tpl-actions' },
              React.createElement(Button, {
                type: 'button', variant: 'outline', size: 'sm',
                disabled: busy,
                onClick: () => request('GET', `/api/plugin/taichi_official_doc/rules/item?key=${encodeURIComponent(rule.key)}&source_type=${encodeURIComponent(rule.source_type)}`)
                  .then(setDetail)
                  .catch(error => {
                    setDetail(null)
                    notify?.error?.(error instanceof Error ? error.message : t('loadFailed'))
                  })
              }, t('view')),
              React.createElement(Button, {
                type: 'button', variant: 'ghost', size: 'sm',
                disabled: busy,
                onClick: () => exportRuleFile(rule)
              }, t('export')),
              rule.source_type === 'user' ? React.createElement(Button, {
                type: 'button', variant: 'ghost', size: 'sm',
                disabled: busy,
                onClick: () => run(() => request('POST', '/api/plugin/taichi_official_doc/rules/delete', { key: rule.key })
                  .then(value => { load(); refresh?.(); return value }), { success: t('deletedOk') })
              }, t('delete')) : null)))),
    React.createElement(AppModal, {
      open: !!detail,
      title: t('ruleDetail'),
      closeLabel: t('close'),
      wide: true,
      onClose: () => setDetail(null),
      footer: modalActions(React.createElement(Button, {
        type: 'button', variant: 'outline', onClick: () => setDetail(null)
      }, t('close')))
    },
      detail ? React.createElement(React.Fragment, null,
        React.createElement('p', null, fill(t('keyLabel'), { key: detail.key })),
        React.createElement('p', null, fill(t('ruleType'), { type: sourceName(detail.source_type) })),
        detail.content?.name ? React.createElement('p', null, fill(t('ruleNameLine'), { name: detail.content.name })) : null,
        detail.content?.check_rules ? React.createElement(React.Fragment, null,
          React.createElement('h2', null, fill(t('checkRules'), { n: detail.content.check_rules.length })),
          detail.content.check_rules.slice(0, 12).map((rule, index) =>
            React.createElement('div', { key: index, className: 'tod-rule-row' },
              React.createElement('strong', null, rule.name || rule.id),
              React.createElement('span', null, rule.message || '')))) : null,
        detail.content?.fix_rules ? React.createElement('p', null,
          fill(t('fixRules'), { n: detail.content.fix_rules.length })) : null) : null),
    React.createElement(AppModal, {
      open: importOpen,
      title: t('importRules'),
      closeLabel: t('close'),
      onClose: () => setImportOpen(false),
      footer: modalActions([
        React.createElement(Button, { key: 'cancel', type: 'button', variant: 'outline', onClick: () => setImportOpen(false) }, t('cancel')),
        React.createElement(Button, {
          key: 'import', type: 'button', variant: 'primary',
          disabled: busy,
          onClick: () => run(() => request('POST', '/api/plugin/taichi_official_doc/rules/import', {
            key: importKey.trim(),
            yaml_text: importYaml
          }).then(value => {
            setImportOpen(false)
            setImportKey('')
            setImportYaml('')
            load()
            refresh?.()
            return value
          }), { success: t('importedOk') })
        }, busy ? t('processing') : t('importAction'))
      ])
    },
      React.createElement(Field, { label: t('importKey') },
        React.createElement(Input, {
          value: importKey, placeholder: t('importKeyPh'),
          onChange: event => setImportKey(event.target.value)
        })),
      React.createElement(Field, { label: t('yamlContent') },
        React.createElement('textarea', {
          value: importYaml, placeholder: t('yamlPlaceholder'),
          onChange: event => setImportYaml(event.target.value)
        }))))
}

/** @deprecated 兼容旧引用 */
export function Templates(props) {
  return TemplatesBrowse(props)
}

export function About({ meta, t }) {
  const React = require('react')
  return React.createElement(PageShell, {
    title: t('aboutTitle')
  },
    React.createElement('div', { className: 'tod-about' },
      React.createElement('p', null, fill(t('aboutDesc'), { version: meta?.version || '' })),
      React.createElement('p', null, t('aboutBody1')),
      React.createElement('p', null, t('aboutBody2')),
      React.createElement('p', null, t('aboutBody3')),
      React.createElement('p', null, fill(t('aboutRules'), { n: meta?.rules ?? '-' })),
      React.createElement('p', null, t('aboutTemplates'))))
}
