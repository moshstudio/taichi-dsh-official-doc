/** 与主聊天 / Agent 共用的宿主模型目录与补全。 */

const SYSTEM = '你是公文写作助手。按用户要求改写或分析，只输出结果本身。'
const CHAT_TIMEOUT_MS = 120_000

/** 与桌面端 ModelSelect 一致：taichi → 账号 → 官方 → 其它。 */
export function orderModelProviders(groups) {
  const rank = id => (id === 'taichi' ? 0 : id === 'deepseek-account' ? 1 : id === 'deepseek-official' ? 2 : 3)
  return [...(groups ?? [])].sort((left, right) => rank(left.id) - rank(right.id))
}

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

export function readDefaultSelection(agentDefaultModel) {
  try {
    return normalizeSelection(agentDefaultModel?.currentSelection?.())
  } catch {
    return null
  }
}

export async function saveDefaultSelection(agentDefaultModel, selection) {
  const next = normalizeSelection(selection)
  if (!next) throw new Error('请先选择对话模型')
  // 无宿主默认模型服务时仍接受本次选择，供本插件内 AI 调用使用。
  if (typeof agentDefaultModel?.saveSelection !== 'function') {
    return { selection: next, synced: false }
  }
  await agentDefaultModel.saveSelection(next)
  return { selection: next, synced: true }
}

/**
 * 从宿主 LLM 注册表构建与 session/modelCatalog 同形的目录。
 * 无 llm 时返回 null，由调用方回退网关列表。
 */
export async function buildHostModelCatalog(llm, agentDefaultModel) {
  if (!llm?.listProviders) return null
  const providers = llm.listProviders() ?? []
  const catalog = await Promise.all(providers.map(async provider => {
    const id = String(provider?.id ?? '').trim()
    const name = String(provider?.name ?? id).trim() || id
    if (!id) return { kind: 'failure', failure: { id: 'unknown', name: 'unknown', message: 'empty provider' } }
    try {
      const models = await llm.listModels(id)
      const entries = []
      for (const model of models ?? []) {
        const modelId = String(model?.id ?? '').trim()
        if (!modelId) continue
        let resolved = model
        try {
          if (typeof llm.resolveModelInfo === 'function') {
            resolved = await llm.resolveModelInfo(id, modelId) ?? model
          }
        } catch { /* keep listed entry */ }
        const reasoning = resolved?.reasoning
        entries.push({
          id: modelId,
          name: String(resolved?.name ?? model?.name ?? modelId),
          ...(resolved?.description ? { description: String(resolved.description) } : {}),
          ...(resolved?.badge ? { badge: resolved.badge } : {}),
          ...(reasoning ? {
            reasoning: {
              efforts: (reasoning.efforts ?? []).map(effort => ({
                id: String(effort.id),
                name: String(effort.name ?? effort.id),
                ...(effort.description ? { description: String(effort.description) } : {})
              })),
              ...(reasoning.defaultEffort === undefined ? {} : { defaultEffort: reasoning.defaultEffort })
            }
          } : {})
        })
      }
      return entries.length
        ? { kind: 'group', group: { id, name, models: entries } }
        : { kind: 'failure', failure: { id, name, message: 'no models' } }
    } catch (error) {
      return {
        kind: 'failure',
        failure: { id, name, message: error instanceof Error ? error.message : String(error) }
      }
    }
  }))

  const groups = orderModelProviders(catalog.flatMap(item => item.kind === 'group' ? [item.group] : []))
  const failures = catalog.flatMap(item => item.kind === 'failure' ? [item.failure] : [])
  const selection = readDefaultSelection(agentDefaultModel)
  const fallback = groups[0]?.models?.[0]
    ? { provider: groups[0].id, model: groups[0].models[0].id }
    : null
  const chosen = selectionInCatalog(selection, groups) ? selection : fallback
  return {
    groups,
    failures,
    selection: chosen,
    default: chosen,
    source: 'host'
  }
}

export function selectionInCatalog(selection, groups) {
  const next = normalizeSelection(selection)
  if (!next) return false
  return (groups ?? []).some(group =>
    group.id === next.provider && (group.models ?? []).some(model => model.id === next.model))
}

export function resolveSelection({
  provider,
  model,
  reasoningEffort,
  selection,
  catalog,
  agentDefaultModel
} = {}) {
  const requested = normalizeSelection(selection)
    ?? normalizeSelection({ provider, model, reasoningEffort })
  const groups = catalog?.groups ?? []
  if (requested && (groups.length === 0 || selectionInCatalog(requested, groups))) return requested
  const current = readDefaultSelection(agentDefaultModel)
  if (current && (groups.length === 0 || selectionInCatalog(current, groups))) return current
  const fallback = catalog?.selection ?? catalog?.default
  return normalizeSelection(fallback)
}

/** 通过宿主 llm.stream 补全，路由与主聊天相同。 */
export async function completeWithHostLlm({
  llm,
  selection,
  prompt,
  system = SYSTEM,
  signal
} = {}) {
  const chosen = normalizeSelection(selection)
  if (!llm?.stream) throw new Error('当前环境没有可用的对话模型')
  if (!chosen) throw new Error('请先在对话面板里选择一个模型')

  const timeout = AbortSignal.timeout(CHAT_TIMEOUT_MS)
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout
  let text = ''
  let reasoning = ''
  try {
    const stream = llm.stream({
      provider: chosen.provider,
      model: chosen.model,
      ...(chosen.reasoningEffort === undefined ? {} : { reasoningEffort: chosen.reasoningEffort }),
      system,
      messages: [Object.freeze({
        id: `tod-${Date.now().toString(36)}`,
        role: 'user',
        content: [{ type: 'text', text: String(prompt ?? '') }],
        source: { kind: 'plugin:taichi-dsh-official-doc' }
      })],
      temperature: 0.4,
      signal: combined
    })
    for await (const chunk of stream) {
      if (chunk?.type === 'text-delta' && typeof chunk.text === 'string') text += chunk.text
      else if (chunk?.type === 'reasoning-delta' && typeof chunk.text === 'string') reasoning += chunk.text
      else if (chunk?.type === 'finish') {
        const reason = chunk.reason
        if (reason?.kind === 'error') {
          const failure = reason.failure ?? {}
          throw new Error(typeof failure.message === 'string' ? failure.message : '模型调用失败')
        }
      } else if (chunk?.type === 'error') {
        const failure = chunk.error ?? chunk.message
        throw failure instanceof Error ? failure : new Error(typeof failure === 'string' ? failure : '模型调用失败')
      }
    }
  } catch (error) {
    if (error instanceof Error && (error.name === 'AbortError' || error.name === 'TimeoutError')) throw error
    if (error instanceof Error) throw error
    throw new Error('对话模型暂时不可用')
  }

  const content = text.trim() || reasoning.trim()
  if (!content) throw new Error('模型没有返回可用内容')
  return content
}

export function tryGetService(ctx, name) {
  try {
    return ctx?.get?.(name)
  } catch {
    return undefined
  }
}
