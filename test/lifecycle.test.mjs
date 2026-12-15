import assert from 'node:assert/strict'
import test from 'node:test'
import { apply } from '../dsh/index.js'
import { openPluginHost } from './plugin-host.mjs'

const PREVIEW = '/api/plugin/taichi_official_doc/preview'
const CHECK = '/api/plugin/taichi_official_doc/check'

test('缺少 config.root 时 apply 直接失败', () => {
  const host = openPluginHost({ services: { webServer: { register: () => () => {} } } })
  assert.throws(() => apply(host.ctx, {}), /config\.root is required/)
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
