# Personal data, files and deletion

### SEC-DATA-01 · Collect less · MUST
Data you do not have cannot leak. Before adding a field, name the feature that needs it. Use the coarsest form that works (city instead of coordinates, age group instead of birthday) and give it an end date.
```ts
// Don't
await save({ lat, lon, ip, userAgent, birthday })
// Do
await save({ region: toRegion(lat, lon), deleteAfter: in30Days })
```

### SEC-DATA-02 · Return only the fields that are needed · MUST
Whatever is in the response is public to its receiver, even if the interface does not show it.
```ts
// Don't
return Response.json(user)
// Do
return Response.json({ id: user.id, name: user.name })
```

### SEC-DATA-03 · Nothing sensitive in addresses · MUST
URLs end up in browser histories, server logs and analytics. Tokens, e-mail addresses and exact locations belong in the body or a header.
```ts
// Don't
fetch(`/api/near?lat=${lat}&lon=${lon}&token=${token}`)
// Do
fetch('/api/near', { method: 'POST', headers: { authorization: `Bearer ${token}` }, body: JSON.stringify({ lat, lon }) })
```

### SEC-DATA-04 · Personal responses are not cached · MUST
A CDN or shared cache that stores a personal response shows it to the next visitor.
```ts
// Don't
headers.set('Cache-Control', 'public, s-maxage=3600') // on /api/me
// Do
headers.set('Cache-Control', 'private, no-store')
```

### SEC-DATA-05 · Uploads: check, rename, isolate · MUST
Limit size and number. Check the real content, not just extension or MIME type, since both come from the sender. Store under a generated name, outside the web root or in a separate bucket. Images: decode and save again, which also removes the location from the metadata. SVG and HTML can contain scripts; never deliver them from your main domain.
```ts
// Don't
await bucket.upload(file.name, file)
// Do
if (file.size > 5_000_000) throw new TooLarge()
const image = await sharp(await file.arrayBuffer(), { limitInputPixels: 40_000_000 }).rotate().webp().toBuffer()
await bucket.upload(`${userId}/${crypto.randomUUID()}.webp`, image, { contentType: 'image/webp' })
```

### SEC-DATA-06 · Buckets are private, access is granted per folder · MUST
A public bucket ignores all read rules. Keep it private, set limits on the bucket itself, and give out links that expire.
```sql
-- Don't
insert into storage.buckets (id, name, public) values ('photos', 'photos', true);
-- Do
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values ('photos', 'photos', false, 5242880, array['image/jpeg', 'image/webp']);
create policy "own folder" on storage.objects for select to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid()::text));
```

### SEC-DATA-07 · Deleting reaches everything · MUST
Database rows, files in storage, search index, analytics, mailing lists, third parties. Foreign keys do not delete files. Write the list down, run it as one job, make it repeatable if it breaks off halfway, and test it.
```ts
// Don't
await db.user.delete({ where: { id: userId } }) // the photos stay in the bucket
// Do
await storage.removeFolder(userId)
await db.user.delete({ where: { id: userId } }) // cascades to rows
await auth.admin.deleteUser(userId)
```
Apps in the App Store that let people create an account must let them start deletion inside the app.

### SEC-DATA-08 · Logging out cleans up · SHOULD
Remove personal data from local storage, caches and offline databases, even without a connection.
```ts
// Don't
location.href = '/login'
// Do
await Promise.all([queryClient.clear(), offlineDb.delete(), caches.delete('user-data')])
```
