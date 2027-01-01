# Rulebook

Regeln für alle Projekte, die mit Claude Code entstehen. Ausführlich im Repo, sparsam im Gebrauch: Claude lädt nur, was die Aufgabe gerade braucht.

**Oberste Regel:** Qualität geht vor Kosten. Gespart wird nur, wo das Ergebnis gleich gut bleibt.

## Installieren

In Claude Code, einmal pro Rechner:

```
/plugin marketplace add dtghgthf/rulebook
/plugin install rulebook@dtghgthf
```

Danach gilt der Kern in jeder neuen Sitzung. Zum Ausprobieren ohne Installation: `claude --plugin-dir /pfad/zu/rulebook`.

## Aufbau

| Teil | Wann geladen | Umfang |
|---|---|---|
| `core/core.md` | immer, zu Beginn jeder Sitzung | höchstens 50 Zeilen |
| `skills/<kapitel>/SKILL.md` | wenn die Aufgabe zum Kapitel passt | höchstens 150 Zeilen |
| `skills/<kapitel>/references/*.md` | wenn das Kapitel darauf verweist und das Thema passt | höchstens 300 Zeilen |
| `scripts/check.mjs` | läuft nach jeder Dateiänderung, Claude sieht nur Funde | kostet sonst keine Tokens |
| `registry/` | nie, nur für Pflege und Prüfung | Quellen und Stand jeder Regel |

## Kapitel

| Kapitel | Stand |
|---|---|
| Security | da, Wirkung noch nicht gemessen |
| UX/UI (Job der Ansicht, Aufbau, Bedienelemente, Formulare, Rückmeldung, Prüfen) | da, Wirkung noch nicht gemessen |
| Aussehen (Eriks Stil, Aufbau, Farbe, Schrift, Feinschliff, Haptik, nativ schön auf Apple und Android) | da, Wirkung noch nicht gemessen |
| Web (React, Next.js, Vite, CSS, Tempo, PWA, Barrierefreiheit) | da, Wirkung noch nicht gemessen |
| Effizienz (schneller Code, günstige KI-Funktionen, sparsam arbeiten mit Claude Code) | da, Wirkung noch nicht gemessen |
| iOS, iPad und Mac (Human Interface Guidelines, Liquid Glass, SwiftUI, System, Projekt und App Store) | da, Wirkung noch nicht gemessen |
| Android (Material 3 Expressive, Compose, System, Projekt und Google Play) | da, Wirkung noch nicht gemessen |
| Anti-Slop (Design, Texte, Bedienung, Code, Bilder, Video und Ton) | da, Wirkung noch nicht gemessen |

Was noch kommt, steht in der [Roadmap](ROADMAP.md).

## Prüfen

```bash
node scripts/check.mjs src            # ein Projekt nach typischen Fehlern durchsuchen
node scripts/lint.mjs                 # Umfang, Format und Quellen der Regeln
node --test 'tests/*.test.mjs'        # Tests des Checkers
claude plugin eval .                  # Wirkung messen: dieselbe Aufgabe mit und ohne Regeln
```

`claude plugin eval .` verbraucht dein Kontingent: 20 Aufgaben, je dreimal mit und dreimal ohne Regeln, also 120 Läufe und dazu kurze Bewertungen. Günstiger zum Reinschauen: `claude plugin eval . --case invoice-route --runs 1`.

Danach beide Antworten nebeneinander ansehen, mit und ohne Regeln. Webseiten und React-Komponenten laufen dort direkt (für React ist eine Internetverbindung nötig):

```bash
node scripts/compare.mjs --open       # neuester Lauf unter evals/results, legt dort vergleich.html an
```

Der Checker findet Muster, keine Denkfehler. Ein Lauf ohne Funde heißt nicht, dass der Code sicher ist.

## Ausnahmen

Eine Regel bewusst brechen geht mit Begründung, in derselben Zeile oder der darüber:

```ts
eval(code) // rulebook-ignore SEC-INPUT-08: eigenes Build-Skript, keine fremden Daten
```

Neue Regeln schreiben: [docs/regeln-schreiben.md](docs/regeln-schreiben.md)
