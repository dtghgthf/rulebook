# Secrets, dependencies and configuration

### SEC-SECRET-01 · No secrets in code or Git · MUST
Keys live in the platform's environment variables or a secrets manager, locally in an ignored `.env`. `.env.example` lists names only. A secret that was ever committed or pasted somewhere public counts as stolen: **replace it first**, then clean up. Deleting it from the latest commit is not enough.
```ts
// Don't
const client = new Service({ apiKey: 'live_3f9a…' })
// Do
const apiKey = process.env.SERVICE_KEY
if (!apiKey) throw new Error('SERVICE_KEY is missing')
```

### SEC-SECRET-02 · Nothing secret in the client · MUST
Everything in a web bundle or an app can be read. Variables starting with `VITE_`, `NEXT_PUBLIC_`, `EXPO_PUBLIC_`, `PUBLIC_` or `REACT_APP_` end up there. Secret keys stay on the server, and the client calls your server.
```bash
# Don't
VITE_SUPABASE_SERVICE_ROLE_KEY=...
# Do
VITE_SUPABASE_PUBLISHABLE_KEY=...   # public by design, RLS protects the data
SUPABASE_SECRET_KEY=...             # server only
```
Prove it: build the app and search the output for the first characters of each secret.

### SEC-SECRET-03 · Smallest key that does the job · MUST
Separate keys for development, preview and production, and one per service. Use restricted keys (read-only, one project, allowed domains, a spending limit) wherever the vendor offers them.
```ts
// Don't: full access for a public list
const db = createClient(url, process.env.SUPABASE_SECRET_KEY!)
// Do: public data with the public key and RLS
const db = createClient(url, process.env.SUPABASE_PUBLISHABLE_KEY!)
```

### SEC-SECRET-04 · Keep secrets and personal data out of logs · MUST
No passwords, tokens, keys, session IDs, full request bodies or headers. This includes error trackers and analytics.
```ts
// Don't
console.log('login', req.headers, body)
// Do
console.log('login failed', { ref, reason: 'bad_password' })
```

### SEC-SECRET-05 · Check a package before you install it · MUST
Models invent package names, and attackers register them. Before installing, confirm on the registry that the name is exact, the linked repository is the real project, and it is maintained. Prefer packages already in use here or a few lines of own code.
```bash
# Don't
npm install supabase-auth-helper-react
# Do
npm view @supabase/ssr repository.url time.modified maintainers
```

### SEC-SECRET-06 · Reproducible installs, known gaps closed · MUST
Commit the lockfile, use `npm ci` in builds, run `npm audit` before a release. Do not jump on versions that are only hours old, unless they fix a vulnerability you have. Allow install scripts only where needed.
```bash
# Don't, in a build
npm install --force
# Do
npm ci && npm audit --omit=dev --audit-level=high
```

### SEC-SECRET-07 · Set the security headers · SHOULD
A strict Content-Security-Policy is the second line of defence against XSS. Start closed and open only what is needed.
```http
# Don't
Content-Security-Policy: default-src *; script-src * 'unsafe-inline' 'unsafe-eval'
# Do
Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

### SEC-SECRET-08 · Never switch off certificate checks · MUST
A certificate error is a finding, not an obstacle. Fix the certificate, or trust the one specific CA.
```ts
// Don't
new https.Agent({ rejectUnauthorized: false })
// Do
new https.Agent({ ca: readFileSync('internal-ca.pem') })
```

### SEC-SECRET-09 · Random and encrypted with standard tools · MUST
Anything that must not be guessed comes from a cryptographic generator with at least 128 bits. `Math.random()` and timestamps are predictable. Encrypt with an authenticated mode such as AES-GCM through the platform's API, never reuse a nonce, never design your own scheme.
```ts
// Don't
const id = Date.now().toString(36) + Math.random().toString(36)
// Do
const id = crypto.randomBytes(16).toString('hex')
```

### SEC-SECRET-10 · No development leftovers in production · MUST
No debug mode, test accounts, open preview with real data, reachable `.git` folder, or public source maps unless you want them public.
```ts
// Don't
if (password === 'test123' || process.env.DEBUG) return login(adminUser)
// Do
if (process.env.NODE_ENV !== 'production') registerDevTools()
```

### SEC-SECRET-11 · Build pipelines get few rights · SHOULD
Set `permissions` explicitly, pin foreign actions to a commit, and never run code from foreign pull requests with access to secrets.
```yaml
# Don't
- uses: someone/deploy@main
# Do
permissions:
  contents: read
steps:
  - uses: someone/deploy@<full commit sha> # v2.3.1
```
