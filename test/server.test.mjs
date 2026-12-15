import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtemp } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply, MAX_UPLOAD_BYTES } from '../dsh/index.js'
import { saveJob } from '../dsh/store.js'
import { callRoute, openPluginHost } from './plugin-host.mjs'

function applyWithServer(register, root) {
  const host = openPluginHost({
    services: { webServer: { register } }
  })
  apply(host.ctx, { root })
  return host
}

test('服务端路由走 webServer 且路径不重复', () => {
  const routes = []
  applyWithServer(route => {
    routes.push(route)
    return () => {}
  }, 'data')
  assert.equal(routes.every(route => route.kind === 'exact'), true)
  assert.equal(new Set(routes.map(route => route.path)).size, routes.length)
  assert.deepEqual(routes.map(route => route.path), [
    '/api/plugin/taichi_official_doc/check',
    '/api/plugin/taichi_official_doc/job',
    '/api/plugin/taichi_official_doc/fix',
    '/api/plugin/taichi_official_doc/dark-bid',
    '/api/plugin/taichi_official_doc/dark-bid/redact',
    '/api/plugin/taichi_official_doc/markdown',
    '/api/plugin/taichi_official_doc/markdown/preview',
    '/api/plugin/taichi_official_doc/markdown/download',
    '/api/plugin/taichi_official_doc/templates',
    '/api/plugin/taichi_official_doc/templates/save',
    '/api/plugin/taichi_official_doc/templates/create',
    '/api/plugin/taichi_official_doc/templates/extract',
    '/api/plugin/taichi_official_doc/templates/apply',
    '/api/plugin/taichi_official_doc/templates/rule',
    '/api/plugin/taichi_official_doc/templates/rules',
    '/api/plugin/taichi_official_doc/templates/delete',
    '/api/plugin/taichi_official_doc/rules',
    '/api/plugin/taichi_official_doc/rules/item',
    '/api/plugin/taichi_official_doc/rules/import',
    '/api/plugin/taichi_official_doc/rules/export',
    '/api/plugin/taichi_official_doc/rules/delete',
    '/api/plugin/taichi_official_doc/history',
    '/api/plugin/taichi_official_doc/stats',
    '/api/plugin/taichi_official_doc/types',
    '/api/plugin/taichi_official_doc/meta',
    '/api/plugin/taichi_official_doc/ai',
    '/api/plugin/taichi_official_doc/ai/models',
    '/api/plugin/taichi_official_doc/ai/models/select',
    '/api/plugin/taichi_official_doc/preview'
  ])
})

test('超过 8 MiB 的上传被拒绝', async () => {
  const routes = []
  applyWithServer(route => {
    routes.push(route)
    return () => {}
  }, 'data')
  const check = routes.find(route => route.path.endsWith('/check'))
  const response = await callRoute(check, {
    method: 'POST',
    body: { filename: 'big.docx', bytes: '0'.repeat(MAX_UPLOAD_BYTES + 1) }
  })
  assert.equal(response.status, 400)
  assert.match((await response.json()).error, /8 MiB/)
})

test('AI 建议替换原文并写回作业', async () => {
  const data = await mkdtemp(join(tmpdir(), 'official-doc-apply-'))
  await saveJob(data, {
    id: 'job-ai',
    type: 'notice',
    filename: 'a.docx',
    model: { type: 'notice', page: { widthMm: 210, heightMm: 297, top: 37, bottom: 35, left: 28, right: 26 }, paragraphs: [{ role: 'body', text: '请于今日完成。', font: '仿宋_GB2312', size: 16 }] },
    issues: []
  })
  const routes = []
  applyWithServer(route => {
    routes.push(route)
    return () => {}
  }, data)
  const ai = routes.find(route => route.path.endsWith('/ai'))
  const response = await callRoute(ai, {
    method: 'POST',
    body: { action: 'apply', id: 'job-ai', suggestions: [{ original: '今日', suggestion: '明日' }, { original: '不存在', suggestion: '略' }] }
  })
  const payload = await response.json()
  assert.equal(response.status, 200)
  assert.equal(payload.applied, 1)
  assert.equal(payload.skipped, 1)
  assert.match(payload.model.paragraphs.find(item => item.role === 'body').text, /明日/)
  assert.ok(Array.isArray(payload.issues))
})
