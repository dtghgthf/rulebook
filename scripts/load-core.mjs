// SessionStart hook: prints the core rules. Claude Code adds plain stdout to the context.
import { readFileSync } from 'node:fs'

process.stdout.write(readFileSync(new URL('../core/core.md', import.meta.url), 'utf8'))
