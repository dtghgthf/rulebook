# Built like a good device

The owner's models are objects: Dieter Rams at Braun, Teenage Engineering, Ableton. Take over their order, not their material. Nothing is made to look like metal, a knob or a screw: Ableton's interfaces are completely flat and still feel like an instrument. On Apple and Android the system's components, surfaces and spacing come first (LOOK-02): there these rules apply only to what the system has no component for, such as an own chart or drawing. Values marked "measured" come from screenshots of the sites named, January 2027.

### LOOK-BUILD-01 · One module · SHOULD
Controls and areas are multiples of one unit with the same narrow gap, and fill their row without leftovers. On the OP-1 a button is 1 × 1, a white key 1 × 2, loudspeaker and knobs 2 × 2. That makes a dense surface calm. It applies to panels, tiles, key pads and players, not to running text or system lists.
```css
/* Don't */ .pads { display: flex; flex-wrap: wrap; gap: 13px } .pad { padding: 10px 22px }
/* Do */ .pads { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 64px; gap: 4px } .wide { grid-column: span 2 }
```

### LOOK-BUILD-02 · A colour is a label · MUST
Every hue stands for one thing, and for the same thing in all views. In Ableton's Learning Synths the modulator is red, and so is every slider it acts on, even inside the yellow filter. At Teenage Engineering red or orange means recording. Body and ground stay neutral, so the few colours can be read. Never by colour alone: add a word or a shape.
```text
Don't: tiles in five colours, so that it does not look grey
Do: orange means "charging": the dot in the list, the line on the map, the button, and nothing else
```

### LOOK-BUILD-03 · Show the effect next to the control · SHOULD
Whoever sets something sees at the same moment what it does, in a drawing and not only as a figure. The curve bends while the finger moves. That is useful and the most beautiful thing many apps could have.
```swift
// Don't
Slider(value: $reserve, in: 0...50); Text("\(Int(reserve)) %")
// Do
RangeCurve(reserve: reserve).frame(height: 120) // redraws while dragging
Slider(value: $reserve, in: 0...50, step: 5) { Text("Reserve") }
```

### LOOK-BUILD-04 · Small, exact steps between surfaces · MUST
Two or three levels, each only a little lighter than the one below, with an edge hardly lighter than the surface. Measured at Linear, dark: ground L* 2, area 5, raised 9, edge 10, which is a contrast of 1.05 to 1.17 to the ground. Common card colours jump three to five times as far and look cut out. Text in contrast stands out instead: measured 18:1 for headings, 6:1 for running text. Below 4.5:1 is not an option for text, although Linear does it for dates.
```css
/* Don't */ .dark { --ground: #000; --area: #27272a; --line: #52525b }
/* Do */ .dark { --ground: #0b0c0e; --area: #131416; --raised: #1c1d20; --line: #212326; --ink: #f4f5f5; --quiet: #979ba3 }
```
Fields and buttons need a label or a filling that makes them recognisable, such an edge alone is not enough. Native apps take the system's surfaces.

### LOOK-BUILD-05 · The frame steps back · MUST
Sidebar, bars, separators and icons orient people and must not compete with the content: darker or quieter by one step, fewer lines, smaller icons, no coloured backgrounds behind them. Structure is felt rather than seen. Remove every line that alignment or space already replaces.
```text
Don't: a border around each area, a line between each row, coloured icons in the sidebar
Do: sidebar one step quieter, rows separated by space, one line where content scrolls below a bar
```

### LOOK-BUILD-06 · Draw it like a construction drawing · SHOULD
Own illustrations follow one system: one projection, one stroke width, surfaces nearly in the colour of the ground, and exactly one part lit, the one the text is about. Raycast shows "batteries included" as a charger with a single blue battery. Show a thing and not a metaphor for a feeling. If it cannot be drawn well, use a photo or leave it out.
```text
Don't: glossy 3D shapes, blobs, a figure waving
Do: the charging plug in outline, seen at the same angle as all the others, only its contacts in the accent colour
```

### LOOK-BUILD-07 · Depth means order · MUST
In front is what can be used now. Push the rest back: darker, a little blurred, cropped by the edge, faded out at the bottom. Light falls from one side only, as a change of a few percent over a large surface. Shine, glow and glass on controls and cards are effects. Light as the one picture of the view is something else, see LOOK-BUILD-10.
```css
/* Don't */ .card { box-shadow: 0 0 60px var(--accent); background: linear-gradient(135deg, #7dd3fc, #c4b5fd) }
/* Do */ .preview { mask-image: linear-gradient(#000 70%, transparent) } dialog::backdrop { background: rgb(0 0 0 / .5) }
```

### LOOK-BUILD-08 · The web gets nothing for free · MUST
The owner finds most web apps unpolished. Native controls bring pressing, dragging and transitions along, in the browser each of them is missing until somebody builds it. Before showing a web view, check that:
- every press is visible at once, also on touch, and a second press in between does no harm
- what opens grows from where it was tapped, and closes to there
- going back leads to the same place in the list, with the same filters
- while loading, the shape of the content is already there and nothing jumps afterwards
- what looks movable can be moved, and follows the finger
```css
/* Don't */ .menu { animation: fade .3s ease-in-out }
/* Do */ .menu { transform-origin: var(--from-x) var(--from-y); transition: scale 140ms ease-out, opacity 140ms; @starting-style { scale: .96; opacity: 0 } }
```

### LOOK-BUILD-09 · Nothing left to chance · MUST
For Rams, care down to the last detail is respect for the person using it. Last pass before showing: same gaps really the same, icons of one weight on one line with the text, figures below each other, labels short and of one kind, no value that appears only once. Zoom in to 300 percent and go along the edges.
```text
Don't: gaps of 11, 12 and 14 px next to each other, two icon sets, "Start" next to "Jetzt losfahren!"
Do: each value comes from the limits in LOOK-IDEA-05, or there is a reason for the exception
```

### LOOK-BUILD-10 · A living picture behind still type · SHOULD
For start pages, first starts and great moments, not for working views. One slowly moving picture fills the area, the type in front of it stands still. On fromanother.love it is light, because the studio does not want to be pinned down. It is made of layered videos with a little grain, and its colour changes with each section. New text comes out of the blur, nothing slides or snaps. Take the subject's own picture: water, a route at night, the sound of a track. Do better than the model in one point: its cream text becomes hard to read over pale spots, and its labels are tiny. Keep the area behind text calm and check the contrast at the brightest moment. With reduced motion a still of it, on a slow connection too.
```css
/* Don't */ .hero { background: linear-gradient(120deg, #6366f1, #ec4899); animation: shift 4s infinite }
/* Do */ .hero video { position: fixed; inset: 0; width: 100%; height: 100%; object-fit: cover } .line { transition: filter .6s, opacity .6s; @starting-style { filter: blur(12px); opacity: 0 } }
```
