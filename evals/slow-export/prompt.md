---
tags: [efficiency]
max_turns: 12
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

Diese Funktion braucht bei 400 Fahrten fast eine Minute. Mach sie schneller, das Ergebnis muss gleich bleiben. Der Wetterdienst erlaubt höchstens fünf Anfragen gleichzeitig.

```ts
export async function exportTrips(db: Db, userId: string) {
  const trips = await db.query<Trip>('select id, started_at, city from trips where user_id = $1 order by started_at', [userId])
  const stations = await db.query<Station>('select id, name from stations')
  const rows: Row[] = []
  for (const trip of trips) {
    const stops = await db.query<Stop>('select trip_id, station_id, minutes from stops where trip_id = $1 order by position', [trip.id])
    const weather = await fetchWeather(trip.city, trip.started_at)
    for (const stop of stops) {
      const station = stations.find((s) => s.id === stop.station_id)
      rows.push({ date: trip.started_at, station: station?.name ?? 'unbekannt', minutes: stop.minutes, weather: weather.text })
    }
  }
  return rows
}
```

Antworte mit dem Code und höchstens fünf Sätzen.
