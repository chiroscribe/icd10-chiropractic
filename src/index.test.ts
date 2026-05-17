import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  codes,
  getByCode,
  getByRegion,
  getByCategory,
  getMedicareCovered,
  getAtModifierRequired,
  getBillable,
  listRegions,
  listCategories,
} from './index.ts'

test('exports a non-empty array of codes', () => {
  assert.ok(Array.isArray(codes))
  assert.ok(codes.length > 50, `expected >50 codes, got ${codes.length}`)
})

test('every code has the required fields', () => {
  for (const c of codes) {
    assert.equal(typeof c.code, 'string')
    assert.equal(typeof c.description, 'string')
    assert.equal(typeof c.category, 'string')
    assert.equal(typeof c.region, 'string')
    assert.equal(typeof c.medicareCovered, 'boolean')
    assert.equal(typeof c.atModifierRequired, 'boolean')
    assert.equal(typeof c.billable, 'boolean')
  }
})

test('codes are unique', () => {
  const seen = new Set<string>()
  for (const c of codes) {
    assert.ok(!seen.has(c.code), `duplicate code: ${c.code}`)
    seen.add(c.code)
  }
})

test('getByCode returns M99.03 with expected metadata', () => {
  const c = getByCode('M99.03')
  assert.ok(c)
  assert.equal(c.region, 'lumbar')
  assert.equal(c.medicareCovered, true)
  assert.equal(c.atModifierRequired, true)
})

test('getByCode is case-insensitive', () => {
  assert.deepEqual(getByCode('m99.03'), getByCode('M99.03'))
  assert.deepEqual(getByCode('  M99.03  '), getByCode('M99.03'))
})

test('getByCode returns undefined for nonsense', () => {
  assert.equal(getByCode('X99.99'), undefined)
})

test('getByRegion returns lumbar codes', () => {
  const lumbar = getByRegion('lumbar')
  assert.ok(lumbar.length > 5)
  assert.ok(lumbar.every((c) => c.region === 'lumbar'))
})

test('getByCategory returns spine_dysfunction codes', () => {
  const spine = getByCategory('spine_dysfunction')
  assert.ok(spine.length >= 5, `expected at least 5 M99.0x codes, got ${spine.length}`)
})

test('getMedicareCovered returns only covered codes', () => {
  const covered = getMedicareCovered()
  assert.ok(covered.every((c) => c.medicareCovered))
})

test('getAtModifierRequired only includes M99.0x codes', () => {
  const at = getAtModifierRequired()
  for (const c of at) {
    assert.match(c.code, /^M99\.0\d$/, `unexpected AT code: ${c.code}`)
  }
})

test('getBillable excludes deprecated codes', () => {
  const billable = getBillable()
  const deprecated = billable.find((c) => c.code === 'M54.5')
  assert.equal(deprecated, undefined, 'M54.5 is deprecated; should not be billable')
})

test('listRegions returns a sorted distinct list', () => {
  const regions = listRegions()
  const sorted = [...regions].sort()
  assert.deepEqual(regions, sorted)
})

test('listCategories returns a sorted distinct list', () => {
  const cats = listCategories()
  const sorted = [...cats].sort()
  assert.deepEqual(cats, sorted)
})
