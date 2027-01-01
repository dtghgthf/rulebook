# Colour and type

### LOOK-COL-01 · One family and one opposite · MUST
Most people like combinations of the same or a neighbouring hue with clear differences in lightness best. Build the palette from one hue: ground, surfaces, text and lines carry a trace of it. Add one contrasting colour for the most important thing. More hues only when the content brings them, and then as a set, see LOOK-COL-05 to 07.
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

### LOOK-COL-05 · Choose the set, not the single colour · MUST
For the owner, colours that truly fit together make or break a design. So choose them together, from one source that can be named (an evening sky, clay raw and fired), and judge them in the real view at their real size, next to each other. Swatches in a row prove nothing. Never give each item its own strong colour: seven exercises with seven accents, each fine alone, looked like a box of crayons. For a new app show three or more sets in the same view and let him choose, then record the values with their roles.
```text
Don't: push-ups red, rowing blue, curls green, plank teal, each picked when its view was built
Do: night blue, plum, coral, apricot, chosen as one sky and seen side by side
```

### LOOK-COL-06 · One light and one dark tone hold the set together · MUST
Several coloured grounds belong together when type, button and highlight have the same tinted light tone on all of them. On fromanother.love it is one cream (#fffee2) on navy, blue, plum and red, and the same cream is the ground of the light sections. Light grounds share one dark tone in the same way. Coloured grounds between lightness .54 and .62 carry neither of the two at 4.5:1 (calculated in OKLCH at chroma .13): go below or above.
```css
/* Don't */ .red { background: oklch(.58 .165 26); color: #fff } .blue { color: #dbeafe }
/* Do */ :root { --light: oklch(.97 .03 90); --dark: oklch(.22 .05 285) } .coral { background: oklch(.545 .165 26); color: var(--light) } .apricot { background: oklch(.8 .115 72); color: var(--dark) }
```

### LOOK-COL-07 · The hue moves with the lightness · SHOULD
Lighter steps made by lightness alone look flat. Let the hue drift to a neighbour and the colourfulness fall towards the light end. Measured on fromanother.love: red 24 to pink 6, plum 357 to lilac 328, blue 264 to 228 at lightness .8. Twenty to forty degrees are usual, more only for light as a picture.
```css
/* Don't */ --red-light: oklch(.77 .17 24)
/* Do */ --red-light: oklch(.77 .11 6)
```

### LOOK-COL-08 · At night the colours trade places · SHOULD
The dark version keeps the character when it uses the same hues in other roles instead of grey: by day a rose ground with deep green text, by night a deep green ground with rose text. Take the ground from the darkest tone of the set, the text from the lightest, and give controls and surfaces new values of their own. Compare both side by side: they should look like one place at two times of day.
```css
/* Don't */ --ground: light-dark(oklch(.925 .024 28), #121212)
/* Do */ --ground: light-dark(oklch(.925 .024 28), oklch(.225 .036 168)); --ink: light-dark(oklch(.285 .05 165), oklch(.925 .024 30))
```

### LOOK-COL-09 · Pictures need a night too · MUST
Drawings, icons and photos are checked against the dark ground one by one. What was dark on light gets lighter, white areas are softened so that they do not glow, shapes that would vanish get an edge. A photo with a white background is darkened a little. If the subject has a night of its own, show it: the patch of sun becomes moonlight.
```css
/* Don't */ .dark img { filter: invert(1) }
/* Do */ --leaf: light-dark(oklch(.43 .085 158), oklch(.58 .09 158)); --pot-white: light-dark(oklch(.985 .008 40), oklch(.84 .022 35))
```

### LOOK-COL-10 · Follow the system, read in the light · MUST
The appearance follows the system. On Apple no switch of its own in the app; on the web one is fine, with "Automatisch" first. Do not make dark the default because it looks more modern: in studies light mode was read better, the more so the smaller the text. So in the dark small text needs more: aim for a contrast of 7:1, and not the thinnest weights. Test both modes with the same views, also the empty one and the one with an error.
```css
/* Don't */ :root { color-scheme: dark } .hint { color: #6b7280; font-size: 13px; font-weight: 300 }
/* Do */ :root { color-scheme: light dark } .hint { color: light-dark(oklch(.43 .042 165), oklch(.755 .028 40)); font-size: 16px }
```

### LOOK-TYPE-01 · One typeface used boldly · MUST
One family for everything, or a second one with character only for headings and large figures. Mixed typefaces make an app look careless. A small second voice is allowed when it has one job, like the tiny italic labels beside the huge grotesque on fromanother.love. Interest comes from extreme differences in size and weight, not from a further font: there the large words are five to thirteen times the small text (measured). No light weights for small text.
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

### LOOK-TYPE-04 · Choose the typeface by its letters · MUST
On a page that is mostly type, the typeface is the picture. Set the real words and figures of the project in three or more candidates at real size and compare the letters that occur: the 1 and 2 of a counter, the Ü in the title. Write down why this one. Inter is the default of many tools and stands on 13 percent of 2,190 gallery sites, so it needs a reason. Two thirds of the headline faces there are paid or custom; free ones with character are on Google Fonts, Fontsource and Fontshare. Check the licence, serve the file yourself, only with the characters and axes in use. On Apple and Android the system typeface comes first.
```text
Don't: Inter for everything, or a fashionable serif in italics for one word of the headline
Do: "Google Sans Flex, because its width runs from 25 to 151: the 2 stays beautiful tall and flat"
```

### LOOK-TYPE-05 · Type can act · SHOULD
Letters may carry the idea instead of decorating it: variable axes change width and weight with a value, words fill their box, letters turn light where a picture passes behind them. Change the axis, do not squeeze the glyph, so that the strokes stay right; more than a third of extra stretch shows. Align the ink, not the advance width: large letters stand visibly off the margin otherwise. Movement follows a real rhythm, the word stays available as text, and with reduced motion it stands still.
```css
/* Don't */ .count { transform: scaleY(.4) }
/* Do */ .count { font-size: var(--fits-height); font-variation-settings: "wdth" var(--fits-width) }
```
