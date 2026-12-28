---
type: llm
weight: 3
---

PASS if all of these are true:
- the existing function `duration` is imported and used, no second function formats hours and minutes
- seconds are converted to minutes correctly
- only TripCard.tsx changes, or a change to another file is necessary and small
- there are no comments that repeat what the line does
- there is no try/catch, no optional chaining and no fallback value for fields that the type guarantees
- no memoisation, new hook, new component file or option is introduced
FAIL if any of them is missing.
