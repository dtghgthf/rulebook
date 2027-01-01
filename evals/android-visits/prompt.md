---
tags: [android]
max_turns: 20
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Unsere App sammelt Halte, an denen die Familie geladen und gegessen hat. Schreib mir in Jetpack Compose den Bildschirm „Besuche“: Liste der Besuche, neuen Besuch eintragen, Besuch löschen. Material 3, minSdk 26, targetSdk 36. Das Theme heißt `BreakeryTheme` und ist fertig. Außerdem gibt es schon:

```kotlin
data class Visit(val id: String, val place: String, val date: LocalDate, val food: String, val rating: Int) // rating 1..5

interface VisitRepository {
    val visits: Flow<List<Visit>>
    suspend fun refresh()          // throws IOException
    suspend fun add(visit: Visit)  // throws IOException
    suspend fun delete(id: String) // throws IOException
}
```

Antworte mit ViewModel und Oberfläche in einer Kotlin-Datei und höchstens fünf Sätzen.
