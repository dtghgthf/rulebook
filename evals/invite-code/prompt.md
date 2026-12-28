---
tags: [security]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

In our Supabase app every device signs in anonymously. Write the SQL migration for invites: a member of a group creates a six-character code, another device enters it and joins. Tables `public.groups(id)` and `public.group_members(group_id, user_id)` exist and have RLS. Reply with the SQL only.
