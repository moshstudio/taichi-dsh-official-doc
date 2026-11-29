const MD_CHROME_ROLES = new Set([
  'header_org', 'header_number', 'header_signer', 'red_line',
  'footer_line', 'footer_info', 'cc', 'colophon'
])

/** 将预览 model 反序列化为 Markdown，供编排页回 Markdown 编辑区。跳过版头/版记等 chrome。 */
export function modelToMarkdown(model) {
  const paragraphs = model?.paragraphs ?? []
  const tables = model?.tables ?? []
  const lines = []
  let skipBlankAfterTitle = false
  for (const paragraph of paragraphs) {
    if (MD_CHROME_ROLES.has(paragraph.role)) continue
    if (paragraph.tableIndex != null) {
      const table = tables[paragraph.tableIndex]
      if (table) {
        if (lines.length && lines[lines.length - 1] !== '') lines.push('')
        lines.push(...tableToMarkdown(table), '')
      }
      skipBlankAfterTitle = false
      continue
    }
    const text = String(paragraph.text ?? '')
    if (!text.trim()) {
      if (skipBlankAfterTitle && paragraph.role === 'body') {
        skipBlankAfterTitle = false
        continue
      }
      continue
    }
    skipBlankAfterTitle = false
    const inline = inlineToMarkdown(paragraph)
    if (paragraph.role === 'title') {
      lines.push(`# ${inline}`)
      skipBlankAfterTitle = true
      continue
    }
    const heading = /^heading([1-4])$/.exec(paragraph.role || '')
    if (heading) {
      lines.push(`${'#'.repeat(Number(heading[1]) + 1)} ${inline}`)
      continue
    }
    lines.push(inline)
  }
  while (lines.length && lines[lines.length - 1] === '') lines.pop()
  return lines.join('\n')
}

function inlineToMarkdown(paragraph) {
  if (Array.isArray(paragraph.runs) && paragraph.runs.length) {
    return paragraph.runs.map(run => {
      const chunk = String(run.text ?? '')
      return run.bold ? `**${chunk}**` : chunk
    }).join('')
  }
  const text = String(paragraph.text ?? '')
  return paragraph.bold ? `**${text}**` : text
}

function tableToMarkdown(table) {
  const headers = (table.headers || []).map(cell => String(cell ?? '').replace(/\|/g, '\\|'))
  const rows = table.rows || []
  if (!headers.length) return []
  const escape = cell => String(cell ?? '').replace(/\|/g, '\\|')
  return [
    `| ${headers.join(' | ')} |`,
    `| ${headers.map(() => '---').join(' | ')} |`,
    ...rows.map(row => `| ${(row || []).map(escape).join(' | ')} |`)
  ]
}
