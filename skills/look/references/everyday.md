# Everyday views: lists, forms, settings

Most of an app is not the great moment but rows, fields and switches. They become beautiful through the idea, one clear order and exact distances, not through decoration. Which control and which words: `rulebook:ux`. On Apple and Android the platform's lists, forms and settings come first.

### LOOK-DAY-01 · The idea reaches the row · MUST
The law of the project (LOOK-IDEA-07) has to show in the plainest list, otherwise it stays on the start view. Let the picture of the row carry the state, and repeat it in words. Then the list is read at a glance, and badges, coloured dots and progress bars become unnecessary.
```text
Don't: the same leaf icon in every row, with a red badge "Überfällig"
Do: the thirsty plant hangs its leaves, beside it "seit 3 Tagen"; watered, it stands up again
```

### LOOK-DAY-02 · A row has two edges · MUST
Picture, then name and a quieter second line on one starting edge, one value or one action on the other. All pictures have the same box and stand on the same line. At most three levels of text, set apart by size and tone. Short texts, so that nothing wraps at 360 px; measure with the longest real entry. A tap area of at least 48 px for the row and for the action in it.
```css
/* Don't */ .row { border: 1px solid #ddd; border-radius: 12px; padding: 12px; box-shadow: 0 1px 3px #0002 }
/* Do */ .row { display: grid; grid-template-columns: 60px 1fr auto; gap: 16px; align-items: center; min-height: 84px }
```

### LOOK-DAY-03 · Distance groups, lines come last · MUST
The space between groups is two to three times the space inside them. That alone separates sections and rows. Next comes a quiet surface. A line only where neither is enough: dense tables, content that scrolls below a bar. Headings of groups are small and stand nearer to what follows than to what came before.
```css
/* Don't */ section { padding: 16px; border-bottom: 1px solid } section > h2 { margin: 16px 0 }
/* Do */ section { margin-top: 34px } section > h2 { margin-bottom: 6px; color: var(--quiet) }
```

### LOOK-DAY-04 · A form shows what comes out · SHOULD
Where the result can be seen, show it at the top and let it react to every field. Choices that are about looks are pictures with a word. All fields, steppers and segments share one height, one surface and one radius. Exactly one button is filled, the one that saves.
```text
Don't: eight grey fields below each other, each with its own style of control
Do: the plant on top droops while you count up "Zuletzt gegossen: vor 8 Tagen"
```

### LOOK-DAY-05 · Settings answer themselves · SHOULD
The current value stands in the row, not behind it. A switch whose effect is not obvious gets one sentence on what will change. Choices of appearance are shown as small pictures of the app itself. No rainbow of icon squares, no rows that lead to a view with a single switch.
```text
Don't: "Erscheinungsbild" with an arrow to three radio buttons
Do: three small window sills, by day, by night and split in the middle for "Automatisch"
```
