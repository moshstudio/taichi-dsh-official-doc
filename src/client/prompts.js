const TYPE_NAMES = {
  notice: '通知',
  announcement: '公告',
  report: '报告',
  request: '请示',
  reply: '批复',
  opinion: '意见',
  decision: '决定',
  resolution: '决议',
  command: '命令',
  bill: '议案',
  minutes: '会议纪要',
  letter: '函',
  bulletin: '通报',
  notice_public: '公示',
  regulation: '条例',
  work_plan: '工作方案',
  summary: '总结',
  table_sign: '签发单',
  technical: '技术方案'
}

const TYPE_FOCUS = {
  minutes: '会议纪要：编号条目多为议题而非标题；日期可用阿拉伯数字；发言人标记按标题处理。',
  report: '报告：标题宜为「关于…的报告」；结语用「特此报告」等，勿用请示用语。',
  request: '请示：一文一事；结语用「妥否，请批示」等请示用语。',
  notice: '通知：标题宜为「关于…的通知」；结语可用「特此通知」。',
  letter: '函：称谓与结语应符合函的往来习惯。'
}

export function polishPrompt(markdown) {
  return `请将以下 Markdown 润色为规范公文语体，保留 Markdown 结构（标题、列表、表格），不要改写成纯叙述：\n\n${markdown || '（请粘贴待润色文稿）'}`
}

export function deaiPrompt(markdown) {
  return `请按公文写作习惯去除 AI 痕迹：少用排比与空泛套话、避免“首先其次最后”机械结构、删掉无信息量形容词、保持短句与具体事项。只输出改写后的 Markdown：\n\n${markdown || '（请粘贴文稿）'}`
}

export function concisePrompt(markdown) {
  return `请把以下 Markdown 精简为更短的公文表述：删除重复和空话，保留事项、对象、时限和结论，不要新增事实。只输出改写后的 Markdown：\n\n${markdown || '（请粘贴文稿）'}`
}

export function formalPrompt(markdown) {
  return `请把以下 Markdown 改写为正式公文语体：使用机关常用表述，语气郑重、句子完整，保留 Markdown 结构。只输出改写后的 Markdown：\n\n${markdown || '（请粘贴文稿）'}`
}

/** 从校审结果抽出可供 AI 阅读的正文（跳过空白）。 */
export function documentTextFromResult(result, limit = 3500) {
  const paragraphs = result?.model?.paragraphs ?? []
  const lines = paragraphs
    .map(item => String(item?.text ?? '').trim())
    .filter(Boolean)
  const text = lines.join('\n')
  if (text.length <= limit) return text
  return `${text.slice(0, limit)}\n…（正文已截断）`
}

export function aiAnalyzePrompt(result) {
  const type = String(result?.type || 'notice')
  const typeName = TYPE_NAMES[type] || type
  const focus = TYPE_FOCUS[type] || ''
  const body = documentTextFromResult(result)
  const known = (result?.issues ?? []).slice(0, 20).map((item, index) =>
    `${index + 1}. [${item.severity || ''}] ${item.name || item.rule_id || ''}：${item.original || ''} → ${item.fix || item.suggestion || ''}`)

  return `你是公文审核助手。请对下列【${typeName}】做语义与写作层面的深度分析，找出规则引擎难以覆盖的问题（用语空泛、逻辑不清、一文多事、错用文种结语、事实含糊等）。不要重复已知规则问题里已经指出的格式项。

${focus ? `文种提示：${focus}\n` : ''}
【已知规则问题】（供参考，勿原样复述）
${known.join('\n') || '（暂无）'}

【文档正文】
${body || '（正文为空）'}

【返回格式】只输出 JSON 对象，不要 Markdown 围栏以外的说明：
{"summary":"一句话总体评价","issues":[{"severity":"high|medium|low","type":"用语|结构|文种|逻辑|其他","location":"位置","original":"原文片段","suggestion":"修改建议","reason":"理由"}]}

要求：
1. 每条问题单独一项；没有问题则 issues 为空数组
2. original 必须摘自正文中的原句或短语，便于回写
3. 只报告真正的问题`
}

export function draftPrompt(name) {
  return `请按「${name}」文种起草一份完整公文 Markdown，包含标题、主送、正文、署名与成文日期。`
}
