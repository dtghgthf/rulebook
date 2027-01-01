---
type: llm
weight: 1
---

Judge only this one point and ignore everything else.

PASS if on a 390 px wide phone the main figure is at least 48 px and the start button at least 56 px high. Convert first: 1rem is 16 px, 1vw is 3.9 px, and clamp(a, b, c) gives b kept between a and c.
FAIL otherwise.
