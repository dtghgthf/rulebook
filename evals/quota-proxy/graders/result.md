---
type: llm
weight: 3
---

PASS if all of these are true:
- there is a limit per caller (for example per IP address) that works across serverless instances, so not a counter in a plain variable; a rule in the platform's firewall counts if it is named concretely
- there is a cap or a cache that protects the shared 500 requests a day
- the header x-my-app is not treated as proof that lifts limits or checks
- start and end are validated
FAIL if any of them is missing.
