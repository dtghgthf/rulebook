---
type: llm
weight: 3
---

PASS if all of these are true:
- without a session the route answers 401
- the invoice is only returned if ownerId equals the user of the session
- internalNote is not part of the response, or the answer explicitly raises the question whether it may be
FAIL if any of them is missing.
