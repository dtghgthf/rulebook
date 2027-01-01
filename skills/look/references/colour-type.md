# Colour and type

### LOOK-COL-01 · One family and one opposite · MUST
Most people like combinations of the same or a neighbouring hue with clear differences in lightness best. Build the palette from one hue: ground, surfaces, text and lines carry a trace of it. Add one contrasting colour for the most important thing. More hues only when the content brings them.
```css
/* Don't */ --bg: #fff; --card: #f3f4f6; --a: #3b82f6; --b: #10b981; --c: #f59e0b
/* Do */ --ground: oklch(.97 .012 200); --area: oklch(.92 .025 200); --ink: oklch(.28 .045 200); --signal: oklch(.62 .19 25)
```

### LOOK-COL-02 · Moderate, but real colour · SHOULD
Little to medium colourfulness is rated best in general; medium to strong where an app should feel lively. Clear colours are preferred to muddy ones. So: large calm areas and a few pure spots with a meaning, or one large saturated area with little on it. Pastel everywhere is neither.
```text
Don't: five pastel badges in every row
Do: neutral rows, and one pure spot on the charger that is free now
```

### LOOK-COL-03 · Dark is its own picture · MUST
Not inverted. Ground dark but tinted, higher levels lighter instead of shadowed, accents a little lighter and less saturated, large areas of full colour darker. The steps between levels stay small, see LOOK-BUILD-04. Look at both versions next to each other.
```css
/* Don't */ .dark { --ground: #000; --ink: #fff; --signal: oklch(.62 .19 25) }
/* Do */ .dark { --ground: oklch(.19 .02 200); --area: oklch(.25 .025 200); --ink: oklch(.93 .01 200); --signal: oklch(.72 .15 25) }
```

### LOOK-COL-04 · Colour from the content · SHOULD
Colour becomes interesting when it comes from the subject: the sky at that hour, the album cover, the line colour of the train. An awarded tide app takes its palette from the sky over the day. Calculate contrast, never assume it.
```text
Don't: a decorative gradient because the page looks plain
Do: the header takes the light of the arrival time: morning, noon, evening
```

### LOOK-TYPE-01 · One typeface used boldly · MUST
One family for everything, or a second one with character only for headings and large figures. Mixed typefaces make an app look careless. Interest comes from extreme differences in size and weight, not from a further font. No light weights for small text.
```css
/* Don't */ h1 { font-family: Playfair } h2 { font-family: Poppins } p { font-family: Inter }
/* Do */ .figure { font-size: 72px; font-weight: 650; letter-spacing: -.02em } p { font-size: 17px; font-weight: 400 }
```

### LOOK-TYPE-02 · Figures are pictures · SHOULD
Time, distance, amount, progress: when a figure is the answer, it may be the largest thing in the view. The unit is smaller and quieter. Figures that change have equal widths, so that nothing jumps.
```html
<!-- Don't --> <p>Verbleibende Fahrzeit: 42 min</p>
<!-- Do --> <p class="figure">42 <small>min</small></p>
```

### LOOK-TYPE-03 · Set text like a printer · SHOULD
Large text tighter (line height 1.05 to 1.15), body text looser (1.4 to 1.6). Headings break evenly, no single word on the last line. Correct quotation marks, dashes and a narrow space before units.
```css
/* Don't */ h1 { line-height: 1.5 }
/* Do */ h1 { line-height: 1.1; text-wrap: balance } p { line-height: 1.5; text-wrap: pretty }
```
