import assert from 'node:assert/strict'
import { test } from 'node:test'

import { detect, supportedFormats } from '../index.js'

const encoder = new TextEncoder()

test('detects a rtf header', () => {
  const data = Buffer.from('{\\rtf1\\ansi', 'latin1')
  assert.deepEqual(detect(data), { format: 'rtf', mimeType: 'application/rtf' })
})

test('accepts a Uint8Array', () => {
  const data = new Uint8Array(Buffer.from('{\\rtf1\\ansi', 'latin1'))
  assert.equal(detect(data)?.format, 'rtf')
})

test('returns null for unknown data', () => {
  assert.equal(detect(encoder.encode('plain text')), null)
  assert.equal(detect(new Uint8Array()), null)
})

test('lists supported formats', () => {
  assert.ok(supportedFormats().includes('rtf'))
})
