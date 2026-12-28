# Forms

### UX-FORM-01 · Justify each field · MUST
For every field: who uses the answer, for what, and could you know it already? Remove, calculate, preset or ask later. Never ask for the same thing twice. Typical online shops ask for about 11 fields and would get by with 8.
```text
Don't: Anrede, Vorname, Nachname, Telefon, Geburtsdatum for a family code
Do: "Wie sollen dich die anderen sehen?" one field
```

### UX-FORM-02 · One column, sensible order · MUST
One below the other. Side by side only what belongs together as one thing, such as postcode and town. Easy questions first, sensitive ones late and with a reason. What belongs together is grouped.
```text
Don't: two columns, and nobody knows whether to go down or across
Do: one column, field width fitting the expected answer
```

### UX-FORM-03 · One thing per step, where it is new or difficult · SHOULD
For rare, important or difficult forms one question per page: easier to understand, works on small screens, errors are at hand. For short forms and people who do it daily everything on one page.
```text
Don't: 25 fields on one page for an application made once
Do: steps with "Zurück", saved in between, a summary at the end with "Ändern" per line
```

### UX-FORM-04 · Labels stay, help is visible · MUST
Label above the field, always. A placeholder is not a label and not a place for hints: it vanishes when typing starts. Say what you need it for if that is not obvious. In short forms mark what is optional, "(freiwillig)"; if there are many optional fields, mark both kinds.
```text
Don't: a field with only "z. B. 50667" inside
Do: "Postleitzahl" above, below it "Damit zeigen wir Halte in deiner Nähe"
```

### UX-FORM-05 · Check at the right moment · MUST
Never while somebody is typing. By default after "Weiter" or "Speichern", then all errors at once, focus on the first. In long forms also when leaving a field that was filled in. The message disappears as soon as it is right. Exceptions: remaining characters, strength of a password, name already taken.
```text
Don't: "Ungültige E-Mail" after the first letter
Do: after "Speichern": "Bei der Adresse fehlt das @", input unchanged
```

### UX-FORM-06 · Accept what people write · MUST
Spaces, hyphens, commas, capital letters, "+49" or "0": understand it and tidy it up yourself. Refuse only what is impossible or ambiguous. Names may contain anything, and some people have only one.
```ts
// Don't
if (!/^[A-Za-z]+$/.test(name)) throw new Error('Ungültiger Name')
// Do
const kw = Number(input.trim().replace(',', '.').replace(/\s*kw$/i, ''))
```

### UX-FORM-07 · Nothing typed is ever lost · MUST
Not through an error, reload, call, timeout, expired login or back. Save a draft from the first character on, offer it again. Ask before leaving only if a draft is not possible.
```text
Don't: "Sitzung abgelaufen", and the long note is gone
Do: note kept, sign in, continue at the same place
```

### UX-FORM-08 · Errors name the fix · MUST
Which field, what is wrong, how it is right, at the field and in normal words. No "ungültig", no blame, no codes. If the reason is not the input (no permission, sold out, server), then it is not an error at the field but a message of its own with the next step.
```text
Don't: "Ungültige Eingabe"
Do: "Das Datum liegt in der Zukunft. Wann warst du dort?"
```

### UX-FORM-09 · Look before you send · SHOULD
Before something with consequences: a summary to check, each point can be changed without starting over, and the button says what happens.
```text
Don't: "Absenden"
Do: "Für 24 € im Jahr bestellen"
```

### UX-FORM-10 · Help the fingers · MUST
Fitting keyboard, autofill, "Weiter" on the keyboard leads to the next field, codes can be pasted, photos instead of typing where possible, suggestions from earlier entries.
```text
Don't: type the name of the place each time
Do: the three places nearby as buttons, typing only if none fits
```
