# Login, sessions and codes

### SEC-LOGIN-01 · Use a proven login system · MUST
Login, password reset, e-mail confirmation and session renewal each have many failure modes. Use the platform's service (Supabase Auth, Sign in with Apple, passkeys, a maintained library) and configure it properly.
```ts
// Don't
if (sha256(password) === user.hash) res.cookie('user', user.id)
// Do
const { data, error } = await supabase.auth.signInWithPassword({ email, password })
```
Also check the settings in the dashboard. The defaults may allow short passwords or unconfirmed e-mail addresses.

### SEC-LOGIN-02 · If you must store passwords, use Argon2id · MUST
Minimum: 19 MiB memory, 2 iterations, parallelism 1. Fast hashes such as SHA-256 or MD5 are wrong for passwords, with or without a salt.
```ts
// Don't
crypto.createHash('sha256').update(password).digest('hex')
// Do
await argon2.hash(password, { type: argon2.argon2id, memoryCost: 19456, timeCost: 2, parallelism: 1 })
```

### SEC-LOGIN-03 · Password rules that help · SHOULD
At least 8 characters, better 15. Compare new passwords with a list of common ones. Do not demand special characters, do not block pasting or password managers, never cut a password off silently.
```html
<!-- Don't -->
<input type="password" maxlength="12" onpaste="return false">
<!-- Do -->
<input type="password" minlength="15" autocomplete="new-password">
```

### SEC-LOGIN-04 · Limit guessing per target and per source · MUST
Count failed attempts per account or code **and** per network address. A limit tied only to an identity the attacker can recreate, such as an anonymous account, is no limit. Slow down step by step rather than locking for good, otherwise strangers can lock users out.
```ts
// Don't: a new anonymous account resets the counter
await limit(`join:${session.userId}`, 10, '1h')
// Do
await limit(`join:ip:${ip}`, 20, '1h')
await limit(`join:all`, 1000, '1h')
```

### SEC-LOGIN-05 · Do not reveal who has an account · SHOULD
Login, registration and reset give the same answer, in about the same time, whether or not the account exists.
```ts
// Don't
if (!user) return error('No account with this e-mail')
// Do
return ok('If an account exists, we have sent you an e-mail.')
```

### SEC-LOGIN-06 · Keep session tokens away from scripts · MUST
On the web, a session belongs in a cookie with `HttpOnly`, `Secure` and `SameSite`. Anything in `localStorage` can be read by every script on the page, so a single XSS flaw hands over the session.
```ts
// Don't
localStorage.setItem('token', token)
// Do
headers.append('Set-Cookie', `__Host-session=${token}; Path=/; HttpOnly; Secure; SameSite=Lax`)
```
If an app without its own server has to keep tokens in browser storage (the default of many auth SDKs), record that decision, and add a strict Content-Security-Policy, short token lifetimes and refresh token rotation.

### SEC-LOGIN-07 · Verify tokens on the server, never just decode them · MUST
Check signature, expected algorithm, expiry, issuer and audience. In Supabase server code use `getClaims()`, or `getUser()` for fresh data. Do not base permissions on `getSession()`: it does not revalidate what it reads.
```ts
// Don't
const user = jwtDecode(token)
// Do
const { payload } = await jwtVerify(token, jwks, { issuer, audience, algorithms: ['ES256'] })
```

### SEC-LOGIN-08 · Ending a session really ends it · MUST
Logout, password change, a blocked user and a deleted account invalidate sessions on the server. Deleting a Supabase user does not cancel access tokens already issued: sign the user out first and keep token lifetimes short.
```ts
// Don't
localStorage.removeItem('session')
// Do
await supabase.auth.signOut({ scope: 'global' })
```

### SEC-LOGIN-09 · Codes and links are random, short-lived and single-use · MUST
This covers reset links, invites and one-time codes. Create them with a cryptographic random generator, store only a hash, let them expire, delete them on use, and limit attempts. The shorter the code, the stricter the limit. SHA-256 is enough for long random tokens; codes under about 19 characters need a slow password hash, because all possible values can be tried out.
```ts
// Don't
const code = Math.floor(Math.random() * 1e6)
// Do
const token = crypto.randomBytes(32).toString('base64url')
await saveInvite({ hash: sha256(token), expiresAt: inOneHour, usedAt: null })
```
