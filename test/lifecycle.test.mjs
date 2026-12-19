import assert from 'node:assert/strict'
import test from 'node:test'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { apply } from '../dsh/index.js'
import { openPluginHost } from './plugin-host.mjs'

const PREVIEW = '/api/plugin/taichi_official_doc/preview'
const CHECK = '/api/plugin/taichi_official_doc/check'

test('bundle patch 是纯 insert，可供市场热挂载', async () => {
  const patchText = await readFile(join(fileURLToPath(new URL('..', import.meta.url)), 'cordis.patch.yml'), 'utf8')
  assert.equal(patchText.includes('config:'), false)
  assert.equal(patchText.includes('!!js'), false)
  assert.match(patchText, /id: taichi-dsh-official-doc/)
  assert.match(patchText, /name: taichi-dsh-official-doc/)
})

test('缺少 config.root 且没有 DSH_HOME 时 apply 直接失败', () => {
  const previousHome = process.env.DSH_HOME
  const host = openPluginHost({ services: { webServer: { register: () => () => {} } } })
  try {
    delete process.env.DSH_HOME
    assert.throws(() => apply(host.ctx, {}), /config\.root or DSH_HOME is required/)
  } finally {
    if (previousHome === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = previousHome
  }
})

test('没有 config.root 时用 DSH_HOME 下的插件数据目录', () => {
  const previousHome = process.env.DSH_HOME
  const live = new Map()
  const host = openPluginHost({
    services: {
      webServer: {
        register(route) {
          live.set(route.path, route)
          return () => { live.delete(route.path) }
        }
      }
    }
  })
  try {
    process.env.DSH_HOME = join('tmp-dsh-home')
    apply(host.ctx, {})
    assert.equal(live.has(CHECK), true)
    host.disable()
    assert.equal(live.size, 0)
  } finally {
    if (previousHome === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = previousHome
  }
})

test('webServer 未注入时 apply 不抛错，也不注册路由', () => {
  const host = openPluginHost()
  assert.doesNotThrow(() => apply(host.ctx, { root: 'data' }))
  assert.equal(host.effects.length, 0)
})

test('停用只撤销点名的路由，进行中的请求不再写响应', async () => {
  const live = new Map()
  const host = openPluginHost({
    services: {
      webServer: {
        register(route) {
          live.set(route.path, route)
          return () => { live.delete(route.path) }
        }
      }
    }
  })
  apply(host.ctx, { root: 'data' })
  assert.equal(live.get(PREVIEW)?.kind, 'exact')
  assert.equal(live.has(CHECK), true)

  host.disableLabel(`taichi-dsh-official-doc: ${PREVIEW}`)
  assert.equal(live.has(PREVIEW), false)
  assert.equal(live.has(CHECK), true)

  let release
  const req = {
    method: 'POST',
    url: CHECK,
    headers: {},
    async *[Symbol.asyncIterator]() {
      await new Promise(resolve => { release = resolve })
      yield Buffer.from('{}')
    }
  }
  const res = { headersSent: false, writableEnded: false, writeHead() { this.headersSent = true }, end() { this.writableEnded = true } }
  const pending = live.get(CHECK).handler(req, res)
  host.disable()
  release()
  await pending
  assert.equal(res.headersSent, false)
  assert.equal(live.size, 0)
})

test('webServer.register 不返回注销函数时，停用会警告而不是当成已卸载', () => {
  const warnings = []
  const stuck = []
  const host = openPluginHost({
    warnings,
    services: {
      webServer: {
        register(route) { stuck.push(route.path) }
      }
    }
  })
  apply(host.ctx, { root: 'data' })
  host.disableLabel(`taichi-dsh-official-doc: ${PREVIEW}`)
  assert.equal(stuck.includes(PREVIEW), true)
  const text = warnings.join('\n')
  assert.match(text, /did not return a disposer/)
  assert.match(text, /stayed registered after disable/)
})
