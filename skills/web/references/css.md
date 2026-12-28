# CSS and HTML

### WEB-CSS-01 · Use what every browser has · MUST
State 28 December 2026, from the data behind Baseline. "Widely" means in all large browsers for two and a half years.

| Widely available, just use it | New in all browsers: only where the page works without it | Not everywhere |
|---|---|---|
| container queries, `:has()`, nesting, subgrid | anchor positioning (Dec 2026) | `appearance: base-select` (no Firefox) |
| `<dialog>`, `inert` | view transitions, also between pages (Dec 2026) | `text-wrap: pretty` (no Firefox) |
| `light-dark()`, `color-mix()` | scroll-driven animations (Oct 2026) | speculation rules (no Firefox) |
| `text-wrap: balance` | popover, `closedby`, `command` and `commandfor` | `interpolate-size` (Chrome only) |
| `:user-valid`, `:user-invalid` | `field-sizing`, `@scope`, style queries | `if()` (no Firefox) |
| `svh`, `lvh`, `dvh` | `@starting-style`, `<details name>`, `content-visibility` | CSS masonry (Safari only) |
| AVIF, `loading="lazy"` | `Temporal` (Dec 2026), `URLPattern`, Navigation API | `scheduler.yield` (no Safari) |

Older than half a year? Check the feature on MDN before relying on this table. An iPhone gets a new Safari only with a new iOS.
```css
/* Don't */ .tip { position-anchor: --button; top: anchor(bottom) } /* without it the tip covers the button */
/* Do */ .tip { inset: auto 1rem 1rem } @supports (position-anchor: --a) { .tip { position-anchor: --button; inset: auto; top: anchor(bottom) } }
```

### WEB-CSS-02 · Replace scripts and packages · SHOULD
Modal: `<dialog>` with `showModal()`, brings focus, Escape and the backdrop. Menu and tooltip: `popover`. Accordion: `<details name>`. Growing text field: `field-sizing: content`. Component that adapts to its space: container query.
```html
<!-- Don't --> <Modal isOpen={open} onOverlayClick={close} trapFocus lockScroll>
<!-- Do --> <button commandfor="filter" command="show-modal">Filter</button> <dialog id="filter" closedby="any">…</dialog>
```

### WEB-CSS-03 · Dark mode with one set of colours · SHOULD
Define colours once with `light-dark()` and set `color-scheme`, so that fields, scrollbars and the page before the first paint match. `theme-color` for both modes.
```css
/* Don't */ .card { background: #fff } @media (prefers-color-scheme: dark) { .card { background: #202324 } } /* in 40 places */
/* Do */ :root { color-scheme: light dark; --sheet: light-dark(#fff, #202324) } .card { background: var(--sheet) }
```

### WEB-CSS-04 · Heights on phones · MUST
`100vh` is too tall on phones while the address bar is visible. Use `100svh` for something that has to fit, `100dvh` for app frames. Edge to edge needs `viewport-fit=cover` and `env(safe-area-inset-*)`.
```css
/* Don't */ .app { height: 100vh }
/* Do */ .app { min-height: 100dvh; padding-bottom: env(safe-area-inset-bottom) }
```

### WEB-CSS-05 · Content may be long · MUST
Grid and flex children do not shrink below their content unless told to. Long German words, addresses and names have to wrap.
```css
/* Don't */ .row { display: grid; grid-template-columns: 1fr auto }
/* Do */ .row { display: grid; grid-template-columns: minmax(0, 1fr) auto } .row p { overflow-wrap: anywhere; hyphens: auto }
```

### WEB-CSS-06 · Animate what costs nothing · SHOULD
`transform` and `opacity` run without a new layout. Name the property, never `transition: all`. Everything stops or gets shorter with `prefers-reduced-motion`.
```css
/* Don't */ .sheet { transition: all .3s; height: 0 }
/* Do */ .sheet { transition: transform .25s var(--ease); transform: translateY(100%) }
```

### WEB-CSS-07 · Dates, numbers and lists through Intl · MUST
No hand-made formats. Always pass the locale, and the time zone where the place matters.
```ts
// Don't
`${d.getDate()}.${d.getMonth() + 1}.` + price.toFixed(2) + ' €'
// Do
new Intl.DateTimeFormat('de-DE', { dateStyle: 'medium', timeZone: 'Europe/Berlin' }).format(d)
```
