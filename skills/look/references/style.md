# The owner's taste

Asked on 2026-12-29 and 2027-01-01. Applies to every project without a style of its own. A project's own style guide wins.

In short: objects like those of Dieter Rams and Teenage Engineering, interfaces like Ableton, Linear and Raycast. Quiet, exact, nearly colourless, and then one thing you did not expect.

### LOOK-OWN-07 · His references, with his verdict · MUST
They show what he means by beautiful. They are examples of a way of thinking, never templates: no layout, palette, drawing or device of theirs is rebuilt. Ask of each: what did they think, and what would the same thought be here?

| Reference | His verdict | What to take from it |
|---|---|---|
| Dieter Rams, Braun | "WOW", 10 of 10, always an inspiration | as little as possible, explains itself, last detail |
| Teenage Engineering, the devices | "WOW", among the best he has seen | module, colour as label, seriousness with a joke |
| Ableton | 10 of 10 | flat, colour by function, effect visible at once |
| Paper (paper.design) | very beautiful | one idea from the name, carried by the whole page |
| Linear | very beautiful, clean, pleasant | fine steps, quiet frame, the white rim that appears at the top |
| Raycast, app and site | beautiful and clean | technical drawings with one lit part |
| Analogue | great | the object itself, photographed like in a film, few words |
| Rauno Freiberg | beautiful, interesting | small interactions. Negative: the page is only a grid |
| Apple Weather, ChatGPT on the iPhone | beautiful, native | the system fully used, plus one own thing |
| Teenage Engineering, the website | partly | negative: the menu is hard to use |
| (Not Boring) Camera | cool, not quite his | 3D devices on screen are not his direction |
| Things 3, Flighty | right direction, not more | Things looks older to him, neither site convinces him |
| Tide Guide, Playdate site | not really his | |

```text
Don't: a near-black page with hairlines and FIG_03 labels, because Linear and Raycast have them
Do: ask which drawing explains this app the way the charger explains "batteries included"
```

### LOOK-OWN-08 · What he rejected as slop · MUST
Designs of ours, 2027-01-01, in his words "way too much AI slop": glass sheets as decoration, glowing water, glossy 3D beads, huge rounded pastel cards, gradient buttons, a poster instead of an app, flat infographics with thin lines and small text. Do not offer variations of them.
```text
Don't: "the same, but more subtle"
Do: start again at LOOK-IDEA-01
```

### LOOK-OWN-01 · Every app its own character · MUST
No house style across projects, also none made from the references above. Colour, type, pictures and the one own element come from the subject of this app. Do not carry over the palette of another project.
```text
Don't: petrol and berry again, because the last app had them
Do: the climbing app takes the colours of the holds and the scale of the wall
```

### LOOK-OWN-03 · Perfectly native, plus one spice · MUST
His model on the iPhone is the ChatGPT app: it takes over Apple's system completely and adds a little of its own, and it feels good in the hand. His model on Android is everything shown on m3.material.io. So first match the platform without a gap, then add one own thing that somebody would tell a friend about. If the spice makes a standard gesture or control worse, leave it out.
```text
Don't: ten small deviations from the system
Do: system throughout, and one thing of its own: the figure that becomes the route when tapped
```

### LOOK-OWN-04 · Neutral body, few pure colours · SHOULD
He asked for medium colour. His references show what he means by it: in the interfaces of Linear, Raycast, Ableton and on the OP-1, 0 to 4 percent of the area is saturated (measured). These spots are pure and have a meaning. More colour comes from a photo, a map, a cover or one single flat area, not from tinted boxes. On Android the tonal containers of Material may be used in addition.
```text
Don't: pastel cards below each other, or a gradient to liven things up
Do: neutral view, one signal colour that means "now", and the map brings the rest
```

### LOOK-OWN-05 · Movement felt more than seen · SHOULD
Most transitions between 150 and 350 ms, small distances, no overshoot on iOS and the web. Nothing moves without a cause. On Android the springs of the expressive scheme are right, because they belong to his model there. Only the great moment may take longer.
```swift
// Don't
.animation(.bouncy(duration: 0.8), value: selection)
// Do
.animation(.snappy(duration: 0.25), value: selection)
```

### LOOK-OWN-06 · Describe, then one view, then all · MUST
For a new app or a new direction: first the idea in two or three sentences, and wait for his okay. Then one real view, the one with the great moment, with real content, in light and dark, on the real platform. Go on when he finds it beautiful. He decides that, not you and not a grader.
```text
Don't: finish twelve screens and then ask whether the style fits
Do: "Idea: the list of stops is a ruler, true to scale. Should I build the trip view that way?"
```
