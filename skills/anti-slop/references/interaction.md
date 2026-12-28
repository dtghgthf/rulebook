# Interaction

These rules check the result. How to find the solution, choose controls and build forms is in `rulebook:ux`; read that first for a new view.

### SLOP-UX-01 · Build every state · MUST
Generated interfaces show the happy path. Each view needs: loading, empty at first use, empty after filtering, error, no connection, no permission, very long and very many. Each says what is going on and what to do next.
```text
Don't: "No data available" with a friendly drawing
Do: "Auf dieser Strecke gibt es keinen Halt mit Bäckerei. Filter ‚Bäckerei‘ entfernen"
```

### SLOP-UX-02 · Nothing that only looks as if it works · MUST
No button without a function, no switch without an effect, no invented live figure, no search that searches nothing. If something is not built yet, leave it out and say so.
```tsx
// Don't
<Switch label="Synchronisieren" onChange={() => {}} />
// Do
{syncAvailable && <Switch label="Synchronisieren" checked={sync} onChange={setSync} />}
```

### SLOP-UX-03 · Names that mean something · MUST
Meaningless labels are the most common accessibility fault in generated interfaces: "Submit", "Click here", alt="image". A checker passes them, a screen reader user learns nothing.
```html
<!-- Don't --> <button>Absenden</button> <a href="/hilfe">Hier klicken</a> <img src="k.jpg" alt="Bild">
<!-- Do --> <button>Strecke speichern</button> <a href="/hilfe">So funktioniert der Abgleich</a> <img src="k.jpg" alt="Vier Ladesäulen neben einem Bauernhofcafé">
```
Decorative pictures get `alt=""`.

### SLOP-UX-04 · No tricks · MUST
In a study, 56 percent of generated shop components contained a deceptive pattern, most often a visually favoured choice. Accept and decline are equally visible, nothing is preselected to the user's disadvantage, no invented urgency, cancelling is as easy as signing up, there is always a way back. Write the interface for the user's benefit; prompts that stress sales make it worse.
```text
Don't: large green "Ja, sparen!" next to small grey "Nein, ich zahle lieber mehr"
Do: "Jährlich, 24 €" and "Monatlich, 3 €", same size, total price visible
```

### SLOP-UX-05 · Undo beats asking · SHOULD
Reversible actions happen at once, with "Rückgängig". Ask only before what cannot be undone, and name the action on the button.
```text
Don't: "Bist du sicher?" – "Ja" / "Nein"
Do: "12 Besuche endgültig löschen?" – "Besuche löschen" / "Behalten"
```

### SLOP-UX-06 · Errors help · MUST
What happened, whether anything was lost, what to do now. In the user's words, at the place where it happened. No code as the headline, no "Oops", no blame.
```text
Don't: "Etwas ist schiefgelaufen. Bitte versuche es später erneut."
Do: "Keine Verbindung. Dein Eintrag ist gespeichert und wird gesendet, sobald du Netz hast."
```

### SLOP-UX-07 · Feedback where the eyes are · SHOULD
Show the result at the element itself. A toast is for something that happens elsewhere. Not one for every click.
```text
Don't: toast "Erfolgreich gespeichert!" after each field
Do: the button changes to "Gespeichert" for a moment
```

### SLOP-UX-08 · An app opens with its task · MUST
No marketing hero inside a tool, no three slides before the first use, no card for every number the database holds. The first screen answers the question people open the app with. Sign-up comes when it is needed.
```text
Don't: "Willkommen!" → three slides → registration → empty dashboard
Do: two fields, "Von" and "Nach", and the last trip below
```

### SLOP-UX-09 · Works without a mouse · MUST
Visible focus, sensible order, Escape closes, focus moves into a dialog and back again. Use the native elements, they bring this along.
```html
<!-- Don't --> <div class="modal" onclick="close()">
<!-- Do --> <dialog aria-labelledby="t"><h2 id="t">Filter</h2></dialog>
```

### SLOP-UX-10 · Test with awkward data · SHOULD
Try it with a 40-character name, zero, one and 500 entries, missing pictures, large text and the narrowest phone.
```text
Don't: three entries, all with short names and perfect photos
Do: "Raststätte Bottrop-Süd an der A2 Richtung Hannover", without a photo, twice
```
