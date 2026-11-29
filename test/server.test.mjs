import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtemp } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply, MAX_UPLOAD_BYTES } from '../dsh/index.js'
import { saveJob } from '../dsh/store.js'

test('服务端路由走 connection.fetch 且路径不重复', () => {
  const routes = []
  apply({
    connection: { fetch: { register(route) { routes.push(route) } } }
  }, { root: 'data' })
  assert.equal(new Set(routes.map(route => route.path)).size, routes.length)
  assert.deepEqual(routes.map(route => [route.methods[0], route.path]), [
    ['POST', '/api/plugin/taichi_official_doc/check'],
    ['GET', '/api/plugin/taichi_official_doc/job'],
    ['POST', '/api/plugin/taichi_official_doc/fix'],
    ['POST', '/api/plugin/taichi_official_doc/dark-bid'],
    ['POST', '/api/plugin/taichi_official_doc/dark-bid/redact'],
    ['POST', '/api/plugin/taichi_official_doc/markdown'],
    ['POST', '/api/plugin/taichi_official_doc/markdown/preview'],
    ['POST', '/api/plugin/taichi_official_doc/markdown/download'],
    ['GET', '/api/plugin/taichi_official_doc/templates'],
    ['POST', '/api/plugin/taichi_official_doc/templates/save'],
    ['POST', '/api/plugin/taichi_official_doc/templates/create'],
    ['POST', '/api/plugin/taichi_official_doc/templates/extract'],
    ['POST', '/api/plugin/taichi_official_doc/templates/apply'],
    ['GET', '/api/plugin/taichi_official_doc/templates/rule'],
    ['POST', '/api/plugin/taichi_official_doc/templates/rules'],
    ['POST', '/api/plugin/taichi_official_doc/templates/delete'],
    ['GET', '/api/plugin/taichi_official_doc/rules'],
    ['GET', '/api/plugin/taichi_official_doc/rules/item'],
    ['POST', '/api/plugin/taichi_official_doc/rules/import'],
    ['POST', '/api/plugin/taichi_official_doc/rules/export'],
    ['POST', '/api/plugin/taichi_official_doc/rules/delete'],
    ['GET', '/api/plugin/taichi_official_doc/history'],
    ['GET', '/api/plugin/taichi_official_doc/stats'],
    ['GET', '/api/plugin/taichi_official_doc/types'],
    ['GET', '/api/plugin/taichi_official_doc/meta'],
    ['POST', '/api/plugin/taichi_official_doc/ai'],
    ['GET', '/api/plugin/taichi_official_doc/ai/models'],
    ['POST', '/api/plugin/taichi_official_doc/ai/models/select'],
    ['GET', '/api/plugin/taichi_official_doc/preview']
  ])
})

test('超过 8 MiB 的上传被拒绝', async () => {
  const routes = []
  apply({
    connection: { fetch: { register(route) { routes.push(route) } } }
  }, { root: 'data' })
  const check = routes.find(route => route.path.endsWith('/check'))
  const response = await check.fetch({
    json: async () => ({ filename: 'big.docx', bytes: Buffer.alloc(MAX_UPLOAD_BYTES + 1) })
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
  apply({ connection: { fetch: { register(route) { routes.push(route) } } } }, { root: data })
  const ai = routes.find(route => route.path.endsWith('/ai'))
  const response = await ai.fetch({
    json: async () => ({ action: 'apply', id: 'job-ai', suggestions: [{ original: '今日', suggestion: '明日' }, { original: '不存在', suggestion: '略' }] })
  })
  const payload = await response.json()
  assert.equal(response.status, 200)
  assert.equal(payload.applied, 1)
  assert.equal(payload.skipped, 1)
  assert.match(payload.model.paragraphs.find(item => item.role === 'body').text, /明日/)
  assert.ok(Array.isArray(payload.issues))
})
