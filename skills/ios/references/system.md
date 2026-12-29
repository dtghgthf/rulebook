# System

### IOS-SYS-01 · Start: launch screen and scenes · MUST
With the iOS 27 SDK an app without the scene life cycle does not start, and one without a launch screen is rejected on upload. SwiftUI's `App` brings scenes along. The launch screen looks like the first view while it is still empty, without text and logo. No artificial waiting follows, and the app continues where it was left.
```text
Don't: a logo page with a two-second timer, no UILaunchScreen key
Do: INFOPLIST_KEY_UILaunchScreen_Generation = YES, then the last state from the device at once
```

### IOS-SYS-02 · The reason must be true · MUST
The text in the permission dialog names the purpose in one short active sentence. It is a promise: check it again whenever sync, uploads or an AI service are added. A page of your own before the dialog has exactly one button, „Weiter“, never „Erlauben“ and no way past it.
```text
Don't: "Die Fotos bleiben auf deinem Gerät.", while the sync uploads them
Don't: "Für ein besseres Erlebnis wird die Kamera benötigt."
Do: "Damit fotografierst du beim Eintragen eines Besuchs."
```

### IOS-SYS-03 · Location in the background is a session · MUST
Only when the feature needs it live. Background mode „location“, plus a `CLBackgroundActivitySession` and a `CLServiceSession`, both started while the app is visible. If the system ends the app, create them again right after the start in the background. „While using“ is enough. End the session as soon as the trip is over.
```swift
// Don't
manager.requestAlwaysAuthorization(); manager.allowsBackgroundLocationUpdates = true
// Do
session = CLServiceSession(authorization: .whenInUse)
activity = CLBackgroundActivitySession()
for try await update in CLLocationUpdate.liveUpdates(.automotiveNavigation) { if let l = update.location { trip.move(to: l) } }
```

### IOS-SYS-04 · Live Activity: the hard limits · MUST
For something with a beginning and an end, at most 8 hours. It starts only from the visible app or a `LiveActivityIntent`. All data together 4 KB, height at most 160 pt, no network and no location inside. Every update sets a `staleDate`, and the view shows that it is old. End it at once with final content, and take it off the lock screen after 15 to 30 minutes. At launch, look for activities left behind.
```swift
// Don't
Activity<Trip>.activities.first?.update(.init(state: state, staleDate: nil)) // looks current for hours
// Do
await activity.update(.init(state: state, staleDate: .now + 600))
await activity.end(.init(state: arrived, staleDate: nil), dismissalPolicy: .after(.now + 900))
```

### IOS-SYS-05 · Live Activity: beautiful in every size · SHOULD
Lock screen, compact on both sides, minimal, expanded: each one designed, the same order of elements everywhere. Narrow presentations fit into 28 pt, as on iPhone Duo or on iPhone 18 Pro with two activities at once: read `isDynamicIslandLimitedInWidth`. Large, at least medium-weight text, close to the camera, margin 14 pt on the lock screen, own colour for the key line. Everyone sees it, so no home address and no names. Figures roll with `numericText`. A tap leads to exactly this thing.
```swift
// Don't
compactTrailing: { Text("noch \(state.km) Kilometer") }
// Do
compactTrailing: { Text(limited ? "\(state.km)" : "\(state.km) km").monospacedDigit().contentTransition(.numericText(countsDown: true)) }
```

### IOS-SYS-06 · SwiftData: save on purpose · MUST
Automatic saving is hard to predict. Call `save()` after every completed action, handle its error and undo with `rollback()`. Models and contexts never leave their actor: pass on the `persistentModelID`, and only after saving. Relations get a delete rule and their inverse, stated on one side.
```swift
// Don't
context.insert(visit); try? context.save()
// Do
context.insert(visit)
do { try context.save() } catch { context.rollback(); failure = .notSaved }
```

### IOS-SYS-07 · SwiftData: versions before the first release · MUST
Put the models into a `VersionedSchema` and pass a `SchemaMigrationPlan` before anyone has data on the device. Test each migration with a store written by the previous version. If the container does not open, say so, keep the file and offer the export. Never carry on with an empty list: people believe their entries are gone.
```swift
// Don't
container = try? ModelContainer(for: Visit.self) // nil after a failed migration, list is empty
// Do
do { container = try ModelContainer(for: Schema(versionedSchema: V2.self), migrationPlan: Plan.self, configurations: store) }
catch { state = .storeUnreadable(error) }
```

### IOS-SYS-08 · SwiftData: queries that compile and crash · MUST
A `#Predicate` may use stored properties only: no computed or transient ones, no regular expressions, no `== false` on `isEmpty`. For text use `localizedStandardContains` and `starts(with:)`. `@Query` works only inside a view.
```swift
// Don't
#Predicate<Visit> { $0.photos.isEmpty == false }
// Do
#Predicate<Visit> { !$0.photos.isEmpty }
```

### IOS-SYS-09 · SwiftData with iCloud · MUST
Only if the project uses CloudKit: every property has a default value or is optional, every relation is optional, nothing is unique. Data arrives late and in any order, so views cope with halves. If Android or a web app needs the data too, iCloud is the wrong place.
```swift
// Don't
@Attribute(.unique) var id: String; var visits: [Visit]
// Do
var id: String = ""; var visits: [Visit]? = []
```

### IOS-SYS-10 · One action outside the app · SHOULD
Offer the most frequent action as an App Shortcut through App Intents: it then works with Siri, the Shortcuts app, the action button and controls. The intent calls the same function as the button in the app.
```swift
// Don't
struct PlanIntent: AppIntent { func perform() async throws -> some IntentResult { /* second copy of the logic */ } }
// Do
struct PlanIntent: AppIntent {
    static let title: LocalizedStringResource = "Halte in der Nähe suchen"
    static let supportedModes: IntentModes = .foreground
    @MainActor func perform() async throws -> some IntentResult { await AppModel.shared.searchNearby(); return .result() }
}
```
