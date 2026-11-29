import assert from 'node:assert/strict'
import test from 'node:test'
import { preparePrintPage } from '../src/client/print.js'
import { CSS } from '../src/client/styles.js'

test('打印页去掉缩放，保留公文边距', () => {
  const page = {
    removed: [],
    removeAttribute(name) { this.removed.push(name) },
    style: { padding: '3.7cm 2.6cm 3.5cm 2.8cm', transform: 'scale(0.62)', zoom: '0.62' }
  }
  preparePrintPage(page)
  assert.deepEqual(page.removed, ['data-fit'])
  assert.equal(page.style.padding, '3.7cm 2.6cm 3.5cm 2.8cm')
  assert.equal(page.style.transform, 'none')
  assert.equal(page.style.zoom, '1')
  assert.equal(page.style.width, '210mm')
  assert.equal(page.style.height, '297mm')
  assert.equal(page.style.boxShadow, 'none')
})

test('打印样式按 A4 零边距输出，并取消适应宽度缩放', () => {
  assert.match(CSS, /@page\{size:A4;margin:0\}/)
  assert.match(CSS, /zoom:1!important/)
  assert.match(CSS, /transform:none!important/)
  assert.match(CSS, /#tod-print-root\{display:none\}/)
})
