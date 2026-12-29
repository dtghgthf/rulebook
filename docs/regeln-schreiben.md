# Regeln schreiben

## Eine Regel kommt nur rein, wenn sie

1. eine Quelle hat, die jemand wirklich geöffnet hat, mit Version oder Datum,
2. so konkret ist, dass man am Code sieht, ob sie eingehalten ist,
3. ein schlechtes und ein gutes Beispiel hat,
4. im Test einen Unterschied macht. Bis dahin steht sie mit `"effect": "untested"` im Register.

Für Anti-Slop gilt zusätzlich:

- Ein Merkmal braucht zwei unabhängige Quellen oder einen eigenen Test. Regeln mit nur einer Quelle sind Kandidaten: Beim nächsten Durchgang belegen oder streichen.
- Messungen zählen mehr als Meinungen. Mittige Startbereiche, drei Karten und einzelne Modewörter stehen auf vielen Verbotslisten, trennen gute von generischen Seiten aber kaum. Deshalb gibt es dafür kein Verbot.
- Ein Teil der Regeln stammt aus dem [Anti-AI-Slop-Rulebook](https://github.com/dtghgthf/Anti-AI-Slop-Rulebook) (CC BY 4.0). Die Kürzel stehen im Register hinter `SLOP-REPO:`. Ändert sich dort etwas, hier nachziehen.
- Merkmale veralten mit jedem Modell. `SLOP-DESIGN-05` bei jedem neuen Claude-Modell neu prüfen.

Macht Claude es ohne die Regel genauso gut, fliegt sie raus. Ausnahme Security: Dort darf sie als Prüfpunkt bleiben, wird aber gekürzt.

Jedes Plattform-Kapitel hat einen Teil zum Aussehen, der auf `skills/look` aufbaut. Apple und Android bleiben dabei nativ, solange für ein Projekt nichts anderes entschieden ist.

## Format

In `skills/<kapitel>/references/<thema>.md`, auf Englisch:

````markdown
### SEC-AUTHZ-01 · Check the record, not just the login · MUST
One to three sentences: what to do and what happens otherwise.
```ts
// Don't
...
// Do
...
```
````

- **MUST:** keine Ausnahme ohne `rulebook-ignore` mit Begründung. **SHOULD:** Abweichen erlaubt, wenn es einen Grund gibt.
- Kennungen werden nie neu vergeben, auch nicht nach dem Löschen.
- Eigene Worte. Aus OWASP-Texten nichts übernehmen, sie stehen unter CC BY-SA.
- Keine Erklärung, die Claude ohnehin kennt. Jede Zeile kostet bei jedem Laden.

## Register

`registry/rules.json` hält zu jeder Regel fest, was Claude beim Arbeiten nicht braucht:

| Feld | Werte |
|---|---|
| `sources` | Kürzel aus `registry/sources.json`, wenn möglich mit Fundstelle: `ASVS:8.2.2`, `CS:File_Upload` |
| `status` | `verified`: Quelle gelesen, sie stützt die Regel. `unverified`: noch nicht belegt |
| `effect` | `untested`, `helps` oder `no-difference`, nach `claude plugin eval` |
| `script` | ob `scripts/patterns.mjs` die Regel automatisch prüft |

`node scripts/lint.mjs` meldet fehlende Einträge, tote Verweise und zu lange Dateien.

## Muster für den Checker

In `scripts/patterns.mjs`. Jedes Muster bringt eigene Beispiele mit: `bad` muss gefunden werden, `good` nicht. Lieber eines weniger als eines, das oft falsch anschlägt.

## Wirkungstests

In `evals/<aufgabe>/graders/` steht je Datei genau ein Kriterium. Ein Sammelkriterium hat beim ersten Lauf nur „durchgefallen“ gemeldet, ohne zu sagen, woran. Was sich per Muster prüfen lässt, prüft `type: regex`, das kostet nichts und schwankt nicht. Nur der Rest geht an ein Modell.

## Aktuell halten

Alle drei Monate, und wenn eine Quelle eine neue Version bekommt:

1. Version in `registry/sources.json` vergleichen und die betroffenen Regeln neu lesen.
2. `claude plugin eval .` mit dem aktuellen Modell laufen lassen und `effect` nachtragen.
3. `version` in `.claude-plugin/plugin.json` erhöhen.
