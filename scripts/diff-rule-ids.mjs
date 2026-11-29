import { readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const replicaRoot = join(dirname(fileURLToPath(import.meta.url)), '..')
const officialRoot = process.argv[2] || join(replicaRoot, '..', 'document-ai-assistant')
const idPattern = /id:\s*((?:CHK|FIX)-[A-Z0-9]+)/g

async function collect(dir) {
  const names = (await readdir(dir)).filter(name => name.endsWith('.yaml'))
  const ids = new Set()
  for (const name of names) {
    const text = await readFile(join(dir, name), 'utf8')
    for (const match of text.matchAll(idPattern)) ids.add(match[1])
  }
  return [...ids].sort()
}

function only(left, right) {
  const other = new Set(right)
  return left.filter(id => !other.has(id))
}

const official = await collect(join(officialRoot, 'rules', 'official'))
const replica = await collect(join(replicaRoot, 'rules'))
const missing = only(official, replica)
const extra = only(replica, official)
const lines = [
  '# 规则 ID 对账',
  '',
  `对照官方 \`rules/official\` 与本仓库 \`rules\`。生成命令：\`node scripts/diff-rule-ids.mjs\``,
  '',
  `- 官方 ID：${official.length}`,
  `- 本仓库 ID：${replica.length}`,
  `- 仅官方有：${missing.length}`,
  `- 仅本仓库有：${extra.length}`,
  '',
  '仅官方有的 ID 多数是内容判断（一文一事、依据是否充分等）。官方检查器在读不到字段时会跳过，本仓库也不把它们做成正则。',
  '',
  '## 仅官方有',
  '',
  ...missing.map(id => `- ${id}`),
  '',
  '## 仅本仓库有',
  '',
  ...(extra.length ? extra.map(id => `- ${id}`) : ['- （无）']),
  ''
]
const output = join(replicaRoot, 'docs', 'rule-id-diff.md')
await writeFile(output, lines.join('\n'))
console.log(`wrote ${output}`)
