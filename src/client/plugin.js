import { NS, STYLE_ID, copy, navGroups } from './copy.js'
import { CSS } from './styles.js'
import { failed, request } from './api.js'
import { fetchAiCatalog, normalizeSelection, resolveSelection, selectAiCatalogModel } from './ai-model.js'
import { PreviewModal } from './preview.js'
import {
  About, ImportTemplate, RulesManage, TemplateRulesEdit, TemplatesBrowse
} from './pages.js'
import { ArrangeView, MarkdownView, ProcessView, Review, Workspace } from './views.js'

export const inject = ['slots', 'locale']

/** 仅把带作业 id 的检查结果写回校审；AI 分析的 issues / 模型名不能覆盖当前文档。 */
export function documentUpdateFrom(value) {
  const model = value?.model && typeof value.model === 'object' && Array.isArray(value.model.paragraphs)
    ? value.model
    : null
  if (!(value?.id && Array.isArray(value.issues))) return { job: null, model }
  const job = value.bytes
    ? {
      id: value.id,
      type: value.type,
      filename: value.documentFilename || value.filename,
      issues: value.issues,
      model
    }
    : value
  return { job, model }
}

export function apply(ctx) {
  const state = { open: false, section: 'workspace', docId: null, listeners: new Set() }
  let cached = { open: state.open, section: state.section, docId: state.docId }
  const publish = () => {
    cached = { open: state.open, section: state.section, docId: state.docId }
    for (const listener of state.listeners) listener()
  }
  const controller = {
    open: () => { state.open = true; publish() },
    close: () => { state.open = false; publish() },
    toggle: () => { state.open = !state.open; publish() },
    choose: (section, docId = null) => {
      state.section = section
      state.docId = docId
      state.open = true
      publish()
    },
    layout: () => ctx.get('layout'),
    subscribe: listener => { state.listeners.add(listener); return () => state.listeners.delete(listener) },
    getSnapshot: () => cached
  }
  const t = ctx.locale.bind(NS)

  ctx.effect(() => ctx.locale.register(NS, copy), 'taichi-official-doc: locale')
  ctx.effect(() => ensureStyles(), 'taichi-official-doc: styles')
  ctx.effect(() => {
    const home = () => { controller.close(); ctx.get('layout')?.selectPanel?.(null) }
    document.addEventListener('dsh-activity-home', home)
    return () => document.removeEventListener('dsh-activity-home', home)
  }, 'taichi-official-doc: home')

  ctx.slots.inject('shell.activity.main', () => ctx.slots.register({
    name: 'shell.activity.main',
    id: 'taichi-official-doc',
    order: 30,
    locale: NS,
    inject: () => ({ controller, t })
  }, ActivityButton))

  ctx.effect(() => seatSidebar(controller), 'taichi-official-doc: sidebar')

  ctx.slots.inject('main', () => ctx.slots.register({
    name: 'main',
    key: 'taichi-official-doc',
    locale: NS,
    inject: () => ({ controller, t })
  }, Page))
}

export function ensureStyles() {
  if (typeof document === 'undefined' || !document.head?.appendChild) return () => {}
  const existing = document.querySelector(`style[data-plugin-css="${STYLE_ID}"]`)
  if (existing) {
    if (existing.textContent !== CSS) existing.textContent = CSS
    return () => existing.remove()
  }
  const style = document.createElement('style')
  style.dataset.plugin = STYLE_ID
  style.dataset.pluginCss = STYLE_ID
  style.textContent = CSS
  document.head.appendChild(style)
  return () => style.remove()
}

function ActivityButton({ controller, t, bindTip }) {
  const React = require('react')
  const selected = React.useSyncExternalStore(
    controller.subscribe,
    () => controller.getSnapshot().open
  )
  const openPage = () => {
    document.dispatchEvent(new Event('dsh-activity-home'))
    document.dispatchEvent(new CustomEvent('dsh-activity-sidebar', { detail: { mode: 'expanded' } }))
    const layout = controller.layout?.()
    layout?.selectPanel?.('taichi-official-doc')
    controller.open()
  }
  const props = {
    type: 'button',
    'data-dsh-activity': '',
    'aria-label': t('name'),
    'aria-current': selected ? 'page' : undefined,
    'data-selected': selected ? 'true' : 'false',
    onClick: openPage
  }
  return React.createElement('button', typeof bindTip === 'function' ? bindTip(props) : props,
    React.createElement('span', { 'data-dsh-activity-glyph': '', key: selected ? 'on' : 'off' },
      activityGlyph(React, selected)))
}

function Page({ controller, t }) {
  const React = require('react')
  const { createPortal } = require('react-dom')
  const { Button, Toast } = require('@deepseek-ai/dsh-client-ui-primitives')
  const openLocal = React.useSyncExternalStore(controller.subscribe, () => controller.getSnapshot().open)
  const section = React.useSyncExternalStore(controller.subscribe, () => controller.getSnapshot().section)
  const docId = React.useSyncExternalStore(controller.subscribe, () => controller.getSnapshot().docId)
  const panel = React.useSyncExternalStore(subscribePanel(controller), panelSnapshot(controller))
  const open = openLocal || panel === 'taichi-official-doc'
  const [toast, setToast] = React.useState(null)
  const [pending, setPending] = React.useState(0)
  const [loadingDoc, setLoadingDoc] = React.useState(false)
  const [result, setResult] = React.useState(null)
  const [previewModel, setPreviewModel] = React.useState(null)
  const [history, setHistory] = React.useState([])
  const [templates, setTemplates] = React.useState([])
  const [types, setTypes] = React.useState([])
  const [stats, setStats] = React.useState(null)
  const [meta, setMeta] = React.useState(null)
  const [markdown, setMarkdown] = React.useState('')
  const [markdownType, setMarkdownType] = React.useState('notice')
  const [aiDrafting, setAiDrafting] = React.useState(false)
  const [showPreview, setShowPreview] = React.useState(false)
  const [sidebarHost, setSidebarHost] = React.useState(null)
  const [aiGroups, setAiGroups] = React.useState([])
  const [aiSelection, setAiSelectionState] = React.useState(null)
  const [aiModelsLoading, setAiModelsLoading] = React.useState(false)
  const toastSeq = React.useRef(0)

  const notify = React.useMemo(() => {
    const show = (text, tone) => {
      if (!text) return
      toastSeq.current += 1
      setToast({ key: toastSeq.current, text: String(text), tone })
    }
    return {
      info: text => show(text),
      error: text => show(text),
      success: text => show(text, 'success')
    }
  }, [])

  const setAiSelection = React.useCallback(next => {
    const selection = normalizeSelection(next)
    // 先落本地，保证分析/润色立刻可用；再尽力同步宿主默认模型。
    setAiSelectionState(selection)
    if (!selection) return Promise.resolve(selection)
    return selectAiCatalogModel(selection)
      .then(payload => {
        const saved = normalizeSelection(payload?.selection) ?? selection
        setAiSelectionState(saved)
        if (payload?.catalog?.groups) setAiGroups(payload.catalog.groups)
        return saved
      })
      .catch(() => selection)
  }, [])

  React.useLayoutEffect(ensureStyles, [])
  React.useEffect(() => {
    const syncHost = () => setSidebarHost(document.querySelector(HOST_SELECTOR))
    syncHost()
    const observer = new MutationObserver(syncHost)
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])
  React.useEffect(() => {
    if (!open) return
    refreshLists(setHistory, setTemplates, setTypes, setStats, setMeta, notify, t)
  }, [open, t, notify])

  React.useEffect(() => {
    if (!open) return
    let cancelled = false
    setAiModelsLoading(true)
    fetchAiCatalog()
      .then(catalog => {
        if (cancelled) return
        setAiGroups(catalog.groups)
        setAiSelectionState(resolveSelection(catalog.selection, catalog))
      })
      .catch(() => {
        if (cancelled) return
        setAiGroups([])
        setAiSelectionState(null)
      })
      .finally(() => {
        if (!cancelled) setAiModelsLoading(false)
      })
    return () => { cancelled = true }
  }, [open])

  React.useEffect(() => {
    if (!open || !docId) return
    if (section === 'templates-rules' || section === 'templates' || section === 'templates-import' || section === 'rules') return
    let cancelled = false
    setLoadingDoc(true)
    request('GET', `/api/plugin/taichi_official_doc/job?id=${encodeURIComponent(docId)}`)
      .then(payload => {
        if (cancelled) return
        setResult(payload)
        setPreviewModel(payload.model)
      })
      .catch(error => {
        if (cancelled) return
        notify.error(failed(error, t('requestFailed')).text)
      })
      .finally(() => {
        if (!cancelled) setLoadingDoc(false)
      })
    return () => { cancelled = true }
  }, [open, docId, section, t, notify])

  if (!open) return null

  const busy = pending > 0 || loadingDoc
  const run = (action, options = {}) => {
    setPending(count => count + 1)
    return Promise.resolve()
      .then(() => action())
      .then(value => {
        const update = documentUpdateFrom(value)
        if (update.job) setResult(update.job)
        if (update.model) setPreviewModel(update.model)
        refreshLists(setHistory, setTemplates, setTypes, setStats, setMeta, notify, t)
        if (options.success) notify.success(options.success)
        else if (options.info) notify.info(options.info)
        return value
      })
      .catch(error => {
        notify.error(failed(error, t('requestFailed')).text)
        throw error
      })
      .finally(() => setPending(count => Math.max(0, count - 1)))
  }

  const props = {
    result, setResult, previewModel, setPreviewModel, history, templates, types, stats, meta,
    markdown, setMarkdown, markdownType, setMarkdownType, showPreview, setShowPreview,
    aiDrafting, setAiDrafting,
    aiGroups, aiSelection, setAiSelection, aiModelsLoading,
    run, busy, loadingDoc, notify, Button, controller, t,
    templateId: section === 'templates-rules' ? docId : null,
    refresh: () => refreshLists(setHistory, setTemplates, setTypes, setStats, setMeta, notify, t)
  }

  return React.createElement(React.Fragment, null,
    sidebarHost ? createPortal(React.createElement(SectionNav, { section, t, controller, wide: true }), sidebarHost) : null,
    React.createElement('section', { 'data-taichi-official-doc': '', role: 'region', 'aria-label': t('name') },
      view(section, props),
      showPreview ? React.createElement(PreviewModal, {
        model: previewModel,
        onClose: () => setShowPreview(false),
        Button,
        t
      }) : null),
    toast ? React.createElement(Toast, {
      key: toast.key,
      text: toast.text,
      tone: toast.tone,
      holdMs: toast.tone === 'success' ? 2400 : 4200,
      onDone: () => setToast(current => (current?.key === toast.key ? null : current))
    }) : null)
}

function refreshLists(setHistory, setTemplates, setTypes, setStats, setMeta, notify, t) {
  Promise.all([
    request('GET', '/api/plugin/taichi_official_doc/history'),
    request('GET', '/api/plugin/taichi_official_doc/templates'),
    request('GET', '/api/plugin/taichi_official_doc/types'),
    request('GET', '/api/plugin/taichi_official_doc/stats'),
    request('GET', '/api/plugin/taichi_official_doc/meta')
  ]).then(([history, templates, types, stats, meta]) => {
    setHistory(history)
    setTemplates(templates)
    setTypes(types)
    setStats(stats)
    setMeta(meta)
  }).catch(error => notify?.error?.(failed(error, t?.('requestFailed')).text))
}

function subscribePanel(controller) {
  return listener => controller.layout?.()?.panelInfo?.subscribe?.(listener) ?? (() => {})
}

function panelSnapshot(controller) {
  return () => controller.layout?.()?.panelInfo?.getSnapshot?.().activePanelId ?? null
}

function view(section, props) {
  const React = require('react')
  const { LoadingState } = require('./ui.js')
  if (props.loadingDoc && (section === 'review' || section === 'process')) {
    return React.createElement(LoadingState, { text: props.t('loadingReview') })
  }
  if (section === 'workspace') return React.createElement(Workspace, props)
  if (section === 'process') return React.createElement(ProcessView, props)
  if (section === 'review') return React.createElement(Review, props)
  if (section === 'markdown') return React.createElement(MarkdownView, props)
  if (section === 'arrange') return React.createElement(ArrangeView, props)
  if (section === 'templates') return React.createElement(TemplatesBrowse, props)
  if (section === 'templates-import') return React.createElement(ImportTemplate, props)
  if (section === 'rules') return React.createElement(RulesManage, props)
  if (section === 'templates-rules') return React.createElement(TemplateRulesEdit, props)
  if (section === 'about') return React.createElement(About, props)
  return React.createElement(Workspace, props)
}

const WORKSPACES_ANCHOR = '[data-slot="sidebar.workspaces"]'
const CHROME_ANCHORS = [
  '[data-slot="sidebar.brand.mark"]',
  '[data-slot="sidebar.brand.name"]',
  '[data-slot="sidebar.footer.action"]',
  '[data-slot="sidebar.settings"]'
]
const ROOT_ATTR = 'data-tod-sidebar-root'
const REGION_ATTR = 'data-tod-sidebar-region'
const HIDE_ATTR = 'data-tod-sidebar-hide'
const HOST_SELECTOR = '[data-tod-sidebar-host]'

function seatSidebar(controller) {
  let root
  let host
  let region
  let hidden = []
  let scheduled = 0
  const paint = () => {
    const open = controller.getSnapshot().open
    document.documentElement.toggleAttribute('data-tod-active', open)
    const nextRoot = sidebarRoot()
    const nextRegion = nextRoot ? regionSeat(nextRoot) : undefined
    if (!nextRoot || !nextRegion) return
    if (root !== nextRoot) {
      clearOverlay()
      root = nextRoot
      root.setAttribute(ROOT_ATTR, '')
    }
    if (region !== nextRegion) {
      region?.removeAttribute(REGION_ATTR)
      region = nextRegion
      region.setAttribute(REGION_ATTR, '')
    }
    host = placeHost(region, host)
    hidden = open ? hideSessionSurface(root, hidden) : releaseHidden(hidden)
  }
  const schedule = () => {
    if (scheduled !== 0) return
    scheduled = window.setTimeout(() => {
      scheduled = 0
      paint()
    }, 0)
  }
  const observer = new MutationObserver(schedule)
  observer.observe(document.body, { childList: true, subtree: true })
  const stop = controller.subscribe(paint)
  paint()
  return () => {
    stop()
    observer.disconnect()
    if (scheduled !== 0) window.clearTimeout(scheduled)
    clearOverlay()
    document.documentElement.removeAttribute('data-tod-active')
  }

  function clearOverlay() {
    host?.remove()
    host = undefined
    region?.removeAttribute(REGION_ATTR)
    region = undefined
    root?.removeAttribute(ROOT_ATTR)
    root = undefined
    for (const block of hidden) block.removeAttribute(HIDE_ATTR)
    hidden = []
  }

  function releaseHidden(previous) {
    for (const block of previous) block.removeAttribute(HIDE_ATTR)
    return []
  }
}

function placeHost(region, current) {
  if (current?.isConnected && current.parentElement === region) return current
  current?.remove()
  const host = document.createElement('div')
  host.setAttribute('data-tod-sidebar-host', '')
  region.append(host)
  return host
}

function sidebarRoot() {
  const region = seatOf(WORKSPACES_ANCHOR)
  if (!region) return undefined
  const action = newSessionButton()
  for (let candidate = region.parentElement; candidate && candidate !== document.body; candidate = candidate.parentElement) {
    if (candidate.hasAttribute('data-sidebar-scrollport')) continue
    const chrome = candidate.querySelector('[data-slot="sidebar.brand.mark"], [data-slot="sidebar.brand.name"], [data-slot="sidebar.footer.action"], [data-slot="sidebar.settings"]')
    const ownsChrome = chrome && blockHolding(candidate, chrome) !== candidate
    if ((action && candidate.contains(action)) || ownsChrome) return candidate
  }
  return region.parentElement ?? undefined
}

function regionSeat(root) {
  const anchored = seatOf(WORKSPACES_ANCHOR)
  return anchored && root.contains(anchored) && anchored !== root ? anchored : undefined
}

function seatOf(selector) {
  for (const anchor of document.querySelectorAll(selector)) {
    if (!anchor || anchor.nodeType !== 1 || !isVisible(anchor)) continue
    const seat = boxAncestor(anchor)
    if (seat && isVisible(seat)) return seat
  }
  return undefined
}

function boxAncestor(anchor) {
  let node = anchor.parentElement
  while (node) {
    if (!isContents(node)) return node
    node = node.parentElement
  }
  return undefined
}

function isContents(node) {
  const inline = node.getAttribute?.('style') ?? ''
  if (/display:\s*contents/.test(inline)) return true
  return typeof getComputedStyle === 'function' && getComputedStyle(node).display === 'contents'
}

function isVisible(node) {
  if (!node.isConnected) return false
  if (typeof getComputedStyle !== 'function') return true
  for (let cursor = node; cursor && cursor !== document.body; cursor = cursor.parentElement) {
    let display = ''
    try { display = getComputedStyle(cursor).display } catch { display = '' }
    if (display === 'none') return false
  }
  return true
}

function newSessionButton(root = document) {
  return Array.from(root.querySelectorAll('button')).find(button =>
    /new session|new chat|新建会话|新会话/.test(`${button.getAttribute('aria-label') ?? ''} ${button.textContent ?? ''}`.toLowerCase())
    && button.closest(WORKSPACES_ANCHOR) === null
    && isVisible(button))
}

function hideSessionSurface(root, previous) {
  const next = ['[data-slot="sidebar.panellist"]', '[data-slot="sidebar.quickSwitcher"]', '[data-slot="sidebar.primaryNavigation"]']
    .flatMap(selector => Array.from(root.querySelectorAll(selector)))
    .map(node => blockHolding(root, node))
    .filter((node, index, nodes) => node && nodes.indexOf(node) === index && !node.querySelector('[data-slot="sidebar.brand.mark"], [data-slot="sidebar.footer.action"], [data-slot="sidebar.settings"], [data-tod-sidebar-host]'))
  for (const block of previous) {
    if (!next.includes(block)) block.removeAttribute(HIDE_ATTR)
  }
  for (const block of next) block.setAttribute(HIDE_ATTR, '')
  return next
}

export const seatSidebarForTest = seatSidebar
export { HOST_SELECTOR }

function blockHolding(root, node) {
  return Array.from(root.children).find(child => child.nodeType === 1 && child.contains(node))
}

function SectionNav({ section, t, controller, wide }) {
  const React = require('react')
  const [templatesOpen, setTemplatesOpen] = React.useState(true)
  const templateActive = ['templates', 'templates-import', 'rules', 'templates-rules'].includes(section)
  React.useEffect(() => {
    if (templateActive) setTemplatesOpen(true)
  }, [templateActive])

  const renderSimple = id => React.createElement('button', {
    key: id,
    type: 'button',
    'aria-current': section === id || (section === 'arrange' && id === 'markdown') ? 'page' : undefined,
    onClick: () => controller.choose(id)
  },
    navIcon(React, id),
    React.createElement('span', { hidden: wide === false }, t(id)))

  const childLabel = id => (id === 'templates' ? t('templatesBrowse') : t(id))

  return React.createElement('nav', { 'data-tod-nav': '', 'data-wide': wide === false ? 'false' : 'true', 'aria-label': t('name') },
    navGroups.map((group, groupIndex) => React.createElement(React.Fragment, { key: groupIndex },
      wide === false || !group.label ? null : React.createElement('div', { className: 'tod-nav-label' }, t(group.label)),
      group.items.map(item => {
        if (typeof item === 'string') return renderSimple(item)
        const expanded = wide !== false && templatesOpen
        if (wide === false) {
          return React.createElement('button', {
            key: item.id,
            type: 'button',
            'aria-current': templateActive ? 'page' : undefined,
            title: t(item.id),
            onClick: () => controller.choose(item.children?.[0] || item.id)
          }, navIcon(React, item.id))
        }
        return React.createElement('div', { key: item.id, className: 'tod-nav-group' },
          React.createElement('div', { className: 'tod-nav-parent' },
            React.createElement('button', {
              type: 'button',
              'data-tod-nav-main': '',
              'aria-current': templateActive ? 'page' : undefined,
              onClick: () => controller.choose(item.children?.[0] || item.id)
            }, navIcon(React, item.id), React.createElement('span', null, t(item.id))),
            React.createElement('button', {
              type: 'button',
              className: 'tod-nav-toggle',
              'aria-label': templatesOpen ? t('navCollapse') : t('navExpand'),
              'aria-expanded': templatesOpen ? 'true' : 'false',
              onClick: () => setTemplatesOpen(open => !open)
            }, React.createElement('svg', {
              viewBox: '0 0 24 24', width: 14, height: 14, fill: 'none', stroke: 'currentColor',
              strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true
            }, React.createElement('path', { d: templatesOpen ? 'M6 9l6 6 6-6' : 'M9 6l6 6-6 6' })))),
          expanded ? React.createElement('div', { className: 'tod-nav-children' },
            item.children.map(child => React.createElement('button', {
              key: child,
              type: 'button',
              'aria-current': section === child || (section === 'templates-rules' && child === 'templates') ? 'page' : undefined,
              onClick: () => controller.choose(child)
            }, React.createElement('span', null, childLabel(child))))) : null)
      }))))
}

function navIcon(React, id) {
  return React.createElement('svg', {
    viewBox: '0 0 24 24', width: 16, height: 16, fill: 'none', stroke: 'currentColor',
    strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true
  }, React.createElement('path', { d: sectionIcon(id) }))
}

function activityGlyph(React, selected) {
  const page = 'M5 2h14v20H5z'
  const head = 'M8 6.2h8v1.7H8z'
  const lines = 'M8 11h8v1.3H8zM8 14.2h8v1.3H8zM8 17.4h5v1.3H8z'
  return React.createElement('svg', {
    viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', 'aria-hidden': true
  }, selected
    ? React.createElement('path', {
      fill: 'currentColor', fillRule: 'evenodd',
      d: `${page}${head}${lines}`
    })
    : [
      React.createElement('path', {
        key: 'page', d: page, fill: 'none', stroke: 'currentColor', strokeWidth: 1.6
      }),
      React.createElement('path', {
        key: 'head', d: 'M8 7h8', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8
      }),
      React.createElement('path', {
        key: 'lines', d: 'M8 11.6h8M8 14.8h8M8 18h5', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4
      })
    ])
}

function sectionIcon(id) {
  return {
    workspace: 'M4 10.5 12 4l8 6.5V20H4zM9 20v-6h6v6',
    process: 'M7 3h7l5 5v13H7zM14 3v5h5M9 13h6M9 17h6',
    markdown: 'M4 6h16M4 12h10M4 18h16',
    review: 'M8 4h8v3a4 4 0 0 1-8 0zM6 20l2.2-6h7.6L18 20M9 20h6',
    templates: 'M7 4h8l4 4v12H7zM15 4v4h4M9 12h6M9 16h4',
    'templates-import': 'M12 3v12M8 11l4 4 4-4M5 19h14',
    rules: 'M8 4h8v4H8zM6 10h12v10H6zM9 14h6M9 17h4',
    'templates-rules': 'M8 4h8v4H8zM6 10h12v10H6zM9 14h6M9 17h4',
    about: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01'
  }[id] || 'M7 4h8l4 4v12H7zM15 4v4h4'
}