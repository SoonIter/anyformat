import assert from 'node:assert/strict'
import { test } from 'node:test'

import { detectVersion, isPdf } from '../index.js'

const encoder = new TextEncoder()

test('reads the header version', () => {
  assert.equal(detectVersion(encoder.encode('%PDF-1.7\n')), '1.7')
  assert.equal(detectVersion(Buffer.from('%PDF-2.0\n')), '2.0')
})

test('detects PDF data', () => {
  assert.equal(isPdf(encoder.encode('%PDF-1.4\n')), true)
  assert.equal(isPdf(encoder.encode('plain text')), false)
})

test('returns null for unknown data', () => {
  assert.equal(detectVersion(encoder.encode('plain text')), null)
  assert.equal(detectVersion(new Uint8Array()), null)
})
