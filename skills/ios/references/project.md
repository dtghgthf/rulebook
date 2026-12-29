# Project, tests, App Store

### IOS-PRJ-01 · Know the dates · MUST
Look them up at every release, they move. State December 2026:

| From | Demand |
|---|---|
| now | Xcode 26 with the iOS 26 SDK, minimum target iOS 13, at least one screenshot from the medium iPhone with Dynamic Island, one from the 13-inch iPad if the app runs there |
| April 2027 | iOS 27 SDK (Xcode 27), minimum target iOS 15; built with the 27.1 SDK or later, also screenshots from iPhone Duo |
| with the iOS 27 SDK | launch screen and scenes are mandatory, `UIDesignRequiresCompatibility` is ignored: Liquid Glass cannot be switched off |

Use Xcode 27.1 or newer: only then does an app fill both displays of iPhone Duo and get the vertical bars.
```text
Don't: UIDesignRequiresCompatibility = YES to postpone the glass
Do: build with the newest Xcode, go through every view once, remove own bar backgrounds
```

### IOS-PRJ-02 · Settings for a new project · SHOULD
Swift 6 language mode from day one, because Xcode's template still starts with 5. App target with main actor as default isolation and approachable concurrency. Calculations, data types and server access in a local package without any interface: it stays `nonisolated`, and its tests run without a simulator. No foreign packages without a reason.
```text
# Don't
SWIFT_VERSION = 5.0, everything in one target
# Do
SWIFT_VERSION = 6.0
SWIFT_DEFAULT_ACTOR_ISOLATION = MainActor
SWIFT_APPROACHABLE_CONCURRENCY = YES
```

### IOS-PRJ-03 · Privacy manifest · MUST
App Store Connect does not accept an app that uses certain interfaces without a stated reason. `UserDefaults` and the modification date of files are among them, so nearly every app is affected. `PrivacyInfo.xcprivacy` belongs in the app and in every extension that uses them. The details in App Store Connect and the page inside the app say the same as the code.
```xml
<!-- Don't -->
<!-- no file, although UserDefaults is used -->
<!-- Do -->
<key>NSPrivacyAccessedAPITypes</key><array><dict>
  <key>NSPrivacyAccessedAPIType</key><string>NSPrivacyAccessedAPICategoryUserDefaults</string>
  <key>NSPrivacyAccessedAPITypeReasons</key><array><string>CA92.1</string></array>
</dict></array>
```

### IOS-PRJ-04 · Swift Testing · MUST
New tests with `@Test` and `#expect`, one table of cases instead of ten copies. They run in random order and at the same time, so no shared state. Compare with `== false` instead of `!`: only then does the message show the value. XCTest remains for interface tests, and one of them runs `performAccessibilityAudit()` over the main views.
```swift
// Don't
func testClosed() { XCTAssertTrue(!hours.isOpen(at: monday)) }
// Do
@Test(arguments: [(monday, false), (friday, true)])
func open(at time: Date, expected: Bool) { #expect(hours.isOpen(at: time) == expected) }
```

### IOS-PRJ-05 · Pictures of every state · SHOULD
Each view gets `#Preview`s for: normal, empty, error, very long names, largest text, dark. With sample data from one file, without network. They are the cheapest way for you and the user to see looks, and they show hidden dependencies.
```swift
// Don't
#Preview { StopPage(stop: .sample) } // the only one
// Do
#Preview("Lange Namen, groß") { StopPage(stop: .longNames).environment(\.dynamicTypeSize, .accessibility3) }
#Preview("Leer, dunkel") { StopPage(stop: .withoutFood).preferredColorScheme(.dark) }
```

### IOS-PRJ-06 · What App Review sends back · MUST
Before the upload: no placeholder and no dead link, a demo access if there is a login, new features described concretely in the notes. Privacy page linked in the store and in the app. Accounts can be deleted in the app, and what works without an account works without login. Before personal data goes to a third party, also to an AI service, the app says so and asks. Digital content is sold through Apple. With a login by Google or similar, an equal one that spares data, such as Sign in with Apple. If people publish something: filter, report, block, contact.
```text
Don't: send photo and note to a language model and mention it in the privacy page
Do: before the first time: "Dein Foto geht zur Erkennung an Anthropic." with "Senden" and "Ohne Foto weiter"
```

### IOS-PRJ-07 · iPad and Mac are not large phones · SHOULD
Same functions, more of them visible at once: `NavigationSplitView` and `inspector`. On the Mac every button of the toolbar is also a command in the menu bar, with shortcuts for the frequent ones only. iPad shows a menu bar too. Pointer, keyboard and several windows work, so each window keeps its own selection. Do not offer a platform nobody tests.
```swift
// Don't
.frame(maxWidth: 390) // the phone in the middle of the Mac window
// Do
.commands { CommandMenu("Strecke") { Button("Neu suchen", action: search).keyboardShortcut("r") } }
```
