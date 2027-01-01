# The owner's taste

Asked on 2026-12-29 and 2027-01-01. Applies to every project without a style of its own. A project's own style guide wins.

In short: one thing speaks, and everything around it is silent and exact. That holds for a grey radio by Rams as well as for a page that is red from edge to edge. How much colour there is decides nothing.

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
| fromanother.love | "wonderful web design", beautiful typefaces, interesting and innovative. Not to be copied, not to appear in every project | one law for every state (sharp is now), one moving picture, huge still type, elements that meet |
| Apple Weather, ChatGPT on the iPhone | beautiful, native | the system fully used, plus one own thing |
| Teenage Engineering, the website | partly | negative: the menu is hard to use |
| (Not Boring) Camera | cool, not quite his | 3D devices on screen are not his direction |
| Things 3, Flighty | right direction, not more | Things looks older to him, neither site convinces him |
| Tide Guide, Playdate site | not really his | |
| Noppe, training app built with these rules | leans towards it, "not the best yet" | neutral view, colour only where something grew today |
| Hub, training view made of type (law: height is strength) | beautiful typeface, interesting idea, colours partly very good and partly not, "a bit too much at once". He would be content with it for now | the idea and the typeface carry it. Four full grounds and giant words at the same time were too much |
| Saite, guitar tuner (law: two lines become one when the tone is right) | "Schön" | one ground, two colours that mix to a third, lines from hairline to medium because strings are like that, much space |
| Fensterbank, watering app with list, form and settings (law: who is thirsty droops) | "actually quite pretty, yes" | two hues that trade places at night, flat drawings made from the data, calm rows |
| Stein auf Stein, the same app without rules | liked less, although the model that compared them preferred it | many colours at once, cartoon figure, button shaped like a toy |

Of six colour worlds on one view (evening sky, rain forest, brick, record sleeve, open-air pool, workbench) he liked all, and added that colour is not everything: typeface and idea decide.
```text
Don't: a near-black page with hairlines and FIG_03 labels, because Linear and Raycast have them
Do: ask which drawing explains this app the way the charger explains "batteries included"
```

### LOOK-OWN-08 · What he rejected as slop · MUST
Designs of ours, 2027-01-01, in his words "way too much AI slop": glass sheets as decoration, glowing water, glossy 3D beads, huge rounded pastel cards, gradient buttons, a poster instead of an app, flat infographics with thin lines and small text. Do not offer variations of them. Glow as such is not the reason: fromanother.love is full of it. There the light is the picture, a single one, soft, with grain, and nothing else competes. In ours it was applied to cards, buttons and beads.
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

### LOOK-OWN-09 · One thing speaks · MUST
What all his favourites share. Per view one element may be loud: a picture, a figure, a drawing, a coloured ground. It is large enough to carry the view alone. Everything else is small, still and neutral beside it. Count the things that want attention. With two, one has to go. An own idea does not excuse fullness: when the type is the picture, ground, movement and labels step back. The other mistake is as common: everything is quiet, and the one thing is too weak to speak, for example a thin outline drawing among grey boxes.
```text
Don't: yellow button, red figure, seven coloured bricks and a green ground in one view
Don't: a thin drawing, two chips, three hints and three black buttons, all about equally important
Do: the figure alone on a full ground in the colour of the exercise, one number, one button
```

### LOOK-OWN-04 · Colour: few or everywhere, never many · SHOULD
Two ways both suit him. Either a neutral body with a few pure spots that have a meaning: Linear, Raycast, Ableton and the OP-1 have 0 to 4 percent of saturated area (measured). Or the whole ground in one colour with type in a single light tone, and another colour for the next section: fromanother.love. What he likes less is many colours next to each other, and that includes several full grounds stacked in one view: one ground per view, the next colour comes with the next view. On Android the tonal containers of Material may be used in addition.
```text
Don't: pastel cards below each other, seven colours in one list
Do: a neutral view with one signal colour, or one colour to all four edges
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
