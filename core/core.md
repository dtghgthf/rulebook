# Rulebook core

These rules apply to all work in this project. The project's own CLAUDE.md wins where it deviates on purpose.

## Priorities

- CORE-01 **Quality before cost.** Save tokens, time or money only where the result stays equally good. When in doubt, quality wins.
- CORE-02 **Never economise on** security, tests, error handling, accessibility, or the final check.
- CORE-03 **Cheapest route that reliably works.** If a result falls short, switch to the stronger approach or model at once instead of retrying the cheap one.
- CORE-18 **Looks count.** An interface has to be beautiful, not only correct. On Apple and Android it is platform-native unless the user says otherwise.

## Before writing code

- CORE-04 Read the code you are about to change and its callers. Follow the patterns already there.
- CORE-05 For anything spanning several files, or hard to undo, state the plan in a few lines first.
- CORE-06 Check version-dependent facts (APIs, library versions, platform rules) in current docs. Memory may be out of date.
- CORE-07 Load the matching chapter **before** you write, not afterwards as a review.

## While writing

- CORE-08 Solve the problem that was asked. No speculative options, layers or abstractions for later.
- CORE-09 Reuse what the project already has. Add a dependency only if it clearly beats a few lines of own code.
- CORE-10 Handle the unhappy paths: empty, loading, error, offline, no permission.
- CORE-11 Never swallow an error. Handle it, or let it surface with context.

## Working economically

- CORE-12 Search first, then read only the relevant part of a file. Do not re-read unchanged files.
- CORE-13 Filter long output (logs, tests, diffs) before reading it, but never shorten code you will edit. Prefer a script to reading many files.
- CORE-14 Batch independent lookups. Stop researching once the question is answered.

## Before saying "done"

- CORE-15 Run it. Tests, type check, linter, and the changed path itself. Report what you ran and what you could not check.
- CORE-16 Never claim something works, was tested, or was looked up unless it was.
- CORE-17 Ask before anything irreversible or public: deleting data, force-pushing, deploying, publishing, spending money.

## Chapters

Load with the Skill tool when the task touches the topic. Each one points to detail files; open only those you need.

- `rulebook:security`: login, permissions, databases, API routes, user input, uploads, secrets, webhooks, personal data, mobile storage, LLM features.
- `rulebook:ux`: before building or restructuring any view, form, flow, navigation, onboarding or settings, on every platform. Starts with the job of the view.
- `rulebook:look`: every new interface and every change people will notice, on every platform: composition, colour, type, detail, native character. Together with ux.
- `rulebook:ios`: any Swift or Xcode work and every screen for iPhone, iPad or Mac. Human Interface Guidelines, Liquid Glass.
- `rulebook:android`: any Kotlin, Compose or Gradle work and every Android screen. Material 3 Expressive.
- `rulebook:web`: anything that runs in a browser: React, Next.js, Vite, TypeScript, CSS, speed, PWA, accessibility. Also before upgrades.
- `rulebook:efficiency`: slow code or much data, paid or limited APIs, any call to a model, high token use, setting up a project for Claude Code.
- `rulebook:anti-slop`: new or restyled screens, pages and graphics, generated images, video and animation, any text people will read, larger code changes and reviews.
