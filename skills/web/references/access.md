# Accessibility

In February 2026 95.9 percent of the million largest home pages had detectable errors, more than the year before. Six kinds make up 96 percent of them: weak contrast (84 percent of pages), images without a text, fields without a label, empty links, empty buttons, missing language. Start there.

### WEB-ACCESS-01 · Everything has a name · MUST
Fields have a visible `<label>`, a placeholder is none. Buttons with only an icon have `aria-label`. Images have a text that says what matters, or `alt=""`. The page has `lang`.
```html
<!-- Don't --> <html><input placeholder="E-Mail"><button><svg/></button>
<!-- Do --> <html lang="de"><label>E-Mail <input type="email" autocomplete="email"></label> <button aria-label="Menü öffnen"><svg aria-hidden="true"/></button>
```

### WEB-ACCESS-02 · Works with the keyboard · MUST
Every action, in a sensible order, with a visible ring. Never remove `outline` without a replacement in `:focus-visible`. After closing a dialog the focus is back at the button, after deleting on the next sensible element.
```css
/* Don't */ :focus { outline: none }
/* Do */ :focus-visible { outline: 2px solid var(--mark); outline-offset: 2px }
```

### WEB-ACCESS-03 · Focus is not hidden · MUST
New in WCAG 2.2: fixed headers, cookie notices and bottom bars must not cover the focused element.
```css
/* Don't */ header { position: sticky; top: 0 } /* and nothing else */
/* Do */ html { scroll-padding-block: 5rem 6rem }
```

### WEB-ACCESS-04 · Big enough to hit · MUST
At least 24 by 24 CSS pixels or that much distance, for touch better 44. Text and checkbox are one target.
```css
/* Don't */ .close { width: 16px; height: 16px }
/* Do */ .close { min-width: 44px; min-height: 44px }
```

### WEB-ACCESS-05 · Dragging needs a second way · MUST
Whatever is done by dragging or swiping also works with a tap: buttons for up and down, a slider that can be tapped, "Löschen" in a menu.
```text
Don't: stops can only be sorted by dragging
Do: dragging, plus "Nach oben" and "Nach unten" in the menu of each stop
```

### WEB-ACCESS-06 · Forms that help · MUST
`type`, `inputmode` and `autocomplete` fitting the field. Errors at the field, connected with `aria-describedby`, focus on the first one. Never lock the submit button without saying why. Do not ask for the same thing twice. Allow pasting, also for passwords and codes.
```tsx
// Don't
<input type="text" onPaste={(e) => e.preventDefault()} />
// Do
<input inputMode="numeric" autoComplete="one-time-code" aria-describedby="code-error" aria-invalid={!!error} />
```

### WEB-ACCESS-07 · Zoom stays possible · MUST
Never `user-scalable=no` or `maximum-scale=1`. Fields with at least 16 px text, otherwise iPhones zoom in by themselves. At 200 percent text size nothing is cut off.
```html
<!-- Don't --> <meta name="viewport" content="width=device-width, maximum-scale=1, user-scalable=no">
<!-- Do --> <meta name="viewport" content="width=device-width, initial-scale=1">
```

### WEB-ACCESS-08 · Say what changes · SHOULD
Saved, 12 results, connection lost: short messages in a `role="status"` that is in the page from the start. `role="alert"` only for what must interrupt. After changing the page in an app, set the title and move the focus to the heading.
```tsx
// Don't
{saved && <div className="toast">Gespeichert</div>}
// Do
<p role="status">{saved ? 'Gespeichert' : ''}</p>
```

### WEB-ACCESS-09 · No ARIA is better than wrong ARIA · SHOULD
Use an element that already is what you need. `role`, `aria-expanded` and the like only together with the behaviour they promise.
```html
<!-- Don't --> <div role="button" tabindex="0" onclick="…">Speichern</div>
<!-- Do --> <button type="button">Speichern</button>
```

### WEB-ACCESS-10 · Test in three steps · MUST
An automatic check (axe or Lighthouse) finds only part of it. Then go through the main path with the keyboard alone, then once with VoiceOver or TalkBack. Say which of these you could not do.
```text
Don't: "axe reports no errors, so the page is accessible"
Do: "axe without findings, keyboard path tested, screen reader still to be tested by you"
```
