import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { afterEdit, grouped, checkText } from '../scripts/check.mjs'
import { PATTERNS } from '../scripts/patterns.mjs'

const NAMES = ['x.ts', 'x.tsx', 'x.py', 'x.sql', 'x.swift', 'x.kt', 'Info.plist', 'AndroidManifest.xml', '.env']
const script = fileURLToPath(new URL('../scripts/check.mjs', import.meta.url))
const run = (args, input) => spawnSync(process.execPath, [script, ...args], { input, encoding: 'utf8' })

for (const [i, p] of PATTERNS.entries()) {
  const file = NAMES.find((n) => p.files.test(n))
  test(`${p.rule} #${i}: finds the bad examples, leaves the good ones alone`, () => {
    assert.ok(p.bad.length && p.good.length)
    const hits = (text) => checkText(file, text).filter((f) => f.message === p.message)
    for (const b of p.bad) assert.ok(hits(b).length, `missed: ${b}`)
    for (const g of p.good) assert.equal(hits(g).length, 0, `false alarm: ${g}`)
  })
}

test('an exception needs a reason', () => {
  assert.equal(checkText('a.ts', 'eval(x) // rulebook-ignore SEC-INPUT-08: build tool, input is our own file').length, 0)
  assert.equal(checkText('a.ts', '// rulebook-ignore SEC-INPUT-08: build tool, own file\neval(x)').length, 0)
  assert.equal(checkText('a.ts', 'eval(x) // rulebook-ignore SEC-INPUT-08').length, 1)
  assert.equal(checkText('a.ts', 'eval(x) // rulebook-ignore SEC-INPUT-02: wrong rule').length, 1)
})

test('line numbers are right', () => {
  assert.deepEqual(checkText('a.ts', 'ok()\n\neval(x)').map((f) => f.line), [3])
})

test('hook: reports to Claude with exit code 2, stays silent otherwise', () => {
  const dir = mkdtempSync(join(tmpdir(), 'rulebook-'))
  const call = (name, text) => {
    writeFileSync(join(dir, name), text)
    return run(['--hook'], JSON.stringify({ tool_input: { file_path: join(dir, name) } }))
  }
  const bad = call('bad.ts', 'eval(x)')
  assert.equal(bad.status, 2)
  assert.match(bad.stderr, /bad\.ts:1 {2}SEC-INPUT-08/)
  assert.equal(call('good.ts', 'ok()').status, 0)
  assert.equal(run(['--hook'], 'not json').status, 0)
  assert.equal(run(['--hook'], JSON.stringify({ tool_input: { file_path: join(dir, 'gone.ts') } })).status, 0)
})

test('command line: exit code 1 on findings, skips node_modules', () => {
  const dir = mkdtempSync(join(tmpdir(), 'rulebook-'))
  assert.equal(run([dir]).status, 0)
  writeFileSync(join(dir, 'a.ts'), 'eval(x)')
  assert.equal(run([dir]).status, 1)
})

test('after an edit, outdated names count only in new lines, security everywhere', () => {
  const file = 'Text("a").foregroundColor(.red)\nUserDefaults.standard.set(t, forKey: "refreshToken")\nText("b").foregroundColor(.blue)\n'
  const all = checkText('V.swift', file)
  const rules = (added) => afterEdit(all, added).map((f) => `${f.line} ${f.rule}`)
  assert.deepEqual(rules('let x = 1'), ['2 SEC-MOBILE-02'])
  assert.deepEqual(rules('Text("b").foregroundColor(.blue)'), ['2 SEC-MOBILE-02', '3 IOS-SW-09'])
  assert.deepEqual(rules(undefined), ['1 IOS-SW-09', '2 SEC-MOBILE-02', '3 IOS-SW-09'])
})

test('equal findings share one line', () => {
  const found = checkText('V.swift', 'Text("a").foregroundColor(.red)\n'.repeat(12))
  assert.equal(grouped(found).length, 1)
  assert.match(grouped(found)[0], /^V\.swift:1, 2, .* and 2 more  IOS-SW-09 /)
})
