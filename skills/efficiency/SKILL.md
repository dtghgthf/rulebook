---
name: efficiency
description: Fast code, cheap LLM features and economical work with Claude Code, state December 2026. Database and API access, loops, caching, quotas, slow scripts; cost of Claude API and OpenRouter calls, prompt caching, model and effort choice, batches; context size, CLAUDE.md, subagents, compaction. Use when code is slow or handles much data, before calling a paid or limited API, before building or changing any LLM feature, when a bill or token use is too high, and when setting up a project for Claude Code. Page loading speed is in the web chapter. Not needed for small edits.
---

# Efficiency

Quality comes first. This chapter looks for savings that leave the result equally good. Everything else is a trade, and a trade is decided by the user, with numbers.

## Open the matching file

| The task | Open |
|---|---|
| Data access, loops, lists, caching, external APIs, slow code | [code.md](references/code.md) |
| Features that call a model: Claude API, OpenRouter, agents | [llm.md](references/llm.md) |
| Working with Claude Code: context, CLAUDE.md, skills, subagents, long sessions | [sessions.md](references/sessions.md) |

Loading speed of pages is in `rulebook:web`. Spending limits and abuse are in `rulebook:security`. Simplicity and reuse are in `rulebook:anti-slop`.

## Always

- **EFF-01** **Measure first.** Find the part that takes the most time or money and name its share. Improve that part only.
- **EFF-02** **Count the finished result.** Cost per solved task, not per call or token. A cheap attempt that fails costs its price, the retry and the clean-up.
- **EFF-03** **Free savings before trades.** Free: fewer queries, less data, caching, batches. A trade: weaker model, less thinking, dropped checks. Trades need a test that shows the quality holds.
- **EFF-04** **One change, then the same measurement.** Same data, same machine, several runs. No clear difference: take the change back.
- **EFF-05** **Test with the size it will have.** Ten rows hide everything. Use the expected amount and ten times that.
- **EFF-06** **Stop when it is good enough.** Name the target before starting. "Nothing here is worth changing" is a valid result.

## Done means

The value before and after is stated, with the amount of data. Behaviour is unchanged and the tests prove it. What got worse in return (memory, freshness, readability) is said openly.
