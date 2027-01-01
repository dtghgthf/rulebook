---
name: look
description: What makes an interface beautiful, based on the owner's references (Dieter Rams, Teenage Engineering, Ableton, Linear), studies, Apple's guidelines and Material 3 Expressive, state January 2027. The one idea, construction, composition, colour, type, detail, motion, and how native iOS, macOS and Android apps get character without leaving the platform. Use whenever a screen, page, component, icon or theme is designed, restyled or reviewed, on every platform, and when something works but looks dull, empty or unfinished. The chapter anti-slop says what to avoid, this one says what to aim for.
---

# Look

Avoiding mistakes makes a screen correct, not beautiful. Looking good is a requirement of its own. People judge within 50 milliseconds, and they find the same app easier to use when it looks better (80 against 61 of 100 points in one study with identical functions).

## Open the matching file

| The task | Open |
|---|---|
| New app, new direction, redesign, no style guide in the project | [style.md](references/style.md): the owner's taste, then [idea.md](references/idea.md) |
| Surfaces, panels, controls, illustrations, depth, anything on the web | [build.md](references/build.md) |
| Arranging a view, too full or too empty, no focus | [composition.md](references/composition.md) |
| Palette, dark mode, choosing typefaces, type as picture | [colour-type.md](references/colour-type.md) |
| Lists, forms, settings | [everyday.md](references/everyday.md) |
| Illustrations, icons, header pictures | [pictures.md](references/pictures.md) |
| Last ten percent: corners, alignment, states, movement, haptics | [detail.md](references/detail.md) |
| Any iOS, iPadOS, macOS or Android app | [native.md](references/native.md), always |

The job of the view and its structure come first: `rulebook:ux`.

## Always

- **LOOK-01** **Beauty is part of done.** Works, readable, beautiful: all three. A view that is merely tidy is not finished.
- **LOOK-02** **Native first.** On Apple and Android the platform's components, navigation, type and movement are the base unless the user says otherwise for this project. This outranks every other rule in this chapter: where an idea, a module, a surface or a reference conflicts with the platform, the platform wins. Character comes from content, colour, type, one own element and care.
- **LOOK-03** **Name the idea and the feeling.** Two sentences before designing: the one thought that only this app can have, and what somebody should feel here. "The list of stops is a ruler, true to scale. Calm before a long drive." Without the first sentence, do not start. On the web the idea becomes one law that every state follows, and it is worth telling somebody: LOOK-IDEA-07 and 08.
- **LOOK-04** **Simple is exact, not empty.** Remove what does nothing, and put the saved effort into what remains: exact steps, a good drawing, a real picture, a control that reacts. Quiet with one surprise is the goal. Bare text in default boxes is missing design, and effects do not repair it.
- **LOOK-05** **One or two great moments.** Put the most effort where the app fulfils its promise. Everything around it stays quiet, so that this moment counts.
- **LOOK-06** **Look, judge, improve.** Render the view, look at the picture at real size, name the three weakest points, fix them, look again. At least two rounds, in light and dark, with real and with long content. Then use it: press, drag, go back. If you cannot see it, say so. Whether it is beautiful is for the user to say.
- **LOOK-07** **References give the thought, not the look.** Name what they solved and how, then solve this app's own question with the same care. Never rebuild their layout, palette or drawings.

## Done means

You have seen pictures of the final state. In the picture the eye lands on the most important thing first. The idea can be told in one sentence, and the view would be recognised without the logo. Light and dark both look intended. Nothing is misaligned by a few pixels.
