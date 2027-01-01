import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { correct, CASES, CRITERIA, page, reduce } from '../scripts/compare.mjs'

const grader = (name, passed, evidence) => ({ name, passed, scored: true, explanation: '', evidence })
const run = (...graders) => ({ score: 1, error: null, durationSeconds: 1, graders })
const result = (over = {}) => ({
  claudeVersion: '1', startedAt: '2026-12-28T16:00:00Z', suite: { plugins: [{ version: '1' }] },
  cases: [{ name: 'bike-repair-page', promptMarkdown: 'p', graders: [{ name: 'no-emoji', config: { pattern: 'x' } }], arms: { with: [run(grader('no-emoji', true), grader('nothing-invented', true, 'Antwort </script><b>'))] }, aggregates: { score: 1 }, ...over }],
})

test('every case and criterion has a German name', () => {
  const root = fileURLToPath(new URL('../evals', import.meta.url))
  for (const c of readdirSync(root).filter((n) => n !== 'results')) {
    assert.ok(CASES[c], c)
    for (const g of readdirSync(join(root, c, 'graders'))) assert.ok(CRITERIA[g.replace('.md', '')], `${c}/${g}`)
  }
})

test('takes the answer from the judge, copes with a missing arm', () => {
  const [c] = reduce(result()).cases
  assert.equal(c.with[0].answer, 'Antwort </script><b>')
  assert.deepEqual(c.without, [])
  assert.equal(c.scoreWithout, null)
})

test('an answer cannot break out of the page', () => {
  assert.equal(page(result()).match(/<\/script>/g).length, 1)
})

test('corrections by hand change verdict and score, a typo is reported', () => {
  const fix = { 'bike-repair-page/with/nothing-invented': { passed: false, why: 'Öffnungszeiten erfunden' } }
  const [c] = reduce(correct(result(), fix)).cases
  assert.equal(c.score, 0.5)
  assert.match(c.with[0].graders['nothing-invented'].why, /^Von Hand geprüft: Öffnungszeiten/)
  assert.throws(() => correct(result(), { 'bike-repair-page/with/typo': fix }), /unbekannt/)
})
