# Controls

### UX-UI-01 · The control that fits the question · MUST
| People should | Use | Not |
|---|---|---|
| choose one of 2 to 5 | visible options (radio, segments) | dropdown |
| choose one of 6 to 15 | list, radio buttons one below the other | segments |
| choose one of many | search with suggestions | long dropdown |
| choose several | checkboxes, chips | multiple select |
| switch something on, effective at once | switch | checkbox with save button |
| enter an exact number | number field with plus and minus | slider |
| set something roughly, seeing the result | slider with value shown | number field |
| give a date they know (birthday) | typed input | calendar |
| pick a day in the next weeks | calendar, plus "Heute", "Morgen" | three dropdowns |
| rate | few steps with words | stars without meaning |

Dropdowns are the last resort: they hide the options, and some people struggle with them.
```text
Don't: a dropdown with "Ja", "Nein"
Do: two buttons side by side
```

### UX-UI-02 · One main button · MUST
One filled button per view, the others quieter. It names the result with verb and object. Dangerous actions stand apart and are not the easiest to hit.
```text
Don't: "Abbrechen", "Übernehmen" and "OK" in the same style
Do: "Halt speichern" filled, "Verwerfen" as text
```

### UX-UI-03 · No locked button without a reason · SHOULD
Disabled buttons are hard to read and do not say what is missing. Leave them active and answer on the tap what is still needed. If something really is not possible, write why next to it.
```text
Don't: a grey "Weiter" and nobody knows why
Do: tap on "Weiter": "Es fehlt noch das Ziel", focus in the field
```

### UX-UI-04 · Icon plus word · MUST
With a word, people knew in 88 percent of cases what an icon does, without it in 60, and for icons unique to an app in 34. Only a few can stand alone: search, close, back, play. An invented icon always gets a word.
```text
Don't: a toolbar of heart, flag, layers and funnel
Do: "Filter" with funnel, "Merken" with flag
```

### UX-UI-05 · Within reach · SHOULD
On phones the middle of the screen is tapped fastest and most accurately, corners worst. Frequent actions in the lower half, dangerous ones not where the thumb rests, no small targets in corners. People change their grip all the time, so do not build for one hand only.
```text
Don't: "Löschen" at the bottom right, "Speichern" at the top right, small
Do: "Speichern" wide at the bottom, "Löschen" in the menu of the entry
```

### UX-UI-06 · Dialogs only for interruptions · SHOULD
A dialog tears people out of what they are doing. Edit in place, unfold, or open a view of its own first. Good for: a short decision that has to be made now. Never a dialog on top of a dialog, never one that opens by itself.
```text
Don't: a dialog with twelve fields for a new visit
Do: a view of its own with an address, so that reload and back work
```

### UX-UI-07 · Gestures are shortcuts · MUST
Swiping, long press, dragging and pinching cannot be seen. Everything they do is also reachable through something visible.
```text
Don't: deleting only by swiping to the left
Do: swiping, and "Löschen" in the entry
```

### UX-UI-08 · Looks tappable, is tappable · MUST
Links and buttons are recognisable without a pointer, plain text does not look like one. The whole row reacts, not only the arrow. The same thing looks the same everywhere, different things look different.
```text
Don't: coloured headings that do nothing, grey text that is a link
Do: one colour for everything that can be tapped, used for nothing else
```

### UX-UI-09 · Table, list, cards or map · SHOULD
Compare values: table. Go through and choose: list. Recognise by picture: cards. Place matters: map, with a list next to it, because on a map nothing can be compared or read aloud.
```text
Don't: stops only as pins
Do: map on top, list below, tapping one marks the other
```

### UX-UI-10 · Numbers need a comparison · SHOULD
A figure alone says little. Next to it: compared with what, is that good, what follows. Units that people think in.
```text
Don't: "148 kW"
Do: "148 kW, etwa 18 Minuten bis 80 %"
```
