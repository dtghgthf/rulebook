# Working with Claude Code

Every request sends the whole conversation again. Most of the bill is therefore reading and writing the cache, not the single long output. What helps: short conversations, few detours, an unchanged beginning. Commands starting with `/` can only be typed by the user; suggest them in one line when they fit, once.

### EFF-WORK-01 · One conversation per task · MUST
A new subject starts with `/clear`. Within a long task, `/compact` belongs at a break between two steps, and before a longer pause, not after it: once the cache has expired, the summary itself is expensive. After a wrong turn, `/rewind` is better than explaining the mistake, because the old state is still cached. Before clearing, write what must survive into a file of the project.
```text
Don't: fix a login bug, then design a poster in the same conversation
Do: "This is a new subject. /clear saves the old history; the open points are in OFFEN.md."
```

### EFF-WORK-02 · Choose model and effort at the start · SHOULD
Every model has its own cache. Switching in the middle means that the whole history is read again at full price. Changing the effort is harmless on the 5.5 and 5.6 models, on older ones it has the same effect. Strong model for planning, unclear bugs and architecture; lighter model for clearly described small work, in its own conversation or subagent.
```text
Don't: switch to a cheaper model after 150,000 tokens for one small question
Do: finish here, start the next small task with the lighter model
```

### EFF-WORK-03 · Filter at the source, keep code exact · MUST
Let the command return only what matters: failing tests, matching lines, needed fields. But never shorten or summarise text you are going to edit. In a study with billed Claude Code runs, a tool that cut output by 38 % made the work 7 % more expensive, because missing context had to be fetched again. In a further test, applicable patches dropped from 27 to 15 out of 40.
```bash
# Don't
npm test            # 4,000 lines, all green
cat src/route.ts | head -c 2000   # and then edit the file
# Do
npm test 2>&1 | grep -E "FAIL|Error|Tests" | head -40
```

### EFF-WORK-04 · CLAUDE.md holds only what the code does not show · MUST
Commands, deviations from the usual, limits, decisions with their reason. No overview of folders, no description of the stack, nothing a linter checks. In a study such files hardly changed the success rate but raised the cost by up to 23 %; another one measured less time instead. Clear in both directions: files written by people beat generated ones, and concrete commands are followed. Keep it under 200 lines. Never add to it unasked.
```md
<!-- Don't -->
This is a modern React app. `src/components` contains the components.
<!-- Do -->
Only use the iPhone 18 Pro simulator, its data is real. Back up first.
```

### EFF-WORK-05 · Load special knowledge only when needed · SHOULD
What applies to one kind of work goes into a skill, what applies to one folder into a rule with `paths:` or a `CLAUDE.md` in that folder. Put facts into tables with the question "when to read this", so that nobody opens every file at the start.
```text
Don't: 80 lines about App Store releases in the CLAUDE.md of the project
Do: a skill "release", loaded twice a month
```

### EFF-WORK-06 · Subagents for bulky side work · SHOULD
Useful when much is read and little comes back: searching logs, comparing many files, checking independent parts. The subagent begins without your context and with an empty cache, so for a small lookup it costs more. Give it the goal, the paths, and the form of the answer. Agent teams use about seven times as much as a normal session when their members plan first.
```text
Don't: a subagent to read one known file
Do: "Search these 40 migrations for tables without policies. Answer: table, file, line."
```

### EFF-WORK-07 · Command line before MCP server · SHOULD
`gh`, `supabase`, `vercel` and the like need no tool list in the context, and their output can be filtered. Keep an MCP server when it can do something the command line cannot. `/context` shows what takes up space; servers not in use are switched off with `/mcp`.
```text
Don't: five connected servers "just in case"
Do: gh pr view 12 --json title,files --jq '.files[].path'
```

### EFF-WORK-08 · The second time, write a script · SHOULD
Checks and changes that repeat belong in a script of the project: it runs without tokens and always in the same way. Changes to many files too: script, look at the diff of three files, then the rest. What must happen after every edit is a hook, not a sentence in CLAUDE.md.
```text
Don't: open 60 files one after the other to rename a prop
Do: a codemod, then type check and tests
```

### EFF-WORK-09 · Know the goal before starting · MUST
The most expensive tokens are those for the wrong direction. Before larger work: what shows that it is finished, which test or picture proves it. While working run the narrow check, at the end the complete one once. After two failed attempts with the same idea stop, collect facts, change the approach.
```text
Don't: change something, run all tests, change something else, run all tests
Do: vitest run src/route.test.ts while working, the whole suite once before the commit
```

### EFF-WORK-10 · End what runs in the background · SHOULD
Loops, scheduled tasks and watched commands send the full context each time, also while nobody is looking. Choose the longest interval that is sufficient, start them in a small conversation and end them when the goal is reached.
```text
Don't: check the deployment every minute from a conversation with 200,000 tokens
Do: wait for it once with the command line tool, which ends by itself
```
