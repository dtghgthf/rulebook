# Project, tests, Google Play

### AND-PRJ-01 · Newest stable, one place · MUST
All versions in `gradle/libs.versions.toml`. Look them up when starting a project, never from memory. Compose through its BOM (2026.12.00 contains Material 3 1.5.0). No alpha versions without a reason. `compileSdk` may be newer than `targetSdk`; Google Play demands target 36 now and 37 from August 2027.
```toml
# Don't
material3 = "1.3.1"  # remembered
# Do
compose-bom = { module = "androidx.compose:compose-bom", version.ref = "compose" }
compose-material3 = { module = "androidx.compose.material3:material3" }
```

### AND-PRJ-02 · As few layers as the app needs · SHOULD
Data and interface are separated, the interface never talks to database or server directly. Calculations live in a plain Kotlin module that knows no Android and is tested without a device. Hilt, further modules and use case classes come when they solve an existing problem; for a handful of screens, passing by constructor is enough.
```text
Don't: Hilt, twelve modules and one use case per button for five screens
Do: `core` (pure Kotlin) and `app`, one object that hands out the repositories
```

### AND-PRJ-03 · R8 from the first release · MUST
```kotlin
// Don't
release { isMinifyEnabled = false }
// Do, from Android Gradle plugin 9.3
release { optimization { enable = true } }
```
The older pair `isMinifyEnabled` and `isShrinkResources` remains valid. Start the release build once after every new package: reflection and JSON break only there. No `-keep class com.example.** { *; }`.

### AND-PRJ-04 · Test where errors arise · MUST
Calculations and view models as fast tests without a device, with small stand-ins instead of mocking frameworks. The one or two most important paths as interface tests. Views as pictures from `@Preview` in light, dark, large text and unfolded (Compose Preview Screenshot Testing).
```kotlin
// Don't
every { repo.trip } returns flowOf(trip); verify { repo.trip }
// Do
val model = TripModel(FakeTrips(trip)); assertEquals(3, model.state.first { it is Ready }.stops)
```

### AND-PRJ-05 · Taking over an iOS app · MUST
Same content, terms, colours and the one own element. New for Android: navigation, components, sheets, icons (Material Symbols), haptics, text styles. Share test data between both apps, so that the calculations give the same results. Go through the parts Apple supplied for free (map search, live activity, sync) and name a replacement, or say openly that there is none.
```text
Don't: rebuild glass bars, large iOS titles, chevrons in every row and the switch from iOS
Do: compare both apps next to each other: one idea, two native screens
```

### AND-PRJ-06 · Google Play early in the plan · SHOULD
Before the first upload: signing key backed up, data safety form in agreement with the code and the packages used, privacy page, deletion of the account inside the app if there are accounts, pictures for phone and foldable. Look up the current rules for test groups and developer verification, they change often.
```text
Don't: think about it when the app is finished
Do: an upload to internal testing as soon as the app starts, then step by step
```
