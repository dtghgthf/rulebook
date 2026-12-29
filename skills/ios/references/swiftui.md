# SwiftUI and Swift

### IOS-SW-01 · State has one owner · MUST
`@Observable` classes for shared state, `@State private` where they are created, `@Bindable` or `@Environment` further down. Always `private`: from Xcode 27 on, the start value is only then created once. Set a start value either at the declaration or in `init`, never in both.
```swift
// Don't
@State var model = TripModel()
init(trip: Trip) { self.model = TripModel(trip) } // discarded, or does not compile
// Do
@State private var model: TripModel
init(trip: Trip) { self.model = TripModel(trip) }
```

### IOS-SW-02 · Parts are views, not properties · SHOULD
Split a long `body` into own `View` types that receive only what they show. SwiftUI can skip those; a computed `some View` is calculated again every time. Calculations and requests belong in the model, where a test reaches them.
```swift
// Don't
private var header: some View { … uses the whole model … }
// Do
struct ArrivalHeader: View { let time: Date; let stops: Int; var body: some View { … } }
```

### IOS-SW-03 · Identity stays · MUST
Lists need an ID that comes from the data and never changes. Not the index, not a new `UUID()` in `body`, not an editable name: rows would lose input and animate wrongly. Change values inside a modifier instead of building two branches, and no `View.if` helper.
```swift
// Don't
ForEach(stops.indices, id: \.self) { i in if stops[i].closed { Row(stops[i]).opacity(0.4) } else { Row(stops[i]) } }
// Do
ForEach(stops) { stop in Row(stop).opacity(stop.closed ? 0.4 : 1) }
```

### IOS-SW-04 · `body` only describes · MUST
Instruments marks a `body` above 0.5 ms orange and above 1 ms red. Filtering, sorting, decoding and image work happen once, in the model, when the data changes. `init` and `onAppear` do no heavy work either. Measure with the SwiftUI template in Instruments before rebuilding anything.
```swift
// Don't
List(stops.filter(filter.matches).sorted { $0.km < $1.km }) { Row($0) }
// Do
List(model.visibleStops) { Row($0) } // recalculated when the filter or the route changes
```

### IOS-SW-05 · Depend on little · SHOULD
A view is recalculated when anything it reads changes. Pass a row its element, not the whole store. Fast values such as scroll position, drag or location stay out of the environment, and the view reads only the result. Pure scroll effects go through `scrollTransition` or `visualEffect`, without state.
```swift
// Don't
Header().opacity(model.scrollY > 120 ? 0 : 1) // every pixel, whole view
// Do
.onScrollGeometryChange(for: Bool.self) { $0.contentOffset.y > 120 } action: { _, past in collapsed = past }
```

### IOS-SW-06 · Work belongs to the view's life · MUST
Load with `.task(id:)`: it ends with the view and restarts when the ID changes. An ended task is not an error, so never show it. Store and cancel a task you start yourself. Waiting is `Task.sleep(for:)`, several things at once are a task group, not `Task` in a loop.
```swift
// Don't
.onAppear { Task { do { stops = try await load() } catch { message = error.localizedDescription } } }
// Do
.task(id: route.id) {
    do { stops = try await load(route) } catch is CancellationError {} catch { failure = .init(error) }
}
```

### IOS-SW-07 · Main actor by default, heavy work marked · MUST
New Xcode projects run everything on the main actor, and an `async` function stays with its caller. `async` alone therefore does not move work away: decoding large files, shrinking images and calculating routes need `@concurrent`. Waiting for the network does not. No `DispatchQueue`, no `Task.detached` as a habit, no `@unchecked Sendable` to silence the compiler.
```swift
// Don't
func shrink(_ data: Data) async -> Data? { … } // still blocks scrolling
// Do
@concurrent nonisolated static func shrink(_ data: Data) async -> Data? { … }
```

### IOS-SW-08 · After `await` the world has changed · MUST
Between question and answer other calls run, even inside an actor. Do not act on a value read before `await`, and never `!` it afterwards. Late answers to an old question are thrown away. For the same request started twice, keep the running task and wait for it.
```swift
// Don't
if cache[url] == nil { cache[url] = try await download(url) }
return cache[url]!
// Do
if let hit = cache[url] { return hit }
let image = try await download(url)
cache[url] = image
return image
```

### IOS-SW-09 · Current names · MUST
Many old names produce no warning, so a clean build proves nothing. Replace them in the code you touch, not across the whole project.
```swift
// Don't
NavigationView { Text("Halte").foregroundColor(.gray).cornerRadius(8) }
// Do
NavigationStack { Text("Halte").foregroundStyle(.secondary).clipShape(.rect(cornerRadius: 8)) }
```

| Outdated | Now |
|---|---|
| `ObservableObject`, `@Published`, `@StateObject` | `@Observable`, `@State` |
| `.tabItem`, `NavigationLink(destination:)` | `Tab`, `navigationDestination(for:)` |
| `.accentColor()`, `.navigationBarTrailing` | `.tint()`, placement by meaning |
| `UIScreen.main`, `GeometryReader` for sizes | `containerRelativeFrame`, `onGeometryChange` |
| `.onChange(of:) { new in }`, `Text + Text` | two values or none, `Text("\(a)\(b)")` |
| `UIImpactFeedbackGenerator` | `.sensoryFeedback` |
| `String(format:)`, `DateFormatter` in views | `Text(value, format: …)` |
| `canOpenURL` | open it and handle the failure |
| `WKWebView` in a wrapper | `WebView` with `import WebKit`, iOS 26 |
| own drag code for sorting | `reorderable()`, iOS 27 |
| own cache or package for remote images | `AsyncImage` follows HTTP caching, iOS 27 |
| `@ViewBuilder` in new code | `@ContentBuilder`, Xcode 27 |

### IOS-SW-10 · Texts and figures through the system · SHOULD
Texts in a string catalogue, always with interpolation, never glued together. Numbers, distances, dates and lists through format styles, plurals through the catalogue. Search input with `localizedStandardContains`, so that „Köln“ is found with „koln“.
```swift
// Don't
Text("Noch " + String(format: "%.1f", km) + " km, " + "\(n) Halte")
// Do
Text("Noch \(Measurement(value: km, unit: UnitLength.kilometers), format: .measurement(width: .abbreviated)), \(n) Halte")
```
