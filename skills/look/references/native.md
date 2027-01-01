# Beautiful and native

Binding for iOS, iPadOS, macOS and Android unless the user decides otherwise for a project. What a platform's guidelines prescribe there is never slop: system glass on Apple, springs and large coloured containers on Android. Apple and Android versions of one app share content, wording, colour and the one own element. They do not share their controls.

### LOOK-NAT-01 · Freedom has a place · MUST
Bars, lists, sheets, menus, switches, back gesture, text sizes, dark mode: from the system. Own design: the content area, large figures, map, charts, pictures, the icon, empty states, the great moment. Moonlitt and Tide Guide won Apple's design award in 2026 with exactly this mix: system glass for the controls, own charts and colours in the content.
```text
Don't: a self-drawn tab bar with a floating circle, but plain grey rows as content
Do: the system's tab bar, and above it a view that nobody else has
```

### LOOK-NAT-02 · Test against the neighbours · MUST
Put the screenshot next to two apps of the system (iOS: Weather, Fitness, Journal; Android: Clock, Weather, Photos). It should look as if it belonged on this device, and still be recognisable. If it could be a website, or the app of the other platform, go back.
```text
Don't: the same screenshot for both stores
Do: two screens, one idea: the route as a line, on iOS below glass, on Android in a filled container
```

### LOOK-NAT-03 · Translate the law, not the look · MUST
An own idea (LOOK-IDEA-07) survives on a platform when the law moves into the content and everything around it is the system's. Write down for each part which means the platform has for it, before the first view. Two platforms, one law, two translations.

| Part of the idea | Apple | Android |
|---|---|---|
| Drawing that carries the state | `Canvas`, or `Shape` when parts are tapped or animated | `Canvas`, `drawWithCache` for fixed paths |
| Row with the state in it | `List` row, drawing as leading image | segmented `ListItem`, drawing as leading content |
| Form, settings | `Form` in a sheet or view | list items, text fields and switches of Material |
| Colour of the project | content and one main action | all roles of an own scheme |
| Typeface | headlines at most, text in the system font | own face in the type scale is fine |
| Symbols | SF Symbols, own drawings only in the content | Material Symbols, own drawings only in the content |
| Movement of the law | spring on the value, interruptible | `motionScheme`, spatial for position and shape |

```text
Don't: rebuild the web version pixel by pixel, with its own tab bar, switch and buttons
Do: system list, system sheet, system switch, and in every row the plant that droops
```

### LOOK-NAT-04 · A drawing is a view with a duty · MUST
What is drawn in a canvas has no parts for VoiceOver or TalkBack and no taps. So the drawing gets one sentence with its state, or is hidden when the text beside it says the same. It takes its colours from light and dark, grows with the text size where it belongs to a row, and stands still with reduced motion, in its final state.
```swift
// Don't
Canvas { context, size in draw(plant, in: context, size) }
// Do
Canvas { context, size in draw(plant, in: context, size) }.accessibilityLabel("Einblatt, lässt die Blätter hängen")
```
```kotlin
// Do
Canvas(Modifier.size(60.dp, 78.dp).semantics { contentDescription = "Einblatt, lässt die Blätter hängen" }) { drawPlant(plant) }
```

### LOOK-NAT-05 · See it on the device · MUST
Native code that nobody has looked at is a draft. Build, start, take pictures: main view, a form, settings, each in light and dark, once with the largest text. Look at them next to a system app, fix, look again. Where that is impossible (no Mac, no emulator), say so clearly and do not call the view finished.
```text
Don't: "The screen is done", written without a build
Do: "Built and looked at on iPhone in light, dark and the largest text. The row wrapped at the largest text, fixed."
```

## Apple

### LOOK-IOS-01 · Glass belongs to the controls · MUST
Liquid Glass carries navigation and controls and lies above the content. Standard components bring it along. Not in the content area, not on cards, not several layers on top of each other. Use the clear variant only above pictures or video, over bright ones with a dark layer of 35 percent.
```swift
// Don't
StopCard().glassEffect()
// Do
.toolbar { ToolbarItem(placement: .confirmationAction) { Button("Fertig", action: save).buttonStyle(.glassProminent) } }
```

### LOOK-IOS-02 · Brand colour in the content · MUST
Do not colour all controls. One button may be tinted, the main action. Strong colour belongs in the content area: it scrolls below the glass and gives the bars life by itself. Text and grounds use the system colours or have versions for light, dark and increased contrast.
```swift
// Don't
.toolbar { … }.tint(.brand) // every symbol in the brand colour
// Do
ScrollView { ArrivalHeader().background(.brand) } // the bars pick the colour up
```

### LOOK-IOS-03 · Type with the system's range · SHOULD
Text styles instead of fixed sizes. Variety without a foreign font: weights from Regular to Bold, `.rounded`, `.serif` (New York), width. An own font for headings only, with Dynamic Type. Default text 17 pt, nothing below 11 pt.
```swift
// Don't
Text("42").font(.system(size: 72))
// Do
@ScaledMetric(relativeTo: .largeTitle) var size = 72
Text("42").font(.system(size: size, weight: .semibold, design: .rounded)).monospacedDigit()
```

### LOOK-IOS-05 · The icon is the law in one picture · SHOULD
One filled shape that shows the idea, on a plain ground in the colour of the project, recognisable at the size of a notification. The same elements in default, dark, clear and tinted, only calmer. Fine lines and sharp points disappear when small. How to build it: IOS-UI-14.
```text
Don't: a thin outlined leaf, three drops and the letter F
Do: one drooping leaf over the edge of a pot, two layers, rose ground by day, deep green in the dark version
```

### LOOK-IOS-04 · Corners follow the device · SHOULD
Shapes near the edge of the screen, a sheet or a card take their radius from the container, not from a fixed number.
```swift
// Don't
.background(.fill, in: .rect(cornerRadius: 12))
// Do
.background(.fill, in: ConcentricRectangle()) // the parent sets .containerShape(.rect(cornerRadius: 28))
```

## Android

### LOOK-AND-01 · Expressive as the starting point · MUST
Material 3 Expressive, not the quiet Material of 2021: `MaterialExpressiveTheme` with `MotionScheme.expressive()`, stable since Compose Material 3 1.5.0. In Google's studies people of all ages preferred it, 18- to 24-year-olds by up to 87 percent, and found the main action up to four times faster. These are the maker's own figures.
```kotlin
// Don't
MaterialTheme { App() } // default purple, no decision made
// Do
MaterialExpressiveTheme(colorScheme = scheme, motionScheme = MotionScheme.expressive(), typography = type) { App() }
```

### LOOK-AND-02 · Five means, used unevenly · MUST
Shape, colour, size, containers and movement direct attention. Combine two or three of them on the most important element and leave the rest calm. A different shape among equal ones stands out; if everything is a flower, nothing does. Use the contrast between primary, secondary, tertiary and the surface levels.
```text
Don't: every button in a different shape and colour
Do: "Losfahren" large, filled and round, next to it two tonal buttons in the normal shape
```

### LOOK-AND-03 · Bold type for the answer · SHOULD
The emphasised styles and the display sizes are meant for headings, figures and actions. A clear leap between them and the body text gives the view an editorial character.
```kotlin
// Don't
Text("42 min", style = MaterialTheme.typography.bodyLarge)
// Do
Text("42 min", style = MaterialTheme.typography.displayLargeEmphasized)
```

### LOOK-AND-04 · Expression never costs clarity · MUST
In the same studies, results got worse as soon as habits were broken: a playlist without its list, mail actions without labels. Keep labels, lists and known places. A considerable minority prefers calmer versions, so stay restrained where something is serious, such as money or health.
```text
Don't: replace the list of stops by a cloud of shapes
Do: the list stays, the chosen stop grows and changes its shape
```

### LOOK-AND-05 · Own colours or the wallpaper's, decided once · MUST
Dynamic colour takes the scheme from the wallpaper (Android 12 and later) and replaces the palette of the project. If the colours carry the idea, use an own scheme with all roles, light and dark. If they do not, take dynamic colour with the own scheme as fallback. Drawings keep their own colours in both cases and are checked against light, dark and two very different wallpapers.
```kotlin
// Don't
val scheme = dynamicLightColorScheme(context) // rose and green of the project are gone
// Do
val scheme = if (isSystemInDarkTheme()) SillDark else SillLight // all roles set, drawings use the same values
```
