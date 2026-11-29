import { readFile, readdir, mkdir, writeFile, unlink, rename, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { mergeRules, parseRules } from './rules.js'
import { DOCUMENT_TYPES, listTypes } from './types.js'

const DEFAULT_ICONS = {
  notice: '📄', request: '📝', report: '📊', letter: '✉️', meeting: '🗓️', decision: '⚖️',
  announcement: '📢', notice_public: '📣', opinion: '💡', reply: '✅', minutes: '📋',
  instruction: '👉', work_plan: '📋', summary: '📝', regulation: '📜', communique: '📰',
  resolution: '🗳️', command: '⚔️', bill: '📑', bulletin: '🔔', table_sign: '🏷️',
  technical_proposal: '🔧'
}

export async function loadRules(packageRoot, dataRoot, type) {
  const common = parseRules(await readFile(join(packageRoot, 'rules', '_common.yaml'), 'utf8'))
  let id = 'notice'
  try { id = safeId(type || 'notice') } catch { id = 'notice' }
  const specific = await readOptional(join(packageRoot, 'rules', `${id}.yaml`))
  const fallback = specific ?? await readOptional(join(packageRoot, 'rules', 'notice.yaml'))
  const override = await readOptional(join(dataRoot, 'rules', `${id}.yaml`))
  if (!fallback) throw new Error(`没有${type}的规则`)
  return mergeRules(common, parseRules(override ?? fallback))
}

/** 读取官方/用户样式模板（含 sample 示例正文），供模板中心实时排版预览。 */
export async function loadStyleTemplate(packageRoot, dataRoot, id) {
  let templateId
  try { templateId = safeId(id || 'notice') } catch { templateId = 'notice' }
  const candidates = [
    join(dataRoot, 'templates', `${templateId}.yaml`),
    join(packageRoot, 'templates', 'official', `${templateId}.yaml`)
  ]
  for (const file of candidates) {
    const text = await readOptional(file)
    if (text) return parseRules(text)
  }
  return null
}

export async function listTemplates(packageRoot, dataRoot) {
  const builtin = JSON.parse(await readFile(join(packageRoot, 'templates', 'catalog.json'), 'utf8'))
  const users = await readJson(join(dataRoot, 'templates.json'), [])
  const enriched = []
  for (const item of builtin) {
    const hasOfficial = await fileExists(join(packageRoot, 'rules', `${item.id}.yaml`))
    const hasUser = await fileExists(join(dataRoot, 'rules', `${item.id}.yaml`))
    enriched.push({
      ...item,
      icon: item.icon || DEFAULT_ICONS[item.id] || '📄',
      has_rules: hasOfficial || hasUser,
      source: 'official',
      builtin: true
    })
  }
  for (const item of users) {
    const hasUser = await fileExists(join(dataRoot, 'rules', `${item.id}.yaml`))
    enriched.push({
      ...item,
      icon: item.icon || '📋',
      category: item.category || '自定义',
      has_rules: hasUser || Boolean(item.rules),
      source: 'user',
      builtin: false
    })
  }
  return enriched
}

export async function saveTemplate(dataRoot, input) {
  const name = String(input?.name ?? '').trim()
  const id = normalizeId(input?.id ?? input?.document_type, name)
  if (!name) throw new Error('模板需要名称')
  const file = join(dataRoot, 'templates.json')
  const templates = await readJson(file, [])
  if (templates.some(item => item.id === id)) throw new Error('模板已存在')
  const description = String(input.description ?? '')
  const icon = String(input.icon ?? '📋')
  const template = {
    id,
    name,
    description,
    category: String(input.category ?? '自定义'),
    icon,
    builtin: false
  }
  await mkdir(dataRoot, { recursive: true })
  await writeFile(file, JSON.stringify([...templates, template], null, 2))
  const yamlText = resolveRulesYaml(input, name, id)
  if (yamlText) {
    await mkdir(join(dataRoot, 'rules'), { recursive: true })
    await writeFile(join(dataRoot, 'rules', `${id}.yaml`), yamlText)
  }
  return { ...template, has_rules: Boolean(yamlText), source: 'user' }
}

function resolveRulesYaml(input, name, id) {
  if (input?.rules) return String(input.rules)
  if (input?.yaml_content && typeof input.yaml_content === 'object') {
    return objectToYaml({
      ...input.yaml_content,
      name: input.yaml_content.name || name,
      document_type: id
    })
  }
  if (Array.isArray(input?.check_rules) && input.check_rules.length) {
    return objectToYaml({
      name,
      document_type: id,
      structure: ['title', 'body', 'signature', 'date'],
      check_rules: input.check_rules,
      fix_rules: input.fix_rules || []
    })
  }
  return null
}

export async function updateTemplateRules(packageRoot, dataRoot, id, rulesText) {
  const templateId = safeId(id)
  const templates = await listTemplates(packageRoot, dataRoot)
  if (!templates.some(item => item.id === templateId)) throw new Error('模板不存在')
  await mkdir(join(dataRoot, 'rules'), { recursive: true })
  await writeFile(join(dataRoot, 'rules', `${templateId}.yaml`), String(rulesText ?? ''))
  return { id: templateId, saved: true }
}

export async function getTemplateRulesText(packageRoot, dataRoot, id) {
  const templateId = safeId(id)
  const templates = await listTemplates(packageRoot, dataRoot)
  const meta = templates.find(item => item.id === templateId)
  if (!meta) throw new Error('模板不存在')
  const userText = await readOptional(join(dataRoot, 'rules', `${templateId}.yaml`))
  const officialText = await readOptional(join(packageRoot, 'rules', `${templateId}.yaml`))
  const yaml_text = userText ?? officialText ?? ''
  return {
    id: templateId,
    name: meta.name,
    source: userText ? 'user' : 'official',
    yaml_text,
    content: yaml_text ? parseRules(yaml_text) : {}
  }
}

export async function deleteUserTemplate(dataRoot, id) {
  const templateId = safeId(id)
  const file = join(dataRoot, 'templates.json')
  const templates = await readJson(file, [])
  const next = templates.filter(item => item.id !== templateId)
  if (next.length === templates.length) throw new Error('只能删除自定义模板')
  await writeFile(file, JSON.stringify(next, null, 2))
  try { await unlink(join(dataRoot, 'rules', `${templateId}.yaml`)) } catch { /* optional */ }
  return { id: templateId, deleted: true }
}

export async function listRuleFiles(packageRoot, dataRoot, source = 'all') {
  const result = []
  if (source === 'all' || source === 'official') {
    result.push(...await collectRules(join(packageRoot, 'rules'), 'official'))
  }
  if (source === 'all' || source === 'user') {
    result.push(...await collectRules(join(dataRoot, 'rules'), 'user'))
  }
  return result
}

async function collectRules(dir, source_type) {
  let names = []
  try { names = await readdir(dir) } catch { return [] }
  const items = []
  for (const name of names.sort()) {
    if (!name.endsWith('.yaml') || name.startsWith('_')) continue
    const key = name.replace(/\.yaml$/i, '')
    const path = join(dir, name)
    const info = await stat(path)
    let display = key
    try {
      const parsed = parseRules(await readFile(path, 'utf8'))
      display = parsed.name || parsed.template_name || key
    } catch { /* keep key */ }
    items.push({
      key,
      name: display,
      source_type,
      path,
      size: info.size,
      enabled: true
    })
  }
  return items
}

export async function getRuleContent(packageRoot, dataRoot, key, sourceType = 'all') {
  const id = safeId(key)
  const candidates = []
  if (sourceType === 'all' || sourceType === 'user') {
    candidates.push(['user', join(dataRoot, 'rules', `${id}.yaml`)])
  }
  if (sourceType === 'all' || sourceType === 'official') {
    candidates.push(['official', join(packageRoot, 'rules', `${id}.yaml`)])
  }
  for (const [source_type, path] of candidates) {
    const text = await readOptional(path)
    if (text == null) continue
    return {
      key: id,
      source_type,
      yaml_text: text,
      content: parseRules(text)
    }
  }
  return null
}

export async function importRule(dataRoot, key, yamlText) {
  const id = safeId(key)
  const text = String(yamlText ?? '').trim()
  if (!text) throw new Error('YAML 内容不能为空')
  let parsed
  try { parsed = parseRules(text) } catch (error) {
    throw new Error(error instanceof Error ? error.message : 'YAML 无效')
  }
  await mkdir(join(dataRoot, 'rules'), { recursive: true })
  await writeFile(join(dataRoot, 'rules', `${id}.yaml`), text.endsWith('\n') ? text : `${text}\n`)
  const file = join(dataRoot, 'templates.json')
  const templates = await readJson(file, [])
  if (!templates.some(item => item.id === id)) {
    const name = parsed.name || parsed.template_name || id
    templates.push({
      id,
      name,
      description: String(parsed.description || '导入的自定义规则'),
      category: '自定义',
      icon: '📋',
      builtin: false
    })
    await mkdir(dataRoot, { recursive: true })
    await writeFile(file, JSON.stringify(templates, null, 2))
  }
  return { success: true, key: id }
}

export async function exportRule(packageRoot, dataRoot, key, sourceType = 'all') {
  const rule = await getRuleContent(packageRoot, dataRoot, key, sourceType)
  if (!rule) throw new Error('规则不存在')
  return { key: rule.key, source_type: rule.source_type, yaml_text: rule.yaml_text }
}

export async function deleteUserRule(dataRoot, key) {
  const id = safeId(key)
  const path = join(dataRoot, 'rules', `${id}.yaml`)
  if (!(await fileExists(path))) throw new Error('只能删除用户规则')
  await unlink(path)
  const file = join(dataRoot, 'templates.json')
  const templates = await readJson(file, [])
  const next = templates.filter(item => item.id !== id)
  if (next.length !== templates.length) {
    await writeFile(file, JSON.stringify(next, null, 2))
  }
  return { success: true, key: id }
}

export async function listHistory(dataRoot) {
  return readJson(join(dataRoot, 'history.json'), [])
}

export async function rememberDocument(dataRoot, entry) {
  const file = join(dataRoot, 'history.json')
  const history = await readJson(file, [])
  const item = {
    id: entry.id, name: entry.name, type: entry.type, status: entry.status || 'checked',
    issues: entry.issues ?? entry.issueCount ?? 0,
    issueCount: entry.issues ?? entry.issueCount ?? 0,
    at: new Date().toISOString()
  }
  const next = [item, ...history.filter(row => row.id !== item.id)].slice(0, 50)
  await mkdir(dataRoot, { recursive: true })
  await writeFile(file, JSON.stringify(next, null, 2))
  return next
}

export async function updateHistoryStatus(dataRoot, id, status, extras = {}) {
  const file = join(dataRoot, 'history.json')
  const history = await readJson(file, [])
  const next = history.map(item => item.id === id ? { ...item, status, ...extras, at: new Date().toISOString() } : item)
  await writeFile(file, JSON.stringify(next, null, 2))
  return next
}

export async function getStats(dataRoot) {
  const history = await listHistory(dataRoot)
  return {
    documents: history.length,
    checks: history.filter(item => ['checked', 'optimized'].includes(item.status) || item.issues != null).length,
    issues: history.reduce((sum, item) => sum + Number(item.issueCount ?? item.issues ?? 0), 0),
    optimized: history.filter(item => item.status === 'optimized').length
  }
}

export async function availableRuleCount(packageRoot) {
  const names = await readdir(join(packageRoot, 'rules'))
  return names.filter(name => name.endsWith('.yaml') && !name.startsWith('_')).length
}

export async function saveJobBundle(dataRoot, job, source = null) {
  const id = safeJobId(job.id)
  const dir = join(dataRoot, 'jobs')
  await mkdir(dir, { recursive: true })
  const staged = []
  const commit = async (name, bytes) => {
    const temporary = join(dir, `${name}.${process.pid}.tmp`)
    await writeFile(temporary, bytes)
    staged.push([temporary, join(dir, name)])
  }
  await commit(`${id}.json`, JSON.stringify(job))
  if (source) await commit(`${id}.docx`, source)
  const committed = []
  try {
    for (const [temporary, target] of staged) {
      await rename(temporary, target)
      committed.push(target)
    }
  } catch (error) {
    await Promise.all(committed.map(target => unlink(target).catch(() => {})))
    await Promise.all(staged.map(([temporary]) => unlink(temporary).catch(() => {})))
    throw error
  }
  return job
}

export async function saveJob(dataRoot, job) {
  return saveJobBundle(dataRoot, job)
}

export async function loadJob(dataRoot, id) {
  const job = await readJson(join(dataRoot, 'jobs', `${safeJobId(id)}.json`), null)
  if (!job) throw new Error('请先完成校审')
  return job
}

export async function saveJobSource(dataRoot, id, bytes) {
  const safe = safeJobId(id)
  const dir = join(dataRoot, 'jobs')
  await mkdir(dir, { recursive: true })
  const temporary = join(dir, `${safe}.${process.pid}.docx.tmp`)
  await writeFile(temporary, bytes)
  await rename(temporary, join(dir, `${safe}.docx`))
}

export async function loadJobSource(dataRoot, id) {
  try { return await readFile(join(dataRoot, 'jobs', `${safeJobId(id)}.docx`)) } catch { return null }
}

export function documentTypeList() { return listTypes() }

export function builtinCatalogFromTypes() {
  return DOCUMENT_TYPES.map(item => ({ id: item.id, name: item.name, description: item.description, category: item.category, builtin: true }))
}

async function readOptional(file) {
  try { return await readFile(file, 'utf8') } catch { return null }
}

async function readJson(file, fallback) {
  try { return JSON.parse(await readFile(file, 'utf8')) } catch { return fallback }
}

async function fileExists(path) {
  try {
    await stat(path)
    return true
  } catch {
    return false
  }
}

function objectToYaml(value, indent = 0) {
  const pad = '  '.repeat(indent)
  if (Array.isArray(value)) {
    if (!value.length) return `${pad}[]\n`
    return value.map(item => {
      if (item && typeof item === 'object' && !Array.isArray(item)) {
        const entries = Object.entries(item)
        if (!entries.length) return `${pad}- {}\n`
        const [firstKey, firstVal] = entries[0]
        const head = `${pad}- ${firstKey}: ${formatScalar(firstVal)}\n`
        const rest = entries.slice(1).map(([key, val]) => {
          if (val && typeof val === 'object') return `${pad}  ${key}:\n${objectToYaml(val, indent + 2)}`
          return `${pad}  ${key}: ${formatScalar(val)}\n`
        }).join('')
        return head + rest
      }
      return `${pad}- ${formatScalar(item)}\n`
    }).join('')
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).map(([key, val]) => {
      if (val && typeof val === 'object') return `${pad}${key}:\n${objectToYaml(val, indent + 1)}`
      return `${pad}${key}: ${formatScalar(val)}\n`
    }).join('')
  }
  return `${pad}${formatScalar(value)}\n`
}

function formatScalar(value) {
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  const text = String(value ?? '')
  if (/[:#\n]|^\s|\s$/.test(text)) return JSON.stringify(text)
  return text
}

function normalizeId(id, name) {
  const raw = String(id ?? '').trim().toLowerCase()
  if (raw) return safeId(raw)
  const fromName = String(name ?? '').trim().toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '')
  return fromName && /^[a-z0-9_-]+$/.test(fromName) ? fromName : `tpl-${Date.now().toString(36)}`
}

function safeId(value) {
  const raw = String(value ?? '').trim().toLowerCase()
  if (!/^[a-z0-9_-]+$/.test(raw)) throw new Error('模板标识不正确')
  return raw
}

function safeJobId(value) {
  const raw = String(value ?? '').trim()
  if (!/^[a-zA-Z0-9._-]+$/.test(raw)) throw new Error('作业标识不正确')
  return raw
}
