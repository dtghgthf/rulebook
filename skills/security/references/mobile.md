# iOS and Android

The server side of an app follows the other files. This one covers what happens on the device.

### SEC-MOBILE-01 · An app cannot keep a secret · MUST
Anyone can unpack an app and read its strings. No secret keys in code, `Info.plist`, `BuildConfig` or resources, not even obfuscated. Paid services are called through your server.
```swift
// Don't
let client = LLMClient(apiKey: "live_3f9a…")
// Do
let reply = try await backend.ask(question) // the server holds the key and the limits
```

### SEC-MOBILE-02 · Tokens go into the Keychain or behind the Keystore · MUST
`UserDefaults`, `@AppStorage`, `SharedPreferences` and plain DataStore are unencrypted files. On Android, `EncryptedSharedPreferences` is deprecated; encrypt with a Keystore key, for example DataStore with Tink.
```swift
// Don't
UserDefaults.standard.set(refreshToken, forKey: "token")
// Do
let item: [String: Any] = [
  kSecClass as String: kSecClassGenericPassword,
  kSecAttrAccount as String: "refreshToken",
  kSecValueData as String: Data(refreshToken.utf8),
  kSecAttrAccessible as String: kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly,
]
let status = SecItemAdd(item as CFDictionary, nil) // handle errSecDuplicateItem with SecItemUpdate
```
Without background access choose the stricter `kSecAttrAccessibleWhenUnlockedThisDeviceOnly`.

### SEC-MOBILE-03 · Keep sensitive files out of backups · SHOULD
Android: exclude them for cloud backup **and** device transfer, in `dataExtractionRules` (Android 12 and newer) and `fullBackupContent` (older). iOS: `isExcludedFromBackup` is only a request to the system, so real secrets belong in the Keychain with a `ThisDeviceOnly` class.
```xml
<!-- Don't: everything goes into the backup -->
<application android:allowBackup="true">
<!-- Do -->
<application android:dataExtractionRules="@xml/backup_new" android:fullBackupContent="@xml/backup_old">
```

### SEC-MOBILE-04 · Encrypted connections only · MUST
No blanket exceptions. If a local test server needs one, limit it to that host and to debug builds.
```xml
<!-- Don't -->
<key>NSAllowsArbitraryLoads</key><true/>
<application android:usesCleartextTraffic="true">
<!-- Do -->
<key>NSAllowsLocalNetworking</key><true/>
```

### SEC-MOBILE-05 · Deep links are foreign input · MUST
Any app and any website can open them. Parse strictly, never perform an action right away, ask first. Login callbacks use universal links or app links plus PKCE, because custom schemes can be claimed by other apps.
```swift
// Don't
.onOpenURL { url in deleteTrip(id: url.lastPathComponent) }
// Do
.onOpenURL { url in
  guard let link = DeepLink(strict: url) else { return }
  router.show(link) // shows the screen, the user decides
}
```

### SEC-MOBILE-06 · Android components are closed · MUST
Set `exported="false"` unless other apps really need the component. Use explicit intents inside your own app, and immutable pending intents.
```kotlin
// Don't
PendingIntent.getActivity(context, 0, Intent("OPEN"), PendingIntent.FLAG_MUTABLE)
// Do
PendingIntent.getActivity(context, 0, Intent(context, TripActivity::class.java), PendingIntent.FLAG_IMMUTABLE)
```

### SEC-MOBILE-07 · Ask for the smallest permission, at the right moment · MUST
Photo picker instead of the whole library, location "while using" instead of "always", approximate where that is enough. Ask when the feature is used, explain why, and keep the app usable after a no.
```swift
// Don't
manager.requestAlwaysAuthorization() // at launch
// Do
manager.requestWhenInUseAuthorization() // after tapping "Near me"
```

### SEC-MOBILE-08 · Web views show only your content · MUST
Load a fixed list of hosts and open everything else in the browser. A bridge to native code offers few, harmless functions and checks the sender. Debugging stays off in release builds.
```kotlin
// Don't
webView.addJavascriptInterface(Everything(), "native"); webView.loadUrl(intent.dataString!!)
// Do
webView.settings.allowFileAccess = false
if (Uri.parse(url).let { it.scheme == "https" && it.host == "app.example.com" }) webView.loadUrl(url) else openInBrowser(url)
```

### SEC-MOBILE-09 · Proof of app origin is a signal, not a lock · SHOULD
App Attest (Apple) and Play Integrity (Google) make it harder to imitate your app. Your server checks the proof; the app never judges itself. Bind it to the request so it cannot be replayed (App Attest: one-time challenge from your server, Play Integrity: `requestHash`). Some devices cannot take part, so a missing proof means a small quota, not a locked door and never the full one. Combine it with limits and login, and measure without blocking first.
```ts
// Don't
if (req.headers.get('x-app') === 'ios') return unlimited(req)
// Do
const trusted = await verifyAttestation(req) // on the server, false if missing or replayed
const quota = trusted ? 200 : 20
```

### SEC-MOBILE-10 · Release builds stay quiet · MUST
No tokens, positions or personal data in logs, crash reports or notifications on the lock screen.
```swift
// Don't
print("session", session)
// Do
logger.error("sync failed: \(code, privacy: .public) user: \(userID, privacy: .private(mask: .hash))")
```
