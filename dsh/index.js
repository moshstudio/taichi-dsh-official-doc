import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { readFile } from 'node:fs/promises'
import Schema from '@deepseek-ai/schemastery'
import { readDocx, writeDocx, patchDocx } from './docx.js'
import { listAiCatalog, runAiAction, selectAiModel } from './ai.js'
import { tryGetService } from './host-llm.js'
import {
  applyFixes,
  applyFormalChrome,
  applyLayoutConfig,
  checkModel,
  detectType,
  parseMarkdown,
  sampleModel,
  summarizeFix
} from './rules.js'
import { scanDarkBid, redactDarkBid } from './dark-bid.js'
import { extractFormat } from './format-extract.js'
import {
  availableRuleCount,
  deleteUserRule,
  deleteUserTemplate,
  documentTypeList,
  exportRule,
  getRuleContent,
  getStats,
  getTemplateRulesText,
  importRule,
  listHistory,
  listRuleFiles,
  listTemplates,
  loadJob,
  loadJobSource,
  loadRules,
  loadStyleTemplate,
  rememberDocument,
  saveJob,
  saveJobBundle,
  saveTemplate,
  updateHistoryStatus,
  updateTemplateRules
} from './store.js'

export const name = 'taichi-dsh-official-doc'
// root is optional so the shipped patch can stay a plain insert for market hot-mount.
export const Config = Schema.object({
  root: Schema.string()
})
const PACKAGE_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PLUGIN_DATA_DIR = 'taichi-dsh-official-doc'

function resolvePluginRoot(config) {
  if (typeof config?.root === 'string' && config.root !== '') return config.root
  const home = process.env.DSH_HOME
  if (typeof home === 'string' && home !== '') return join(home, PLUGIN_DATA_DIR)
  throw new TypeError('taichi-dsh-official-doc: config.root or DSH_HOME is required')
}

function routeDisposer(ctx, dispose, path) {
  if (typeof dispose === 'function') return dispose
  ctx.logger?.warn?.('taichi-dsh-official-doc: webServer.register for %s did not return a disposer', path)
  return () => {
    ctx.logger?.warn?.('taichi-dsh-official-doc: route %s stayed registered after disable', path)
  }
}

function writeJson(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store'
  })
  res.end(body)
}

export function apply(ctx, config) {
  const root = resolvePluginRoot(config)
  // webServer 是可选注入：缺服务时路由不起，插件本身仍然 apply 成功。
  ctx.inject(['webServer'], webCtx => {
    let disposed = false
    const routes = [
      ['POST', '/api/plugin/taichi_official_doc/check', (body) => check(root, body)],
      ['GET', '/api/plugin/taichi_official_doc/job', (_body, request) => getJob(root, request)],
      ['POST', '/api/plugin/taichi_official_doc/fix', (body) => fix(root, body)],
      ['POST', '/api/plugin/taichi_official_doc/dark-bid', (body) => darkBid(root, body)],
      ['POST', '/api/plugin/taichi_official_doc/dark-bid/redact', (body) => darkBidRedact(root, body)],
      ['POST', '/api/plugin/taichi_official_doc/markdown', (body) => markdownDownload(root, body)],
      ['POST', '/api/plugin/taichi_official_doc/markdown/preview', (body) => markdownPreview(root, body)],
      ['POST', '/api/plugin/taichi_official_doc/markdown/download', (body) => markdownDownload(root, body)],
      ['GET', '/api/plugin/taichi_official_doc/templates', () => listTemplates(PACKAGE_ROOT, root)],
      ['POST', '/api/plugin/taichi_official_doc/templates/save', (body) => saveTemplate(root, body)],
      ['POST', '/api/plugin/taichi_official_doc/templates/create', (body) => saveTemplate(root, body)],
      ['POST', '/api/plugin/taichi_official_doc/templates/extract', (body) => extractTemplate(body)],
      ['POST', '/api/plugin/taichi_official_doc/templates/apply', (body) => applyTemplate(PACKAGE_ROOT, root, body)],
      ['GET', '/api/plugin/taichi_official_doc/templates/rule', (_body, request) => getTemplateRules(PACKAGE_ROOT, root, request)],
      ['POST', '/api/plugin/taichi_official_doc/templates/rules', (body) => updateTemplateRules(PACKAGE_ROOT, root, body?.id, body?.rules)],
      ['POST', '/api/plugin/taichi_official_doc/templates/delete', (body) => deleteUserTemplate(root, body?.id)],
      ['GET', '/api/plugin/taichi_official_doc/rules', (_body, request) => listRules(PACKAGE_ROOT, root, request)],
      ['GET', '/api/plugin/taichi_official_doc/rules/item', (_body, request) => ruleItem(PACKAGE_ROOT, root, request)],
      ['POST', '/api/plugin/taichi_official_doc/rules/import', (body) => importRule(root, body?.key, body?.yaml_text)],
      ['POST', '/api/plugin/taichi_official_doc/rules/export', (body) => exportRule(PACKAGE_ROOT, root, body?.key, body?.source_type || 'all')],
      ['POST', '/api/plugin/taichi_official_doc/rules/delete', (body) => deleteUserRule(root, body?.key)],
      ['GET', '/api/plugin/taichi_official_doc/history', () => listHistory(root)],
      ['GET', '/api/plugin/taichi_official_doc/stats', () => getStats(root)],
      ['GET', '/api/plugin/taichi_official_doc/types', () => documentTypeList()],
      ['GET', '/api/plugin/taichi_official_doc/meta', async () => ({
        version: JSON.parse(await readFile(join(PACKAGE_ROOT, 'package.json'), 'utf8')).version,
        rules: await availableRuleCount(PACKAGE_ROOT)
      })],
      ['POST', '/api/plugin/taichi_official_doc/ai', (body) => {
        if (body?.action === 'apply') return applyAiSuggestions(root, body)
        const llm = tryGetService(ctx, 'llm')
        const agentDefaultModel = tryGetService(ctx, 'agentDefaultModel')
        return runAiAction(root, {
          action: body?.action,
          prompt: body?.prompt,
          provider: body?.provider,
          model: body?.model,
          reasoningEffort: body?.reasoningEffort,
          selection: body?.selection,
          llm,
          agentDefaultModel
        })
      }],
      ['GET', '/api/plugin/taichi_official_doc/ai/models', async () => listAiCatalog({
        llm: tryGetService(ctx, 'llm'),
        agentDefaultModel: tryGetService(ctx, 'agentDefaultModel')
      })],
      ['POST', '/api/plugin/taichi_official_doc/ai/models/select', async (body) => {
        const agentDefaultModel = tryGetService(ctx, 'agentDefaultModel')
        const catalog = await listAiCatalog({
          llm: tryGetService(ctx, 'llm'),
          agentDefaultModel
        })
        const selection = await selectAiModel({
          agentDefaultModel,
          selection: body?.selection ?? body,
          catalog
        })
        return {
          selection,
          synced: Boolean(agentDefaultModel?.saveSelection),
          catalog: { ...catalog, selection, default: selection }
        }
      }],
      ['GET', '/api/plugin/taichi_official_doc/preview', (_body, request) => previewJob(root, request)]
    ]
    for (const [method, path, handle] of routes) {
      webCtx.effect(() => {
        const dispose = webCtx.webServer.register({
          kind: 'exact',
          path,
          async handler(req, res) {
            if (disposed) return
            if (req.method !== method) {
              if (disposed || res.headersSent) return
              writeJson(res, 405, { error: '方法不被允许' })
              return
            }
            try {
              const body = method === 'GET' ? undefined : await readJsonBody(req)
              if (disposed) return
              const payload = await handle(body, req)
              if (disposed || res.headersSent) return
              writeJson(res, 200, payload)
            } catch (error) {
              if (disposed || res.headersSent) return
              const message = error instanceof Error ? error.message : '处理失败'
              writeJson(res, 400, { error: message })
            }
          }
        })
        return routeDisposer(ctx, dispose, path)
      }, `taichi-dsh-official-doc: ${path}`)
    }
    // 最后注册，停用时先标记，进行中的请求不再写响应。
    webCtx.effect(() => () => { disposed = true }, 'taichi-dsh-official-doc: requests')
  })
}

async function readJsonBody(req) {
  const chunks = []
  for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
  if (chunks.length === 0) return undefined
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')) } catch { return undefined }
}

function queryId(request) {
  return queryParam(request, 'id')
}

function queryParam(request, name) {
  try {
    return new URL(request.url, 'http://local').searchParams.get(name)
  } catch {
    return null
  }
}

async function getTemplateRules(packageRoot, dataRoot, request) {
  const id = queryParam(request, 'id')
  if (!id) throw new Error('缺少模板 id')
  return getTemplateRulesText(packageRoot, dataRoot, id)
}

async function listRules(packageRoot, dataRoot, request) {
  const source = queryParam(request, 'source') || 'all'
  if (!['all', 'official', 'user'].includes(source)) throw new Error('source 无效')
  const rules = await listRuleFiles(packageRoot, dataRoot, source)
  return { rules, total: rules.length }
}

async function ruleItem(packageRoot, dataRoot, request) {
  const key = queryParam(request, 'key')
  const sourceType = queryParam(request, 'source_type') || 'all'
  if (!key) throw new Error('缺少规则 key')
  const rule = await getRuleContent(packageRoot, dataRoot, key, sourceType)
  if (!rule) throw new Error('规则不存在')
  return rule
}

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024

export { MAX_UPLOAD_BYTES }

async function applyAiSuggestions(root, body) {
  const job = await loadJob(root, body?.id)
  const suggestions = Array.isArray(body?.suggestions) ? body.suggestions : []
  const model = structuredClone(job.model)
  let applied = 0
  let skipped = 0
  for (const item of suggestions) {
    const original = String(item?.original ?? '').trim()
    const suggestion = String(item?.suggestion ?? '')
    if (!original || suggestion === '') {
      skipped += 1
      continue
    }
    const paragraph = (model.paragraphs ?? []).find(entry => String(entry.text ?? '').includes(original))
    if (!paragraph) {
      skipped += 1
      continue
    }
    paragraph.text = String(paragraph.text).replace(original, suggestion)
    applied += 1
  }
  const rules = await loadRules(PACKAGE_ROOT, root, job.type)
  const issues = checkModel(model, rules)
  await saveJob(root, { ...job, model, issues })
  await updateHistoryStatus(root, job.id, 'optimized')
  return {
    id: job.id,
    type: job.type,
    text: `已应用 ${applied} 项建议`,
    applied,
    skipped,
    issues,
    model: previewDto(model)
  }
}

async function check(root, body) {
  const type = body?.type || detectType(body?.filename)
  const model = await modelFrom(body)
  model.type = type
  model.meta = { ...(model.meta ?? {}), type, layoutProfile: model.meta?.layoutProfile || 'formal' }
  const rules = await loadRules(PACKAGE_ROOT, root, type)
  const issues = checkModel(model, rules)
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  const source = body?.bytes ? uploadBytes(body.bytes) : null
  await saveJobBundle(root, { id, model, type, filename: body?.filename || '公文.docx', issues }, source)
  await rememberDocument(root, { id, name: body?.filename || '未命名', type, issues: issues.length, status: 'checked' })
  return { id, type, issues, model: previewDto(model) }
}

async function getJob(root, request) {
  const id = queryId(request)
  if (!id) throw new Error('缺少作业 id')
  const job = await loadJob(root, id)
  return { id: job.id, type: job.type, filename: job.filename, issues: job.issues ?? checkModel(job.model, await loadRules(PACKAGE_ROOT, root, job.type)), model: previewDto(job.model) }
}

async function previewJob(root, request) {
  const id = queryId(request)
  if (!id) throw new Error('缺少作业 id')
  const job = await loadJob(root, id)
  return previewDto(job.model)
}

async function fix(root, body) {
  const job = await loadJob(root, body?.id)
  const source = await loadJobSource(root, job.id)
  const rules = await loadRules(PACKAGE_ROOT, root, job.type)
  const requested = Array.isArray(body?.issues) ? body.issues : null
  const fixed = applyFixes(job.model, rules, requested)
  const issues = checkModel(fixed, rules)
  await saveJob(root, { ...job, model: fixed, issues })
  await updateHistoryStatus(root, job.id, 'optimized')
  return {
    id: job.id,
    type: job.type,
    filename: String(job.filename || '公文.docx').replace(/\.docx$/i, '') + '-已修复.docx',
    documentFilename: job.filename,
    bytes: source ? await patchDocx(source, fixed) : await writeDocx(fixed),
    model: previewDto(fixed),
    issues,
    report: summarizeFix(job.issues, issues, requested)
  }
}

async function darkBid(root, body) {
  const model = body?.id ? (await loadJob(root, body.id)).model : await modelFrom(body)
  return { hits: scanDarkBid(model) }
}

async function darkBidRedact(root, body) {
  const job = body?.id ? await loadJob(root, body.id) : null
  const source = job ? await loadJobSource(root, job.id) : null
  const model = job?.model ?? await modelFrom(body)
  const { model: next, hits } = redactDarkBid(model, body?.selected)
  if (job) await saveJob(root, { ...job, model: next })
  return {
    hits,
    filename: String(job?.filename || body?.filename || '公文.docx').replace(/\.docx$/i, '') + '-已脱敏.docx',
    bytes: source ? await patchDocx(source, next) : await writeDocx(next),
    model: previewDto(next)
  }
}

async function markdownPreview(root, body) {
  const text = String(body?.markdown ?? '')
  if (!text.trim()) throw new Error('Markdown 不能为空')
  const type = body?.type || 'notice'
  const rules = await loadRules(PACKAGE_ROOT, root, type)
  const model = applyFormalChrome(parseMarkdown(text, type), rules)
  return { model: previewDto(model) }
}

async function markdownDownload(root, body) {
  const text = String(body?.markdown ?? '')
  if (!text.trim() && !body?.model) throw new Error('Markdown 不能为空')
  const type = body?.type || body?.model?.type || 'notice'
  let model = body?.model ? hydrateModel(body.model) : parseMarkdown(text, type)
  if (body?.layout) {
    model = applyLayoutConfig(model, body.layout)
  } else if (!model.meta?.chrome) {
    const rules = await loadRules(PACKAGE_ROOT, root, type)
    model = applyFormalChrome(model, rules)
  }
  const arranged = !!body?.layout
  return {
    model: previewDto(model),
    filename: `${typeLabel(type || model.type)}${arranged ? '（编排）' : '-草稿'}.docx`,
    bytes: await writeDocx(model)
  }
}

async function extractTemplate(body) {
  const model = await modelFrom(body)
  return extractFormat(model, { name: body?.name, id: body?.id, description: body?.description })
}

async function applyTemplate(packageRoot, dataRoot, body) {
  const id = body?.id || 'notice'
  const templates = await listTemplates(packageRoot, dataRoot)
  const meta = templates.find(item => item.id === id) || { id, name: id }
  const style = await loadStyleTemplate(packageRoot, dataRoot, id)
  let model
  try {
    const rules = await loadRules(packageRoot, dataRoot, id)
    model = sampleModel(id, `${meta.name}（示例）`, style)
    model = applyFixes(model, rules)
  } catch {
    model = sampleModel(id, `${meta.name}（示例）`, style)
  }
  return {
    filename: `${meta.name || id}-模板.docx`,
    bytes: await writeDocx(model),
    model: previewDto(model)
  }
}

async function modelFrom(body) {
  if (body?.model) return hydrateModel(body.model)
  if (body?.markdown) return parseMarkdown(body.markdown, body.type)
  if (!body?.bytes) throw new Error('请上传 docx')
  const name = String(body.filename ?? '')
  if (/\.(doc|wps)$/i.test(name)) throw new Error('请先另存为 .docx 后再上传（本插件不内嵌 doc/wps 转换）')
  return readDocx(uploadBytes(body.bytes))
}

function uploadBytes(value) {
  const bytes = Buffer.isBuffer(value) ? value : Buffer.from(value)
  if (bytes.length > MAX_UPLOAD_BYTES) throw new Error('文件超过 8 MiB')
  return bytes
}

function hydrateModel(model) {
  return {
    type: model.type,
    page: model.page,
    paragraphs: model.paragraphs ?? [],
    tables: model.tables ?? [],
    meta: model.meta ?? { type: model.type }
  }
}

function previewDto(model) {
  const { originalParagraphs: _originalParagraphs, originalPage: _originalPage, ...meta } = model.meta ?? {}
  return {
    type: model.type,
    page: model.page,
    paragraphs: model.paragraphs ?? [],
    tables: model.tables ?? [],
    meta
  }
}

function typeLabel(type) {
  return documentTypeList().find(item => item.id === type)?.name || '公文'
}
