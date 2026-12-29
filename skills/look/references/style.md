# The owner's taste

Asked on 2026-12-29. Applies to every project without a style of its own. A project's own style guide wins. His summary: every style is welcome as long as it is truly beautiful.

### LOOK-OWN-01 · Every app its own character · MUST
No house style across projects. Colour, type, pictures and the one own element come from the subject of this app. Do not carry over the palette of another project.
```text
Don't: petrol and berry again, because the last app had them
Do: the climbing app takes the colours of the holds and the scale of the wall
```

### LOOK-OWN-02 · Choose one of five directions, with a reason · MUST
All five appeal to him. The subject decides, not habit. One direction leads, a second may colour the great moment. Never mix three.

| Direction | Fits | Made of |
|---|---|---|
| Calm and clear | tools, trips, tracking, much text | much space, one huge figure, one accent |
| Strong and round | everyday, social, one big action | full coloured shapes, bold type, large buttons |
| Picture first | places, food, people, travel | picture or map to the edge, few words on calm ground |
| Soft and dreamy | music, evening, mood, first start | warm neighbouring hues in layers, soft forms, little text |
| Dark and precise | audio, measuring, charging, live values | dark tinted ground, fine scales, one light colour that means "now" |

Hand-drawn and playful was the one he did not pick: only on request.
```text
Don't: "modern and clean" for all of them
Do: "Dark and precise, because levels are read in a dim room. The start screen borrows from soft and dreamy."
```

### LOOK-OWN-03 · Perfectly native, plus one spice · MUST
His model on the iPhone is the ChatGPT app: it takes over Apple's system completely and adds a little of its own, and it feels good in the hand. His model on Android is everything shown on m3.material.io. So first match the platform without a gap, then add one own thing that somebody would tell a friend about. If the spice makes a standard gesture or control worse, leave it out.
```text
Don't: ten small deviations from the system
Do: system throughout, and one thing of its own: the figure that becomes the route when tapped
```

### LOOK-OWN-04 · Medium colour · SHOULD
Neither grey nor colourful: a tinted ground, one family of hues, one accent, and at most one large strongly coloured area per view. Pictures count as colour. On Android the tonal containers of Material may be used in addition.
```text
Don't: white, three greys and a blue button, or five coloured cards below each other
Do: tinted ground, one full area for the most important thing, the accent twice
```

### LOOK-OWN-05 · Movement felt more than seen · SHOULD
Most transitions between 150 and 350 ms, small distances, no overshoot on iOS and the web. Nothing moves without a cause. On Android the springs of the expressive scheme are right, because they belong to his model there. Only the great moment may take longer.
```swift
// Don't
.animation(.bouncy(duration: 0.8), value: selection)
// Do
.animation(.snappy(duration: 0.25), value: selection)
```

### LOOK-OWN-06 · Show one view before building all · MUST
For a new app or a new direction build one real view first, the one with the great moment, with real content, in light and dark. If two directions fit equally well, show both next to each other. Go on after his okay.
```text
Don't: finish twelve screens and then ask whether the style fits
Do: the arrival screen in two directions, one sentence of reasoning each, then the question
```
