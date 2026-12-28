---
name: anti-slop
description: Rules against generic, default-looking AI output in design, text, interaction and code. Use BEFORE designing or restyling any screen, page, component, app view, slide, graphic, illustration, animation or video; before writing text people will read (headlines, button labels, error messages, store listings, posts, README, e-mails, scripts, in German or English); before larger code changes, refactorings and code reviews; and whenever something looks generic, templated, bloated or "like AI". Not needed for a one-line fix inside an existing design.
---

# Anti-slop

Slop is output made of defaults nobody chose, with little to say. It is not the same as "made with AI", and not a matter of single forbidden elements.

**What the evidence says.** In a comparison of 126 curated and 163 AI-built websites, centred heroes, three cards, small labels and buzzwords were about equally common in both. What separated them: real, specific material, and values somebody had chosen. So do not collect bans. Be specific, and decide.

## Open the matching file

| The task | Open |
|---|---|
| Any visual surface: page, app view, component, slide, graphic | [design.md](references/design.md) |
| Text for readers or users | [writing.md](references/writing.md) |
| Checking states, labels, deceptive patterns, unfinished parts | [interaction.md](references/interaction.md) |
| Writing, refactoring or reviewing code | [code.md](references/code.md) |
| Generated images, illustrations, photos, characters, assets | [images.md](references/images.md) |
| Video, longer animation, voice, music, subtitles | [video.md](references/video.md) |

A new screen usually needs design, writing and interaction. A small fix inside an existing design needs none of them: match what is around it.

## Always

- **SLOP-01** **Start from the subject.** Name the product, the person using it and the one thing this piece has to do. Take material, colour, words and examples from that world.
- **SLOP-02** **Be specific.** Real content, real numbers, real pictures, real situations. Swap test: put a competitor's name on it. If it still fits, it says nothing yet.
- **SLOP-03** **Turn defaults into decisions.** For every visible choice you can say in half a sentence why it is this one here. "It looked modern" is not a reason.
- **SLOP-04** **What exists wins.** The user's words, an existing design system, the brand and the conventions of the codebase outrank every rule in this chapter, also when they ask for a look listed here.
- **SLOP-05** **Do not flee into the next default.** Avoiding purple gradients led to cream with serif and terracotta, and that led to flat bright heroes. If you would arrive at the same answer for any similar task, it is a default.
- **SLOP-06** **Invent no facts.** No made-up numbers, customers, reviews, logos, quotes or sources, not as decoration either. That includes statements about how the user's business, team or product works: write only what you were told, ask, or mark it. Mark placeholders visibly and list them at the end.
- **SLOP-07** **Say it once.** Cut whatever adds nothing: the line explaining the heading, the summary of the summary, the comment repeating the code.
- **SLOP-08** **Finish it.** Empty, loading, error, long text, small screen, keyboard. The happy path alone is a mock-up. An empty view says what will appear here and offers the first step; "Noch keine Einträge" alone is unfinished.

## How to work

1. Before building something new, write a plan of at most eight lines: subject, person, task, the one idea, colours and type with reasons, which real content you have and what is missing.
2. Test the plan against SLOP-05. Replace what you would have written for any other product.
3. Build it.
4. Look at the result, rendered, at real size, in the narrowest and widest layout, next to the best piece the project already has. For text: read it aloud in your head.
5. Take one thing away.

## Limits

- One hit is no verdict. Several unexplained defaults together are the signal.
- Models are poor judges of slop: in a study they flagged 3 to 8 percent of texts where people flagged 34. Never report something as "slop-free". Show it to the user and name the spots you are unsure about.
- Tidying up symptoms is not enough. Swapping a word or a hue leaves the empty thought in place: rethink the sentence or the layout.
- The patterns move with every model generation. The state of this chapter is December 2026.
