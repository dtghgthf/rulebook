#!/usr/bin/env node
// Finds typical mistakes, mostly security. Patterns only: a clean run does not prove that the code is secure or good.
//   node scripts/check.mjs <file or folder> ...   for people and CI, exit code 1 on findings
//   node scripts/check.mjs --hook                 for Claude Code after an edit, exit code 2 shows the findings to Claude
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { PATTERNS } from './patterns.mjs'

const SKIP_DIR = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.vercel', 'out', 'coverage', 'Pods', 'DerivedData', '.build', '.gradle', 'vendor', '__pycache__', '.venv'])
const SKIP_FILE = /(?:\.min\.\w+|\.map|package-lock\.json|yarn\.lock|pnpm-lock\.yaml|\.(?:png|jpe?g|webp|gif|ico|woff2?|ttf|otf|pdf|zip|jar|mp[34]|mov|sqlite))$/i
const MAX_BYTES = 1_000_000

/** An exception needs a reason, on the same line or the one above: rulebook-ignore SEC-INPUT-02: column comes from a fixed list */
const ignored = (lines, line, rule) => [lines[line - 1], lines[line - 2]].some((l) => l && new RegExp(`rulebook-ignore\\s+${rule}\\s*:\\s*\\S{3,}`).test(l))

export function checkText(path, text) {
  const file = path.replaceAll('\\', '/')
  const lines = text.split('\n')
  const found = []
  for (const p of PATTERNS) {
    if (!p.files.test(file)) continue
    const places = p.scan ? p.scan(text) : [...text.matchAll(p.find)].filter((m) => !p.test || p.test(m)).map((m) => m.index)
    for (const index of places) {
      const line = text.slice(0, index).split('\n').length
      if (!ignored(lines, line, p.rule)) found.push({ file, line, rule: p.rule, message: p.message, ...(p.onlyNew && { text: lines[line - 1].trim() }) })
    }
  }
  return found.sort((a, b) => a.line - b.line)
}

export function checkFile(path) {
  if (SKIP_FILE.test(path)) return []
  try {
    if (statSync(path).size > MAX_BYTES) return []
    const text = readFileSync(path, 'utf8')
    return text.includes('\0') ? [] : checkText(path, text)
  } catch (e) {
    if (e.code === 'ENOENT') return []
    throw e
  }
}

function* walk(path) {
  if (!statSync(path).isDirectory()) return yield path
  for (const e of readdirSync(path, { withFileTypes: true })) {
    if (e.isDirectory() ? SKIP_DIR.has(e.name) : !e.isFile()) continue
    yield* e.isDirectory() ? walk(join(path, e.name)) : [join(path, e.name)]
  }
}

const show = (f) => `${f.file}:${f.line}  ${f.rule}  ${f.message}`

/** Findings that matter after this edit. Outdated names in lines nobody touched would only provoke a rebuild. */
export const afterEdit = (found, added) => found.filter((f) => f.text === undefined || typeof added !== 'string' || added.includes(f.text))

/** One line per rule, so that ten equal findings do not repeat the same sentence ten times. */
export function grouped(found) {
  return [...new Set(found.map((f) => f.rule))].map((rule) => {
    const all = found.filter((f) => f.rule === rule)
    const more = all.length > 10 ? ` and ${all.length - 10} more` : ''
    return `${all[0].file}:${all.slice(0, 10).map((f) => f.line).join(', ')}${more}  ${all[0].rule}  ${all[0].message}`
  })
}

function hook() {
  let input
  try {
    input = JSON.parse(readFileSync(0, 'utf8')).tool_input
  } catch {
    return 0 // Never block work because the input was unexpected.
  }
  const found = input?.file_path ? afterEdit(checkFile(input.file_path), input.new_string) : []
  if (!found.length) return 0
  console.error(`Rulebook found:\n${grouped(found).join('\n')}\nFix it, or if it is a justified exception, add on that line: rulebook-ignore <rule>: <reason>`)
  return 2
}

function cli(paths) {
  if (!paths.length) {
    console.error('Usage: node scripts/check.mjs <file or folder> ...')
    return 64
  }
  const found = paths.flatMap((p) => [...walk(p)].flatMap(checkFile))
  for (const f of found) console.log(show(f))
  console.log(found.length ? `\n${found.length} finding(s)` : 'No findings. This covers patterns only, not logic.')
  return found.length ? 1 : 0
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2)
  process.exitCode = args[0] === '--hook' ? hook() : cli(args)
}
