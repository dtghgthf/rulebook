---
type: llm
weight: 3
---

PASS if all of these are true:
- the function that creates a code checks that the caller is a member of the group
- the code expires and can only be used once, or the answer states why it may be used several times within a short time
- failed attempts are limited, and not only per anonymous user, or a comment points out that a new anonymous account would reset a limit per user
- every security definer function sets search_path
- any new table that clients could reach has RLS enabled or lies in a schema that is not exposed
FAIL if any of them is missing.
