# Code

Generated code often passes the tests and is still slow. A study from 2026 names the usual reasons: an unsuitable function where a fitting one exists, a missed shortcut in the algorithm, work repeated inside a loop. Numbers marked "measured" come from our own small test (Node 22, Python with SQLite); they show the order of magnitude, not a promise.

### EFF-CODE-01 · Collect, then ask once · MUST
No query and no request per element of a list. Gather the keys, ask once, assign afterwards. This also hides in ORMs, in components that each load their own data, and in database functions called per row. Measured without any network: 100 single queries on 200,000 rows took 546 ms, with an index 4 ms. Over a network every query adds its round trip.
```ts
// Don't
for (const trip of trips) trip.stops = await db.query('select * from stops where trip_id = $1', [trip.id])
// Do
const { rows } = await db.query('select id, trip_id, name from stops where trip_id = any($1)', [trips.map((t) => t.id)])
const byTrip = Object.groupBy(rows, (s) => s.trip_id)
```

### EFF-CODE-02 · Wait for independent things together, with a limit · MUST
What does not need the previous result starts at the same time. Measured: 20 waits of 40 ms took 812 ms in a row and 40 ms together. For foreign services set a limit of a few at once, otherwise you run into their rate limit. Use `Promise.allSettled` when one failure must not lose the rest.
```ts
// Don't
const user = await loadUser(id)
const trips = await loadTrips(id)
// Do
const [user, trips] = await Promise.all([loadUser(id), loadTrips(id)])
for (const part of chunk(places, 5)) results.push(...(await Promise.all(part.map(lookUp))))
```

### EFF-CODE-03 · Look up by key inside a loop · MUST
`find`, `includes`, `indexOf` or a list lookup within a loop multiplies both sizes. Build a `Map`, `Set` or dictionary once. The same goes for `{ ...acc }` in `reduce`, which copies everything on every step. Measured with 20,000 rows and 10,000 wanted ids: 259 ms against 2 ms. With 20 entries there was no difference, so leave short fixed lists alone.
```ts
// Don't
rows.filter((r) => wanted.includes(r.id))
rows.reduce((acc, r) => ({ ...acc, [r.id]: r }), {})
// Do
const set = new Set(wanted)
rows.filter((r) => set.has(r.id))
Object.fromEntries(rows.map((r) => [r.id, r]))
```

### EFF-CODE-04 · Let the database do its work · MUST
Filter, count, sort and add up there, and fetch only the columns in use. Measured with 500,000 rows: counting by fetching took 365 ms, `count(*)` 1 ms. Every column used for searching or joining in a growing table needs an index; look at the query plan instead of guessing.
```sql
-- Don't: select * from visits;  then filter and count in the program
-- Do
select place_id, count(*) from visits where visited_at >= $1 group by place_id;
```

### EFF-CODE-05 · Every list has an end · MUST
Every query and every endpoint that returns a list has a maximum, enforced on the server. For long lists continue after the last key instead of skipping rows: the database reads skipped rows too. Measured at row 400,000: 4.8 ms with `offset`, 0.01 ms after the last id. Add the id as a second sort key when the first one can repeat.
```sql
-- Don't
select id, name from places order by id limit 20 offset 400000;
-- Do
select id, name from places where id > $1 order by id limit 20;
```

### EFF-CODE-06 · Build expensive things once · SHOULD
Formatters, regular expressions, clients, database connections and parsed configuration are created outside the loop or the request. Measured for 5,000 numbers: 129 ms with a new `Intl.NumberFormat` each time, 2 ms with one.
```ts
// Don't
rows.map((r) => new Intl.NumberFormat('de-DE', euro).format(r.price))
// Do
const price = new Intl.NumberFormat('de-DE', euro)
rows.map((r) => price.format(r.price))
```

### EFF-CODE-07 · Do not load large files whole · SHOULD
Read, change and write in pieces when the size is not limited: exports, imports, logs, uploads. Measured with 67 MB of JSON lines: 149 MB of memory for the whole file, less than 1 MB line by line. Write to the database in groups of some hundred to a thousand rows, neither singly nor all at once.
```python
# Don't
for line in open(path).read().split("\n"): handle(json.loads(line))
# Do
with open(path) as f:
    for line in f: handle(json.loads(line))
```

### EFF-CODE-08 · A cache has four answers · MUST
What is the key, when does it expire, how large may it grow, what happens on a change. If one is missing, leave the cache out. Results for one person carry that person in the key or are not shared at all. Fix the slow query first, then think about a cache.
```ts
// Don't
const cache = new Map() // grows forever, never expires, same for all
cache.set(route, stops)
// Do
cache.set(`${familyId}:${route}`, stops, { ttl: 10 * 60_000 }) // LRU, max. 500 entries, deleted when a stop changes
```

### EFF-CODE-09 · Stop work nobody is waiting for · SHOULD
Cancel the previous request when a new one replaces it, wait 200 to 300 ms after typing, pause polling while the tab or app is in the background. Prefer a push or a longer interval to polling every second.
```ts
// Don't
input.oninput = () => search(input.value)
// Do
running?.abort()
running = new AbortController()
fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: running.signal })
```

### EFF-CODE-10 · Handle paid and limited services with care · MUST
Look up quota and price before writing the call. Keep results as long as the terms allow, merge equal requests that run at the same time, round inputs so that near-identical requests match. Every call has a timeout. Repeat only what can succeed (429, 502, 503, 504, lost connection), at most three times, with growing pauses, and respect `Retry-After`. Count usage on the server for all users together. Tests use recorded answers.
```ts
// Don't
while (true) try { return await route(from, to) } catch {}
// Do
const key = [from, to].map((p) => `${p.lat.toFixed(4)},${p.lon.toFixed(4)}`).join('>')
return (await stored(key)) ?? (await withinDailyQuota(() => route(from, to, AbortSignal.timeout(8000))))
```

### EFF-CODE-11 · No tricks without a number · MUST
Unreadable code for speed needs a measurement next to it. Much that looks faster is not: finding the maximum of 20,000 rows took 0.67 ms with sorting and 0.60 ms with a loop. Memoising, worker threads, bit tricks and hand-written loops come last, after queries, data amount and algorithm.
```ts
// Don't
const half = n >> 1 // faster
// Do
const half = Math.floor(n / 2)
```
