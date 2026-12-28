# Working on this rulebook

Rules are written in English, `README.md` and `docs` in German. Read `docs/regeln-schreiben.md` before adding or changing a rule.

- Every rule needs a source that you have actually opened. If you could not, set `"status": "unverified"`.
- Never set `effect` without a run of `claude plugin eval`.
- Paraphrase. OWASP texts are CC BY-SA, copied wording would put our text under the same licence.
- Metadata belongs in `registry`, not in the chapters. Chapters are loaded into the context, the registry is not.
- Before every commit: `node scripts/lint.mjs && node --test 'tests/*.test.mjs'`
- Raise `version` in `.claude-plugin/plugin.json`, otherwise installed copies are not updated.
