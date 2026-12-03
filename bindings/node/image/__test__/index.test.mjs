import assert from 'node:assert/strict'
import { test } from 'node:test'

import { detect, supportedFormats } from '../index.js'

const encoder = new TextEncoder()

test('detects a png header', () => {
  const data = Buffer.from('\x89PNG\r\n\x1a\n', 'latin1')
  assert.deepEqual(detect(data), { format: 'png', mimeType: 'image/png' })
})

test('accepts a Uint8Array', () => {
  const data = new Uint8Array(Buffer.from('\x89PNG\r\n\x1a\n', 'latin1'))
  assert.equal(detect(data)?.format, 'png')
})

test('returns null for unknown data', () => {
  assert.equal(detect(encoder.encode('plain text')), null)
  assert.equal(detect(new Uint8Array()), null)
})

test('lists supported formats', () => {
  assert.ok(supportedFormats().includes('png'))
})
