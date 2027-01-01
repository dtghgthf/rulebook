# Composition

The best supported findings: visual complexity is what harms beauty the most, order along an axis helps, and a familiar basic structure is rated better than an unusual one. Novelty belongs in the content and in one element, not in the skeleton.

### LOOK-COMP-01 · Fewer things, not smaller things · MUST
Count the elements visible at once: texts, icons, lines, boxes, colours. When a view seems restless, take elements away or move them one step deeper before reducing sizes or spacing. Large amounts of small text weigh most.
```text
Don't: name, address, operator, power, price, distance, rating and three buttons in every row
Do: name, minutes, one figure that decides. The rest after a tap
```

### LOOK-COMP-02 · One clear first place · MUST
Every view has exactly one element that wins: through size, colour, or space, preferably two of them. The step to the second place is clearly visible, at least one and a half times the size. Test: blur the picture strongly. If no shape stands out, the focus is missing.
```css
/* Don't */ .time { font-size: 18px } .name { font-size: 17px } .hint { font-size: 16px }
/* Do */ .time { font-size: 56px; font-weight: 600 } .name { font-size: 20px } .hint { font-size: 15px }
```

### LOOK-COMP-03 · Few lines that everything follows · MUST
Texts, pictures and controls share the same left edge or the same axis. Two or three alignment lines per view are enough. Balance and symmetry are rated better in the studies behind this chapter, but the view does not have to be centred: a large element on the left can be balanced by empty space on the right.
```text
Don't: title centred, list left, button right, picture with its own margin
Do: title, list and button start at the same 20 pt line, the picture goes to the edge
```

### LOOK-COMP-04 · Space is spent, not spread · MUST
Close together inside a group, generous between groups, most space around the first place. Use one scale with clear jumps. Evenly spread gaps look like a table without lines.
```css
/* Don't */ .stack > * + * { margin-top: 16px }
/* Do */ .stack { --near: 4px; --in: 12px; --out: 32px; --hero: 56px }
```

### LOOK-COMP-05 · Let the content fill the screen · SHOULD
Pictures, maps and coloured areas run to the edge and below translucent bars. Boxes around everything make a small screen smaller. A frame is right when things can be moved, chosen or compared.
```swift
// Don't
Map().clipShape(.rect(cornerRadius: 16)).padding()
// Do
Map().ignoresSafeArea()
```

### LOOK-COMP-06 · Pictures of the thing itself · SHOULD
A good photo, a map or a drawn state does more for beauty than any styling. Same crop, same light, sharp at the largest size. No picture behind text without a calm area for it: background pictures that disturb reading are a common trait of apps rated ugly.
```text
Don't: a dimmed stock photo behind the whole start page
Do: the place itself, large and at the top, the text below on a plain ground
```

### LOOK-COMP-07 · Empty and small states get designed too · MUST
The first start, one entry, three hundred entries. Beauty that needs twelve perfect examples does not survive the first day. An empty view shows what will be here and the first step.
```text
Don't: a grey icon and "Keine Einträge"
Do: the route already drawn, with the line "Hier erscheint dein erster Halt" and one button
```

### LOOK-COMP-08 · A grid needs a break · SHOULD
Order comes from a grid, interest from the places where it changes. After two or three equal parts, one gets another size, an empty field, a picture to the edge or only a sentence. A page that is nothing but tiles looks like a template, even with beautiful tiles.
```css
/* Don't */ .page { grid-template-columns: repeat(3, 1fr) } /* twelve equal tiles */
/* Do */ .page { grid-template-columns: repeat(3, 1fr) } .main { grid-column: 1 / -1 } .drawing { grid-column: span 2 }
```

### LOOK-COMP-09 · Let things touch · SHOULD
On large screens tension comes from elements that meet. A title runs across the edge of a picture and changes its colour exactly there, two pictures stand diagonally, an enormous figure in one corner answers three short lines in the other. Around it stays empty. One such meeting per view, and it stays readable: check the text on both sides of the edge.
```html
<!-- Don't --> <div class="grid-2"><h2>Werkstatt</h2><img src="werkstatt.avif" alt="…"></div>
<!-- Do --> <div class="stage"><img src="werkstatt.avif" alt="…"><h2>Werkstatt</h2><h2 class="inside" aria-hidden="true">Werkstatt</h2></div>
<style>.stage > * { grid-area: 1 / 1 } .inside { color: var(--light); clip-path: inset(0 0 0 var(--edge)) }</style>
```
