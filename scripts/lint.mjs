#!/usr/bin/env node
// Checks the rulebook itself: budgets, rule format, registry, links. Run before every commit: node scripts/lint.mjs
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PATTERNS } from './patterns.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => readFileSync(join(ROOT, p), 'utf8')
const BUDGET = { core: 50, chapter: 150, detail: 300 }
const problems = []
const problem = (where, what) => problems.push(`${where}: ${what}`)

const sources = JSON.parse(read('registry/sources.json'))
const registry = JSON.parse(read('registry/rules.json'))
const seen = new Map()
const rows = []

function measure(path, kind) {
  const text = read(path)
  const lines = text.trimEnd().split('\n').length
  rows.push({ file: path, lines, budget: BUDGET[kind], 'tokens (approx.)': Math.round(text.length / 4) })
  if (lines > BUDGET[kind]) problem(path, `${lines} lines, budget is ${BUDGET[kind]}. Split it, do not drop rules.`)
  return text
}
function note(id, path) {
  if (seen.has(id)) problem(path, `${id} already exists in ${seen.get(id)}`)
  seen.set(id, path)
}

const core = measure('core/core.md', 'core')
for (const [, id] of core.matchAll(/^- (CORE-\d{2}) /gm)) note(id, 'core/core.md')

for (const chapter of readdirSync(join(ROOT, 'skills'))) {
  const path = `skills/${chapter}/SKILL.md`
  const text = measure(path, 'chapter')
  const head = text.match(/^---\nname: (.+)\ndescription: (.+)\n---\n/)
  if (!head) problem(path, 'front matter needs exactly name and description')
  else {
    if (head[1] !== chapter) problem(path, `name is "${head[1]}", folder is "${chapter}"`)
    if (head[2].length > 1024) problem(path, `description has ${head[2].length} characters, 1024 are allowed`)
  }
  if (!core.includes(`rulebook:${chapter}`)) problem('core/core.md', `chapter ${chapter} is not listed`)
  for (const [, id] of text.matchAll(/^- \*\*([A-Z]+-\d{2})\*\* /gm)) note(id, path)

  const folder = `skills/${chapter}/references`
  const linked = new Set([...text.matchAll(/\]\(references\/([\w-]+\.md)\)/g)].map((m) => m[1]))
  const present = existsSync(join(ROOT, folder)) ? readdirSync(join(ROOT, folder)) : []
  for (const f of linked) if (!present.includes(f)) problem(path, `links to missing ${f}`)
  for (const f of present) {
    if (!linked.has(f)) problem(path, `${f} is never linked, so nobody will open it`)
    const detail = measure(`${folder}/${f}`, 'detail')
    for (const block of detail.split(/^(?=### )/m).slice(1)) {
      const title = block.split('\n')[0]
      const m = title.match(/^### ([A-Z]+-[A-Z]+-\d{2}) · .+ · (MUST|SHOULD)$/)
      if (!m) {
        problem(`${folder}/${f}`, `heading does not match "### ID · Title · MUST|SHOULD": ${title}`)
        continue
      }
      note(m[1], `${folder}/${f}`)
      if (!/Don't/.test(block) || !/(?:^|\/\/ |# |-- |<!-- |\/\* )Do\b(?!n't)/m.test(block)) problem(`${folder}/${f}`, `${m[1]} needs a Don't and a Do example`)
    }
  }
}

for (const id of seen.keys()) if (!registry[id]) problem('registry/rules.json', `${id} is missing`)
for (const [id, r] of Object.entries(registry)) {
  if (!seen.has(id)) problem('registry/rules.json', `${id} has no rule`)
  if (!r.sources?.length) problem('registry/rules.json', `${id} has no source`)
  for (const s of r.sources ?? []) if (!sources[s.split(':')[0]]) problem('registry/rules.json', `${id}: unknown source ${s}`)
  if (!['verified', 'unverified'].includes(r.status)) problem('registry/rules.json', `${id}: status ${r.status}`)
  if (!['untested', 'helps', 'no-difference'].includes(r.effect)) problem('registry/rules.json', `${id}: effect ${r.effect}`)
  const scripted = PATTERNS.some((p) => p.rule === id)
  if (r.script !== scripted) problem('registry/rules.json', `${id}: script is ${r.script}, but the checker says ${scripted}`)
}

console.table(rows)
const count = (f) => Object.values(registry).filter(f).length
console.log(`${seen.size} rules, ${count((r) => r.status === 'verified')} verified against a source, ${count((r) => r.effect !== 'untested')} tested for effect, ${count((r) => r.script)} checked by script`)
if (problems.length) {
  console.error(`\n${problems.join('\n')}`)
  process.exitCode = 1
}
