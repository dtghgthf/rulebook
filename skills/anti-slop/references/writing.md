# Text

Applies to interface text, pages, posts, documents and messages, in German and English.

Single words are not the problem: buzzwords were as common on curated pages (20 percent) as on AI-built ones (19). Empty statements, repeated structure and padding are.

### SLOP-TEXT-01 · Say something that can be wrong · MUST
A good sentence contains a fact, a decision or an experience. If its opposite would be absurd, delete it.
```text
Don't: "Wir legen großen Wert auf Qualität und eine intuitive Bedienung."
Do: "Du siehst nur Ladesäulen, bei denen du in fünf Minuten zu Fuß etwas zu essen findest."
```

### SLOP-TEXT-02 · Headings carry the content · MUST
The heading says what it is or what is in it for the reader. No grey line under every heading that explains it once more (47 percent of AI-built pages do that on nearly every heading, 12 percent of curated ones).
```text
Don't: "Deine Reise beginnt hier" + "Entdecke, wie einfach unterwegs laden sein kann."
Do: "Laden, wo es etwas Gutes zu essen gibt"
```

### SLOP-TEXT-03 · No straw-man contrasts · MUST
"It's not X, it's Y", "nicht nur X, sondern auch Y", "Not a tool. A companion." argue against something nobody said. Say Y. A contrast is allowed where people really hold the wrong belief.
```text
Don't: "Das ist keine Karten-App. Das ist dein Reisebegleiter."
Do: "Die App plant deine Pausen so, dass du beim Laden isst."
```

### SLOP-TEXT-04 · Do not announce importance · MUST
No "plays a crucial role", "spielt eine entscheidende Rolle", no closing clauses such as "highlighting …", "was zeigt, wie wichtig …". Show the effect or stop.
```text
Don't: "Kurze Wege spielen eine entscheidende Rolle, was die Bedeutung guter Planung unterstreicht."
Do: "Bei 25 Minuten Ladezeit sind zehn Minuten Fußweg zu viel."
```

### SLOP-TEXT-05 · Plain verbs · SHOULD
"ist", "hat", "macht" instead of "dient als", "fungiert als", "verfügt über", "serves as", "boasts". Verbs instead of nouns.
```text
Don't: "Die Funktion dient der Durchführung einer Sicherung."
Do: "Damit sicherst du deine Einträge."
```

### SLOP-TEXT-06 · As many items as there are · SHOULD
Three adjectives or three fragments in a row are a reflex. One good example beats three interchangeable ones. The same goes for lists: only if the content is a list.
```text
Don't: "schnell, einfach und zuverlässig"
Do: "in vier Sekunden geplant"
```

### SLOP-TEXT-07 · One name for one thing · MUST
Do not vary terms for style. A stop is always a stop, on the button, in the message and in the help text. Keep a short glossary per project.
```text
Don't: "Halt" on the button, "Stopp" in the message, "Pause" in the settings
Do: "Halt" everywhere
```

### SLOP-TEXT-08 · Quiet formatting · SHOULD
Sentence case. Bold at most once per paragraph. No emoji as bullets, no bold label with a colon in front of every list item, no one-sentence paragraphs as a style. Dashes sparingly, and not replaced by chains of commas.
```text
Don't: "🚀 **Schnell:** Plane Deine Route In Sekunden"
Do: "Die Route steht in wenigen Sekunden."
```

### SLOP-TEXT-09 · Evidence or experience · MUST
No "studies show", "Experten sagen" without naming them. Name the source, mark it as own experience, or leave it out.
```text
Don't: "Studien zeigen, dass Pausen die Konzentration steigern."
Do: "Laut ADAC …" with a link, or "Auf unserer letzten Fahrt …"
```

### SLOP-TEXT-10 · No leftovers · MUST
No assistant phrases ("Hier ist ein Entwurf", "I hope this helps"), no placeholders, no Lorem ipsum, no remains of Markdown in finished text. No stock cast of sample names; choose names that fit the place.
```text
Don't: "[Firmenname] – Lorem ipsum dolor sit amet"
Do: finished text, or a clearly marked gap that you point out to the user
```

### SLOP-TEXT-11 · German that sounds German · MUST
- Sentences do not begin with "Darüber hinaus", "Des Weiteren", "Zusätzlich", "Zudem". People write "Außerdem", "Dazu", or nothing.
- No translated English: "eintauchen in", "nahtlos", "auf das nächste Level", "in der heutigen schnelllebigen Welt", "am Ende des Tages".
- Quotation marks „so“, the dash is – with spaces, "5 %" and "z. B." with a non-breaking space.
- One form of address throughout, du or Sie.
- Compound nouns without hyphens where they are readable, headings not in title case.
```text
Don't: "Darüber hinaus ermöglicht dir die App ein nahtloses Lade-Erlebnis."
Do: "Außerdem merkt sich die App, wo es dir geschmeckt hat."
```

### SLOP-TEXT-12 · Read it once as a stranger · SHOULD
Vary sentence length the way people speak. Cut the introduction that announces the text and the ending that repeats it. End with something usable: a step, a date, a question that needs an answer.
```text
Don't: "Zusammenfassend lässt sich sagen, dass gute Planung wichtig ist."
Do: "Vor der ersten Fahrt: einmal eine kurze Strecke planen und die Notizen ausprobieren."
```
