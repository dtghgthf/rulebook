# Detail and movement

Single details go unnoticed, their sum does not. This is the round that turns good into finished. Do it after composition and colour are right, not instead.

### LOOK-DET-01 · Nested corners share a centre · MUST
Outer radius = inner radius + distance. With a distance larger than the outer radius the inner corner may be chosen freely.
```css
/* Don't */ .card { border-radius: 16px; padding: 8px } .card img { border-radius: 16px }
/* Do */ .card { border-radius: 20px; padding: 8px } .card img { border-radius: 12px }
```

### LOOK-DET-02 · Trust the eye, not the number · SHOULD
Round and pointed shapes look smaller and off-centre. Move the play triangle a little to the right, give a button with an icon slightly less padding on the icon's side, align text by its letters and not by its box.
```css
/* Don't */ .button-with-icon { padding-inline: 24px }
/* Do */ .button-with-icon { padding-inline: 20px 24px }
```

### LOOK-DET-03 · Every state is drawn · MUST
Pressed, focused, selected, loading, disabled, error. A press answers at once and visibly. Loading keeps the shape of what is coming. A control with only one state feels like a picture of a control.
```css
/* Don't */ button:hover { opacity: .8 }
/* Do */ button { transition: scale 120ms, background-color 120ms } button:active { scale: .97 } button:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px }
```

### LOOK-DET-04 · Edges that hold in every light · SHOULD
Pictures get a fine inner line of 10 percent black or white, so that light photos do not run into the ground. Separate levels by lightness first. If something floats, use a soft shadow of several layers in the colour of the ground.
```css
/* Don't */ .photo { box-shadow: 0 10px 40px rgb(0 0 0 / .3) }
/* Do */ .photo { outline: 1px solid rgb(0 0 0 / .1); outline-offset: -1px }
```

### LOOK-MOVE-01 · Movement shows where things come from · SHOULD
The tapped element grows into the next view, a sheet returns to where it came from, a figure counts to its new value. Springs for position and size, simple fades for colour. A person can interrupt it at any time. Actions that happen often have next to no movement.
```swift
// Don't
withAnimation(.easeInOut(duration: 0.8)) { open = true }
// Do
Text(minutes, format: .number).contentTransition(.numericText()).animation(.snappy, value: minutes)
```

### LOOK-MOVE-02 · The great moment has rhythm · SHOULD
In the one or two moments from LOOK-05 things may appear one after another: about 80 to 100 ms apart, small distances, together under a second, only the first time. Leaving is shorter and quieter than arriving. With reduced motion everything is there at once.
```text
Don't: every list on every page fades in row by row
Do: once, after the first finished trip, the stops light up along the route
```

### LOOK-MOVE-03 · The hand feels it too · MUST
Haptics are part of the design of every phone app. System controls bring theirs along; add your own only for the moments below, together with the picture and equally strong. Use a signal only for its documented meaning, always the same one for the same event. Not on ordinary taps, not in long lists, nothing that lasts. The app must work without it.

| Moment | iOS | Android (Compose) |
|---|---|---|
| Saved, finished | `.success` | `Confirm` |
| Refused, failed | `.error` | `Reject` |
| Value moves on by one step | `.selection` | `SegmentTick` |
| Pulled far enough, let go now | `.impact(weight: .light)` | `GestureThresholdActivate` |
| Something locks into place | `.impact(flexibility: .rigid)` | `SegmentTick` |

```swift
// Don't
Button("Weiter") { UIImpactFeedbackGenerator(style: .heavy).impactOccurred(); next() }
// Do
.sensoryFeedback(.success, trigger: saved)
```
```kotlin
// Do
haptics.performHapticFeedback(HapticFeedbackType.Confirm) // val haptics = LocalHapticFeedback.current
```
