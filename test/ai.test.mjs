import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtemp } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { gatewayConfig, chatComplete, extractMarkdown } from '../dsh/taichi-chat.js'
import { listAiCatalog, parseAiAnalysis, parseAiIssues, runAiAction, selectAiModel } from '../dsh/ai.js'
import { orderModelProviders, resolveSelection } from '../dsh/host-llm.js'
import { aiAnalyzePrompt, documentTextFromResult } from '../src/client/prompts.js'

test('未配置网关时判定为未登录', () => {
  assert.deepEqual(gatewayConfig({}), { base: '', token: '', signedIn: false })
  assert.equal(gatewayConfig({
    TAICHI_GATEWAY_URL: ' https://gw.example/ ',
    TAICHI_GATEWAY_ACCESS_TOKEN: ' tok '
  }).signedIn, true)
})

test('从回复中抽出 Markdown 正文', () => {
  assert.equal(extractMarkdown('```markdown\n# 通知\n正文\n```'), '# 通知\n正文')
  assert.equal(extractMarkdown('纯文本'), '纯文本')
})

test('chatComplete 调用 /v1/chat/completions 并返回内容', async () => {
  const calls = []
  const text = await chatComplete({
    env: {
      TAICHI_GATEWAY_URL: 'https://gw.example',
      TAICHI_GATEWAY_ACCESS_TOKEN: 'tok'
    },
    model: 'chat-model',
    prompt: '请润色',
    fetchImpl: async (url, init) => {
      calls.push({ url, init })
      return {
        ok: true,
        status: 200,
        json: async () => ({ choices: [{ message: { content: '```md\n改好了\n```' } }] })
      }
    }
  })
  assert.equal(text, '```md\n改好了\n```')
  assert.equal(calls[0].url, 'https://gw.example/v1/chat/completions')
  assert.match(calls[0].init.headers.authorization, /Bearer tok/)
  assert.equal(JSON.parse(calls[0].init.body).model, 'chat-model')
})

test('未登录时 chatComplete 报登录错误', async () => {
  await assert.rejects(
    () => chatComplete({ env: {}, model: 'x', prompt: 'hi', fetchImpl: async () => ({}) }),
    /请先登录太极账号/
  )
})

test('runAiAction 调用网关并返回抽出文本；失败不维护本地积分', async () => {
  const root = await mkdtemp(join(tmpdir(), 'official-doc-ai-'))
  const ok = await runAiAction(root, {
    action: 'polish',
    prompt: '请润色这段',
    env: {
      TAICHI_GATEWAY_URL: 'https://gw.example',
      TAICHI_GATEWAY_ACCESS_TOKEN: 'tok'
    },
    listModels: async () => ['chat-a'],
    fetchImpl: async () => ({
      ok: true,
      status: 200,
      json: async () => ({ choices: [{ message: { content: '```markdown\n# 结果\n```' } }] })
    })
  })
  assert.equal(ok.text, '# 结果')
  assert.equal(ok.model, 'chat-a')
  assert.equal(ok.provider, 'taichi')
  assert.equal(ok.balance, undefined)
  assert.equal(ok.cost, undefined)

  await assert.rejects(() => runAiAction(root, {
    action: 'deai',
    prompt: '去味',
    env: {
      TAICHI_GATEWAY_URL: 'https://gw.example',
      TAICHI_GATEWAY_ACCESS_TOKEN: 'tok'
    },
    listModels: async () => ['chat-a'],
    fetchImpl: async () => ({ ok: false, status: 500, json: async () => ({ error: { message: '网关挂了' } }) })
  }), /网关挂了|服务拒绝/)
})

test('精简和公文化使用同一对话接口', async () => {
  const root = await mkdtemp(join(tmpdir(), 'official-doc-ai-'))
  for (const action of ['concise', 'formal']) {
    const result = await runAiAction(root, {
      action,
      prompt: '请改写',
      env: {
        TAICHI_GATEWAY_URL: 'https://gw.example',
        TAICHI_GATEWAY_ACCESS_TOKEN: 'tok'
      },
      listModels: async () => ['chat-a'],
      fetchImpl: async () => ({
        ok: true,
        status: 200,
        json: async () => ({ choices: [{ message: { content: '改写结果' } }] })
      })
    })
    assert.equal(result.text, '改写结果')
  }
})

test('analyze 从模型文本抽出结构化问题', async () => {
  const parsed = parseAiIssues('说明\n```json\n[{"severity":"high","type":"用语","location":"正文","original":"进行","suggestion":"开展","reason":"空泛"}]\n```')
  assert.equal(parsed[0].suggestion, '开展')
  const objectForm = parseAiAnalysis('{"summary":"总体尚可","issues":[{"severity":"low","original":"甲","suggestion":"乙","reason":"更准确"}]}')
  assert.equal(objectForm.summary, '总体尚可')
  assert.equal(objectForm.issues[0].original, '甲')

  const root = await mkdtemp(join(tmpdir(), 'official-doc-ai-'))
  const result = await runAiAction(root, {
    action: 'analyze',
    prompt: '分析',
    env: {
      TAICHI_GATEWAY_URL: 'https://gw.example',
      TAICHI_GATEWAY_ACCESS_TOKEN: 'tok'
    },
    listModels: async () => ['chat-a'],
    fetchImpl: async () => ({
      ok: true,
      status: 200,
      json: async () => ({
        choices: [{
          message: {
            content: '{"summary":"需润色","issues":[{"severity":"low","original":"甲","suggestion":"乙","reason":"更准确"}]}'
          }
        }]
      })
    })
  })
  assert.equal(result.issues[0].original, '甲')
  assert.equal(result.summary, '需润色')
  assert.match(result.text, /甲/)
})

test('分析 prompt 包含正文，不只规则问题列表', () => {
  const result = {
    type: 'notice',
    issues: [{ severity: 'P0', name: '正文字体', original: 'Hello' }],
    model: {
      paragraphs: [
        { role: 'title', text: '关于召开工作会议的通知' },
        { role: 'body', text: '现将有关事项通知如下。' }
      ]
    }
  }
  assert.match(documentTextFromResult(result), /现将有关事项通知如下/)
  const prompt = aiAnalyzePrompt(result)
  assert.match(prompt, /【文档正文】/)
  assert.match(prompt, /现将有关事项通知如下/)
  assert.match(prompt, /已知规则问题/)
})

test('runAiAction 使用请求的合法 model；非法 id 回退列表首项', async () => {
  const root = await mkdtemp(join(tmpdir(), 'official-doc-ai-model-'))
  const calls = []
  const ok = await runAiAction(root, {
    action: 'polish',
    prompt: '请润色',
    selection: { provider: 'taichi', model: 'chat-b' },
    env: {
      TAICHI_GATEWAY_URL: 'https://gw.example',
      TAICHI_GATEWAY_ACCESS_TOKEN: 'tok'
    },
    listModels: async () => ['chat-a', 'chat-b'],
    fetchImpl: async (_url, init) => {
      calls.push(JSON.parse(init.body).model)
      return {
        ok: true,
        status: 200,
        json: async () => ({ choices: [{ message: { content: '结果 B' } }] })
      }
    }
  })
  assert.equal(ok.model, 'chat-b')
  assert.equal(ok.provider, 'taichi')
  assert.equal(calls[0], 'chat-b')

  const fallback = await runAiAction(root, {
    action: 'polish',
    prompt: '请润色',
    selection: { provider: 'taichi', model: 'missing' },
    env: {
      TAICHI_GATEWAY_URL: 'https://gw.example',
      TAICHI_GATEWAY_ACCESS_TOKEN: 'tok'
    },
    listModels: async () => ['chat-a', 'chat-b'],
    fetchImpl: async (_url, init) => {
      calls.push(JSON.parse(init.body).model)
      return {
        ok: true,
        status: 200,
        json: async () => ({ choices: [{ message: { content: '结果 A' } }] })
      }
    }
  })
  assert.equal(fallback.model, 'chat-a')
  assert.equal(calls[1], 'chat-a')
})

test('宿主 llm.stream 按 provider/model 补全，与主聊天同路由', async () => {
  const root = await mkdtemp(join(tmpdir(), 'official-doc-host-llm-'))
  const seen = []
  async function *stream(request) {
    seen.push(request)
    yield { type: 'text-delta', text: '```markdown\n# 宿主结果\n```' }
    yield { type: 'finish', reason: { kind: 'stop' } }
  }
  const result = await runAiAction(root, {
    action: 'polish',
    prompt: '请润色',
    selection: { provider: 'taichi', model: 'chat-b' },
    llm: { stream },
    catalog: {
      groups: [{ id: 'taichi', name: 'TaiChi', models: [{ id: 'chat-a', name: 'A' }, { id: 'chat-b', name: 'B' }] }],
      selection: { provider: 'taichi', model: 'chat-a' }
    }
  })
  assert.equal(result.text, '# 宿主结果')
  assert.equal(result.provider, 'taichi')
  assert.equal(result.model, 'chat-b')
  assert.equal(seen[0].provider, 'taichi')
  assert.equal(seen[0].model, 'chat-b')
})

test('listAiCatalog 优先宿主目录；selectAiModel 写入 agentDefaultModel', async () => {
  const saved = []
  const llm = {
    listProviders: () => [{ id: 'taichi', name: 'TaiChi' }, { id: 'deepseek-account', name: 'Account' }],
    listModels: async provider => provider === 'taichi'
      ? [{ id: 'chat-a', name: 'Chat A' }]
      : [{ id: 'chat-b', name: 'Chat B' }]
  }
  const agentDefaultModel = {
    currentSelection: () => ({ provider: 'taichi', model: 'chat-a' }),
    saveSelection: async next => { saved.push(next) }
  }
  const catalog = await listAiCatalog({ llm, agentDefaultModel })
  assert.equal(catalog.source, 'host')
  assert.deepEqual(catalog.groups.map(group => group.id), ['taichi', 'deepseek-account'])
  assert.equal(catalog.selection.model, 'chat-a')

  const selection = await selectAiModel({
    agentDefaultModel,
    selection: { provider: 'deepseek-account', model: 'chat-b' },
    catalog
  })
  assert.deepEqual(selection, { provider: 'deepseek-account', model: 'chat-b' })
  assert.deepEqual(saved[0], selection)

  const localOnly = await selectAiModel({
    selection: { provider: 'taichi', model: 'chat-a' },
    catalog
  })
  assert.deepEqual(localOnly, { provider: 'taichi', model: 'chat-a' })
})

test('提供方排序与桌面 ModelSelect 一致', () => {
  assert.deepEqual(
    orderModelProviders([
      { id: 'other' },
      { id: 'deepseek-official' },
      { id: 'taichi' },
      { id: 'deepseek-account' }
    ]).map(item => item.id),
    ['taichi', 'deepseek-account', 'deepseek-official', 'other']
  )
})

test('resolveSelection 优先请求值，其次默认，再回退目录首项', () => {
  const catalog = {
    groups: [{ id: 'taichi', models: [{ id: 'a' }, { id: 'b' }] }],
    selection: { provider: 'taichi', model: 'a' }
  }
  assert.deepEqual(
    resolveSelection({ selection: { provider: 'taichi', model: 'b' }, catalog }),
    { provider: 'taichi', model: 'b' }
  )
  assert.deepEqual(
    resolveSelection({ catalog, agentDefaultModel: { currentSelection: () => ({ provider: 'taichi', model: 'a' }) } }),
    { provider: 'taichi', model: 'a' }
  )
})
