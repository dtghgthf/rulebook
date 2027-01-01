# Pictures, drawings and icons

Photos of the real subject come first, see LOOK-COMP-06 and the chapter anti-slop. This file is for what has to be drawn.

### LOOK-PIC-01 · The picture is made of the data · SHOULD
The best header is not decoration but the content itself in another form: the sill shows exactly the plants of the list, in the state they are in. It changes when something happens, leads to the entry when tapped and is never stale. If it says the same as the list, hide it from screen readers.
```text
Don't: a stock illustration of a person watering flowers above every list
Do: the user's own six plants at the window, two of them drooping
```

### LOOK-PIC-02 · A drawing system, not single drawings · MUST
Write the rules before the first drawing: one view (front or side), a handful of base shapes, three tones of one hue for the subject, two or three more for things around it, all from the palette of the app. Overlapping shapes get a thin gap in the colour of the ground instead of an outline. Build them from code with few parameters, so that state, growth and night are numbers and not new files. Look at each one at the smallest and the largest size.
```js
// Don't: seven SVG files from three sources, each with its own perspective and stroke
// Do
draw('monstera', { thirst: 0.7, night: 1 }) // every stem is a curve that bends with thirst
```

### LOOK-PIC-03 · Own icons as one family · SHOULD
On Apple and Android the system's symbols come first. Own icons pay off in a web app with a strong character. One grid (24, with 2 free at the edge), one stroke that matches the weight of the text beside it, front view, angles in steps of 15 degrees, details that survive at 20 px. Plus one trait from the subject that all share, such as the single pointed corner of a leaf. Balance by eye: round and narrow shapes may be larger. Icons that form a series (sun, half shade, shade) are drawn as a series. Filled means selected, nothing else. Put the whole set in one row next to text and fix the one that stands out.
```html
<!-- Don't --> <svg stroke-width="1.5">…</svg> … <svg stroke-width="2.5">…</svg> … 🌞
<!-- Do --> <svg class="icon" viewBox="0 0 24 24"><path d="M12 3.2C8 8 6 11.2 6 14.6a6 6 0 0 0 12 0C18 11.2 16 8 12 3.2Z"/></svg>
```
