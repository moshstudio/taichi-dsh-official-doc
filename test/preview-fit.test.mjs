import assert from 'node:assert/strict'
import test from 'node:test'
import { CSS } from '../src/client/styles.js'
import { blockHeightsFromOffsets } from '../src/client/paginate.js'

test('适应宽度时 A4 页不得 width:100%，否则固定 cm 边距会挤窄版心导致测量失真', () => {
  const rules = [...CSS.matchAll(/\[data-tod-a4-page\]\[data-fit\]\{([^}]*)\}/g)].map(match => match[1])
  assert.ok(rules.length >= 1, '应存在 data-fit 页规则')
  for (const body of rules) {
    assert.equal(
      /(?:^|;)\s*width\s*:\s*100%/.test(body),
      false,
      `fit 页规则不应设置 width:100%: ${body}`
    )
  }
})

test('blockHeightsFromOffsets 计入块间距（含 margin）', () => {
  assert.deepEqual(blockHeightsFromOffsets([0, 40, 90], [38, 40, 50]), [40, 50, 50])
  assert.deepEqual(blockHeightsFromOffsets([0], [120]), [120])
  assert.deepEqual(blockHeightsFromOffsets([], []), [])
})
