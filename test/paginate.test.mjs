import assert from 'node:assert/strict'
import test from 'node:test'
import { clampPageIndices, packPages } from '../src/client/paginate.js'

test('packPages 按高度拆成多页', () => {
  assert.deepEqual(packPages([100, 100, 100], 250), [[0, 1], [2]])
  assert.deepEqual(packPages([300], 250), [[0]])
  assert.deepEqual(packPages([], 250), [[]])
})

test('packPages 单块超高时独占一页且后续继续', () => {
  assert.deepEqual(packPages([400, 80, 80], 200), [[0], [1, 2]])
})

test('clampPageIndices 裁掉越界下标并在全空时回退', () => {
  assert.deepEqual(clampPageIndices([[0, 1, 4], [5]], 3), [[0, 1]])
  assert.deepEqual(clampPageIndices([[4, 5]], 3), [[0, 1, 2]])
  assert.deepEqual(clampPageIndices([[]], 0), [[]])
})
