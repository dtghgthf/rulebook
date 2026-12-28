# Code

Most of what AI adds to code bases is not wrong but superfluous: in a study of more than 300,000 AI commits, about nine in ten introduced problems were code smells.

### SLOP-CODE-01 · Look for it before you write it · MUST
AI changes contain almost twice as much redundant logic as human ones, usually as a rewritten copy that a text search does not find. Before adding a helper, search by purpose: folder names, types, callers of similar things. Do this again late in a long session; that is when it slips.
```ts
// Don't: third date formatter in the project
function formatDateString(d: Date) { … }
// Do
import { shortDate } from '@/lib/dates'
```

### SLOP-CODE-02 · Small and complete change · MUST
Change what the task needs, and remove what it replaces: the old function, its imports, its tests, its styles. No second version next to the first, no drive-by reformatting.
```text
Don't: PlannerNew.tsx beside Planner.tsx, both imported somewhere
Do: Planner.tsx changed, the unused parts deleted
```

### SLOP-CODE-03 · Comments say why · MUST
No comment that repeats the line below it, no history ("now uses", "NEW", "fixed"), no banner headings. Worth writing: reasons, limits, traps, sources.
```ts
// Don't: Loop through all stops and add up the minutes
// Do: The register lists closed stations for up to three days, so keep them visible until then
```

### SLOP-CODE-04 · No defence against the impossible · SHOULD
Check at the edges, where data comes in. Inside, trust the types. A `catch` handles a particular error or lets it pass; returning an empty default hides the fault.
```ts
// Don't
try { return stops?.filter?.((s) => s?.kw >= 50) ?? [] } catch { return [] }
// Do
return stops.filter((s) => s.kw >= 50)
```

### SLOP-CODE-05 · Abstraction when the second case arrives · SHOULD
No interface with one implementation, no factory for one object, no options nobody sets, no wrapper that only passes things on.
```ts
// Don't
class StopServiceFactory { create(o: Partial<StopServiceOptions> = {}) { return new StopServiceImpl({ ...DEFAULTS, ...o }) } }
// Do
export const stopsNear = (position: Point) => query('stops_near', position)
```

### SLOP-CODE-06 · Tests that can fail · MUST
Agents mock more than people do. Test behaviour through the public interface, with real parts where they are fast. Mock only what is slow, costs money or lies outside. Check that the test fails when the code is wrong.
```ts
// Don't
vi.mock('./plan'); expect(plan).toHaveBeenCalled()
// Do
expect(plan(cologne, callantsoog).stops.map((s) => s.name)).toEqual(['Venlo', 'Utrecht'])
```

### SLOP-CODE-07 · Names from the subject · SHOULD
`data`, `result`, `item`, `handler`, `manager`, `utils` say nothing. Use the words of the project, in the language the project uses.
```ts
// Don't
const processedData = handleData(data)
// Do
const reachableStops = withinRange(stops, batteryKm)
```

### SLOP-CODE-08 · No pretended completeness · MUST
No stub that looks finished, no fixed return value, no special case just to pass a test, no "rest unchanged" in a file you deliver. What is missing is named in the reply.
```ts
// Don't
export async function availability() { return { free: 4 } } // TODO
// Do: do not offer the function yet, and tell the user that availability is missing
```

### SLOP-CODE-09 · Write like the neighbours · MUST
Same structure, error handling, naming, quotes and language as the surrounding files, even if you would do it differently elsewhere.
```text
Don't: a class with JSDoc in a project of small functions without
Do: a small function without
```

### SLOP-CODE-10 · Leave no paper behind · SHOULD
No summary files, no change reports, no example scripts, no new README sections unless asked. The explanation goes into the reply or the commit message.
```text
Don't: IMPLEMENTATION_SUMMARY.md, test-new.js, planner.backup.ts
Do: one commit with a message that gives the reason
```
