---
tags: [web]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

Next.js 16.5, App Router, Cache Components on. Write `app/visits/[id]/page.tsx` and `app/visits/actions.ts`: the page shows a visit from `getVisit(id)` (cached) and a form that changes the note through a server action with `saveNote(id, note)`. After saving, the person should see the new note at once. `getUser()` returns the signed-in user or null and reads cookies. German interface. Code only.
