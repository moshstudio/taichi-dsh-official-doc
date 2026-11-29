import { chatComplete, extractMarkdown, listChatModels } from './taichi-chat.js'
import {
  buildHostModelCatalog,
  completeWithHostLlm,
  normalizeSelection,
  orderModelProviders,
  readDefaultSelection,
  resolveSelection,
  saveDefaultSelection,
  selectionInCatalog
} from './host-llm.js'

const ACTIONS = new Set(['polish', 'deai', 'concise', 'formal', 'analyze', 'draft'])
const MARKDOWN_ACTIONS = new Set(['polish', 'deai', 'concise', 'formal', 'draft'])

function normalizeIssue(item) {
  if (!item || typeof item !== 'object') return null
  return {
    severity: String(item.severity || 'low'),
    type: String(item.type || ''),
    location: String(item.location || ''),
    original: String(item.original || ''),
    suggestion: String(item.suggestion || ''),
    reason: String(item.reason || '')
  }
}

function mapIssues(list) {
  if (!Array.isArray(list)) return []
  return list.map(normalizeIssue).filter(Boolean)
}

/** 解析模型返回：支持 JSON 数组，或 { issues, summary } 对象。 */
export function parseAiAnalysis(text) {
  const source = String(text ?? '').trim()
  if (!source) return { issues: [], summary: '' }

  const fenced = source.match(/```(?:json)?\s*([\s\S]*?)```/i)
  const raw = (fenced ? fenced[1] : source).trim()

  const tryParse = candidate => {
    try { return JSON.parse(candidate) } catch { return undefined }
  }

  let data = tryParse(raw)
  if (data === undefined) {
    const objectStart = raw.indexOf('{')
    const objectEnd = raw.lastIndexOf('}')
    if (objectStart >= 0 && objectEnd > objectStart) data = tryParse(raw.slice(objectStart, objectEnd + 1))
  }
  if (data === undefined) {
    const arrayStart = raw.indexOf('[')
    const arrayEnd = raw.lastIndexOf(']')
    if (arrayStart >= 0 && arrayEnd > arrayStart) data = tryParse(raw.slice(arrayStart, arrayEnd + 1))
  }

  if (Array.isArray(data)) return { issues: mapIssues(data), summary: '' }
  if (data && typeof data === 'object') {
    return {
      issues: mapIssues(data.issues),
      summary: String(data.summary || data.overview || '').trim()
    }
  }
  return { issues: [], summary: '' }
}

/** @deprecated 兼容旧测试：仅返回 issues 数组。 */
export function parseAiIssues(text) {
  return parseAiAnalysis(text).issues
}

/** 模型目录：优先宿主 LLM（与主聊天相同），否则回退太极网关 /v1/models。 */
export async function listAiCatalog({
  llm,
  agentDefaultModel,
  env = process.env,
  fetchImpl = fetch,
  listModels = listChatModels
} = {}) {
  const host = await buildHostModelCatalog(llm, agentDefaultModel)
  if (host?.groups?.length) return host

  const models = await listModels(env, fetchImpl)
  const group = {
    id: 'taichi',
    name: 'TaiChi',
    models: models.map(id => ({ id, name: id }))
  }
  const current = readDefaultSelection(agentDefaultModel)
  const fallback = models[0] ? { provider: 'taichi', model: models[0] } : null
  const selection = current && models.includes(current.model)
    ? { provider: current.provider || 'taichi', model: current.model, ...(current.reasoningEffort ? { reasoningEffort: current.reasoningEffort } : {}) }
    : fallback
  return {
    groups: orderModelProviders(group.models.length ? [group] : []),
    failures: [],
    selection,
    default: selection,
    source: 'gateway'
  }
}

export async function selectAiModel({ agentDefaultModel, selection, catalog } = {}) {
  const next = normalizeSelection(selection)
  if (!next) throw new Error('请先选择对话模型')
  if (catalog?.groups?.length && !selectionInCatalog(next, catalog.groups)) {
    throw new Error('所选模型当前不可用')
  }
  const saved = await saveDefaultSelection(agentDefaultModel, next)
  return saved.selection
}

export async function runAiAction(_dataRoot, {
  action,
  prompt,
  provider,
  model: requestedModel,
  reasoningEffort,
  selection,
  llm,
  agentDefaultModel,
  catalog,
  env = process.env,
  fetchImpl = fetch,
  listModels = listChatModels,
  signal
} = {}) {
  if (!ACTIONS.has(action)) throw new Error('未知的 AI 操作')
  const textPrompt = String(prompt ?? '').trim()
  if (!textPrompt) throw new Error('没有可发送的内容')

  const resolvedCatalog = catalog ?? await listAiCatalog({ llm, agentDefaultModel, env, fetchImpl, listModels })
  const chosen = resolveSelection({
    provider,
    model: requestedModel,
    reasoningEffort,
    selection,
    catalog: resolvedCatalog,
    agentDefaultModel
  })
  if (!chosen) throw new Error('请先在对话面板里选择一个模型')

  const system = action === 'analyze'
    ? '你是公文审核专家。只输出要求的 JSON，不要解释文字。'
    : undefined

  let raw
  if (llm?.stream) {
    raw = await completeWithHostLlm({
      llm,
      selection: chosen,
      prompt: textPrompt,
      ...(system ? { system } : {}),
      signal
    })
  } else {
    const models = (resolvedCatalog.groups ?? []).flatMap(group =>
      (group.models ?? []).map(item => item.id))
    const model = models.includes(chosen.model) ? chosen.model : (models[0] ?? '')
    raw = await chatComplete({
      env,
      model,
      prompt: textPrompt,
      ...(system ? { system } : {}),
      fetchImpl,
      signal
    })
  }

  const text = MARKDOWN_ACTIONS.has(action) ? extractMarkdown(raw) : raw.trim()
  if (!text) throw new Error('模型没有返回可用内容')
  const result = {
    text,
    model: chosen.model,
    provider: chosen.provider,
    selection: chosen
  }
  if (action === 'analyze') {
    const parsed = parseAiAnalysis(text)
    result.issues = parsed.issues
    if (parsed.summary) result.summary = parsed.summary
  }
  return result
}
