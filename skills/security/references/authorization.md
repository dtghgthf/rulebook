# Authorization: who may see and change what

### SEC-AUTHZ-01 · Check the record, not just the login · MUST
Changing an ID in a request is the simplest attack there is. Every read, update and delete proves that this user may touch this record. Unguessable IDs help, but they are not a permission check.
```ts
// Don't: any logged-in user reads any invoice
const invoice = await db.invoice.findUnique({ where: { id } })
// Do: ownership is part of the query
const invoice = await db.invoice.findFirst({ where: { id, ownerId: session.userId } })
if (!invoice) return new Response('Not found', { status: 404 })
```
Prove it: user B requests user A's ID and gets 404 or 403.

### SEC-AUTHZ-02 · Guard every function, deny by default · MUST
A hidden button is not protection. Admin and internal functions check the role on the server, and new routes are closed until opened on purpose.
```ts
// Don't
export async function POST(req: Request) { return deleteUser(await req.json()) }
// Do
export async function POST(req: Request) {
  const session = await requireRole(req, 'admin') // throws, and the handler answers 403
  return deleteUser(parse(await req.json()), session)
}
```
Prove it: call the endpoint without a session and with a normal account.

### SEC-AUTHZ-03 · Name the fields a caller may write · MUST
Passing the request body straight to the database lets callers set `role`, `ownerId` or `price`.
```ts
// Don't
await db.user.update({ where: { id: me }, data: body })
// Do
const { displayName, locale } = ProfileUpdate.parse(body)
await db.user.update({ where: { id: me }, data: { displayName, locale } })
```

### SEC-AUTHZ-04 · Permissions live in data only the server can change · MUST
Roles, plans and prices come from the server's own tables or from claims only the server can set. In Supabase that is `app_metadata`; users can edit `user_metadata` themselves. Claims in a token stay stale until it is refreshed, so check critical rights against the database.
```sql
-- Don't
using ((auth.jwt() -> 'user_metadata' ->> 'role') = 'admin')
-- Do
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
```

## Databases that clients reach directly (Supabase, PostgREST)

The public key is public. Whatever `anon` and `authenticated` may do, a stranger may do.

### SEC-AUTHZ-05 · RLS on every exposed table, with an ownership condition · MUST
`to authenticated` only says that somebody is logged in. The condition decides which rows.
```sql
-- Don't
create policy "read" on public.notes for select to authenticated using (true);
-- Do
alter table public.notes enable row level security;
create policy "read own" on public.notes for select to authenticated
  using ((select auth.uid()) = user_id);
```
`using (true)` is fine only for data that is meant to be public. Say so in a comment.

### SEC-AUTHZ-06 · UPDATE policies need `using` and `with check` · MUST
`using` picks the rows, `with check` tests the result. State both, so nobody can hand a row to someone else. An UPDATE also needs a SELECT policy, otherwise it silently changes nothing.
```sql
-- Don't: only one half
create policy "edit own" on public.notes for update to authenticated
  using ((select auth.uid()) = user_id);
-- Do
create policy "edit own" on public.notes for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
```

### SEC-AUTHZ-07 · `security definer` functions are public endpoints until locked · MUST
They run with the owner's rights and skip RLS, and Postgres lets everyone execute new functions. Never use one just to get rid of a permission error. If you need one: private schema, empty `search_path`, its own permission check, explicit grants.
```sql
-- Don't
create function public.close_account(uid uuid) returns void language sql security definer
  as $$ delete from accounts where id = uid $$;
-- Do
create function private.close_account() returns void language plpgsql
  security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in' using errcode = '42501'; end if;
  delete from public.accounts where id = auth.uid();
end $$;
revoke all on function private.close_account() from public, anon;
grant execute on function private.close_account() to authenticated;
```

### SEC-AUTHZ-08 · Views follow the caller's rights · MUST
A normal view runs with its owner's rights and bypasses RLS.
```sql
-- Don't
create view public.team_notes as select * from public.notes;
-- Do (Postgres 15 or newer)
create view public.team_notes with (security_invoker = true) as select * from public.notes;
```

### SEC-AUTHZ-09 · Test the forbidden cases · MUST
Permission bugs do not show up in normal use. Every permission gets an automated test for: no login, wrong user, wrong role, and a user who has just been removed.
```ts
// Don't: only the owner is tested
expect(await as(owner).read(note)).toBeDefined()
// Do
expect(await as(stranger).read(note)).toBeNull()
expect(await as(nobody).read(note)).toBeNull()
await expect(as(stranger).update(note, { user_id: stranger.id })).rejects.toThrow()
```
