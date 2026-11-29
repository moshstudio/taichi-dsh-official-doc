import { request } from './api.js'

export function normalizeSelection(value) {
  if (!value || typeof value !== 'object') return null
  const provider = String(value.provider ?? '').trim()
  const model = String(value.model ?? '').trim()
  if (!provider || !model) return null
  const reasoningEffort = String(value.reasoningEffort ?? '').trim()
  return reasoningEffort
    ? { provider, model, reasoningEffort }
    : { provider, model }
}

export function selectionKey(selection) {
  const next = normalizeSelection(selection)
  return next ? `${next.provider}::${next.model}` : ''
}

export function findModelEntry(groups, selection) {
  const next = normalizeSelection(selection)
  if (!next) return null
  for (const group of groups ?? []) {
    if (group.id !== next.provider) continue
    const model = (group.models ?? []).find(item => item.id === next.model)
    if (model) return { group, model }
  }
  return null
}

export function resolveSelection(preferred, catalog) {
  const groups = catalog?.groups ?? []
  const requested = normalizeSelection(preferred)
  if (requested && findModelEntry(groups, requested)) return requested
  const current = normalizeSelection(catalog?.selection ?? catalog?.default)
  if (current && findModelEntry(groups, current)) return current
  const first = groups[0]?.models?.[0]
  return first ? { provider: groups[0].id, model: first.id } : null
}

export async function fetchAiCatalog() {
  const payload = await request('GET', '/api/plugin/taichi_official_doc/ai/models')
  const groups = Array.isArray(payload?.groups) ? payload.groups : []
  return {
    groups,
    failures: Array.isArray(payload?.failures) ? payload.failures : [],
    selection: normalizeSelection(payload?.selection),
    default: normalizeSelection(payload?.default),
    source: payload?.source || 'host'
  }
}

export async function selectAiCatalogModel(selection) {
  const payload = await request('POST', '/api/plugin/taichi_official_doc/ai/models/select', {
    selection: normalizeSelection(selection)
  })
  return {
    selection: normalizeSelection(payload?.selection),
    catalog: payload?.catalog,
    synced: payload?.synced !== false
  }
}

function selectionWithDefaultEffort(group, model, effort) {
  const base = { provider: group.id, model: model.id }
  const chosen = effort === undefined
    ? model?.reasoning?.defaultEffort
    : effort
  return chosen === undefined || chosen === ''
    ? base
    : { ...base, reasoningEffort: chosen }
}

function effortLabel(t, effort) {
  if (effort === undefined || effort === '') return t('aiEffortDefault')
  const key = `aiEffort_${effort}`
  const text = t(key)
  return text && text !== key ? text : String(effort)
}

/** 与主聊天类似：按提供方分组，可选推理强度。 */
export function AiModelSelect({
  groups = [],
  value,
  onChange,
  t,
  loading = false,
  className = 'tod-ai-model',
  fullWidth = false
}) {
  const React = require('react')
  const { Button, Menu, IconChevronDownOutlineRegular } = require('@deepseek-ai/dsh-client-ui-primitives')
  const [open, setOpen] = React.useState(false)
  const entry = findModelEntry(groups, value)
  const unavailable = !loading && groups.every(group => !(group.models ?? []).length)
  const disabled = loading || unavailable
  const label = t('aiModel')
  const modelName = entry?.model?.name || value?.model || ''
  const providerName = entry?.group?.name || value?.provider || ''
  const effort = value?.reasoningEffort
  const display = loading
    ? t('aiModelsLoading')
    : unavailable
      ? t('aiModelsUnavailable')
      : modelName
        ? (effort
          ? `${modelName} · ${effortLabel(t, effort)}`
          : (providerName ? `${providerName} · ${modelName}` : modelName))
        : t('aiSelectModel')
  const wrapClass = fullWidth
    ? (className ? `${className} tod-ai-model-full` : 'tod-ai-model-full')
    : className

  const items = []
  for (const group of groups) {
    const models = group.models ?? []
    if (!models.length) continue
    items.push({ type: 'label', id: `provider:${group.id}`, text: group.name || group.id })
    for (const model of models) {
      const efforts = model?.reasoning?.efforts ?? []
      const id = selectionKey({ provider: group.id, model: model.id })
      if (efforts.length) {
        items.push({
          id,
          label: model.name || model.id,
          submenu: [
            {
              id: `${id}::default`,
              label: effortLabel(t, model.reasoning?.defaultEffort)
            },
            ...efforts.map(item => ({
              id: `${id}::${item.id}`,
              label: item.name || item.id
            }))
          ]
        })
      } else {
        items.push({ id, label: model.name || model.id })
      }
    }
  }

  if (disabled) {
    return React.createElement('span', { className: wrapClass ? `tod-dropdown ${wrapClass}` : 'tod-dropdown' },
      React.createElement(Button, {
        type: 'button',
        variant: 'outline',
        size: 'sm',
        className: 'tod-dropdown-trigger',
        'aria-label': label,
        disabled: true
      }, React.createElement('span', { className: 'tod-dropdown-value' }, display)))
  }

  const close = () => setOpen(false)
  const pick = (group, model, effortId) => {
    const next = selectionWithDefaultEffort(
      group,
      model,
      effortId === undefined || effortId === 'default' ? model?.reasoning?.defaultEffort : effortId
    )
    if (selectionKey(next) !== selectionKey(value)
      || String(next.reasoningEffort || '') !== String(value?.reasoningEffort || '')) {
      onChange?.(next)
    }
  }

  return React.createElement(Menu, {
    open,
    onClose: close,
    selectedId: selectionKey(value),
    items,
    autoFocus: true,
    align: 'start',
    side: 'bottom',
    portal: true,
    minWidthFromAnchor: true,
    dense: true,
    compact: true,
    className: wrapClass ? `tod-dropdown ${wrapClass}` : 'tod-dropdown',
    onSelect: nextId => {
      close()
      const text = String(nextId ?? '')
      for (const group of groups) {
        for (const model of group.models ?? []) {
          const base = selectionKey({ provider: group.id, model: model.id })
          if (text === base) {
            pick(group, model)
            return
          }
          if (text.startsWith(`${base}::`)) {
            pick(group, model, text.slice(base.length + 2))
            return
          }
        }
      }
    },
    anchor: React.createElement(Button, {
      type: 'button',
      variant: 'outline',
      size: 'sm',
      className: 'tod-dropdown-trigger',
      'aria-label': label,
      'aria-expanded': open ? 'true' : 'false',
      'aria-haspopup': 'menu',
      onClick: () => setOpen(prev => !prev),
      onKeyDown: event => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault()
          setOpen(true)
        }
      }
    },
      React.createElement('span', { className: 'tod-dropdown-value' }, display),
      React.createElement(IconChevronDownOutlineRegular, { size: 12 }))
  })
}
