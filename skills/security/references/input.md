# Input and output

### SEC-INPUT-01 · Validate where data enters the server · MUST
Describe the expected shape once and reject everything else: type, length, range, allowed values. Client-side validation is a courtesy to the user, not protection. TypeScript types do not exist at runtime.
```ts
// Don't
const { amount, note } = (await req.json()) as Order
// Do
const Order = z.object({ amount: z.number().int().min(1).max(100), note: z.string().max(500) }).strict()
const { amount, note } = Order.parse(await req.json())
```

### SEC-INPUT-02 · Queries take parameters · MUST
Never build SQL from strings. Table and column names cannot be parameters, so pick them from a fixed list.
```ts
// Don't
await db.query(`select * from users where email = '${email}' order by ${sort}`)
// Do
const column = { name: 'name', date: 'created_at' }[sort] ?? 'name'
await db.query(`select * from users where email = $1 order by ${column}`, [email]) // rulebook-ignore SEC-INPUT-02: column comes from a fixed list
```

### SEC-INPUT-03 · Start programs without a shell · MUST
```ts
// Don't
exec(`git log -- ${file}`)
// Do
execFile('git', ['log', '--', file])
```
In Python, pass a list to `subprocess.run` and leave `shell` off. If the value could begin with `-`, make sure the program cannot read it as an option.

### SEC-INPUT-04 · Show text as text · MUST
Frameworks escape by default. Whoever goes around that has to sanitise. If HTML is unavoidable (editor, Markdown), run it through a maintained sanitiser right before output.
```tsx
// Don't
<div dangerouslySetInnerHTML={{ __html: comment }} />
// Do
<div>{comment}</div>
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }} />
```

### SEC-INPUT-05 · Links from users: allow only known protocols · MUST
`javascript:` and `data:` links run code. Escaping does not help here.
```ts
// Don't
<a href={profile.website}>
// Do
const url = URL.parse(profile.website)
const href = url && ['https:', 'http:'].includes(url.protocol) ? url.href : undefined
```

### SEC-INPUT-06 · File paths come from the server · MUST
Store files under generated names. If a name from outside is needed, resolve the full path and check that it stays inside the intended folder.
```ts
// Don't
readFile(`./uploads/${req.query.name}`)
// Do
const base = path.resolve('uploads')
const file = path.resolve(base, name)
if (!file.startsWith(base + path.sep)) throw new Forbidden()
```

### SEC-INPUT-07 · Fetching addresses from users: check the target · MUST
Otherwise your server reads internal systems on behalf of a stranger (SSRF). Best: an allowlist of hosts. If any address must be possible: only `https`, resolve the name, reject private and link-local ranges, connect to exactly the address you checked, and do not follow redirects blindly.
```ts
// Don't
await fetch(body.imageUrl)
// Do
const url = new URL(body.link)
if (url.protocol !== 'https:' || !ALLOWED_HOSTS.has(url.hostname)) throw new BadRequest()
await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(5000) })
```
Short links (`maps.app.goo.gl` and the like) have to be followed. Follow them step by step and check the host at every hop.

### SEC-INPUT-08 · Never execute data · MUST
No `eval`, no `new Function`, no `pickle` or unsafe YAML loaders on foreign data.
```python
# Don't
config = yaml.load(text, Loader=yaml.Loader)
# Do
config = yaml.safe_load(text)
```

### SEC-INPUT-09 · Redirect only to known targets · SHOULD
A `?next=` parameter that accepts any address turns your domain into a phishing helper.
```ts
// Don't
return Response.redirect(params.get('next'))
// Do
const next = new URL(params.get('next') ?? '/', origin)
return Response.redirect(next.origin === origin ? next : new URL('/', origin))
```

### SEC-INPUT-10 · Check messages from other windows · MUST
```ts
// Don't
window.addEventListener('message', (e) => apply(e.data))
// Do
window.addEventListener('message', (e) => {
  if (e.origin !== 'https://pay.example.com') return
  apply(Message.parse(e.data))
})
```
