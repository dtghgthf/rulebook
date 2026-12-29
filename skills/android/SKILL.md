---
name: android
description: Rules for native Android apps with Kotlin, Jetpack Compose and Material 3 Expressive, state December 2026 (Compose Material 3 1.5.0, Android 17, Navigation 3). Current component and API names checked against the AndroidX source, theme, buttons, lists, movement, haptics, state, performance, edges, large screens, back gesture, permissions, notifications, build, tests, Google Play, porting from iOS. Use before writing, changing or reviewing any Android code or Gradle file, and before designing an Android screen. Not for Android widgets in the Claude app.
---

# Android

Native means: Kotlin, Compose, Material 3 Expressive, one activity. No web view wrapper and no look carried over from iOS, unless the user decides so for this project. Names from memory are often from the experimental phase or from Material 2: this chapter lists what is valid now.

## Open the matching file

| The task | Open |
|---|---|
| Theme, components, buttons, lists, shape, movement | [material.md](references/material.md) |
| State, view models, effects, slow lists | [compose.md](references/compose.md) |
| Bars, keyboard, back, foldables, permissions, background, notifications | [system.md](references/system.md) |
| New project, versions, R8, tests, Google Play, taking over an iOS app | [project.md](references/project.md) |

Every visible change also needs `rulebook:look` (native.md and detail.md with the haptics table). Tokens, backups, deep links: `rulebook:security`, mobile.md.

Google publishes its own skills for Android with step-by-step guides: edge-to-edge, navigation-3, adaptive, compose performance, R8, testing, ios-to-android. If they are installed (`android-skills`), use the matching one for the steps and this chapter for the decisions. If not, suggest it once: `/plugin marketplace add android/skills`, then `/plugin install android-skills@android-skills`.

## Always

- **AND-01** **Read the versions first.** `gradle/libs.versions.toml` decides which APIs exist. Material 3 below 1.5.0 has the expressive parts only as experiments.
- **AND-02** **Material before own.** Look for the component in Material 3 first, then change it through its parameters (`colors`, `shapes`, `contentPadding`). An own component needs a reason and all states: pressed, focused, disabled, TalkBack.
- **AND-03** **Theme values only.** Colours, type, shapes and movement come from `MaterialTheme`. No hex colour, `sp` size or duration in a screen.
- **AND-04** **Survive.** Every screen keeps input, scroll position and selection when the phone rotates, folds, or Android ends the app in the background.
- **AND-05** **Touch and voice.** Targets at least 48 dp, icons with a description or `null` when they only decorate, everything usable at 200 percent text size.
- **AND-06** **Look at it on Android.** Emulator or `@Preview`, light and dark, small phone, unfolded, large text. With Google's `android` tool: `android screen capture -o bild.png`, then look at the picture.
- **AND-07** **Beautiful and felt.** The view follows what m3.material.io shows, has one great moment, and gives haptic signals at the moments named in `rulebook:look`, detail.md. Both belong to the first version, not to a later polish.

## Done means

Build and lint without warnings, tests green, release build with R8 started once, back gesture and rotation tried on the changed screen, picture in light and dark looked at. What was not tried on a device is said openly.
