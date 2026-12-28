# The job

### UX-JOB-01 · Write the job as a situation · MUST
"When [situation], I want to [progress], so that [result]." The situation carries most of the information, so make it concrete. No product words, no feature and no button in the sentence. One job per sentence. It is a tool for thinking, not a proof: whether the job is real, only people can tell.
```text
Don't: "Als Nutzer möchte ich Ladesäulen filtern, um passende zu finden."
Do: "Wenn wir mit 20 % auf der A57 sind und die Kinder Hunger haben, will ich einen Halt finden,
     an dem beides geht, damit wir nur einmal anhalten."
```

### UX-JOB-02 · Look at what they do today · MUST
Every job is already being done somehow: with another app, a note, a group chat, or by doing without. That is the real competitor, and it shows what matters. Ask the user for the last time it happened, not for wishes.
```text
Don't: "Welche Funktionen hättest du gern?"
Do: "Erzähl mir vom letzten Mal, als du laden musstest. Was hast du zuerst gemacht?"
```

### UX-JOB-03 · Before, during, after · SHOULD
Walk through the whole job: notice, find, decide, do, check, remember, tell. Often the gap is before or after the screen you were asked for.
```text
Don't: a rating form that opens when somebody thinks of it
Do: the evening after the stop, one question: "Wie war's in Venlo?", with the place already filled in
```

### UX-JOB-04 · Rank the jobs · MUST
List the jobs of the app or view, at most five, by how often they occur times how much depends on them. The first gets the start screen, the size and the shortest way. Rare ones may take an extra step.
```text
Don't: six equal tiles on the start screen
Do: the current trip fills the screen, new trip as a button, everything else in the menu
```

### UX-JOB-05 · Design for the situation · MUST
Write down light, noise, hands, time, network, mood, who is watching. Each has a consequence.

| Situation | Consequence |
|---|---|
| on the road, one hand | large targets, no typing, works with poor network |
| at the wheel | nothing to operate. Address the passenger, or voice and the car's own system |
| in a hurry, stressed | one recommendation, not a comparison |
| at home, planning | overview, comparing, more density is fine |
| several people, one account of things | show who entered what, and what is new since last time |
| children, or people new to it | fewer words, nothing that breaks by touching it |
```text
Don't: the same dense table for planning at home and for the search on the motorway
Do: planning shows five stops side by side, "unterwegs" shows the next good one
```

### UX-JOB-06 · Leave out and say so · MUST
For every element: which job does it serve, how often, what would happen without it? "Somebody could need it" is a no. Name in the answer what you left out, so that the user can decide otherwise.
```text
Don't: favourites, sharing, statistics and export, because apps have that
Do: "Teilen habe ich weggelassen. Deine Einträge sieht die Familie ohnehin."
```

### UX-JOB-07 · Newcomers and regulars · SHOULD
Used once a year: guide, explain, one thing at a time. Used every day: short ways, density, remembered settings, keyboard. If both exist, build for the first use and add shortcuts that do not get in the way.
```text
Don't: a five-step assistant that somebody has to go through every day
Do: assistant the first time, afterwards "Wie letztes Mal" as the first choice
```

### UX-JOB-08 · First use reaches the job, not the features · MUST
In a study with 70 people, those who read the introduction slides did no better than those who skipped them (91 against 94 percent), and found the tasks harder. Start with something real: an example trip, a place nearby, the first entry. Explain at the moment something is needed. Ask for account and permissions when it is clear what for.
```text
Don't: three slides, then registration, then permission for location, then an empty map
Do: the map with stops nearby, account only when saving the first entry
```
