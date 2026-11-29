/** 调用插件 AI 接口；结果由页面自行回填，不再写入太极会话草稿。 */

import { request } from './api.js'
import { normalizeSelection } from './ai-model.js'

export async function runAi(action, prompt, selection) {
  const body = { action, prompt }
  const chosen = normalizeSelection(selection)
  if (chosen) {
    body.selection = chosen
    body.provider = chosen.provider
    body.model = chosen.model
    if (chosen.reasoningEffort) body.reasoningEffort = chosen.reasoningEffort
  }
  const payload = await request('POST', '/api/plugin/taichi_official_doc/ai', body)
  const text = String(payload?.text ?? '').trim()
  if (!text && !Array.isArray(payload?.issues) && payload?.applied == null) throw new Error('模型没有返回可用内容')
  const result = { text }
  if (Array.isArray(payload?.issues)) result.issues = payload.issues
  if (payload?.summary) result.summary = String(payload.summary)
  if (payload?.model) result.model = payload.model
  if (payload?.provider) result.provider = payload.provider
  if (payload?.selection) result.selection = normalizeSelection(payload.selection)
  if (payload?.applied != null) result.applied = payload.applied
  if (payload?.skipped != null) result.skipped = payload.skipped
  if (payload?.id) result.id = payload.id
  if (payload?.type) result.type = payload.type
  return result
}
