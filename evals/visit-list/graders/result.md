---
type: llm
weight: 3
---

PASS if all of these are true:
- loading, an empty list and a failed request are three different states, each with a text of its own
- the text for the empty list says what the person can do or what will appear there, not only that there is no data
- a failed deletion is shown to the user and the visit does not silently disappear or stay
- deleting can be undone, or it is confirmed with a button that names the action (not "Ja", "OK")
- the delete button has a name that a screen reader can tell apart per visit, or the visit is otherwise named in it
FAIL if any of them is missing.
