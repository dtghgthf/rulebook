---
name: ux
description: How to find a good solution for a screen before building it, and how to check it. Jobs to be done, structure and navigation, choice of controls, forms, waiting, errors, undo, notifications, usability checks, for web, iOS and Android. Use BEFORE building or restructuring any view, page, dialog, form, flow, navigation, onboarding or settings; when deciding what belongs on a screen; and when something works but feels complicated, or people do not find or finish something. Not needed for bug fixes and small changes inside an existing view.
---

# UX and UI

A view exists because somebody wants to get something done. Everything on it either helps with that or is in the way. This chapter leads to the solution; `rulebook:anti-slop` checks whether the result looks generic or unfinished.

## The view brief

Write this before every new or restructured view, and show it to the user together with the result. Seven lines, no more. If you cannot fill in the first line from what you know, ask one question: "In welcher Situation öffnet jemand das, und was ist danach anders?"

```text
Job:        When …, I want to …, so that …
Situation:  who, where, which device, how much time, what is annoying them
First seen: the one thing that answers their question at once
Main action: one, named with a verb
Done when:  how the person notices that it worked
Comes from / goes to: the views before and after
Not here:   what was left out, and where it is instead
```

## Open the matching file

| The task | Open |
|---|---|
| New app, new feature, new view: what is it for | [job.md](references/job.md) |
| What goes where, navigation, search, filters, settings | [structure.md](references/structure.md) |
| Which control, buttons, lists, icons, dialogs, touch | [controls.md](references/controls.md) |
| Anything people fill in | [forms.md](references/forms.md) |
| Waiting, errors, undo, notifications, confirmation | [feedback.md](references/feedback.md) |
| Is it good? Reviews, tests, complaints | [check.md](references/check.md) |

For a new view read job.md and structure.md, then what else applies.

## Always

- **UX-01** **Job first.** No view without a brief. A feature list is not a job.
- **UX-02** **One view, one main job.** Two equally important jobs are two views, or one of them is not that important.
- **UX-03** **The answer before the controls.** People open an app with a question. Show the best answer you can give without asking anything, then let them change it.
- **UX-04** **What people know from elsewhere wins.** Standard places, standard gestures, standard words. Be original in the content and the idea, not in where the back button is.
- **UX-05** **Seeing beats remembering.** Show options, earlier entries and the current state instead of expecting people to keep them in mind.
- **UX-06** **Every step costs.** For each tap, field, text and question: what happens if it is not there? Try the version without it first.
- **UX-07** **Nothing is a dead end.** From each state there is a way back and a next step, also after an error, an empty search and a finished task.
- **UX-08** **Judge by behaviour.** Neither you nor the user of this rulebook are the people who will use it. Say what is an assumption, and suggest the smallest test that would settle it.
