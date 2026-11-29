/** 太极账号网关对话补全。凭据来自宿主注入的 TAICHI_GATEWAY_*。 */

const CHAT_MODELS_PATH = '/v1/models'
const CHAT_COMPLETIONS_PATH = '/v1/chat/completions'
const CHAT_TIMEOUT_MS = 120_000

export function gatewayConfig(env = process.env) {
  const base = typeof env.TAICHI_GATEWAY_URL === 'string'
    ? env.TAICHI_GATEWAY_URL.trim().replace(/\/$/u, '')
    : ''
  const token = typeof env.TAICHI_GATEWAY_ACCESS_TOKEN === 'string'
    ? env.TAICHI_GATEWAY_ACCESS_TOKEN.trim()
    : ''
  return { base, token, signedIn: base !== '' && token !== '' }
}

export function extractMarkdown(text) {
  const raw = String(text ?? '').trim()
  const fenced = raw.match(/```(?:markdown|md)?\s*([\s\S]*?)```/i)
  return (fenced?.[1] ?? raw).trim()
}

export async function listChatModels(env = process.env, fetchImpl = fetch) {
  const { base, token, signedIn } = gatewayConfig(env)
  if (!signedIn) throw new Error('请先登录太极账号后再使用 AI 功能')
  const response = await fetchImpl(`${base}${CHAT_MODELS_PATH}`, {
    headers: { accept: 'application/json', authorization: `Bearer ${token}` }
  })
  const body = await readJson(response)
  if (response.status === 401) throw new Error('请先登录太极账号后再使用 AI 功能')
  if (!response.ok) throw new Error(errorMessage(body) || '无法获取可用对话模型')
  const data = Array.isArray(body?.data) ? body.data : []
  return data
    .map(item => typeof item?.id === 'string' ? item.id.trim() : '')
    .filter(id => id && !/image|vision|dall|flux|video/i.test(id))
}

export async function chatComplete({
  env = process.env,
  model,
  prompt,
  system = '你是公文写作助手。按用户要求改写或分析，只输出结果本身。',
  fetchImpl = fetch,
  signal
} = {}) {
  const { base, token, signedIn } = gatewayConfig(env)
  if (!signedIn) throw new Error('请先登录太极账号后再使用 AI 功能')
  const chosen = String(model ?? '').trim()
  if (!chosen) throw new Error('没有可用的对话模型')
  const text = String(prompt ?? '').trim()
  if (!text) throw new Error('没有可发送的内容')

  const timeout = AbortSignal.timeout(CHAT_TIMEOUT_MS)
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout
  let response
  try {
    response = await fetchImpl(`${base}${CHAT_COMPLETIONS_PATH}`, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        authorization: `Bearer ${token}`,
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        model: chosen,
        temperature: 0.4,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: text }
        ]
      }),
      signal: combined
    })
  } catch (error) {
    if (error instanceof Error && (error.name === 'AbortError' || error.name === 'TimeoutError')) throw error
    throw new Error('太极对话服务暂时不可用')
  }

  const body = await readJson(response)
  if (response.status === 401) throw new Error('请先登录太极账号后再使用 AI 功能')
  if (response.status === 402) throw new Error(errorMessage(body) || '太极账号额度不足')
  if (!response.ok) throw new Error(errorMessage(body) || '太极对话服务拒绝了这次请求')

  const content = body?.choices?.[0]?.message?.content
  if (typeof content !== 'string' || !content.trim()) throw new Error('模型没有返回可用内容')
  return content.trim()
}

async function readJson(response) {
  try {
    if (typeof response.json === 'function') return await response.json()
  } catch {
    return {}
  }
  return {}
}

function errorMessage(body) {
  const error = body?.error
  if (typeof error === 'string' && error.trim()) return error.trim()
  if (error && typeof error === 'object' && typeof error.message === 'string' && error.message.trim()) {
    return error.message.trim()
  }
  if (typeof body?.message === 'string' && body.message.trim()) return body.message.trim()
  return undefined
}
