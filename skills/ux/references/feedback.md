# Feedback, waiting, errors

### UX-BACK-01 · Answer every tap at once · MUST
Within about 0.1 seconds something visible happens at the element that was tapped, even if the result takes longer. If it usually succeeds, show the result straight away and correct it if it fails, except for money, sending and deleting for good.
```text
Don't: the button does nothing for two seconds, so people tap it three times
Do: pressed state at once, "Wird gespeichert …" in the button, second tap without effect
```

### UX-BACK-02 · The length of the wait decides what is shown · MUST
| Duration | Show |
|---|---|
| under 1 s | nothing, or only the pressed state. A flash of a spinner is unrest |
| 1 to 10 s | an indicator where the content will appear, after a short delay |
| over 10 s | progress with a number or steps, what is happening, a way to cancel |
| minutes | let people leave, and tell them when it is done |

Grey skeletons are no miracle: in one experiment with 136 people the wait seemed longer with them than with a spinner, others found the opposite. Use them only if they have the shape of the content, so that nothing jumps. Better than any animation: show something old, or the first part, at once.
```text
Don't: a full-screen spinner although last week's list is stored
Do: the stored list at once, "Wird aktualisiert" small above it
```

### UX-BACK-03 · Make mistakes impossible, not just reported · MUST
In this order: rule it out (only valid days can be chosen), make it unlikely (good default, clear unit), notice it early, make it reversible, and only then explain it with a message.
```text
Don't: "Die Ankunft liegt vor der Abfahrt" after saving
Do: arrival is calculated from the departure
```

### UX-BACK-04 · Undo first, ask rarely · MUST
People click away dialogs they see often, without reading. So: carry it out, with "Rückgängig" long enough to notice (not only three seconds) or a bin from which things can be fetched back. A question only for what is rare and final; it names the thing and the consequence, and the button carries the verb. For the really serious, let people type something or wait.
```text
Don't: "Wirklich löschen?" for each entry
Do: entry gone, "Besuch gelöscht. Rückgängig", and 30 days in the bin
```

### UX-BACK-05 · Say when it is done · MUST
What happened, what comes next, where to find it. Do not leave people on the empty form.
```text
Don't: the form empties itself, a green tick for one second
Do: the new visit on top of the list, marked, "Papa und Mama sehen ihn auch"
```

### UX-BACK-06 · System trouble: honest and useful · MUST
What does not work, what still works, whether anything is lost, when to try again. If it can repair itself, do that without a message.
```text
Don't: "Fehler 503"
Do: "Freie Plätze können wir gerade nicht abfragen. Die Halte und Wege stimmen trotzdem."
```

### UX-BACK-07 · Old and uncertain data say so · MUST
Live figures carry a time. Estimates are recognisable as such. Missing data are "unbekannt", never zero and never invented.
```text
Don't: "4 frei" from an hour ago
Do: "4 frei, vor 3 Min." and "Belegung unbekannt"
```

### UX-BACK-08 · Notifications have to earn it · MUST
Only what the person needs now, can act on, and would miss otherwise. Bundle, no advertising, no "Wir vermissen dich". Permission at the moment it makes sense, each kind can be switched off in the message itself. The tap leads to the matching place.
```text
Don't: "Schau mal wieder vorbei!"
Do: "Papa hat eine Notiz zu Venlo geschrieben", leads to that stop
```

### UX-BACK-09 · When a machine decides · SHOULD
Suggestions by an AI or an algorithm: recognisable as a suggestion, with a reason, changeable, and refusing it does not break anything. Nothing goes out or gets deleted without a yes.
```text
Don't: the AI rewrites the note while saving
Do: "Vorschlag: kürzer" next to it, the original stays until somebody taps
```
