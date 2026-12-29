# Compose: state and speed

### AND-UI-01 · One state per screen, downwards · MUST
The view model offers one `StateFlow` with everything the screen shows, and functions for what the user does. Results such as "saved" are part of the state, not a separate event stream. The view model knows no `Context`, no `Activity`, no resources. Small reusable parts get values and functions, never the view model.
```kotlin
// Don't
class TripModel(app: Application) : AndroidViewModel(app) { val events = Channel<ShowToast>() }
// Do
class TripModel(repo: Trips) : ViewModel() {
    val state = repo.trip.map(::TripState).stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), TripState.Loading)
    fun save() { … }
}
```

### AND-UI-02 · Collect with the lifecycle · MUST
```kotlin
// Don't: continues in the background
val state by model.state.collectAsState()
// Do
val state by model.state.collectAsStateWithLifecycle()
```

### AND-UI-03 · Keep what the user did · MUST
`remember` is lost on rotation, `rememberSaveable` is not. Scroll states come from `rememberLazyListState()`; `remember { LazyListState() }` loses the position. Larger data belongs in the view model with `SavedStateHandle`, or in the database. Never set `configChanges` or a fixed orientation to avoid the problem.
```kotlin
// Don't
var filter by remember { mutableStateOf(Filter.All) }
// Do
var filter by rememberSaveable { mutableStateOf(Filter.All) }
```

### AND-UI-04 · Read fast values late · MUST
Scroll position, drag and running animations are read in the layout or drawing step, in the lambda form of the modifier. Otherwise the whole part is rebuilt for every frame.
```kotlin
// Don't
Box(Modifier.offset(y = shift.value.dp).alpha(fade.value))
// Do
Box(Modifier.offset { IntOffset(0, shift.value.roundToInt()) }.graphicsLayer { alpha = fade.value })
```

### AND-UI-05 · Lazy lists need key and type · MUST
A simple, unique `key` (number or text) and a `contentType`. For up to about ten rows take a normal `Column`. No `indexOf`, no flow collection and no loading per row.
```kotlin
// Don't
LazyColumn { items(stops) { StopRow(it, stops.indexOf(it)) } }
// Do
LazyColumn { itemsIndexed(stops, key = { _, s -> s.id }, contentType = { _, _ -> "stop" }) { i, s -> StopRow(s, i) } }
```

### AND-UI-06 · No annotations against slowness · SHOULD
Current Compose skips unchanged parts by itself. `@Immutable` on classes that contain lists, or `ImmutableList` everywhere, often makes it slower. For a simple yes or no from a fast value use `computedStateOf` (from Compose 1.13), below that `derivedStateOf`.
```kotlin
// Don't
@Immutable data class Trip(val stops: ImmutableList<Stop>)
// Do
val moved by remember { computedStateOf { list.firstVisibleItemIndex > 0 } }
```

### AND-UI-07 · The right effect · MUST
Nothing with consequences directly in the function body. Starting a coroutine: `LaunchedEffect` with the values it depends on. Something that must be ended: `DisposableEffect`. Only passing on a value: `SideEffect`. What a tap triggers belongs in the callback, not in an effect that watches a flag.
```kotlin
// Don't
LaunchedEffect(Unit) { load(tripId) } // stays at the first trip
// Do
LaunchedEffect(tripId) { load(tripId) }
```

### AND-UI-08 · Every part takes a modifier · SHOULD
First optional parameter, applied once to the outermost element. Outer spacing is set by the one who uses it.
```kotlin
// Don't
@Composable fun StopRow(stop: Stop) { Row(Modifier.padding(16.dp)) { … } }
// Do
@Composable fun StopRow(stop: Stop, modifier: Modifier = Modifier) { Row(modifier) { … } }
```

### AND-UI-09 · Judge speed in the release build · MUST
Debug builds are always slow. Measure with R8 on a real, rather weak phone. For the start and the first scrolling create a baseline profile once the paths through the app are settled.
```text
Don't: rebuild a list because it stutters in the debug build on the emulator
Do: release build, trace, name the slow part, then change it
```
