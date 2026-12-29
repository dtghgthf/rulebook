# Material 3 Expressive

Names checked against the AndroidX source for Compose Material 3 1.5.0 (stable since 18 November 2026).

### AND-MAT-01 · One theme, set completely · MUST
`MaterialExpressiveTheme` with own colours, shapes, type and the expressive movement. A colour scheme that sets only `primary` leaves violet and pink in containers, chips and switches: fill all roles, or generate the scheme from one colour. Decide on purpose whether the colours of the wallpaper (`dynamicLightColorScheme`) apply. If a colour has a fixed meaning in the app, they do not.
```kotlin
// Don't
MaterialTheme(colorScheme = lightColorScheme(primary = Petrol)) { App() }
// Do
MaterialExpressiveTheme(if (dark) DarkScheme else LightScheme, MotionScheme.expressive(), AppShapes, AppType) { App() }
```

### AND-MAT-02 · What is stable, what is not · MUST
Stable since 1.5.0, no `@OptIn` needed: button groups, split button, toggle buttons, FAB menu, floating toolbars, `ShortNavigationBar`, `WideNavigationRail`, flexible app bars, wavy progress, segmented lists. Still an experiment: `LoadingIndicator`, `MaterialShapes`, `AppBarWithSearch`. Use those only with the user's knowledge and in one place, so that a change costs one edit.
```kotlin
// Don't
@OptIn(ExperimentalMaterial3ExpressiveApi::class) // on every screen, out of habit
// Do
LinearWavyProgressIndicator(progress = { done })
```

### AND-MAT-03 · Old names out · MUST
| Outdated | Now |
|---|---|
| `Slider(value, onValueChange)` | `Slider(state = SliderState(…), onValueChange = …)` |
| `ListItem(headlineContent = …)` | `ListItem(content = …)`, also with `onClick`, `selected`, `checked` |
| `LocalMotionScheme` | `MaterialTheme.motionScheme` |
| `TextField(value, onValueChange)` | works, but is deprecated from 1.6: `rememberTextFieldState()` in new code |
```kotlin
// Don't
OutlinedTextField(value = name, onValueChange = { name = it })
// Do
val name = rememberTextFieldState()
OutlinedTextField(state = name, label = { Text("Name") })
```

### AND-MAT-04 · Buttons differ in size and react in shape · MUST
Five heights from extra small to extra large. The main action may be large, the others stay small. Height, padding, icon and text size belong together, take them from `ButtonDefaults`. With `shapes` the corners change under the finger; the older `shape` stays rigid.
```kotlin
// Don't
Button(onClick = go, shape = CircleShape, modifier = Modifier.height(96.dp)) { Text("Losfahren") }
// Do
val size = ButtonDefaults.LargeContainerHeight
Button(go, shapes = ButtonDefaults.shapesFor(size), modifier = Modifier.heightIn(size), contentPadding = ButtonDefaults.contentPaddingFor(size)) {
    Text("Losfahren", style = ButtonDefaults.textStyleFor(size))
}
```

### AND-MAT-05 · Lists as connected groups · SHOULD
Expressive lists are groups of filled rows with a small gap, large corners outside and small ones inside. That replaces both dividers and single cards with shadows.
```kotlin
// Don't
places.forEach { Card(elevation = CardDefaults.cardElevation(4.dp)) { Row(it) } }
// Do
Column(verticalArrangement = Arrangement.spacedBy(ListItemDefaults.SegmentedGap)) {
    places.forEachIndexed { i, p ->
        SegmentedListItem(onClick = { open(p) }, shapes = ListItemDefaults.segmentedShapes(i, places.size), content = { Text(p.name) })
    }
}
```

### AND-MAT-06 · Springs by purpose · MUST
Position, size and corners take a spatial spring, which may overshoot. Colour and transparency take an effects spring, which never does. Small parts fast, normal case default, full screen slow. No `tween` with own milliseconds.
```kotlin
// Don't
animateDpAsState(size, tween(300)); animateColorAsState(tone, spring(dampingRatio = 0.4f))
// Do
animateDpAsState(size, MaterialTheme.motionScheme.fastSpatialSpec())
animateColorAsState(tone, MaterialTheme.motionScheme.fastEffectsSpec())
```

### AND-MAT-07 · Colour pairs belong together · MUST
Text on `primaryContainer` is `onPrimaryContainer`, and so on. Depth comes from the surface levels (`surfaceContainerLow` to `Highest`), not from shadows. Do not make text paler with `alpha`, take `onSurfaceVariant`.
```kotlin
// Don't
Surface(color = colorScheme.primaryContainer) { Text(name, color = colorScheme.primary.copy(alpha = .6f)) }
// Do
Surface(color = colorScheme.primaryContainer) { Text(name) } // Surface sets the matching text colour
```

### AND-MAT-08 · Navigation by width · MUST
Three to five main places: bar at the bottom on the phone, rail on wide windows. `NavigationSuiteScaffold` chooses. Actions do not belong in the navigation bar. With one or two places there is no bar at all.
```kotlin
// Don't
NavigationBar { … } // the same on a tablet, 1,200 dp wide
// Do
NavigationSuiteScaffold(navigationItems = { places.forEach { PlaceItem(it) } }) { Content() }
```

### AND-MAT-09 · Rows that do not crush · MUST
In a `Row` with flexible text and something fixed, the text gets `weight(1f)` and the fixed part `maxLines = 1`. `SpaceBetween` is no substitute. Without it, long German words push the price or button together letter by letter.
```kotlin
// Don't
Row(horizontalArrangement = Arrangement.SpaceBetween) { Text(place.name); Text("3 min") }
// Do
Row { Text(place.name, Modifier.weight(1f)); Text("3 min", maxLines = 1, softWrap = false) }
```
