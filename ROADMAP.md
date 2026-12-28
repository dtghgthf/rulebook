# Roadmap

Stand: 28.12.2026, Version 0.5.0

| # | Schritt | Stand |
|---|---|---|
| 1 | Gerüst, Kern, Prüfskripte | fertig |
| 2 | Security | fertig, Wirkung noch nicht gemessen |
| 3 | Anti-Slop | fertig, Wirkung noch nicht gemessen |
| 4 | Wirkung messen, Regeln nachschärfen oder streichen | zurückgestellt, bis mehr Kapitel stehen |
| 5 | Web | fertig, Wirkung noch nicht gemessen |
| 6 | Supabase | **als Nächstes** |
| 7 | Code Efficiency, auch Tokens in eigenen KI-Funktionen | geplant |
| 8 | UX/UI | geplant, Notizen unten |
| 9 | Android mit Material 3 Expressive | geplant |
| 10 | iOS mit den Human Interface Guidelines | geplant |
| 11 | Arbeitsweise | wird gemeinsam ausgearbeitet, Notizen unten |

## Stand der Messung (Schritt 4)

Erster vollständiger Lauf am 28.12.2026 mit Version 0.3.0, ein Durchgang je Aufgabe:

- mit Regeln besser bei 2 von 11 Aufgaben, gleich bei 9, schlechter bei keiner
- alle fünf Security-Aufgaben auch ohne Regeln fehlerfrei
- Aufwand mit Regeln 45 % mehr Kosten und 30 % mehr Zeit

Die Aufgaben sind zu leicht und zu genau beschrieben, um den Nutzen der Regeln zu zeigen. Ein Durchgang ist außerdem zu wenig, deshalb steht `effect` überall noch auf `untested`. Nächster Schritt: schwerere Aufgaben, so knapp formuliert wie im Alltag und mit vorhandenem Code. Danach kürzen, was nichts bringt.

UX/UI steht vor Android und iOS, weil beide darauf aufbauen. Arbeitsweise hängt an keinem anderen Schritt und kann jederzeit vorgezogen werden.

## Notizen zu UX/UI

Vorgabe: ausführlich und mit Fachwissen. Bei jeder Ansicht oder Seite ist klar, welchen Job sie für die Person erledigt (Job-to-be-done).

Mögliche Themen, noch nicht festgelegt:

- vor dem Bauen: Job, Situation, wichtigste Aktion, woran man Erfolg merkt
- Aufbau: Rangfolge, Navigation, was auf die erste Ansicht gehört und was dahinter
- Formulare, Suche, Listen, Filter, Einstellungen
- Rückmeldung, Wartezeiten, Fehler vermeiden statt melden
- Barrierefreiheit
- Prüfen: mit echten Aufgaben, ohne Erklärung daneben

Abgrenzung: Anti-Slop sagt, was generisch oder unfertig wirkt. UX/UI sagt, wie man eine gute Lösung findet. `SLOP-UX-…` wird dabei durchgesehen, damit nichts doppelt steht.

Quellen, die dafür zu lesen sind: Forschung und Leitlinien zu Jobs-to-be-done, Usability-Heuristiken, WCAG, Studien zu Formularen und Navigation.

## Notizen zur Arbeitsweise

Vorgaben:

- Nach jedem Feature sagen, wo das Projekt in der Roadmap steht.
- Der Roadmap folgen.
- Die Roadmap übersichtlich darstellen.

Offen, gemeinsam zu klären:

- Was passiert, wenn mitten in der Arbeit eine neue Idee kommt: einordnen oder sofort bauen?
- Wann soll gefragt werden, wann einfach entschieden?
- Wo liegt die Roadmap in jedem Projekt, und in welcher Form? Breakery hat dafür schon `OFFEN.md`.
- Was heißt „fertig“?

Ein kurzer Teil davon gehört in den Kern, weil er in jeder Sitzung gelten soll. Der Rest wird ein eigenes Kapitel.
