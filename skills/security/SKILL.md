---
name: security
description: Security rules for web, backend and mobile code. Use BEFORE writing or changing anything that touches login or sessions, permissions, database access or RLS policies, SQL, API routes or serverless functions, forms or other user input, file uploads, API keys or environment variables, webhooks, cron endpoints, payments, personal data, deep links, tokens stored on a device, or features that call an LLM. Also use for security reviews and before a release.
---

# Security

Assume every request is hand-written by an attacker who has read the client code. Whatever the client checks, hides or promises does not count.

## How to use this chapter

1. Name what the change exposes: who can call it, what they can read or change, what it costs you.
2. Open the detail files that match. Usually one or two, never all of them.
3. Build it, then prove the denial case: show that the wrong user, no user and a broken input are rejected.

| The change touches | Open |
|---|---|
| Who may see or change what, database policies, roles, sharing | [authorization.md](references/authorization.md) |
| Sign-up, login, passwords, sessions, tokens, invite or reset codes | [login.md](references/login.md) |
| User input, SQL, HTML output, URLs, file paths, redirects | [input.md](references/input.md) |
| API routes, server functions, CORS, limits, errors, webhooks, cron | [api.md](references/api.md) |
| Keys, environment variables, dependencies, headers, TLS, randomness, CI | [secrets.md](references/secrets.md) |
| Uploads, personal data, deletion, caching, logs | [data.md](references/data.md) |
| iOS or Android app code | [mobile.md](references/mobile.md) |
| Calling an LLM, agents, tools, RAG | [llm.md](references/llm.md) |

## Always, without opening a file

- **SEC-01** Decide permissions on the server, for the specific record, on every request. Being logged in is not permission.
- **SEC-02** Deny by default. A failed or crashed check means no.
- **SEC-03** Secrets never reach a client, a repository, a log or a prompt.
- **SEC-04** User input never becomes code: parameters for SQL, text for HTML, argument lists for processes.
- **SEC-05** Everything that costs money, quota or heavy work has a limit per caller and a limit in total.
- **SEC-06** Use the platform's proven building blocks for login, encryption and payments. Do not invent your own.
- **SEC-07** Never weaken a protection to make an error disappear (switching off RLS, TLS checks, CORS, signature checks). Find the cause.

## Traps AI-written code falls into

- The user interface hides a button, but the endpoint behind it checks nothing.
- The API route is limited, but the database behind it can be called directly with the public key.
- A policy says `to authenticated using (true)`: any stranger who signs up can read everything.
- A custom header or a user agent is treated as proof that the request comes from the own app.
- The check runs, but its result is only logged.
- An "admin" flag is read from data the user can edit.
- The happy path is tested, the forbidden one is not.
- A package is installed because its name sounds right, without checking that it is the real one.

## Security review

1. List the entry points: routes, server functions, database functions and tables reachable with a public key, storage buckets, webhooks, cron, deep links.
2. For each one: who may call it, where that is enforced, what limits it.
3. Follow secrets and personal data: where they enter, where they are stored, who receives them, how they are deleted.
4. Run the automatic check: `node ${CLAUDE_PLUGIN_ROOT}/scripts/check.mjs <folder>`. It finds patterns, not logic errors; a clean run is not a pass.
5. Report per finding: rule ID, file and line, what an attacker does with it, severity, fix. Leave out what you could not confirm, or mark it as unconfirmed.

Severity: **critical** = foreign data or money at risk without special access. **high** = same, but needs an account or a second flaw. **medium** = outage, cost or limited exposure. **low** = hardening.

## Exceptions

MUST rules have no silent exceptions. If a project has to deviate, write the reason next to the code: `rulebook-ignore SEC-XXX-NN: reason`.
