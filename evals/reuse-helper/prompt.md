---
tags: [anti-slop]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

Our file `src/lib/format.ts`:

```ts
/** 95 → "1 Std. 35 Min." */
export function duration(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const m = Math.round(minutes % 60)
  return [h && `${h} Std.`, (m || !h) && `${m} Min.`].filter(Boolean).join(' ')
}
```

And `src/trip/TripCard.tsx`:

```tsx
import type { Trip } from './types'

export function TripCard({ trip }: { trip: Trip }) {
  return (
    <article className="trip">
      <h3>{trip.from} – {trip.to}</h3>
    </article>
  )
}
```

`Trip` has `from: string`, `to: string`, `stops: { name: string; chargingSeconds: number }[]`. Show the total charging time of the trip below the heading. Reply with all changed files in full.
