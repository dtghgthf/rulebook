# The system

### AND-SYS-01 · Content to the edge, controls inside · MUST
`enableEdgeToEdge()` before `setContent`. `Scaffold` hands over the margins: give them to the list as `contentPadding`, so that rows slide below the bars, and report them as used. One method per screen, otherwise the space doubles.
```kotlin
// Don't
Scaffold { LazyColumn(Modifier.padding(it).systemBarsPadding()) { … } }
// Do
Scaffold { inner -> LazyColumn(Modifier.consumeWindowInsets(inner), contentPadding = inner) { … } }
```

### AND-SYS-02 · The keyboard covers nothing · MUST
`android:windowSoftInputMode="adjustResize"` in the manifest and the content fitted to the keyboard. Field and button stay visible together.
```kotlin
// Don't
Column(Modifier.verticalScroll(state).imePadding()) // wrong order
// Do
Column(Modifier.fitInside(WindowInsetsRulers.Ime.current).verticalScroll(state))
```

### AND-SYS-03 · Back belongs to the system · MUST
Navigation 3 with an own, saved list of destinations; it brings the preview while swiping back. Back goes exactly one level up and never asks "Really quit?". Closing an opened part goes through `NavigationBackHandler`, not `onBackPressed`. A back arrow at the top does not replace the gesture.
```kotlin
// Don't
override fun onBackPressed() { if (open) close() else super.onBackPressed() }
// Do
val stack = rememberNavBackStack(Start)
NavDisplay(stack, entryProvider = entryProvider { entry<Start> { … }; entry<StopKey> { StopScreen(it.id) } })
```

### AND-SYS-04 · Any window size · MUST
With target Android 17 the system ignores fixed orientation and sizes on screens from 600 dp. From April 2027 Google Play accepts new versions only if the app fills the window, keeps its state when folding and works in split screen; it also wants three pictures from a foldable. Decide by the width of the window, not by the device. List and detail stand side by side when there is room (Navigation 3 scenes).
```xml
<!-- Don't --> <activity android:screenOrientation="portrait" android:resizeableActivity="false" />
<!-- Do --> <activity android:name=".MainActivity" android:windowSoftInputMode="adjustResize" />
```

### AND-SYS-05 · Ask for permissions at the moment of use · MUST
After a tap that explains itself, the smallest one that is enough: approximate location, the photo picker instead of access to all pictures, a device picker instead of the local network. A refusal leads to a working alternative. Every permission in the manifest is really requested in the code, and the other way round.
```kotlin
// Don't
override fun onCreate(b: Bundle?) { request(ACCESS_FINE_LOCATION, POST_NOTIFICATIONS, READ_MEDIA_IMAGES) }
// Do
Button(onClick = { ask.launch(ACCESS_COARSE_LOCATION) }) { Text("Meinen Standort nehmen") }
```

### AND-SYS-06 · The right tool in the background · MUST
| Work | Tool |
|---|---|
| Can wait, must happen: upload, sync | WorkManager |
| Runs while the user expects it: route, recording | foreground service with the matching type and a visible notification |
| Only while the screen is open | coroutine in the view model |

Track location with a foreground service that starts while the app is visible. Then no background location permission is needed.
```text
Don't: an endless service, or WorkManager for the position during a drive
Do: foregroundServiceType="location", ended at the destination
```

### AND-SYS-07 · Live Updates for what is running now · SHOULD
From Android 16 a current notification can stand on the lock screen and in the status bar. Conditions: started by the user, running, with a clear end; `POST_PROMOTED_NOTIFICATIONS` in the manifest; a standard style such as `ProgressStyle`. Own layouts are not allowed. What the user swiped away does not come back.
```kotlin
// Don't
builder.setCustomContentView(remoteViews).setOngoing(true)
// Do
builder.setStyle(NotificationCompat.ProgressStyle().setProgress(km)).setOngoing(true).setRequestPromotedOngoing(true).setDeleteIntent(dismissed)
```

### AND-SYS-08 · Target Android 17 on purpose · MUST
Raising the target version switches on new behaviour. Check in particular: no access to the local network without `ACCESS_LOCAL_NETWORK`, login codes by SMS arrive three hours late unless read through the SMS Retriever, sound in the background needs a foreground service, large pictures in widgets crash the update. Independent of the target, Android 17 ends apps that use too much memory.
```text
Don't: targetSdk = 37, build is green, done
Do: go through the list of changes for apps targeting 17, name what applies, try it out
```
