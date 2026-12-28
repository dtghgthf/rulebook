# PWA, storage, new versions

### WEB-PWA-01 · A tab from yesterday meets today's files · MUST
After a deployment the old chunks can be gone, and an open tab fails at the next `import()`. Vite reports this as `vite:preloadError`. Reload once, not in a loop, and not while something unsaved is on the screen.
```ts
// Don't: no handler, the click does nothing
// Do
addEventListener('vite:preloadError', (event) => {
  if (sessionStorage.getItem('reloaded') === BUILD_ID) return
  sessionStorage.setItem('reloaded', BUILD_ID); event.preventDefault(); location.reload()
})
```

### WEB-PWA-02 · Updates are offered, not forced · MUST
A new service worker waits until all tabs are closed. Do not use `skipWaiting()` without thought: the old page then runs with new files. Show a small notice, and take over when the user agrees. Keep `sw.js` at the same address forever.
```text
Don't: skipWaiting() and clients.claim() in every service worker by habit
Do: "Neue Version verfügbar. Neu laden" → message to the worker → skipWaiting → one reload
```

### WEB-PWA-03 · Browser storage is not a safe · MUST
Safari deletes what scripts have stored (IndexedDB, localStorage, service worker) after seven days of use without a visit to the page. Apps on the home screen count their own days. Entries that matter are on a server or can be exported; ask for `navigator.storage.persist()`.
```text
Don't: a diary that lives only in IndexedDB
Do: local copy for speed and offline, server as the truth, export as a file
```

### WEB-PWA-04 · Read storage with suspicion · MUST
Access can throw, the content can be old or damaged. Version in the key, check when reading, only store what is needed, no tokens.
```ts
// Don't
const settings = JSON.parse(localStorage.getItem('settings')!)
// Do
function readSettings() { try { return Settings.parse(JSON.parse(localStorage.getItem('settings:v2') ?? 'null')) } catch { return DEFAULTS } }
```

### WEB-PWA-05 · Changes made offline · MUST
Each change goes into a queue with an ID of its own, so that sending it twice does no harm. Show what has not been sent yet. Decide how a conflict is solved before there is one: last change wins per field, or ask. `navigator.onLine` only says that there is a network, not that the server can be reached.
```ts
// Don't
if (navigator.onLine) await save(visit)
// Do
await queue.add({ id: crypto.randomUUID(), kind: 'visit.save', visit }); void sendQueue()
```

### WEB-PWA-06 · Know what iPhones need · MUST
Push only works in an app on the home screen, since iOS 16.4, and permission may only be asked for after a tap. There is no install prompt, so explain the way through the share menu, and only to people who have come back.
```text
Don't: ask for notifications on the first page view
Do: after the first saved trip: "Soll ich dich erinnern?" and then the browser's question
```

### WEB-PWA-07 · Test it without a network · MUST
With the built version, in flight mode, after a reload, and once with a very slow network. The service worker does not run like this in the dev server.
```text
Don't: tested with "npm run dev"
Do: npm run build && npm run preview, load once, network off, reload, open a deep link
```
