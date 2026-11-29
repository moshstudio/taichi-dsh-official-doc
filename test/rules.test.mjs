import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'
import { applyFixes, applyFormalChrome, applyLayoutConfig, checkModel, detectType, mergeRules, modelToMarkdown, parseMarkdown, parseRules, sampleModel, summarizeFix } from '../dsh/rules.js'
import { inferRole } from '../dsh/roles.js'
import { readDocx, writeDocx } from '../dsh/docx.js'
import { scanDarkBid, redactDarkBid } from '../dsh/dark-bid.js'
import { extractFormat } from '../dsh/format-extract.js'
import { checkSemantic } from '../dsh/semantic.js'
import {
  loadJob, loadJobSource, saveJob, saveJobBundle, rememberDocument, listTemplates, loadRules, loadStyleTemplate,
  saveTemplate, getStats, listRuleFiles, importRule, exportRule, deleteUserRule, getTemplateRulesText
} from '../dsh/store.js'

const root = dirname(fileURLToPath(new URL('../package.json', import.meta.url)))

test('文件名识别文种', () => {
  assert.equal(detectType('年度工作报告.docx'), 'report')
  assert.equal(detectType('未命名.docx'), 'notice')
  assert.equal(detectType('会议纪要.docx'), 'meeting')
})

test('官方样式模板 sample 驱动实时排版预览内容', async () => {
  const notice = await loadStyleTemplate(root, root, 'notice')
  assert.equal(notice?.sample?.title, '关于XXX工作的通知')
  const noticeModel = sampleModel('notice', '通知（示例）', notice)
  assert.equal(noticeModel.paragraphs[0].text, '关于XXX工作的通知')
  assert.ok(noticeModel.paragraphs.some(item => item.text === '一、工作目标' && item.role === 'heading1'))
  assert.ok(noticeModel.paragraphs.some(item => item.text === '特此通知。' && item.role === 'body'))
  assert.ok(noticeModel.paragraphs.some(item => item.role === 'signature'))
  assert.ok(noticeModel.paragraphs.some(item => item.role === 'date'))

  const report = await loadStyleTemplate(root, root, 'report')
  const reportModel = sampleModel('report', '报告（示例）', report)
  assert.equal(reportModel.paragraphs[0].text, '关于XXX工作的报告')
  assert.ok(reportModel.paragraphs.some(item => item.text === '特此报告。'))
  assert.notEqual(reportModel.paragraphs[0].text, noticeModel.paragraphs[0].text)

  const tableSign = await loadStyleTemplate(root, root, 'table_sign')
  const tableModel = sampleModel('table_sign', '桌签（示例）', tableSign)
  assert.equal(tableModel.paragraphs[0].text, 'XXX')
  assert.equal(tableModel.paragraphs[0].size, 50)
  assert.ok(tableModel.paragraphs.some(item => item.text === 'XXX单位' && item.size === 50))
})

test('规则能发现并修复正文和页面', async () => {
  const rules = await loadRules(root, root, 'notice')
  const model = { page: { widthMm: 200, heightMm: 300, top: 20, bottom: 20, left: 20, right: 20 }, paragraphs: [
    { role: 'title', text: '通知', font: '宋体', size: 16, align: 'left' },
    { role: 'body', text: '正文', font: '宋体', size: 12, align: 'left' }
  ] }
  const issues = checkModel(model, rules)
  assert.ok(issues.some(item => item.id === 'CHK-C004'))
  assert.ok(issues.some(item => item.id === 'CHK-C004' && item.standard_ref))
  const fixed = applyFixes(model, rules, ['body-font', 'body-size'])
  assert.equal(fixed.paragraphs[1].font, '仿宋_GB2312')
  assert.equal(fixed.page.widthMm, 200)
})

test('缺规则文种回退到通知规则', async () => {
  const rules = await loadRules(root, root, 'unknown_type_xyz')
  assert.ok(rules.check_rules?.length || rules.common)
})

test('坏文件和旧格式被拒绝', async () => {
  await assert.rejects(() => readDocx(Buffer.from('not a docx')), /docx/)
})

test('Markdown 生成可再次读取的 docx，并识别表格', async () => {
  const model = parseMarkdown('# 关于测试的通知\n各部门：\n请于今日完成。\n| 项目 | 进度 |\n| --- | --- |\n| A | 完成 |\n办公室\n2026年11月25日')
  assert.equal(model.tables.length, 1)
  assert.equal(model.tables[0].headers[0], '项目')
  const bytes = await writeDocx(model)
  const back = await readDocx(bytes)
  assert.equal(back.paragraphs[0].role, 'title')
  assert.equal(back.page.widthMm, 210)
})

test('modelToMarkdown 可从预览 model 回填可再解析的 Markdown', () => {
  const source = [
    '# 关于测试的通知',
    '各部门：',
    '请**认真**落实。',
    '## 一、安排',
    '| 项目 | 进度 |',
    '| --- | --- |',
    '| A | 完成 |',
    '办公室',
    '2026年11月25日'
  ].join('\n')
  const model = parseMarkdown(source)
  const withChrome = applyFormalChrome(model, {
    layout: { formal: { enabled: true, issuing_org: '××××××文件', document_number: '××号', cc: '各部门' } }
  })
  const md = modelToMarkdown(withChrome)
  assert.doesNotMatch(md, /××××××文件|红色|版记|抄送/)
  assert.match(md, /^# 关于测试的通知/m)
  assert.match(md, /请\*\*认真\*\*落实。/)
  assert.match(md, /## 一、安排/)
  assert.match(md, /\| 项目 \| 进度 \|/)
  const again = parseMarkdown(md)
  assert.equal(again.paragraphs.find(item => item.role === 'title')?.text, '关于测试的通知')
  assert.equal(again.tables.length, 1)
  assert.equal(again.tables[0].headers[0], '项目')
})

test('Markdown 列表保留文本，短正文不误判署名', () => {
  const model = parseMarkdown([
    '# 关于测试的通知',
    '- 第一项',
    '* 第二项',
    '请于今日完成落实',
    '办公室',
    '2026年11月25日'
  ].join('\n'))
  const texts = model.paragraphs.map(item => item.text)
  assert.ok(texts.includes('第一项'))
  assert.ok(texts.includes('第二项'))
  assert.equal(model.paragraphs.find(item => item.text === '请于今日完成落实')?.role, 'body')
  assert.equal(model.paragraphs.find(item => item.text === '办公室')?.role, 'signature')
})

test('Markdown 标题层级字体符合公文层次', () => {
  const model = parseMarkdown('## 一、安排\n### （一）事项\n#### 1. 细则\n##### （1）核对')
  assert.equal(model.paragraphs[0].role, 'heading1')
  assert.equal(model.paragraphs[0].font, '黑体')
  assert.equal(model.paragraphs[1].role, 'heading2')
  assert.equal(model.paragraphs[1].font, '楷体_GB2312')
  assert.equal(model.paragraphs[2].role, 'heading3')
  assert.equal(model.paragraphs[2].font, '仿宋_GB2312')
  assert.equal(model.paragraphs[2].bold, true)
  assert.equal(model.paragraphs[3].role, 'heading4')
  assert.equal(model.paragraphs[3].font, '仿宋_GB2312')
})

test('Markdown 表格按原文位置写入 docx，不保留占位段落', async () => {
  const model = parseMarkdown('# 标题\n前言\n| 项目 | 进度 |\n| --- | --- |\n| A | 完成 |\n后文')
  const { readZipEntries } = await import('../dsh/zip.js')
  const xml = readZipEntries(await writeDocx(model)).get('word/document.xml').toString()
  assert.doesNotMatch(xml, /\[表格/)
  const order = [...xml.matchAll(/<w:t[^>]*>([^<]*)<\/w:t>|<w:tbl\b/g)].map(match =>
    match[0].startsWith('<w:tbl') ? 'TABLE' : match[1]
  ).filter(item => item !== '')
  assert.deepEqual(order, ['标题', '前言', 'TABLE', '项目', '进度', 'A', '完成', '后文'])
})

test('Markdown 加粗标记写入 bold，版头版记可注入且不重复', async () => {
  const model = parseMarkdown('# 关于测试的通知\n请**认真**落实。\n办公室\n2026年11月25日')
  const body = model.paragraphs.find(item => item.text === '请认真落实。')
  assert.ok(body?.runs?.some(run => run.bold && run.text === '认真'))
  const rules = await loadRules(root, root, 'notice')
  const withChrome = applyFormalChrome(model, rules)
  const roles = withChrome.paragraphs.map(item => item.role)
  assert.ok(roles.includes('header_org'))
  assert.ok(roles.includes('red_line'))
  assert.ok(roles.includes('footer_info'))
  assert.equal(withChrome.meta.chrome, true)
  assert.equal(withChrome.paragraphs.find(item => item.role === 'header_org')?.size, 30)
  assert.equal(withChrome.paragraphs.find(item => item.role === 'header_org')?.color, '#E00000')
  const again = applyFormalChrome(withChrome, rules)
  assert.equal(again.paragraphs.filter(item => item.role === 'header_org').length, 1)
  assert.equal(again.paragraphs.filter(item => item.role === 'footer_info').length, 1)
})

test('applyLayoutConfig 可开关版头版记并写入页码配置', () => {
  const model = parseMarkdown('# 标题\n正文内容。')
  const laid = applyLayoutConfig(model, {
    margins: { top: 3.7, bottom: 3.5, left: 2.8, right: 2.6 },
    header: { enabled: true, orgName: '测试机关文件', docNumber: '试发〔2026〕1号', signer: '张三' },
    footerNote: { enabled: true, cc: '档案室', printer: '办公室', printDate: '2026年11月27日' },
    pageNumber: { show: true, position: 'center', font: '宋体' },
    special: { firstParaBold: true, heading3Bold: true, stamp: false }
  })
  assert.ok(laid.paragraphs.some(item => item.role === 'header_org' && item.text === '测试机关文件'))
  assert.ok(laid.paragraphs.some(item => item.role === 'header_number' && item.signer === '张三'))
  assert.ok(laid.paragraphs.some(item => item.role === 'cc'))
  assert.ok(laid.page.pageNumber)
  const off = applyLayoutConfig(laid, {
    header: { enabled: false },
    footerNote: { enabled: false },
    pageNumber: { show: false }
  })
  assert.equal(off.paragraphs.some(item => item.role === 'header_org'), false)
  assert.equal(off.paragraphs.some(item => item.role === 'footer_info'), false)
  assert.equal(off.page.pageNumber, undefined)
})

test('applyLayoutConfig 写入标题正文字体与首句加粗、三级标题加粗', () => {
  const model = parseMarkdown('# 大标题\n#### 三级\n首句。其余正文。')
  const laid = applyLayoutConfig(model, {
    title: { fontFamily: '黑体', fontSize: 16, align: 'center' },
    body: { fontFamily: '楷体_GB2312', fontSize: 14, lineSpacing: 30, firstLineIndent: 2 },
    heading3: { fontFamily: '仿宋_GB2312', fontSize: 16, bold: true },
    header: { enabled: false },
    footerNote: { enabled: false },
    pageNumber: { show: false },
    special: { firstParaBold: true, heading3Bold: false }
  })
  const title = laid.paragraphs.find(item => item.role === 'title')
  const body = laid.paragraphs.find(item => item.role === 'body' && item.text?.includes('首句'))
  const h3 = laid.paragraphs.find(item => item.role === 'heading3')
  assert.equal(title.font, '黑体')
  assert.equal(title.size, 16)
  assert.equal(body.font, '楷体_GB2312')
  assert.equal(body.size, 14)
  assert.equal(body.lineSpacing, 30)
  assert.ok(body.runs?.some(run => run.bold && run.text.includes('首句')))
  assert.equal(h3.bold, false)
})

test('下载编排文档含页码域与红头色', async () => {
  const { readZipEntries } = await import('../dsh/zip.js')
  const model = applyLayoutConfig(parseMarkdown('# 标题\n正文。'), {
    header: { enabled: true, orgName: '红头机关', docNumber: '红发〔2026〕1号', signer: '李四' },
    footerNote: { enabled: true, printer: '办公室', printDate: '2026年11月27日' },
    pageNumber: { show: true, position: 'center', font: '宋体' },
    margins: { top: 3.7, bottom: 3.5, left: 2.8, right: 2.6 }
  })
  const bytes = await writeDocx(model)
  const entries = readZipEntries(bytes)
  const xml = entries.get('word/document.xml').toString()
  assert.match(xml, /E00000/)
  assert.match(xml, /红头机关/)
  assert.match(xml, /w:bottom[^>]*w:color="C00000"/)
  assert.match(xml, /w:top[^>]*w:color="000000"/)
  assert.match(xml, /w:tab w:val="right"/)
  assert.match(xml, /签发人：李四/)
  const footer = entries.get('word/footer1.xml').toString()
  assert.match(footer, /PAGE/)
  assert.match(footer, /fldCharType="separate"/)
  assert.match(xml, /w:footerReference/)
})

test('层级标题导出带首行缩进', () => {
  const laid = applyLayoutConfig(parseMarkdown('## 一、标题\n### 二、次级\n#### 三、三级'), {
    header: { enabled: false },
    footerNote: { enabled: false },
    pageNumber: { show: false },
    heading1: { fontFamily: '黑体', fontSize: 16, indent: 2 },
    heading2: { fontFamily: '楷体_GB2312', fontSize: 16, indent: 2 },
    heading3: { fontFamily: '仿宋_GB2312', fontSize: 16, indent: 2 }
  })
  for (const role of ['heading1', 'heading2', 'heading3']) {
    assert.equal(laid.paragraphs.find(item => item.role === role)?.firstLineIndent, 2, role)
  }
})

test('页码左右样式写入奇偶页脚', async () => {
  const { readZipEntries } = await import('../dsh/zip.js')
  const model = applyLayoutConfig(parseMarkdown('# 标题\n正文。'), {
    header: { enabled: false },
    footerNote: { enabled: false },
    pageNumber: { show: true, position: 'right-left', font: '宋体' }
  })
  const entries = readZipEntries(await writeDocx(model))
  const odd = entries.get('word/footer1.xml').toString()
  const even = entries.get('word/footer2.xml').toString()
  assert.match(odd, /w:jc w:val="right"/)
  assert.match(even, /w:jc w:val="left"/)
  assert.match(entries.get('word/settings.xml').toString(), /evenAndOddHeaders/)
  const xml = entries.get('word/document.xml').toString()
  assert.match(xml, /w:footerReference w:type="default"/)
  assert.match(xml, /w:footerReference w:type="even"/)
})

test('编排下载写入正文字号行距与印章图片', async () => {
  const { readZipEntries } = await import('../dsh/zip.js')
  // 1x1 透明 PNG
  const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='
  const model = applyLayoutConfig(parseMarkdown('# 标题\n正文一段。'), {
    body: { fontFamily: '仿宋_GB2312', fontSize: 14, lineSpacing: 30, firstLineIndent: 2 },
    header: { enabled: true, orgName: '机关', docNumber: '发〔2026〕1号' },
    footerNote: { enabled: false },
    pageNumber: { show: false },
    special: { stamp: true, stampImage: png, stampPage: 1 }
  })
  const bytes = await writeDocx(model)
  const entries = readZipEntries(bytes)
  const xml = entries.get('word/document.xml').toString()
  assert.match(xml, /w:sz w:val="28"/)
  assert.match(xml, /w:line="600"/)
  assert.match(xml, /w:drawing/)
  assert.ok(entries.get('word/media/stamp.png'))
  assert.match(entries.get('word/_rels/document.xml.rels').toString(), /media\/stamp\.png/)
  // 印章页=1：浮动图应出现在红线之后、标题之前
  const stampAt = xml.indexOf('w:drawing')
  const titleAt = xml.indexOf('>标题<')
  const redAt = xml.indexOf('w:color="C00000"')
  assert.ok(stampAt > redAt && stampAt < titleAt)
})

test('语义校验发现错误文号括号', () => {
  const issues = checkSemantic({
    paragraphs: [{ role: 'body', text: '××发[2026]01号' }]
  })
  assert.ok(issues.some(item => item.id === 'CHK-S001'))
})

test('暗标扫描与脱敏', () => {
  const model = {
    paragraphs: [
      { role: 'body', text: '联系人手机 13800138000，邮箱 a@example.com' }
    ]
  }
  const hits = scanDarkBid(model)
  assert.ok(hits.some(item => item.type === 'mobile'))
  assert.ok(hits.some(item => item.type === 'email'))
  const { model: next } = redactDarkBid(model)
  assert.match(next.paragraphs[0].text, /\*/)
})

test('作业原件和模型一起提交', async () => {
  const data = await mkdtemp(join(tmpdir(), 'official-doc-bundle-'))
  const source = Buffer.from('docx-bytes')
  await saveJobBundle(data, { id: 'job-2', model: { paragraphs: [] }, type: 'notice', filename: 'a.docx' }, source)
  const job = await loadJob(data, 'job-2')
  assert.equal(job.filename, 'a.docx')
  assert.deepEqual(await loadJobSource(data, 'job-2'), source)
})

test('作业持久化', async () => {
  const data = await mkdtemp(join(tmpdir(), 'official-doc-job-'))
  await saveJob(data, { id: 'job-1', model: { paragraphs: [] }, type: 'notice', filename: 'a.docx' })
  const job = await loadJob(data, 'job-1')
  assert.equal(job.type, 'notice')
})

test('统计由历史聚合', async () => {
  const data = await mkdtemp(join(tmpdir(), 'official-doc-stats-'))
  await rememberDocument(data, { id: '1', name: 'a', type: 'notice', issues: 3, status: 'checked' })
  await rememberDocument(data, { id: '2', name: 'b', type: 'report', issues: 1, status: 'optimized' })
  const stats = await getStats(data)
  assert.equal(stats.documents, 2)
  assert.equal(stats.optimized, 1)
  assert.equal(stats.issues, 4)
})

test('格式提取生成 YAML', () => {
  const extracted = extractFormat({
    page: { widthMm: 210, heightMm: 297, top: 37, bottom: 35, left: 28, right: 26 },
    paragraphs: [
      { role: 'title', text: '标题', font: '黑体', size: 22, align: 'center' },
      { role: 'body', text: '正文', font: '仿宋', size: 16 }
    ]
  }, { name: '提取样例', id: 'extracted-demo' })
  assert.equal(extracted.id, 'extracted-demo')
  assert.match(extracted.rules, /title:/)
  assert.equal(extracted.success, true)
  assert.ok(extracted.yaml_preview)
  assert.equal(extracted.check_rules_count, 2)
  assert.ok(extracted.format_info?.title)
  assert.equal(extracted.document_type, 'extracted-demo')
})

test('规则管理：官方列表与用户导入导出删除', async () => {
  const data = await mkdtemp(join(tmpdir(), 'official-doc-rules-'))
  const official = await listRuleFiles(root, data, 'official')
  assert.ok(official.length >= 22)
  assert.ok(official.every(item => item.source_type === 'official' && item.key))

  const yaml = 'name: 导入测试\nstructure:\n  - title\ncheck_rules:\n  - id: a\n    field: title.font\n    expected: 黑体\n'
  await importRule(data, 'imported_demo', yaml)
  const users = await listRuleFiles(root, data, 'user')
  assert.ok(users.some(item => item.key === 'imported_demo'))
  const exported = await exportRule(root, data, 'imported_demo', 'user')
  assert.match(exported.yaml_text, /导入测试/)
  await deleteUserRule(data, 'imported_demo')
  const after = await listRuleFiles(root, data, 'user')
  assert.ok(!after.some(item => item.key === 'imported_demo'))
  await assert.rejects(() => deleteUserRule(data, 'notice'), /用户规则/)
})

test('读取模板规则优先用户覆盖', async () => {
  const data = await mkdtemp(join(tmpdir(), 'official-doc-tpl-rules-'))
  const base = await getTemplateRulesText(root, data, 'notice')
  assert.equal(base.source, 'official')
  assert.match(base.yaml_text, /name:/)
  await mkdir(join(data, 'rules'), { recursive: true })
  await writeFile(join(data, 'rules', 'notice.yaml'), 'name: 用户通知\nstructure:\n  - title\n')
  const overlay = await getTemplateRulesText(root, data, 'notice')
  assert.equal(overlay.source, 'user')
  assert.match(overlay.yaml_text, /用户通知/)
})

test('用户模板写入独立数据目录', async () => {
  const data = await mkdtemp(join(tmpdir(), 'official-doc-'))
  const saved = await saveTemplate(data, { name: 'custom', description: '单位模板', rules: 'name: 自定义\n' })
  const templates = await listTemplates(root, data)
  assert.ok(templates.some(item => item.id === saved.id && item.builtin === false))
  assert.equal(parseRules(await readFile(join(data, 'rules', 'custom.yaml'), 'utf8')).name, '自定义')
  await assert.rejects(() => saveTemplate(data, { name: 'bad', id: '../secret' }), /模板标识/)
})

test('规则合并保留两层检查项', () => {
  const merged = mergeRules({ check_rules: [{ id: 'a' }] }, { check_rules: [{ id: 'b' }] })
  assert.deepEqual(merged.check_rules.map(item => item.id), ['a', 'b'])
})

test('内置模板目录覆盖 22 文种', async () => {
  const templates = await listTemplates(root, root)
  assert.ok(templates.filter(item => item.builtin).length >= 22)
})

test('四级标题、文号、附件、版头和版记能识别', () => {
  const model = parseMarkdown([
    '# 关于测试的通知',
    '××发〔2026〕1号',
    '签发人：张三',
    '各部门：',
    '一、工作安排',
    '（一）近期事项',
    '1. 完成校审',
    '（1）核对文号',
    '请于今日完成。',
    '附件：1. 校审清单',
    '办公室',
    '2026年11月25日',
    '抄送：档案室',
    '印发机关：办公室'
  ].join('\n'))
  const roles = model.paragraphs.map(item => item.role).filter((role, index, list) =>
    !(role === 'body' && !model.paragraphs[index].text && list[index - 1] === 'title'))
  assert.deepEqual(roles, [
    'title', 'documentNumber', 'issuer', 'recipient',
    'heading1', 'heading2', 'heading3', 'heading4',
    'body', 'attachment', 'signature', 'date', 'cc', 'colophon'
  ])
})

test('同一规则可在多处命中，且只修复勾选字段', async () => {
  const rules = await loadRules(root, root, 'notice')
  const model = {
    page: { widthMm: 210, heightMm: 297, top: 37, bottom: 35, left: 28, right: 26 },
    paragraphs: [
      { role: 'body', text: '甲', font: '宋体', size: 16, align: 'justify', line: 28, firstLineIndent: 2 },
      { role: 'body', text: '乙', font: '黑体', size: 16, align: 'justify', line: 28, firstLineIndent: 2 },
      { role: 'title', text: '标题', font: '宋体', size: 16, align: 'left' }
    ]
  }
  const issues = checkModel(model, rules).filter(item => item.id === 'CHK-C004')
  assert.equal(issues.length, 2)
  assert.equal(issues[0].rule_id, issues[1].rule_id)
  const fixed = applyFixes(model, rules, ['CHK-C004'])
  assert.equal(fixed.paragraphs[0].font, '仿宋_GB2312')
  assert.equal(fixed.paragraphs[1].font, '仿宋_GB2312')
  assert.equal(fixed.paragraphs[2].font, '宋体')
})

test('层级标题按各自规则修复，未勾选时不改页边距', async () => {
  const rules = await loadRules(root, root, 'notice')
  const model = {
    page: { widthMm: 200, heightMm: 300, top: 20, bottom: 20, left: 20, right: 20 },
    paragraphs: [
      { role: 'heading1', text: '一、安排', font: '宋体', size: 12 },
      { role: 'heading2', text: '（一）事项', font: '宋体', size: 12 }
    ]
  }
  const fixed = applyFixes(model, rules, ['heading1-font', 'heading2-font'])
  assert.equal(fixed.paragraphs[0].font, '黑体')
  assert.equal(fixed.paragraphs[1].font, '楷体_GB2312')
  assert.equal(fixed.page.widthMm, 200)
})

test('22 文种规则都能解析并保留结构', async () => {
  const templates = await listTemplates(root, root)
  const builtin = templates.filter(item => item.builtin)
  assert.equal(builtin.length, 22)
  for (const template of builtin) {
    const rules = await loadRules(root, root, template.id)
    assert.equal(typeof rules.name, 'string')
    assert.ok(rules.structure?.length, template.id)
    assert.ok(rules.common?.page?.width_mm, template.id)
    assert.ok(rules.fix_rules?.some(item => item.action === 'heading4'))
  }
})

const EXECUTABLE_TYPE_IDS = {
  notice: ['CHK-N001'],
  request: ['CHK-R001', 'CHK-R003'],
  report: ['CHK-RPT001'],
  reply: ['CHK-RP002'],
  letter: ['CHK-L001', 'CHK-L002'],
  announcement: ['CHK-A001'],
  command: ['CHK-CM001'],
  decision: ['CHK-D001'],
  notice_public: ['CHK-NP001'],
  table_sign: ['CHK-TS001', 'CHK-TS002'],
  technical_proposal: ['CHK-TP001']
}

test('22 文种包含官方可执行检查 ID', async () => {
  const templates = await listTemplates(root, root)
  const builtin = templates.filter(item => item.builtin)
  assert.equal(builtin.length, 22)
  for (const template of builtin) {
    const rules = await loadRules(root, root, template.id)
    const ids = new Set((rules.check_rules ?? []).map(item => item.id))
    for (const id of EXECUTABLE_TYPE_IDS[template.id] ?? []) {
      assert.ok(ids.has(id), `${template.id} 缺少 ${id}`)
    }
  }
  const decision = await loadRules(root, root, 'decision')
  assert.equal(decision.check_rules.filter(item => item.field === 'title.bold').length, 1)
  assert.equal(decision.check_rules.find(item => item.field === 'title.bold').id, 'CHK-D001')
  const proposal = await loadRules(root, root, 'technical_proposal')
  assert.equal(proposal.check_rules.filter(item => item.field === 'body.size').length, 1)
  assert.equal(proposal.check_rules.find(item => item.field === 'body.size').id, 'CHK-TP001')
})

test('文种结语、称谓、主送和标题加粗可检查可修复', async () => {
  const request = await loadRules(root, root, 'request')
  const requestIssues = checkModel({
    paragraphs: [
      { role: 'recipient', text: '市教育局、市财政局：' },
      { role: 'body', text: '请予支持。' }
    ]
  }, request)
  assert.ok(requestIssues.some(item => item.id === 'CHK-R001' && item.standard_ref))
  assert.ok(requestIssues.some(item => item.id === 'CHK-R003'))

  const letter = await loadRules(root, root, 'letter')
  const letterIssues = checkModel({
    paragraphs: [
      { role: 'recipient', text: '张三：' },
      { role: 'body', text: '请协助办理。' }
    ]
  }, letter)
  assert.ok(letterIssues.some(item => item.id === 'CHK-L001'))
  assert.ok(letterIssues.some(item => item.id === 'CHK-L002'))
  const polite = checkModel({
    paragraphs: [
      { role: 'recipient', text: '市人民政府：' },
      { role: 'body', text: '特此函复。' }
    ]
  }, letter)
  assert.equal(polite.some(item => item.id === 'CHK-L001' || item.id === 'CHK-L002'), false)

  const decision = await loadRules(root, root, 'decision')
  const model = { paragraphs: [{ role: 'title', text: '关于人事的决定', bold: false, size: 22 }] }
  assert.ok(checkModel(model, decision).some(item => item.id === 'CHK-D001'))
  const fixed = applyFixes(model, decision, ['CHK-D001'])
  assert.equal(fixed.paragraphs[0].bold, true)
})

test('全文清洗只改已勾选的修复', async () => {
  const rules = await loadRules(root, root, 'notice')
  const model = {
    paragraphs: [
      { role: 'heading1', text: '1、安排' },
      { role: 'heading2', text: '(一)事项' },
      { role: 'heading3', text: '1．细则' },
      { role: 'heading4', text: '(1)核对' },
      { role: 'body', text: '请  于今日完成,谢谢.' },
      { role: 'body', text: '' },
      { role: 'body', text: '见[通知](https://example.com)的**安排**' },
      { role: 'body', text: 'OK,next' }
    ]
  }
  const untouched = applyFixes(model, rules, ['CHK-C004'])
  assert.equal(untouched.paragraphs[4].text, '请  于今日完成,谢谢.')
  const spaces = applyFixes(model, rules, ['FIX-C004'])
  assert.equal(spaces.paragraphs[4].text, '请 于今日完成,谢谢.')
  const blanks = applyFixes(model, rules, ['FIX-C005'])
  assert.equal(blanks.paragraphs.some(item => item.text === ''), false)
  const punct = applyFixes(model, rules, ['FIX-C019'])
  assert.equal(punct.paragraphs[4].text, '请  于今日完成，谢谢。')
  assert.equal(punct.paragraphs.find(item => item.text.startsWith('OK')).text, 'OK,next')
  const headings = applyFixes(model, rules, ['FIX-C020'])
  assert.deepEqual(headings.paragraphs.slice(0, 4).map(item => item.text), ['一、安排', '（一）事项', '1.细则', '（1）核对'])
  const markdown = applyFixes(model, rules, ['FIX-C030'])
  assert.equal(markdown.paragraphs.find(item => item.text.includes('安排') && item.role === 'body').text, '见通知的安排')
})

test('旧文种规则 ID 仍能勾选对应修复', () => {
  const model = { paragraphs: [{ role: 'title', text: '标题', bold: false }] }
  const boldFix = ref => ({ fix_rules: [{ id: 'FIX-X', ref_check: ref, action: 'set_bold', target: 'doc_title', value: true }] })
  assert.equal(applyFixes(model, boldFix('CHK-R001'), ['CHK-Q001']).paragraphs[0].bold, true)
  assert.equal(applyFixes(model, boldFix('CHK-RPT001'), ['CHK-R001']).paragraphs[0].bold, true)
  assert.equal(applyFixes(model, boldFix('CHK-RP002'), ['CHK-Y001']).paragraphs[0].bold, true)
  assert.equal(applyFixes(model, boldFix('CHK-L002'), ['CHK-L001']).paragraphs[0].bold, true)
})

test('冒号表单字段不是主送', () => {
  assert.equal(inferRole('被告知人（名称或姓名）：').role, 'body')
  assert.equal(inferRole('各有关单位：').role, 'recipient')
  assert.equal(inferRole('市教育局：').role, 'recipient')
})

test('表题不作为通知结语，对齐缩进字号建议为中文', async () => {
  const rules = await loadRules(root, root, 'notice')
  const kept = checkModel({
    paragraphs: [
      { role: 'body', text: '特此通知。' },
      { role: 'body', text: '校外教育培训机构“黑名单”统计表' }
    ]
  }, rules)
  assert.equal(kept.some(item => item.id === 'CHK-N001'), false)

  const issues = checkModel({
    paragraphs: [
      { role: 'body', text: '请各单位执行。', font: '宋体', size: 14, align: 'left', firstLineIndent: 0 },
      { role: 'body', text: '附件名单' }
    ]
  }, rules)
  const ending = issues.find(item => item.id === 'CHK-N001')
  assert.match(ending.original, /请各单位执行/)
  assert.equal(ending.fixable, false)
  assert.equal(issues.find(item => item.id === 'CHK-C013').fix, '改为 两端对齐')
  assert.equal(issues.find(item => item.id === 'CHK-C012').fix, '改为 2 字符')
  assert.equal(issues.find(item => item.id === 'CHK-C005').fix, '改为 16 磅（三号）')
  assert.equal(issues.find(item => item.id === 'CHK-C004').fix, '改为 仿宋_GB2312')
  assert.equal(issues.find(item => item.id === 'CHK-C013').fixable, true)
  assert.equal(issues.find(item => item.id === 'missing-date').fixable, false)
})

test('修复报告区分已消除和仍在的规则', () => {
  const before = [{ id: 'CHK-C013' }, { id: 'missing-date' }, { id: 'CHK-C004' }]
  const after = [{ id: 'missing-date' }]
  const report = summarizeFix(before, after, ['CHK-C013', 'missing-date', 'CHK-C004'])
  assert.deepEqual(report.cleared, ['CHK-C013', 'CHK-C004'])
  assert.deepEqual(report.unfixed, ['missing-date'])
  assert.equal(report.remaining, 1)
})
