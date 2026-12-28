# Video, motion and sound

For videos made in code or an editor, clips for social media, and longer animations. Movement inside an app: SLOP-DESIGN-11.

### SLOP-VIDEO-01 · Every movement tells something · MUST
It shows a change, leads the eye or supports the spoken word. What does not change stands still. No floating, pulsing, particles, and no slow zoom on every still. The camera moves only when the focus changes.
```text
Don't: a slow push-in on each picture "so that something happens"
Do: the camera moves to the map at the moment the route is mentioned
```

### SLOP-VIDEO-02 · Own curves, lengths by weight · MUST
No linear movement and no default easing everywhere. A few named curves and three or four lengths, defined once. Small things are quick, scene changes take longer. Overshoot only where it means something.
```ts
// Don't
animate(el, { y: 0 }, { duration: 0.5, ease: 'easeInOut' }) // on everything
// Do
animate(el, { y: 0 }, motion.settle) // defined once: curve, length, purpose
```

### SLOP-VIDEO-03 · Not everything slides up and fades in · SHOULD
The same entrance with the same delay for every element is the slide-show look, whatever the curve. Let things enter the way they would, and let some simply be there.
```text
Don't: title, picture and three points, each from below, 0.1 s apart
Do: the picture is there, the line is drawn along the route, the number changes
```

### SLOP-VIDEO-04 · Sound first · MUST
All timing comes from the real recording, from the word times, never from an estimate.
```text
Don't: scenes of five seconds each, voice laid over them afterwards
Do: the picture changes on the word, in frames calculated from the transcript
```

### SLOP-VIDEO-05 · Cut where the thought ends · MUST
Few kinds of transitions, set on pauses in speech; often a hard cut is best. No zoom cut every two seconds, no glitch, shake or flash to hold attention.
```text
Don't: wipe, cube, zoom and morph in one clip
Do: hard cuts, and one transition of your own for a new chapter
```

### SLOP-VIDEO-06 · Leave pauses · SHOULD
After a question or an important picture nothing happens for a moment. Do not fill it with music or movement.
```text
Don't: the next sentence starts 0.1 s after the question
Do: a second of rest, the picture stays
```

### SLOP-VIDEO-07 · Calm subtitles, always · MUST
Many clips are watched without sound. A few words at a time as units of sense, in the project's typeface, clear of the platform's buttons, checked against the script. No word-by-word karaoke with pop and yellow marking.
```text
Don't: ONE. WORD. AT. A. TIME. in changing colours
Do: "Der Halt liegt vier Minuten / vom Bäcker entfernt."
```

### SLOP-VIDEO-08 · Write for the ear · MUST
Short main clauses, verbs, no brackets, no abbreviations, numbers as they are spoken. Ask the user to read it aloud; where they stumble, rewrite.
```text
Don't: "Die Durchführung der Planung (inkl. Zwischenhalten) erfolgt i. d. R. automatisch."
Do: "Die Halte plant die App für dich."
```

### SLOP-VIDEO-09 · A real voice · MUST
Plan with a human recording. Use a synthetic voice only if the user asks for one, never clone a person without their consent, and see SLOP-IMAGE-03 for labelling.
```text
Don't: insert text-to-speech without saying so
Do: deliver script and timing for recording, with silence as a placeholder
```

### SLOP-VIDEO-10 · Sound stays in the background · SHOULD
Speech has priority and music gives way. No whoosh on each transition, no ding on each element, no ukulele with claps. One loudness for all videos, measured, without clipping.
```text
Don't: a trailer drum under an explanation
Do: a quiet bed that ends with the thought, or no music
```

### SLOP-VIDEO-11 · Start without tricks · MUST
No "STOPP!", no shocked face, no red arrow or circle on the cover, no template intro with a logo made of particles. The first seconds show a situation the viewers know.
```text
Don't: "Du wirst nicht glauben, was dann passiert"
Do: the car display with 9 percent, and children asking for food
```

### SLOP-VIDEO-12 · Watch it, frame by frame at the joins · MUST
Look at rendered frames of every scene, at the changes frame by frame: jumps, flashes, cut-off text. Once with sound, once without. Say what you could not check, such as sound.
```text
Don't: "The video is finished" after the render ran through
Do: a contact sheet of all scenes checked, then name what the user still has to listen to
```
