# Design

### SLOP-DESIGN-01 · Plan before you style · MUST
For every new surface without a design system: four to six named colours with a role, typefaces with a role, the layout idea in one sentence, one element people will remember. Each with a reason from the subject. Later pages reuse the same plan.
```text
Don't: "Modern, clean, minimalist with a warm accent."
Do: "Ground: asphalt grey #3A3D40, because the app is used at charging stops at night.
     Signal yellow only for 'free now'. Type: a road-sign face for numbers, system font for text.
     Idea: the route is a vertical line, stops sit on it in true distance."
```

### SLOP-DESIGN-02 · Show the real thing · MUST
The strongest difference between curated and AI-built pages: curated first screens are filled with pictures of the actual subject (median 100 percent against 17). Use a real photo, the real interface with believable data, a map, a sample. Without material, type can carry the page. Ask the user for photos rather than inventing decoration.
```text
Don't: headline on a tinted box, three icons, an abstract blob
Do: a screenshot of the actual trip Cologne–Callantsoog with real stops and times
```
Pictures belong together: one colour grade, one light, one crop, at most two kinds.

### SLOP-DESIGN-03 · Change what the framework hands you · SHOULD
Untouched presets are the clearest fingerprint: default easing on 87 percent of AI-built pages, default fonts only on 43 percent (curated: 10), eight shadowed elements per page (curated: one). Decide font, radius, shadow, easing and icon set once, as tokens.
```css
/* Don't */ .card { border-radius: 1rem; box-shadow: 0 10px 15px rgb(0 0 0 / .1); transition: all .15s cubic-bezier(.4, 0, .2, 1) }
/* Do */ .card { border-radius: var(--radius); border: 1px solid var(--line); transition: background-color var(--quick) var(--ease) }
```
Keeping a preset is fine if it was a decision, for example the system font in an app that should feel native.

### SLOP-DESIGN-04 · First-wave looks only on request · MUST
Everybody recognises these: indigo-to-violet gradients, gradient text, coloured glows and blurred orbs, glass panels as decoration, neon on black, emoji as icons.
```css
/* Don't */ h1 { background: linear-gradient(90deg, #6366f1, #a855f7); -webkit-background-clip: text; color: transparent }
/* Do */ h1 { color: var(--ink) }
```
Light or blur as the single picture of a view, with a reason from the subject, is not meant here: LOOK-BUILD-10.

### SLOP-DESIGN-05 · Second-wave looks need a reason from the subject · MUST
These are what models reach for once purple is forbidden. Each is legitimate if the subject carries it, and a default if it does not:
- cream ground, high-contrast serif, terracotta accent
- near-black with one acid-green or vermilion accent
- newspaper look with hairlines and dense columns
- one flat bright colour (yellow, pink, sky blue) filling the first screen
- small spaced capitals, monospace labels and arrows on everything
```text
Don't: a parcel tracker in cream and terracotta, "because it feels warm"
Do: a parcel tracker in the brown and white of its own packaging tape
```
Linear and Raycast, which the owner likes, are near-black with hairlines and small labels. What carries them is a thought and its drawings. Copying the surface without one gives exactly this list.

### SLOP-DESIGN-06 · Show what matters more · MUST
Equal boxes claim that everything is equally important. Rank the content, give the first item more room and a different form. Order sections by what this person needs to decide, not hero, logos, features, steps, reviews, prices, questions.
```text
Don't: three cards "Fast", "Secure", "Simple", each with an icon and two lines
Do: one large example of the main benefit, the other two as rows in a list
```

### SLOP-DESIGN-07 · Structure has to mean something · SHOULD
Small labels above headings, 01/02/03, badges, dividers and pulsing dots are information, or they go. Numbers only for real sequences, a live dot only for something that is live.
```html
<!-- Don't --> <span class="eyebrow">FEATURES</span><h2>Everything you need</h2>
<!-- Do --> <h2>Finds chargers you can walk to a bakery from</h2>
```

### SLOP-DESIGN-08 · Colour has a job · MUST
Mostly neutral, one accent for what can be tapped or what matters now. Status colours mean status. Text contrast at least 4.5:1, large text 3:1, checked in light and dark.
```css
/* Don't */ .hint { color: #a1a1aa; background: #fff } /* 2.6:1 */
/* Do */ .hint { color: #5f6368; background: #fff } /* 6:1 */
```

### SLOP-DESIGN-09 · Spacing shows what belongs together · SHOULD
The same gap everywhere has no rhythm. The gap between groups is about two and a half to three times the gap inside a group. More space above a heading than below it.
```css
/* Don't */ section, .item, h2 { margin-block: 24px }
/* Do */ section { margin-block: 72px } .item + .item { margin-top: 24px } h2 { margin: 40px 0 12px }
```

### SLOP-DESIGN-10 · One language of shapes · SHOULD
One radius scale, one border style, at most one shadow, and that for things that float. No cards inside cards. No coloured bar down the side of a rounded box.
```css
/* Don't */ .card { border-left: 4px solid var(--accent); border-radius: 16px }
/* Do */ .notice { background: var(--accent-quiet); border-radius: var(--radius) }
```

### SLOP-DESIGN-11 · Movement answers or guides · MUST
Movement shows what a person's action changed, or guides the eye once. Not every section fades up, not every card lifts, nothing bounces for decoration, nothing types itself. The springs of the platform are fine. Respect reduced motion.
```css
/* Don't */ .section { animation: fadeUp .6s both } .card:hover { transform: translateY(-4px) }
/* Do */ @media (prefers-reduced-motion: no-preference) { dialog[open] { animation: open 200ms var(--ease) } }
```

### SLOP-DESIGN-12 · Set type on purpose · SHOULD
Clear steps between sizes (at least 1.25 times), three to five sizes in an app. Emphasis through size or weight, not one coloured or italic word in the headline. Text 60 to 75 characters wide, line height 1.5, headings in sentence case with normal letter spacing.
```css
/* Don't */ h1 { font-size: 72px; font-weight: 800; letter-spacing: -.05em; text-align: center }
/* Do */ h1 { font-size: clamp(2rem, 5vw, 3.25rem); font-weight: 600; line-height: 1.1; text-wrap: balance }
```

### SLOP-DESIGN-13 · Icons only where they help · SHOULD
One family, one stroke width, matched to the text. Usual symbols with a label. No icon in a tinted square above every heading.
```text
Don't: rocket, sparkles and shield as decoration in front of three features
Do: a plug next to the charging power, because people scan the list for it
```

### SLOP-DESIGN-14 · Native apps feel native · MUST
On iOS and Android the platform's components, navigation, back gesture, text sizes and dark mode come first. The brand shows in colour, type, pictures and wording. A website rebuilt in an app window is slop, and so is an iOS app on Android. What the platform's own guidelines prescribe is not slop there: system glass on Apple, springs, coloured containers and expressive shapes on Android. How native apps become beautiful is in `rulebook:look`.
```text
Don't: own switch, own tab bar, web-style cards with hover effects
Do: system list, system sheet, dynamic type; character through content and one accent colour
```

### SLOP-DESIGN-15 · Charts and figures show data · MUST
No decorative curves, no tiles with round invented numbers, no caption that claims a trend nobody calculated. Without data there is no chart.
```text
Don't: "10.000+ zufriedene Nutzer" above a curve that rises
Do: "37 Leute haben bisher mitgemacht", or no figure at all
```

### SLOP-DESIGN-16 · One idea per slide, post or picture · SHOULD
One main sentence, one accent, readable on a phone. The heading states the point, not the topic. What does not fit goes into the spoken text or a handout.
```text
Don't: "Marktübersicht" with seven bullet points
Do: "Zwei von drei Säulen stehen am Supermarkt" with one map
```
