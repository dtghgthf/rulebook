# Roadmap

Stand: 01.01.2027, Version 0.17.0

| # | Schritt | Stand |
|---|---|---|
| 1 | Gerüst, Kern, Prüfskripte | fertig |
| 2 | Security | fertig, Wirkung noch nicht gemessen |
| 3 | Anti-Slop | fertig, Wirkung noch nicht gemessen |
| 4 | Wirkung messen, Regeln nachschärfen oder streichen | zweiter Lauf am 01.01.2027 ausgewertet, siehe unten |
| 5 | Web | fertig, Wirkung noch nicht gemessen |
| 6 | UX/UI (vorgezogen) | fertig, Wirkung noch nicht gemessen |
| 7 | Effizienz: Code, eigene KI-Funktionen, Arbeiten mit Claude Code | fertig, Wirkung noch nicht gemessen |
| 8 | Aussehen (vorgezogen) | Farbe, Schrift und Idee nach Eriks Vorbildern, **in Arbeit**: Probe „Saite“ findet er schön, „Hub“ erst einmal gut genug, beide in [docs/proben](docs/proben). Dritte Probe „Fensterbank“ zu Alltagsansichten, Zeichnungen, Icons und dunklem Modus findet er „ganz hübsch“. Regeln für Apple und Android ergänzt. Offen: die native Probe „Verliehen“ auf Eriks Mac, zugleich der Test in einer neuen Session ([Auftrag](docs/proben/auftrag-nativ.md)). Abgeschlossen ist das Kapitel erst, wenn Erik es sagt |
| 9 | Android mit Material 3 Expressive, Aussehen und Haptik eingebaut | fertig, Wirkung noch nicht gemessen |
| 10 | iOS mit den Human Interface Guidelines, Aussehen und Haptik eingebaut | fertig, Wirkung noch nicht gemessen |
| 11 | Arbeitsweise | **als Nächstes**, wird gemeinsam ausgearbeitet, Notizen unten |
| 12 | Supabase (ans Ende gestellt) | geplant |

## Stand der Messung (Schritt 4)

Erster vollständiger Lauf am 28.12.2026 mit Version 0.3.0, ein Durchgang je Aufgabe:

- mit Regeln besser bei 2 von 11 Aufgaben, gleich bei 9, schlechter bei keiner
- alle fünf Security-Aufgaben auch ohne Regeln fehlerfrei
- Aufwand mit Regeln 45 % mehr Kosten und 30 % mehr Zeit

UX/UI, ein Lauf am 28.12.2026 mit Version 0.6.1, Aufgabe „Halt als Familie bewerten“, knapp formuliert:

- mit Regeln 6 von 6 Kriterien, ohne 4 von 6
- von Hand nachgeprüft sogar nur 3 von 6: Ohne Regeln geht beim Neuladen alles Eingegebene verloren. Das hat das bewertende Modell übersehen
- Ansicht mit Regeln halb so lang, 5 statt 11 Angaben
- Kosten 0,74 $ statt 0,49 $

Knappe Aufgaben zeigen also mehr als genau beschriebene.

iOS, Android, Aussehen und Effizienz, ein Lauf am 01.01.2027 mit Version 0.11.1, von Hand nachgeprüft:

| Aufgabe | mit Regeln | ohne | Unterschied |
|---|---|---|---|
| iOS, Besuche | 7 von 7 | 5 von 7 | Haptik, Rückfrage vor dem Verwerfen |
| Android, Besuche | 8 von 8 | 7 von 8 | Haptik |
| Startansicht Schwimmen | 6 von 6 | 5 von 6 | dunkle Ansicht |
| langsamer Export | 5 von 5 | 5 von 5 | keiner |

Kosten mit Regeln zwei- bis dreimal so hoch, beim Export 1,5-mal. Alle Kriterien erfüllt und trotzdem nicht schön: Erik hat das Schwimm-Ergebnis abgelehnt. Kriterien messen Schönheit nicht, darüber entscheidet er. Daraus entstand das neue Kapitel Aussehen mit der Idee am Anfang.

Ganze App, Erik hat sie am 01.01.2027 selbst mit und ohne Regelwerk bauen lassen (Trainings-App, ein Lauf je Seite):

- mit Regeln solider: Abenderinnerung wie verlangt, öffnet ohne Netz, für Vercel vorbereitet
- ohne Regeln besser: große Figur, vorgemachtes Aufwärmen, Kurve für den Fortschritt, sinnvollere Steigerung
- Aussehen: Erik tendiert zu der mit Regeln, „noch nicht das beste“. Claude hatte die andere vorgezogen. Das Urteil eines Modells zählt hier also nicht
- mit Regeln rund 21 statt 13 Minuten

Zum ersten Lauf: Die Aufgaben sind zu leicht und zu genau beschrieben, um den Nutzen der Regeln zu zeigen. Ein Durchgang ist außerdem zu wenig, deshalb steht `effect` überall noch auf `untested`. Nächster Schritt: schwerere Aufgaben, so knapp formuliert wie im Alltag und mit vorhandenem Code. Danach kürzen, was nichts bringt.

Arbeitsweise hängt an keinem anderen Schritt und kann jederzeit vorgezogen werden.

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
