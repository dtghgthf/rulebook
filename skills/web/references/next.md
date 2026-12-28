# Next.js 16

Read `node_modules/next/dist/docs/` for the installed version before using an API you are not sure about. The state here is 16.5.

### WEB-NEXT-01 · What was renamed or removed · MUST
| Before | Now |
|---|---|
| `params.id`, `cookies()`, `headers()`, `searchParams` read directly | always `await` |
| `middleware.ts`, `export function middleware` | `proxy.ts`, `export function proxy`, Node runtime only. For edge keep `middleware` |
| `revalidateTag('x')` | `revalidateTag('x', 'max')`, or `updateTag('x')` in a server action |
| `experimental.ppr`, `dynamicIO`, `useCache` | `cacheComponents: true` |
| `next lint` | ESLint or Biome directly. `next build` no longer lints |
| `images.domains` | `images.remotePatterns` |
| `serverRuntimeConfig`, `publicRuntimeConfig` | environment variables |
| `unstable_cacheLife`, `unstable_cacheTag` | without the prefix |

Turbopack is the default for dev and build, and a custom `webpack` config makes the build fail. Parallel routes need a `default.tsx`. `quality` on images other than 75 has to be allowed in `images.qualities`.
```tsx
// Don't
export default function Page({ params }: { params: { id: string } }) { return <Trip id={params.id} /> }
// Do
export default async function Page(props: PageProps<'/trips/[id]'>) { const { id } = await props.params; return <Trip id={id} /> }
```

### WEB-NEXT-02 · Decide for each piece of data: static, cached or fresh · MUST
With Cache Components (default in new projects) nothing is cached unless you say so. Cached: `'use cache'` with a `cacheLife`. Fresh, or dependent on cookies or the address: inside `<Suspense>`, otherwise it holds up the whole route.
```tsx
// Don't: reads the cookie at the top of the page, everything waits
// Do
async function Prices() { 'use cache'; cacheLife('hours'); return <PriceList rows={await loadPrices()} /> }
<Suspense fallback={<p>Reisen werden geladen …</p>}><MyTrips /></Suspense>
```

### WEB-NEXT-03 · Know where the cache lives · MUST
At run time `'use cache'` keeps results in memory, and on serverless hosting that rarely survives until the next request. For a limit on expensive calls use `'use cache: remote'` or a store of your own. Arguments become part of the key: never pass more than the result depends on, and never cache personal data without the user in the key.
```ts
// Don't: 'use cache' as protection for an API with 500 calls a day
// Do
async function route(from: string, to: string) { 'use cache: remote'; cacheLife('days'); return callRoutingApi(from, to) }
```

### WEB-NEXT-04 · After a change the user sees the change · MUST
`updateTag` in a server action: the person who changed something sees it at once. `revalidateTag(tag, 'max')`: others get the old version once more while the new one is made.
```ts
// Don't
await db.visit.update(data); revalidateTag('visits')
// Do
await db.visit.update(data); updateTag(`visits-${userId}`)
```

### WEB-NEXT-05 · The client border as far out as possible · SHOULD
`'use client'` on the small interactive part, not on the page. Server components call the data function directly, not their own API route. Only pass the fields that are shown: everything passed to a client component is sent to the browser.
```tsx
// Don't
<Profile user={await db.user.find(id)} />
// Do
<Profile name={user.name} image={user.image} />
```

### WEB-NEXT-06 · No request data in module variables · MUST
On the server a module is shared by all requests that run at the same time. A user stored there turns up in somebody else's answer.
```ts
// Don't
let currentUser: User | null = null
// Do
const user = await getUser() // per request, passed on as an argument
```

### WEB-NEXT-07 · Static pages stay static · SHOULD
Check the build output after changes: a page that was static and is now dynamic usually has a `cookies()` or `headers()` in the layout.
```text
Don't: the greeting with the user name is read in the root layout
Do: the greeting is a component of its own inside Suspense
```
