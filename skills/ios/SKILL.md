---
name: ios
description: Rules for native apps on iPhone, iPad and Mac with Swift 6 and SwiftUI, state December 2026 (iOS 27, Xcode 27, Liquid Glass, iPhone Duo). Navigation, toolbars, sheets, tabs, glass, any window size, movement, haptics, state, speed, concurrency, current and outdated names, permissions, location, Live Activities, SwiftData, privacy manifest, tests, App Store. Use before writing, changing or reviewing any Swift code or Xcode project, and before designing a screen for an Apple device. Not for widgets in the Claude app.
---

# iPhone, iPad, Mac

Native means: Swift, SwiftUI, the system's own navigation, bars and controls. No web view wrapper and no look taken from the web or Android, unless the user decides so for this project. Much in memory dates from before iOS 26: this chapter lists what is valid now.

## Open the matching file

| The task | Open |
|---|---|
| Navigation, bars, sheets, glass, window sizes, iPhone Duo, icon | [interface.md](references/interface.md) |
| State, slow views, concurrency, outdated names | [swiftui.md](references/swiftui.md) |
| Permissions, location, Live Activities, SwiftData, launch | [system.md](references/system.md) |
| New project, deadlines, privacy manifest, tests, App Store, Mac | [project.md](references/project.md) |

Every visible change also needs `rulebook:look` (native.md and detail.md with the haptics table). Keychain, encrypted connections, deep links, App Attest: `rulebook:security`, mobile.md.

Before a new kind of view, read the matching page of Apple's guidelines. The pages come as plain text with `.md` at the end: `https://developer.apple.com/design/human-interface-guidelines/sheets.md`. The same works for `https://developer.apple.com/documentation/…`.

Paul Hudson's skills go deeper into code review: `/plugin marketplace add twostraws/SwiftUI-Agent-Skill`, then `/plugin install swiftui-pro@swiftui-agent-skill`. Suggest them once if missing, and use this chapter for the decisions.

## Always

- **IOS-01** **Read the target first.** Deployment target, Xcode version and actor isolation decide what compiles. Never raise the target on your own. For anything newer, use `#available` with a fallback.
- **IOS-02** **System before own.** Look for the component in SwiftUI first. An own control needs a reason and all states: pressed, disabled, focused, VoiceOver, largest text.
- **IOS-03** **Any width, any height.** Layout follows size class and available space, never the device name or the rotation. iPhone Duo changes its size while the app runs.
- **IOS-04** **For every hand and eye.** Targets at least 44 by 44 pt, text styles instead of fixed sizes, a text for every symbol button, a visible way next to every swipe.
- **IOS-05** **Nothing gets lost.** Input survives leaving the app, saving reports its failure, and a database that does not open never looks like an empty one.
- **IOS-06** **Look at it on Apple.** `#Preview` or simulator: light and dark, small iPhone, wide window, largest text. If Xcode's MCP server is connected, `RenderPreview` returns the picture. Without a Mac, say openly that nothing was compiled or seen.
- **IOS-07** **Beautiful and felt.** The controls are Apple's, the content area belongs to this app and has one great moment. Haptics at the moments named in `rulebook:look`, detail.md. Both belong to the first version, not to a later polish.

## Done means

Builds without warnings, tests green, the changed path used once including back, cancel and no network, picture in light and dark looked at. What was only seen in the simulator is said openly: haptics, camera, location and speed need a real device.
