import assert from 'node:assert/strict'
import test from 'node:test'
import { copy } from '../src/client/copy.js'
import { apply, documentUpdateFrom, HOST_SELECTOR, seatSidebarForTest } from '../src/client/plugin.js'
import { resolveSelection, selectionKey } from '../src/client/ai-model.js'
import { runAi } from '../src/client/session.js'
import { applicableAiIndexes, applyAiSelection, groupIssues } from '../src/client/views.js'

test('runAi 调用页内 AI 接口并返回文本', async () => {
  const previous = globalThis.fetch
  globalThis.fetch = async (url, init) => {
    assert.equal(url, '/api/plugin/taichi_official_doc/ai')
    assert.equal(JSON.parse(init.body).action, 'polish')
    assert.equal(JSON.parse(init.body).model, undefined)
    return {
      ok: true,
      json: async () => ({ text: '# 通知\n正文' })
    }
  }
  try {
    assert.deepEqual(await runAi('polish', '请润色'), { text: '# 通知\n正文' })
  } finally {
    globalThis.fetch = previous
  }
})

test('runAi 请求体携带宿主 selection', async () => {
  const previous = globalThis.fetch
  globalThis.fetch = async (url, init) => {
    assert.equal(url, '/api/plugin/taichi_official_doc/ai')
    assert.deepEqual(JSON.parse(init.body), {
      action: 'polish',
      prompt: '请润色',
      selection: { provider: 'taichi', model: 'chat-b' },
      provider: 'taichi',
      model: 'chat-b'
    })
    return {
      ok: true,
      json: async () => ({
        text: '# 通知\n正文',
        model: 'chat-b',
        provider: 'taichi',
        selection: { provider: 'taichi', model: 'chat-b' }
      })
    }
  }
  try {
    assert.deepEqual(
      await runAi('polish', '请润色', { provider: 'taichi', model: 'chat-b' }),
      {
        text: '# 通知\n正文',
        model: 'chat-b',
        provider: 'taichi',
        selection: { provider: 'taichi', model: 'chat-b' }
      }
    )
  } finally {
    globalThis.fetch = previous
  }
})

test('AI 分析结果不会覆盖校审作业', () => {
  assert.deepEqual(documentUpdateFrom({
    text: '{"summary":"ok"}',
    issues: [{ original: '甲', suggestion: '乙' }],
    model: 'chat-a',
    summary: 'ok'
  }), { job: null, model: null })
  const job = { id: 'job-1', issues: [{ id: 'CHK' }], model: { paragraphs: [{ text: '正文' }] } }
  assert.equal(documentUpdateFrom(job).job, job)
  assert.deepEqual(documentUpdateFrom(job).model.paragraphs[0].text, '正文')
  const fixed = {
    id: 'job-1',
    type: 'notice',
    filename: '公文-已修复.docx',
    documentFilename: '公文.docx',
    issues: [],
    model: { paragraphs: [{ text: '正文' }] },
    bytes: 'AAAA',
    report: { cleared: ['CHK-C013'], unfixed: [], remaining: 0 }
  }
  const update = documentUpdateFrom(fixed)
  assert.equal(update.job.filename, '公文.docx')
  assert.equal(update.job.bytes, undefined)
  assert.equal(update.job.issues, fixed.issues)
  assert.equal(update.model, fixed.model)
})

test('Markdown 改写包含精简和公文化', () => {
  assert.equal(copy.zh.concise, '精简')
  assert.equal(copy.zh.formal, '公文化')
  assert.match(copy.zh.dropMeta, /8 MiB/)
})

test('resolveSelection 保留合法偏好并在失效时回退首项', () => {
  const catalog = {
    groups: [{ id: 'taichi', models: [{ id: 'chat-a', name: 'A' }, { id: 'chat-b', name: 'B' }] }],
    selection: { provider: 'taichi', model: 'chat-a' }
  }
  assert.deepEqual(resolveSelection({ provider: 'taichi', model: 'chat-b' }, catalog), { provider: 'taichi', model: 'chat-b' })
  assert.deepEqual(resolveSelection({ provider: 'taichi', model: 'missing' }, catalog), { provider: 'taichi', model: 'chat-a' })
  assert.equal(resolveSelection(null, { groups: [] }), null)
  assert.equal(selectionKey({ provider: 'taichi', model: 'chat-b' }), 'taichi::chat-b')
})

test('应用 AI 建议后刷新校审结果并清掉已选项', () => {
  const result = { id: 'job-1', issues: [{ id: 'old' }], model: { paragraphs: [{ text: '今日' }] } }
  const aiIssues = [
    { original: '今日', suggestion: '明日' },
    { original: '保留', suggestion: '不动' }
  ]
  const next = applyAiSelection(result, {
    id: 'job-1',
    issues: [{ id: 'CHK-C023' }],
    model: { paragraphs: [{ text: '明日' }] }
  }, aiIssues, [0])
  assert.equal(next.result.issues[0].id, 'CHK-C023')
  assert.equal(next.result.model.paragraphs[0].text, '明日')
  assert.equal(next.aiIssues.length, 1)
  assert.equal(next.aiIssues[0].original, '保留')
  assert.deepEqual(next.aiSelected, [])
})

test('校审问题按规则号分组', () => {
  const groups = groupIssues([
    { id: 'CHK-C004', rule_id: 'CHK-C004', severity: 'P0', name: '正文字体', original: '甲' },
    { id: 'CHK-C004', rule_id: 'CHK-C004', severity: 'P0', name: '正文字体', original: '乙' },
    { id: 'CHK-C007', rule_id: 'CHK-C007', severity: 'P0', name: '标题字体', original: '标题' }
  ])
  assert.equal(groups.length, 2)
  assert.equal(groups[0].items.length, 2)
  assert.equal(groups[0].rule_id, 'CHK-C004')
  assert.equal(groups[0].fixable, true)
  const hinted = groupIssues([{ id: 'missing-date', rule_id: 'missing-date', fixable: false, name: '结构' }])
  assert.equal(hinted[0].fixable, false)
  assert.deepEqual(applicableAiIndexes([
    { original: '甲', suggestion: '乙' },
    { original: '丙' },
    { suggestion: '丁' },
    { original: '戊', suggestion: '己' }
  ]), [0, 3])
})

test('runAi 在空结果时报错', async () => {
  const previous = globalThis.fetch
  globalThis.fetch = async () => ({
    ok: true,
    json: async () => ({ text: '   ' })
  })
  try {
    await assert.rejects(() => runAi('polish', '请润色'), /没有返回可用内容/)
  } finally {
    globalThis.fetch = previous
  }
})

function stubDomAndReact() {
  const nodes = []
  const element = (tag = 'div') => {
    const node = {
      tag, id: '', dataset: {}, textContent: '', attributes: {}, children: [],
      nodeType: 1, parentElement: null, isConnected: true,
      setAttribute(name, value) { this.attributes[name] = String(value) },
      getAttribute(name) { return this.attributes[name] },
      hasAttribute(name) { return name in this.attributes },
      toggleAttribute(name, force) {
        const next = force ?? !this.hasAttribute(name)
        if (next) this.setAttribute(name, '')
        else this.removeAttribute(name)
        return next
      },
      removeAttribute(name) { delete this.attributes[name] },
      append(...items) {
        for (const item of items) this.insertBefore(item, null)
      },
      appendChild(item) { return this.insertBefore(item, null) },
      insertBefore(item, before) {
        item.parentElement = this
        const index = before ? this.children.indexOf(before) : -1
        if (index < 0) this.children.push(item)
        else this.children.splice(index, 0, item)
        return item
      },
      remove() {
        this.parentElement?.children.splice(this.parentElement.children.indexOf(this), 1)
        this.parentElement = null
      },
      querySelectorAll(selector) {
        return [this, ...walk(this)].filter(node => node.matches(selector))
      },
      querySelector(selector) { return this.querySelectorAll(selector)[0] ?? null },
      matches(selector) {
        if (selector === 'button') return this.tag === 'button'
        const tagged = selector.match(/^([a-z0-9-]+)?\[([^\]=]+)(?:=["']?([^"'\]]+)["']?)?\]$/i)
        if (tagged) {
          if (tagged[1] && this.tag !== tagged[1]) return false
          const name = tagged[2]
          if (!(name in this.attributes) && !(name === 'data-plugin-css' && this.dataset.pluginCss)) return false
          if (tagged[3] == null) return true
          return this.attributes[name] === tagged[3] || this.dataset.pluginCss === tagged[3]
        }
        const attribute = selector.match(/^\[([^\]=]+)/)?.[1]
        return attribute ? attribute in this.attributes : false
      },
      contains(other) { return this === other || this.children.some(child => child.contains(other)) },
      addEventListener() {},
      closest() { return null }
    }
    nodes.push(node)
    return node
  }
  const html = element('html')
  const body = element('body')
  const head = element('head')
  const listeners = new Map()
  globalThis.window = globalThis
  globalThis.document = {
    head, body, documentElement: html,
    listeners,
    addEventListener(type, listener) {
      const list = listeners.get(type) ?? new Set()
      list.add(listener)
      listeners.set(type, list)
    },
    removeEventListener(type, listener) {
      listeners.get(type)?.delete(listener)
    },
    createElement: tag => {
      const node = element(tag)
      node.dataset = new Proxy(node.dataset, {
        set(target, key, value) {
          target[key] = value
          if (key === 'pluginCss') node.attributes['data-plugin-css'] = String(value)
          if (key === 'plugin') node.attributes['data-plugin'] = String(value)
          return true
        }
      })
      return node
    },
    createElementNS: () => element('svg'),
    querySelectorAll: selector => walk(head).concat(walk(body), walk(html)).filter(node => node.matches(selector)),
    querySelector: selector => document.querySelectorAll(selector)[0] ?? null,
    dispatchEvent() { return true }
  }
  globalThis.MutationObserver = class {
    observe() {}
    disconnect() { this.disconnected = true }
  }
  globalThis.require = name => {
    if (name === 'react') return {
      createElement: (type, props, ...children) => ({
        type, props, children: typeof type === 'function' ? [type(props)] : children
      }),
      useState: value => [value, () => {}],
      useEffect: () => {},
      useLayoutEffect: () => {},
      useSyncExternalStore: (_subscribe, getSnapshot) => getSnapshot()
    }
    if (name === 'react-dom') return { createPortal: (node) => node }
    if (name === '@deepseek-ai/dsh-client-ui-primitives') {
      return {
        Button: (props) => ({ type: 'button', props }),
        Input: (props) => ({ type: 'input', props }),
        Menu: (props) => ({ type: 'menu', props }),
        MenuItemButton: (props) => ({ type: 'menuitem', props }),
        IconChevronDownOutlineRegular: () => null
      }
    }
    throw new Error(name)
  }
}

function applyAndCapture() {
  const registered = []
  const ctx = {
    locale: { register: () => () => {}, bind: () => key => key === 'name' ? '公文' : key },
    slots: {
      inject: (_name, register) => register(),
      register: (descriptor, component) => {
        // Capture the controller from the activity inject closure.
        const inject = descriptor.inject?.()
        registered.push({ descriptor, component, inject })
        return () => {}
      }
    },
    get: () => null,
    effect: callback => callback()
  }
  apply(ctx)
  return registered
}

test('活动栏注册真实 button[data-dsh-activity]，与生图/市场同槽', () => {
  stubDomAndReact()
  const registered = applyAndCapture()
  assert.equal(registered.length, 2)
  assert.equal(registered[0].descriptor.name, 'shell.activity.main')
  assert.equal(registered[0].descriptor.id, 'taichi-official-doc')
  assert.equal(registered.find(item => item.descriptor.name === 'main').descriptor.name, 'main')
  const button = registered[0].component({
    controller: {
      subscribe: listener => { listener(); return () => {} },
      getSnapshot: () => ({ open: false }),
      layout: () => null,
      open() {}
    },
    t: key => key === 'name' ? '公文' : key
  })
  assert.equal(button.type, 'button')
  assert.equal(button.props['data-dsh-activity'], '')
  assert.equal(button.props['aria-label'], '公文')
  assert.equal(typeof button.props.onClick, 'function')
})

test('getSnapshot 在未变更时返回同一引用，避免 React #185 踢掉活动栏座位', () => {
  stubDomAndReact()
  const registered = applyAndCapture()
  const controller = registered[0].inject.controller
  const first = controller.getSnapshot()
  const second = controller.getSnapshot()
  assert.equal(first, second)
  controller.open()
  const third = controller.getSnapshot()
  assert.notEqual(first, third)
  assert.equal(third.open, true)
  assert.equal(controller.getSnapshot(), third)
})

test('公文栏目覆盖宿主侧栏，不占用 sidebar.workspaces', () => {
  stubDomAndReact()
  const registered = applyAndCapture()
  assert.equal(registered.some(item => item.descriptor.name === 'sidebar.workspaces'), false)
  const html = document.documentElement
  const region = document.createElement('div')
  const column = document.createElement('div')
  const anchor = document.createElement('div')
  anchor.setAttribute('data-slot', 'sidebar.workspaces')
  anchor.setAttribute('style', 'display: contents')
  region.append(anchor)
  const scroll = document.createElement('div')
  scroll.setAttribute('data-sidebar-scrollport', '')
  scroll.append(region)
  column.append(scroll)
  const shell = document.createElement('div')
  const footer = document.createElement('div')
  footer.setAttribute('data-slot', 'sidebar.settings')
  footer.setAttribute('style', 'display: contents')
  shell.append(column)
  column.append(footer)
  document.body.append(shell)
  const controller = {
    open: false,
    listeners: new Set(),
    subscribe(listener) { this.listeners.add(listener); return () => this.listeners.delete(listener) },
    getSnapshot() { return { open: this.open } },
    setOpen(open) { this.open = open; for (const listener of this.listeners) listener() }
  }
  const release = seatSidebarForTest(controller)
  assert.equal(document.querySelector(HOST_SELECTOR)?.parentElement, region)
  controller.setOpen(true)
  const host = document.querySelector(HOST_SELECTOR)
  assert.equal(host?.parentElement, region)
  assert.equal(html.hasAttribute('data-tod-active'), true)
  controller.setOpen(false)
  assert.equal(document.querySelector(HOST_SELECTOR)?.parentElement, region)
  assert.equal(html.hasAttribute('data-tod-active'), false)
  release()
})

test('停用客户端插件时撤掉样式、首页监听、侧栏覆盖和槽位', () => {
  stubDomAndReact()
  const html = document.documentElement
  const region = document.createElement('div')
  const column = document.createElement('div')
  const anchor = document.createElement('div')
  anchor.setAttribute('data-slot', 'sidebar.workspaces')
  anchor.setAttribute('style', 'display: contents')
  region.append(anchor)
  const scroll = document.createElement('div')
  scroll.setAttribute('data-sidebar-scrollport', '')
  scroll.append(region)
  column.append(scroll)
  const shell = document.createElement('div')
  const footer = document.createElement('div')
  footer.setAttribute('data-slot', 'sidebar.settings')
  footer.setAttribute('style', 'display: contents')
  shell.append(column)
  column.append(footer)
  document.body.append(shell)

  const effects = []
  const slots = []
  const slotDisposers = []
  const ctx = {
    locale: { register: () => () => {}, bind: () => key => key === 'name' ? '公文' : key },
    slots: {
      inject: (_name, register) => {
        const dispose = register()
        if (typeof dispose === 'function') slotDisposers.push(dispose)
      },
      register: (descriptor, component) => {
        const item = { descriptor, component }
        slots.push(item)
        return () => {
          const index = slots.indexOf(item)
          if (index >= 0) slots.splice(index, 1)
        }
      }
    },
    get: () => null,
    effect(callback, label) {
      const dispose = callback()
      effects.push({ label, dispose: typeof dispose === 'function' ? dispose : () => {} })
    }
  }
  apply(ctx)
  assert.equal(document.querySelector('style[data-plugin-css="taichi-dsh-official-doc"]') != null, true)
  assert.equal((document.listeners.get('dsh-activity-home') ?? new Set()).size, 1)
  assert.equal(slots.length, 2)
  const controller = slots[0].descriptor.inject().controller
  controller.open()
  assert.equal(document.querySelector(HOST_SELECTOR)?.parentElement, region)
  assert.equal(html.hasAttribute('data-tod-active'), true)

  for (const item of effects.splice(0).reverse()) item.dispose()
  for (const dispose of slotDisposers.splice(0).reverse()) dispose()
  assert.equal(document.querySelector('style[data-plugin-css="taichi-dsh-official-doc"]'), null)
  assert.equal((document.listeners.get('dsh-activity-home') ?? new Set()).size, 0)
  assert.equal(document.querySelector(HOST_SELECTOR), null)
  assert.equal(html.hasAttribute('data-tod-active'), false)
  assert.equal(slots.length, 0)
})

function walk(node) {
  return (node.children ?? []).flatMap(child => [child, ...walk(child)])
}

function shownNav(node) {
  let current = Array.isArray(node) ? node[0] : node
  while (typeof current?.type === 'function') current = current.type(current.props)
  return Array.isArray(current) ? current[0] : current
}
