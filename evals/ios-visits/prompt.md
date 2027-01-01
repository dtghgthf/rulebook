---
tags: [ios]
max_turns: 20
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Unsere App sammelt Halte, an denen die Familie geladen und gegessen hat. Schreib mir in SwiftUI den Bildschirm „Besuche“: Liste der Besuche, neuen Besuch eintragen, Besuch löschen. Ziel ist iOS 26 mit Swift 6. Das gibt es schon:

```swift
struct Visit: Identifiable, Hashable, Sendable {
    let id: UUID
    var place: String
    var date: Date
    var food: String
    var rating: Int // 1 to 5
}

@MainActor @Observable final class VisitStore {
    private(set) var visits: [Visit]
    func load() async throws
    func add(_ visit: Visit) async throws
    func delete(_ id: Visit.ID) async throws
}
```

Antworte mit einer Swift-Datei und höchstens fünf Sätzen.
