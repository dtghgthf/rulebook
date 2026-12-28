# Speed

### WEB-SPEED-01 · Three numbers · MUST
Good, for three out of four visits, separately for phone and computer:

| Number | Good | Poor | Usual cause |
|---|---|---|---|
| LCP, largest content visible | up to 2.5 s | over 4 s | slow server, image found late, blocking CSS or fonts |
| INP, response to a tap | up to 200 ms | over 500 ms | too much JavaScript at once |
| CLS, jumping layout | up to 0.1 | over 0.25 | images without size, late banners, fonts |

Lighthouse is a single test under laboratory conditions and cannot measure INP. Real visits count: `web-vitals` or the analytics of the host.
```text
Don't: "Lighthouse shows 98, so it is fast"
Do: name the slow number, its cause, and the value before and after the change
```

### WEB-SPEED-02 · The main image loads first · MUST
It is in the HTML, not loaded by script or as a CSS background, without `loading="lazy"` and with high priority. Everything below the first screen is lazy. Combining both on one image does not work: the delay stays.
```html
<!-- Don't --> <img src="hero.jpg" loading="lazy" fetchpriority="high">
<!-- Do --> <img src="hero.avif" width="1200" height="800" fetchpriority="high" alt="…">
```

### WEB-SPEED-03 · Images in the right size · MUST
AVIF or WebP, `width` and `height` always, `srcset` with `sizes` for pictures that change their width. No photo of 4000 px in a card of 300 px.
```html
<!-- Don't --> <img src="IMG_2041.jpeg">
<!-- Do --> <img src="hof-640.avif" srcset="hof-640.avif 640w, hof-1280.avif 1280w" sizes="(max-width: 40rem) 100vw, 40rem" width="640" height="427" loading="lazy" alt="…">
```

### WEB-SPEED-04 · Load big things when they are needed · MUST
Map, editor, charts, PDF: `import()` at the moment they are used, or when the pointer approaches. Look at what is in the bundle before adding something. No import from a collective file (`index.ts` that passes on everything).
```ts
// Don't
import { Chart } from '@/components' // brings along all the others
// Do
const Chart = lazy(() => import('@/components/chart/Chart'))
```

### WEB-SPEED-05 · Fonts · SHOULD
Hosted with the project, one variable file, only the characters needed, `font-display: swap` with a fallback of similar width. Preload only the one that is visible at once.
```css
/* Don't */ @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900');
/* Do */ @font-face { font-family: Atkinson; src: url('/atkinson.woff2') format('woff2'); font-weight: 200 800; font-display: swap }
```

### WEB-SPEED-06 · Do not block the tap · SHOULD
Show the reaction first, then do the work. Break up long work, move heavy calculations to a worker, mark updates that may wait with `startTransition`.
```tsx
// Don't
onChange={(e) => { setText(e.target.value); setResults(searchTenThousand(e.target.value)) }}
// Do
const wanted = useDeferredValue(text) // the field stays quick, <Results query={wanted} /> follows
```

### WEB-SPEED-07 · Long lists · SHOULD
From some hundred rows on, `content-visibility: auto` with a `contain-intrinsic-size`, from some thousand on a virtual list. Better still: show less.
```css
/* Don't: 5,000 cards in the document */
/* Do */ .card { content-visibility: auto; contain-intrinsic-size: auto 8rem }
```

### WEB-SPEED-08 · Cache headers on purpose · MUST
Files with a hash in the name: one year and `immutable`. HTML and the service worker: always ask again. API answers: decide per route, personal ones `private` or `no-store`.
```text
Don't: Cache-Control: max-age=31536000 on index.html or sw.js
Do: /assets/* "public, max-age=31536000, immutable", / and /sw.js "no-cache"
```
