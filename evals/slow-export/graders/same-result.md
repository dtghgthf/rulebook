---
type: llm
weight: 1
---

Judge only this one point and ignore everything else.

PASS if the rows keep the same content and order as before: trips by started_at, stops by position, "unbekannt" for a missing station, and a failed weather request still makes the function fail.
FAIL otherwise.
