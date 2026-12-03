import assert from 'node:assert/strict'
import { test } from 'node:test'

import { detect, supportedFormats } from '../index.js'

const encoder = new TextEncoder()

test('detects a woff2 header', () => {
  const data = Buffer.from('wOF2OTTO', 'latin1')
  assert.deepEqual(detect(data), { format: 'woff2', mimeType: 'font/woff2' })
})

test('accepts a Uint8Array', () => {
  const data = new Uint8Array(Buffer.from('wOF2OTTO', 'latin1'))
  assert.equal(detect(data)?.format, 'woff2')
})

test('returns null for unknown data', () => {
  assert.equal(detect(encoder.encode('plain text')), null)
  assert.equal(detect(new Uint8Array()), null)
})

test('lists supported formats', () => {
  assert.ok(supportedFormats().includes('woff2'))
})
