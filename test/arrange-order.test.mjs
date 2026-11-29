import assert from 'node:assert/strict'
import test from 'node:test'
import { canMoveParagraph, moveParagraph } from '../src/client/arrange-order.js'

function doc() {
  return [
    { role: 'header_org', text: '机关' },
    { role: 'red_line', text: '' },
    { role: 'title', text: '标题' },
    { role: 'body', text: '甲' },
    { role: 'body', text: '乙' },
    { role: 'body', text: '', tableIndex: 0 },
    { role: 'footer_line', text: '' },
    { role: 'footer_info', text: '印发' },
    { role: 'cc', text: '抄送' }
  ]
}

test('正文和表格可在分隔线之间换位', () => {
  const next = moveParagraph(doc(), 5, 3)
  assert.equal(next[3].tableIndex, 0)
  assert.equal(next[4].text, '甲')
  assert.equal(next[5].text, '乙')
  assert.equal(next[1].role, 'red_line')
  assert.equal(next[6].role, 'footer_line')
})

test('不能越过红线或版记线，也不能移动分隔线', () => {
  const source = doc()
  assert.equal(canMoveParagraph(source, 3, 0), false)
  assert.equal(moveParagraph(source, 3, 0), source)
  assert.equal(canMoveParagraph(source, 7, 4), false)
  assert.equal(canMoveParagraph(source, 1, 2), false)
  assert.equal(canMoveParagraph(source, 4, 4), false)
  assert.equal(canMoveParagraph(source, 2, 6), false)
})

test('版记内容只能在版记线之后调整', () => {
  const next = moveParagraph(doc(), 8, 7)
  assert.equal(next[6].role, 'footer_line')
  assert.equal(next[7].role, 'cc')
  assert.equal(next[8].role, 'footer_info')
})

test('上移一步后与上一段交换位置', () => {
  const next = moveParagraph(doc(), 4, 3)
  assert.equal(next[3].text, '乙')
  assert.equal(next[4].text, '甲')
  assert.equal(next[2].text, '标题')
})
