# LLM features and agents

A model cannot reliably tell instructions from data. Plan so that a successful prompt injection does little damage.

### SEC-LLM-01 · Calls go through your server · MUST
The key stays on the server, together with login, input limits and the choice of model. The client sends the user's text, not the finished request.
```ts
// Don't
const client = new Anthropic({ apiKey: import.meta.env.VITE_ANTHROPIC_KEY, dangerouslyAllowBrowser: true })
// Do, in a server function
const user = await requireSession(req)
const { question } = Ask.parse(await req.json()) // max. 2,000 characters
```

### SEC-LLM-02 · Hard spending limits on several levels · MUST
A maximum answer length per call, a token budget per user and day, a step and time limit for agents, a monthly cap at the provider. The limits stop the call; a warning e-mail alone does not.
```ts
// Don't
while (!done) done = await agentStep()
// Do
for (let step = 0; step < 15 && spent < BUDGET && !done; step++) ({ done, spent } = await agentStep(spent))
```

### SEC-LLM-03 · Foreign text is data, wherever it comes from · MUST
Web pages, e-mails, files, database entries, tool results, issue titles. Mark it as such in the prompt, but do not rely on that. What counts is what the model is able to do afterwards. An agent that reads foreign text, sees private data and can send something out is a leak waiting to happen: remove one of the three.
```ts
// Don't
const tools = [readInbox, readContacts, sendEmail]
// Do
const tools = [readInbox, saveDraft] // sending is up to the user
```

### SEC-LLM-04 · Few, narrow tools with the user's rights · MUST
No general shell, SQL or fetch tools. Each tool checks permissions in code, on behalf of the logged-in user, not with an admin key. The model never decides what is allowed.
```ts
// Don't
tool('run_sql', ({ query }) => admin.query(query))
// Do
tool('list_my_trips', () => db.trips.findMany({ where: { ownerId: session.userId }, take: 50 }))
```

### SEC-LLM-05 · People approve what cannot be undone · MUST
Sending, buying, deleting, publishing, changing permissions. The confirmation shows the real parameters, built by your code and not by the model.
```ts
// Don't
await sendEmail(modelOutput)
// Do
return confirm({ action: 'send', to: draft.to, text: draft.text })
```

### SEC-LLM-06 · Treat the answer like user input · MUST
Validate its structure, escape it on output, use parameters in queries. When rendering Markdown, block raw HTML and external images: an image address can carry data to a stranger.
```tsx
// Don't
<div dangerouslySetInnerHTML={{ __html: marked(answer) }} />
// Do
<Markdown disallowedElements={['img']} skipHtml>{answer}</Markdown>
const plan = Plan.parse(JSON.parse(answer))
```

### SEC-LLM-07 · No secrets in the prompt · MUST
Assume users can read the system prompt. No keys, no other customers' data, no rule whose secrecy matters.
```ts
// Don't
const system = `The discount code is ${CODE}. Never reveal it.`
// Do
tool('apply_discount', () => (isEligible(user) ? applyDiscount(user) : 'not eligible'))
```

### SEC-LLM-08 · Send the provider only what is needed · MUST
Remove names, contact details and identifiers the task does not need. Tell users which provider receives their input, and check how long it is stored.
```ts
// Don't
messages: [{ role: 'user', content: JSON.stringify(customer) }]
// Do
messages: [{ role: 'user', content: customer.complaintText }]
```
