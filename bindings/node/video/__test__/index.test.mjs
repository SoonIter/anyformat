import assert from 'node:assert/strict'
import { test } from 'node:test'

import { detect, supportedFormats } from '../index.js'

const encoder = new TextEncoder()

test('detects a webm header', () => {
  const data = Buffer.from('\x1a\x45\xdf\xa3\x9f\x42\x82\x84webm', 'latin1')
  assert.deepEqual(detect(data), { format: 'webm', mimeType: 'video/webm' })
})

test('accepts a Uint8Array', () => {
  const data = new Uint8Array(Buffer.from('\x1a\x45\xdf\xa3\x9f\x42\x82\x84webm', 'latin1'))
  assert.equal(detect(data)?.format, 'webm')
})

test('returns null for unknown data', () => {
  assert.equal(detect(encoder.encode('plain text')), null)
  assert.equal(detect(new Uint8Array()), null)
})

test('lists supported formats', () => {
  assert.ok(supportedFormats().includes('webm'))
})
