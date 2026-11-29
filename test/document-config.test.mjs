import assert from 'node:assert/strict'
import test from 'node:test'
import {
  DEFAULT_CONFIG, applyLayoutConfig, deepMerge, syncChromeFields
} from '../src/client/document-config.js'

test('deepMerge 保留嵌套默认并覆盖局部字段', () => {
  const next = deepMerge(DEFAULT_CONFIG, { margins: { top: 4 }, header: { orgName: '新机关' } })
  assert.equal(next.margins.top, 4)
  assert.equal(next.margins.bottom, DEFAULT_CONFIG.margins.bottom)
  assert.equal(next.header.orgName, '新机关')
  assert.equal(next.header.enabled, DEFAULT_CONFIG.header.enabled)
})

test('syncChromeFields 从模型回填版头版记', () => {
  const synced = syncChromeFields(DEFAULT_CONFIG, {
    page: { top: 37, bottom: 35, left: 28, right: 26 },
    paragraphs: [
      { role: 'header_org', text: '市政府文件' },
      { role: 'header_number', text: '市政发〔2026〕1号' },
      { role: 'red_line', text: '' },
      { role: 'title', text: '通知' },
      { role: 'cc', text: '抄送：档案室' },
      { role: 'footer_info', text: '办公室　2026年11月27日印发' }
    ]
  })
  assert.equal(synced.header.orgName, '市政府文件')
  assert.equal(synced.header.docNumber, '市政发〔2026〕1号')
  assert.equal(synced.footerNote.cc, '档案室')
  assert.equal(synced.footerNote.printer, '办公室')
  assert.equal(synced.footerNote.printDate, '2026年11月27日')
})

test('applyLayoutConfig 启用时可注入版头版记，关闭时移除', () => {
  const model = {
    paragraphs: [
      { role: 'title', text: '通知' },
      { role: 'body', text: '正文。' }
    ]
  }
  const on = applyLayoutConfig(model, {
    header: { enabled: true, orgName: '测试机关文件', docNumber: '试发〔2026〕1号', signer: '' },
    footerNote: { enabled: true, cc: '档案室', printer: '办公室', printDate: '2026年11月28日' },
    pageNumber: { show: true, position: 'center', font: '宋体' },
    margins: { top: 3.7, bottom: 3.5, left: 2.8, right: 2.6 }
  })
  assert.ok(on.paragraphs.some(item => item.role === 'header_org' && item.text === '测试机关文件'))
  assert.ok(on.paragraphs.some(item => item.role === 'red_line'))
  assert.ok(on.paragraphs.some(item => item.role === 'footer_info'))
  assert.ok(on.paragraphs.some(item => item.role === 'cc'))

  const off = applyLayoutConfig(on, {
    header: { enabled: false },
    footerNote: { enabled: false },
    pageNumber: { show: false }
  })
  assert.equal(off.paragraphs.some(item => item.role === 'header_org'), false)
  assert.equal(off.paragraphs.some(item => item.role === 'footer_line'), false)
  assert.equal(off.page.pageNumber, undefined)
})

test('applyLayoutConfig 会把正文字号行距写回段落', () => {
  const laid = applyLayoutConfig({
    paragraphs: [{ role: 'body', text: '段落。', font: '仿宋_GB2312', size: 16 }]
  }, {
    body: { fontFamily: '宋体', fontSize: 14, lineSpacing: 29, firstLineIndent: 2 },
    header: { enabled: false },
    footerNote: { enabled: false },
    pageNumber: { show: false }
  })
  assert.equal(laid.paragraphs[0].font, '宋体')
  assert.equal(laid.paragraphs[0].size, 14)
  assert.equal(laid.paragraphs[0].lineSpacing, 29)
})
