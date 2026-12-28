# API routes and server functions

### SEC-API-01 · Limit everything that costs something · MUST
Search, login, uploads, e-mails, exports and anything that calls a paid service gets a limit per caller. Use the platform's firewall or a shared store. Counters in the memory of a serverless function do not work, because each instance counts for itself. Know what your limiter counts: Vercel's firewall counts per region, so a distributed caller gets the limit several times over. A hard total needs one shared store.
```ts
// Don't
const hits = new Map<string, number>()
// Do
const { success } = await ratelimit.limit(`search:${ip}`)
if (!success) return new Response('Too many requests', { status: 429 })
```
Take the address from the header your platform sets itself, not from one the caller can send.

### SEC-API-02 · Protect third-party quotas twice · MUST
A quota shared by all users (maps, routing, e-mail, LLM) needs a limit per caller **and** a daily cap in total, plus a sensible answer once it is used up. Cache results that repeat.
```ts
// Don't
return fetch(PAID_API, { headers: { authorization: KEY } })
// Do
if (!(await perCaller.limit(ip)).success || !(await perDay.limit('routing')).success) return busy()
```

### SEC-API-03 · Look for the side entrance · MUST
A limit or check on your API route protects nothing if the same data can be fetched directly: database functions callable with the public key, open storage buckets, old API versions, preview deployments.
```sql
-- Don't: the route is limited, but anyone can call this directly
grant execute on function public.search_along_route(jsonb) to anon;
-- Do: only the server calls it
revoke all on function public.search_along_route(jsonb) from public, anon, authenticated;
grant execute on function public.search_along_route(jsonb) to service_role;
```
Prove it: call the database with only the public key and see what answers.

### SEC-API-04 · A header is not proof of identity · MUST
Browsers send `Origin` honestly; every other program sends whatever it likes. An `Origin` check or an own header such as `x-my-app` stops foreign websites, not scripts. Never let it replace login or limits.
```ts
// Don't
if (req.headers.has('x-my-app')) return handle(req)
// Do
await limitByIp(req)
const session = await requireSession(req)
```

### SEC-API-05 · CORS: exact origins or none at all · MUST
No CORS header is the safe default. Never echo the caller's origin unchecked, never allow `null`, never compare with `endsWith` or `includes`.
```ts
// Don't
headers.set('Access-Control-Allow-Origin', req.headers.get('origin')!)
// Do
const origin = req.headers.get('origin')
if (origin && ALLOWED.has(origin)) headers.set('Access-Control-Allow-Origin', origin)
headers.append('Vary', 'Origin')
```

### SEC-API-06 · With cookies: stop forged requests · MUST
If a cookie logs the user in, other websites can trigger requests in the user's name (CSRF). GET never changes anything. For everything else use the framework's CSRF protection, or check `Origin` / `Sec-Fetch-Site`. `SameSite` is an addition, not a replacement.
```ts
// Don't
export const GET = () => deleteAccount()
// Do
export async function POST(req: Request) {
  if (req.headers.get('origin') !== APP_ORIGIN) return new Response(null, { status: 403 })
  return deleteAccount(await requireSession(req))
}
```

### SEC-API-07 · Errors: little outside, enough inside, and closed · MUST
Callers get a general message and a reference number. Details go to the log, without secrets. If a security check throws, the answer is no.
```ts
// Don't
catch (e) { return Response.json({ error: String(e) }, { status: 500 }) }
// Do
catch (e) {
  const ref = crypto.randomUUID()
  console.error(ref, e)
  return Response.json({ error: 'Something went wrong', ref }, { status: 500 })
}
```

### SEC-API-08 · Cap size, amount and time · MUST
Maximum body size, maximum list length, page size with an upper bound, timeouts for database and outgoing calls.
```ts
// Don't
const rows = await list({ limit: Number(params.get('limit')) })
// Do
const limit = Math.min(Math.max(Number(params.get('limit')) || 20, 1), 100)
```

### SEC-API-09 · Webhooks: verify the signature on the raw body · MUST
Check the signature before parsing, with the vendor's library or a constant-time comparison. Reject old timestamps. Vendors deliver twice, so process each event ID only once.
```ts
// Don't
const event = await req.json(); await fulfil(event)
// Do
const event = stripe.webhooks.constructEvent(await req.text(), req.headers.get('stripe-signature')!, SECRET)
if (await firstTime(event.id)) await fulfil(event)
```

### SEC-API-10 · Cron and internal endpoints are locked · MUST
They have public addresses. Require a secret, and refuse if the secret is not configured.
```ts
// Don't: without CRON_SECRET, "Bearer undefined" gets in
if (auth !== `Bearer ${process.env.CRON_SECRET}`) return denied()
// Do
const secret = process.env.CRON_SECRET
if (!secret || auth !== `Bearer ${secret}`) return denied()
```

### SEC-API-11 · Check and change in one step · MUST
Two requests at the same moment both pass a "check first, write later". Let the database decide: a unique constraint, a conditional update, a transaction with a lock. This matters for balances, vouchers, seats and "only once".
```ts
// Don't
if (voucher.usedAt === null) await db.voucher.update({ where: { id }, data: { usedAt: now } })
// Do
const { count } = await db.voucher.updateMany({ where: { id, usedAt: null }, data: { usedAt: now } })
if (count === 0) throw new AlreadyUsed()
```
