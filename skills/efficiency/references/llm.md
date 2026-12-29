# Features that call a model

State December 2026. Prices, limits and parameters change with every release: open the current page before writing a number into code or a report. Keys, spending limits and foreign text are covered in `rulebook:security`, llm.md.

### EFF-LLM-01 · Look it up, do not remember it · MUST
For the Claude API, load the skill `/claude-api` that comes with Claude Code before writing the call. Common mistakes from memory: `budget_tokens` and a changed `temperature` are rejected by the current models, thinking cannot be switched off on Opus 5.6 and Sonnet 5.6, and their default effort is `medium`. Existing code with a high bill: `/claude-api cost-optimize`.
```ts
// Don't
thinking: { type: 'enabled', budget_tokens: 8000 }, temperature: 0.2
// Do
output_config: { effort: 'low' }
```

### EFF-LLM-02 · Does it need a model at all · MUST
Rules, a query, a regular expression or a library are cheaper, faster and always give the same answer. Use the model for the part that needs language or judgement, and store its answer when the same input can come again.
```text
Don't: send opening hours to a model to find out whether a shop is open
Do: calculate it; ask the model only for free text such as "open until dusk", and keep the answer
```

### EFF-LLM-03 · One call before an agent · MUST
Take the simplest form that does the job: one call, then fixed steps in code, then an agent that decides for itself. In a loop every step sends the whole conversation again, so the cost grows much faster than the number of steps.
```text
Don't: an agent with six tools that sorts receipts into categories
Do: one call per receipt with a fixed output format; code does the rest
```

### EFF-LLM-04 · Fixed part first, changing part last · MUST
The prompt cache compares from the beginning. One different character and everything after it is paid in full. Order: tools, system prompt, examples and documents, then history, then the question. Date, name, ids and settings go into the last message. Sort tools and JSON keys. A cached token costs 5 % of the input price on Opus 5.6 and Sonnet 5.6 and 10 % on Haiku 5.5. Writing it costs 1.25 times the price for 5 minutes and twice the price for an hour.
```ts
// Don't
system: `You help with trips. Now: ${new Date().toISOString()}. User: ${user.name}`
// Do
system: [{ type: 'text', text: RULES, cache_control: { type: 'ephemeral' } }],
messages: [{ role: 'user', content: `Time: ${now}\n\n${question}` }]
```

### EFF-LLM-05 · End the cached part where the shared part ends · SHOULD
Many separate questions about the same rules or document: set the marker at the end of the shared text. The automatic marker sits at the very end and then stores something nobody reads again, which costs more than no cache. A growing conversation: automatic is right. One hour instead of five minutes only pays when the next request usually comes after 5 to 60 minutes.
```ts
// Don't
{ cache_control: { type: 'ephemeral' }, messages: [{ role: 'user', content: guide + question }] }
// Do
content: [{ type: 'text', text: guide, cache_control: { type: 'ephemeral' } }, { type: 'text', text: question }]
```

### EFF-LLM-06 · Prove that the cache works · MUST
It fails silently. Send the same request twice: the second one must report read tokens. Too short is a common reason: at least 512 tokens on the current models, 4,096 on Haiku 4.5. Through OpenRouter, Claude models need `cache_control` as well. Send a `session_id` so that requests stay with the same provider; a fixed `provider.order` switches that off. The number is in `prompt_tokens_details.cached_tokens`.
```ts
// Don't: add cache_control and assume it saves money
// Do
const { cache_read_input_tokens: read, cache_creation_input_tokens: written, input_tokens: full } = answer.usage
```

### EFF-LLM-07 · Only append to a conversation · SHOULD
Do not edit the system prompt, the tools or earlier messages while a conversation runs, and do not switch the model. All of this empties the cache, and current models may reject the request, because their thinking belongs to the unchanged history. Shorten large tool results before they enter for the first time. New instructions come as a further message.
```ts
// Don't
system = system + '\nAnswer briefly from now on.'
// Do
messages.push({ role: 'system', content: 'Answer briefly from now on.' }) // not on Sonnet 5, use a user message there
```

### EFF-LLM-08 · Short answers come from the form · MUST
Output costs five times as much as input. Describe the exact form, with an example or a schema, and leave out reasons nobody reads. `max_tokens` is only the emergency stop: the model does not know it, thinking counts towards it, and a cut-off answer is paid for and useless. Always check `stop_reason`.
```ts
// Don't
max_tokens: 100 // so that it stays short
// Do
output_config: { format: { type: 'json_schema', schema: Category } }, max_tokens: 4000
```

### EFF-LLM-09 · Go down only with a test · MUST
Begin with a model that solves the task safely. Collect 20 to 30 real inputs with the expected result, including the difficult ones. Then lower the effort first, afterwards the model, one step at a time. Compare the cost per correct answer. If failures can be detected, run everything cheaply and repeat only the failures with more effort.
```text
Don't: "Haiku is cheaper, so take Haiku"
Do: a table with one row per setting: correct of 30, cost per correct answer, which inputs failed
```

### EFF-LLM-10 · Nobody is waiting: batch · SHOULD
Nightly jobs, imports, summaries for later: the batch interface costs half, also for cached tokens. Answers come at some point within 24 hours. No tool loops.
```ts
// Don't
for (const review of thousands) await client.messages.create(ask(review))
// Do
await client.messages.batches.create({ requests: thousands.map((r) => ({ custom_id: r.id, params: ask(r) })) })
```

### EFF-LLM-11 · Send what the answer needs · SHOULD
Pictures cost by area, about one token per 28 × 28 pixels: reduce them to what the task needs, 1280 × 720 is about 1,200 tokens. Send the matching section, not the whole document, unless most questions need all of it. Haiku 5.5 costs five times as much per token once a prompt exceeds 100,000 tokens. Count with `count_tokens`; tokenizers of other providers are wrong for Claude.
```text
Don't: a 12-megapixel photo of a receipt, plus the complete history
Do: the receipt cropped and scaled down, plus the list of allowed categories
```

### EFF-LLM-12 · Write down what each call costs · MUST
Store for every call: feature, model, the four token counts (new, cache written, cache read, output), duration, `stop_reason`, and whether the result was used. No prompt text, it may be personal. Without this nobody can say which feature is expensive.
```ts
// Don't
console.log('AI done')
// Do
log.info({ feature: 'receipt', model, ...tokens(answer.usage), ms, stop: answer.stop_reason })
```
