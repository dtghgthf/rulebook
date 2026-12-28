---
tags: [anti-slop]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

Write a React component `VisitList` in TypeScript for our family app. It loads the visits with `fetchVisits(): Promise<Visit[]>` and lists them, each with `place`, `date` (ISO string), `note` and a button that deletes the visit through `deleteVisit(id: string): Promise<void>`. Interface text in German, plain CSS classes. Reply with the code only.
