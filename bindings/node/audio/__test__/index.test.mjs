import assert from 'node:assert/strict'
import { test } from 'node:test'

import { detect, supportedFormats } from '../index.js'

const encoder = new TextEncoder()

test('detects a flac header', () => {
  const data = Buffer.from('fLaC\x00\x00\x00\x22', 'latin1')
  assert.deepEqual(detect(data), { format: 'flac', mimeType: 'audio/flac' })
})

test('accepts a Uint8Array', () => {
  const data = new Uint8Array(Buffer.from('fLaC\x00\x00\x00\x22', 'latin1'))
  assert.equal(detect(data)?.format, 'flac')
})

test('returns null for unknown data', () => {
  assert.equal(detect(encoder.encode('plain text')), null)
  assert.equal(detect(new Uint8Array()), null)
})

test('lists supported formats', () => {
  assert.ok(supportedFormats().includes('flac'))
})
