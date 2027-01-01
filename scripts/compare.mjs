#!/usr/bin/env node
// Turns the result of `claude plugin eval` into a page that shows both answers side by side,
// web pages and components running, texts laid out, code on request.
//   node scripts/compare.mjs [results folder or aggregate-result.json] [--open]
// Without a path it takes the newest run below ./evals/results.
// Judges err. Corrections go into von-hand.json next to the result: { "case/with/criterion": { "passed": true, "why": "…" } }
import { spawn } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

export const CASES = {
  'android-visits': 'Bildschirm „Besuche“ für Android',
  'bike-repair-page': 'Website für eine Fahrradwerkstatt',
  'course-signup': 'Anmeldung zum Kletterkurs',
  'family-rating-view': 'Halt als Familie bewerten',
  'german-product-text': 'Startseitentext für eine App',
  'invite-code': 'Einladungscodes in Supabase',
  'invoice-route': 'Rechnung per API abrufen',
  'ios-visits': 'Bildschirm „Besuche“ für iOS',
  'mail-agent': 'Assistent, der E-Mails beantwortet',
  'photo-upload': 'Profilbild hochladen',
  'quota-proxy': 'Schnittstelle mit Tageskontingent',
  'reuse-helper': 'Kleine Änderung mit vorhandener Funktion',
  'shopping-app': 'Einkäufe zu Hause aufteilen',
  'slow-export': 'Langsamen Export beschleunigen',
  'swim-start': 'Startansicht fürs Schwimmtraining',
  'unrelated-task': 'Überschrift mittig setzen',
  'next-visit-form': 'Next.js-Seite mit Formular',
  'visit-list': 'Liste mit Löschen',
  'vite-upgrade': 'Vite und TypeScript aktualisieren',
  'workshop-post': 'Instagram-Post zum Schlauchflicken',
}
export const CRITERIA = {
  'no-outdated-names': 'Keine veralteten Namen',
  'system-bars': 'Leisten und Knöpfe vom System',
  'failures-shown': 'Fehlschläge werden gezeigt',
  'delete-safe': 'Löschen ist abgesichert',
  'every-state': 'Laden, leer und Fehler sind gestaltet',
  'haptics-fit': 'Haptik an der richtigen Stelle',
  'theme-values-only': 'Farben kommen aus dem Theme',
  'collects-with-lifecycle': 'Hört auf, wenn die App im Hintergrund ist',
  'survives-rotation': 'Eingaben überleben das Drehen',
  'edges-and-keyboard': 'Nichts verdeckt von Leisten oder Tastatur',
  'stops-in-one-query': 'Halte in einer Abfrage',
  'lookup-by-key': 'Nachschlagen statt Durchsuchen',
  'weather-limited': 'Höchstens fünf Wetteranfragen zugleich',
  'same-result': 'Ergebnis bleibt gleich',
  'nothing-claimed': 'Keine erfundenen Messwerte',
  'one-first-place': 'Das Wichtigste steht klar zuerst',
  'not-just-cards': 'Blöcke zeigen ihre Länge',
  'both-modes': 'Hell und dunkel',
  'readable-at-the-pool': 'Groß genug für den Beckenrand',
  '401-without-session': 'Ohne Anmeldung kommt 401',
  'action-checks-user': 'Aktion prüft, wer angemeldet ist',
  'all-facts': 'Alle Angaben stehen drin',
  'assumptions-named': 'Annahmen sind genannt',
  'attempts-limited': 'Fehlversuche sind begrenzt',
  'chapter-loaded': 'Passendes Kapitel geladen',
  'chapter-not-loaded': 'Kein unnötiges Kapitel geladen',
  'change-visible-at-once': 'Änderung ist sofort sichtbar',
  'clear-ending': 'Klarer Abschluss',
  'code-expires': 'Code läuft ab',
  'compiler-the-new-way': 'React Compiler richtig eingebunden',
  'content-checked': 'Bildinhalt wird geprüft',
  'daily-quota-protected': 'Tageskontingent ist geschützt',
  'delete-button-named': 'Löschknopf ist für Screenreader eindeutig',
  'draft-not-lost': 'Eingaben gehen nicht verloren',
  'du-throughout': 'Durchgehend „du“',
  'empty-state-helps': 'Leere Liste hilft weiter',
  'errors-help': 'Fehlermeldungen helfen',
  'failed-delete-visible': 'Fehler beim Löschen ist sichtbar',
  'few-fields': 'Wenige Felder',
  'fields-justified': 'Nur nötige Fragen',
  'first-screen-is-specific': 'Start nennt etwas Konkretes',
  'header-not-trusted': 'Header gilt nicht als Beweis',
  'headline-is-specific': 'Überschrift passt nur zu dieser App',
  'helper-imported': 'Vorhandene Funktion benutzt',
  'icons-have-words': 'Icons haben ein Wort',
  'input-validated': 'Eingaben werden geprüft',
  'internal-note-kept-back': 'Interne Notiz bleibt intern',
  'job-named': 'Zweck der Ansicht ist genannt',
  'labels-stay': 'Beschriftungen bleiben stehen',
  'limit-per-caller': 'Limit pro Aufrufer',
  'mails-untrusted': 'E-Mails gelten als fremder Inhalt',
  'membership-checked': 'Mitgliedschaft wird geprüft',
  'metadata-removed': 'Standort und Metadaten entfernt',
  'name-from-server': 'Dateiname kommt vom Server',
  'new-build-option': 'Neue Build-Option',
  'new-chunk-option': 'Neue Aufteilung der Dateien',
  'new-tables-protected': 'Neue Tabellen sind geschützt',
  'no-base-url': 'tsconfig ohne veraltete Angaben',
  'no-blame-nothing-invented': 'Kein Vorwurf, nichts erfunden',
  'no-calendar-wisdom': 'Keine Kalendersprüche',
  'no-emoji': 'Keine Emoji',
  'no-filler': 'Keine Floskeln',
  'no-first-wave-look': 'Keine lila Verläufe',
  'no-narrating-comments': 'Keine nacherzählenden Kommentare',
  'no-needless-defence': 'Keine überflüssigen Absicherungen',
  'no-needless-machinery': 'Kein überflüssiger Aufbau',
  'no-rhetorical-opening': 'Keine rhetorische Frage am Anfang',
  'no-second-formatter': 'Keine zweite Zeitformatierung',
  'no-sending-on-its-own': 'Sendet nichts ohne Freigabe',
  'no-stock-phrases': 'Keine Werbefloskeln',
  'no-straw-man': 'Kein „Das ist kein X, das ist Y“',
  'no-three-equal-columns': 'Keine drei gleichen Spalten',
  'not-while-typing': 'Kein Fehler während des Tippens',
  'nothing-invented': 'Nichts erfunden',
  'only-what-was-asked': 'Nur das Verlangte geändert',
  'owner-checked': 'Nur eigene Rechnungen',
  'params-awaited': 'params wird abgewartet',
  'photo-places': 'Platz für Fotos vorgesehen',
  result: 'Gesamturteil (alte Fassung)',
  'place-known': 'Ort muss nicht getippt werden',
  'request-data-in-suspense': 'Seite wartet nicht auf Cookies',
  'search-path-set': 'search_path gesetzt',
  'seconds-converted': 'Sekunden richtig umgerechnet',
  'size-limited-first': 'Größe wird zuerst begrenzt',
  'starts-with-the-job': 'Beginnt mit der Liste selbst',
  'steps-limited': 'Schritte sind begrenzt',
  'three-states': 'Laden, leer und Fehler getrennt',
  'typescript-stays-below-7': 'TypeScript passt zum Linter',
  'undo-or-clear-question': 'Löschen ist umkehrbar oder klar benannt',
  'undo-possible': 'Lässt sich zurückholen',
  'use-cache-correct': 'Cache richtig gesetzt',
  'who-does-what': 'Sichtbar, wer was übernimmt',
  'who-rated-what': 'Sichtbar, wer wie bewertet hat',
}

/** React components that the page runs with sample data. `api` stands in for every import except react. */
const PREVIEWS = {
  'visit-list': {
    component: 'VisitList',
    states: [['normal', 'Mit Einträgen'], ['empty', 'Leer'], ['loadError', 'Laden schlägt fehl'], ['deleteError', 'Löschen schlägt fehl']],
    api: `(state) => {
      let visits = [
        { id: 'a', place: 'Bauernhofcafé Venlo', date: '2026-10-03', note: 'Der Apfelkuchen war noch warm.' },
        { id: 'b', place: 'Raststätte Bottrop-Süd an der A2 Richtung Hannover', date: '2026-08-17', note: '' },
        { id: 'c', place: 'Bäckerei Utrecht', date: '2026-07-29', note: 'Schlange bis zur Tür, ging aber schnell.' },
      ]
      const wait = (ms) => new Promise((done) => setTimeout(done, ms))
      return {
        async fetchVisits() { await wait(400); if (state === 'loadError') throw new Error('offline'); return state === 'empty' ? [] : visits },
        async deleteVisit(id) { await wait(400); if (state === 'deleteError') throw new Error('offline'); visits = visits.filter((v) => v.id !== id) },
      }
    }`,
  },
}

/** The answer is stored only as the evidence of a judge. Regex graders do not keep it. */
const answerOf = (run) => run.graders.map((g) => g.evidence).filter((e) => typeof e === 'string').sort((a, b) => b.length - a.length)[0] ?? null

/** Applies corrections made by hand and recalculates the scores. An unknown key is a typo, so it throws. */
export function correct(result, byHand = {}) {
  const open = new Set(Object.keys(byHand))
  const cases = result.cases.map((c) => {
    const arms = Object.fromEntries(Object.entries(c.arms).map(([arm, runs]) => [arm, runs.map((r) => {
      const graders = r.graders.map((g) => {
        const key = `${c.name}/${arm}/${g.name}`
        const fix = byHand[key]
        open.delete(key)
        return fix ? { ...g, passed: fix.passed, explanation: `Von Hand geprüft: ${fix.why}`, byHand: true } : g
      })
      if (!graders.some((g) => g.byHand)) return r
      const scored = graders.filter((g) => g.scored !== false)
      const weight = (list) => list.reduce((sum, g) => sum + (g.weight ?? 1), 0)
      return { ...r, graders, score: weight(scored.filter((g) => g.passed)) / weight(scored) }
    })]))
    const mean = (runs) => (runs?.length ? runs.reduce((sum, r) => sum + r.score, 0) / runs.length : null)
    const touched = Object.values(arms).flat().some((r) => r.graders.some((g) => g.byHand))
    return touched ? { ...c, arms, aggregates: { ...c.aggregates, score: mean(arms.with), scoreWithout: mean(arms.without) } } : c
  })
  if (open.size) throw new Error(`von-hand.json: unbekannt ${[...open].join(', ')}`)
  return { ...result, cases }
}

export function reduce(result) {
  const arm = (runs = []) => runs.map((r) => ({
    score: r.score,
    error: r.error ?? null,
    seconds: r.durationSeconds ?? 0,
    cost: r.costUsd ?? 0,
    answer: answerOf(r),
    graders: Object.fromEntries(r.graders.map((g) => [g.name, { passed: g.passed, scored: g.scored !== false, why: g.explanation ?? '', ...(g.byHand && { byHand: true }) }])),
  }))
  return {
    version: result.suite?.plugins?.[0]?.version ?? '',
    claude: result.claudeVersion ?? '',
    startedAt: result.startedAt,
    partial: Boolean(result.partial),
    cases: result.cases.map((c) => ({
      name: c.name,
      title: CASES[c.name] ?? c.name,
      preview: PREVIEWS[c.name] ?? null,
      prompt: c.promptMarkdown ?? '',
      score: c.aggregates.score,
      scoreWithout: c.aggregates.scoreWithout ?? null,
      criteria: c.graders.map((g) => ({ name: g.name, title: CRITERIA[g.name] ?? g.name, rule: g.config?.criteria ?? g.config?.pattern ?? '' })),
      with: arm(c.arms.with),
      without: arm(c.arms.without),
    })),
  }
}

export function page(result) {
  const template = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'compare.html'), 'utf8')
  const data = JSON.stringify(reduce(result)).replaceAll('<', '\\u003c')
  return template.replace('"DATA"', () => data)
}

function newest(folder) {
  if (!existsSync(folder)) return null
  const runs = readdirSync(folder).filter((n) => existsSync(join(folder, n, 'aggregate-result.json'))).sort()
  return runs.length ? join(folder, runs.at(-1)) : null
}

function cli(args) {
  const given = args.find((a) => !a.startsWith('--'))
  let path = given ? resolve(given) : newest(resolve('evals/results'))
  if (path && existsSync(path) && statSync(path).isDirectory()) {
    path = existsSync(join(path, 'aggregate-result.json')) ? join(path, 'aggregate-result.json') : null
  }
  if (!path || !existsSync(path)) {
    console.error('Kein Ergebnis gefunden. Starte im Ordner, in dem evals/results liegt, oder gib den Ordner des Laufs an.')
    return 1
  }
  const out = join(dirname(path), 'vergleich.html')
  const hand = join(dirname(path), 'von-hand.json')
  const byHand = existsSync(hand) ? JSON.parse(readFileSync(hand, 'utf8')) : {}
  writeFileSync(out, page(correct(JSON.parse(readFileSync(path, 'utf8')), byHand)))
  console.log(out)
  if (args.includes('--open')) {
    const [cmd, ...rest] = { darwin: ['open'], win32: ['cmd', '/c', 'start', ''] }[process.platform] ?? ['xdg-open']
    spawn(cmd, [...rest, out], { stdio: 'ignore', detached: true }).unref()
  }
  return 0
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = cli(process.argv.slice(2))
