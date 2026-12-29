---
name: web
description: Current rules for websites, web apps and PWAs, state December 2026. React 19.3, Next.js 16, Vite 8, TypeScript 6 and 7, modern CSS and HTML, loading speed, offline use, accessibility. Use when setting up, building, upgrading, speeding up or reviewing anything that runs in a browser, when choosing a framework or library, and before using an API of these tools from memory, because much has changed since 2025. Not needed for a small text or colour fix.
---

# Web

What you remember about these tools is probably a version behind. This chapter holds what changed, what was measured, and what usually goes wrong. Things you do right anyway are left out on purpose.

## Open the matching file

| The task | Open |
|---|---|
| New project, choosing tools, upgrades, config of Vite or TypeScript | [setup.md](references/setup.md) |
| React components, state, effects, loading data | [react.md](references/react.md) |
| Next.js: routes, caching, server functions | [next.md](references/next.md) |
| CSS and HTML: which features are safe, layout, dark mode | [css.md](references/css.md) |
| Slow pages, images, fonts, bundle size | [speed.md](references/speed.md) |
| PWA, offline, local storage, new versions reaching users | [offline.md](references/offline.md) |
| Forms, dialogs, keyboard, screen readers | [access.md](references/access.md) |

Login, headers, CSP and secrets are in `rulebook:security`. Look, wording and states are in `rulebook:anti-slop`.

## Always

- **WEB-01** **Look at the installed version first.** `package.json`, then the documentation that belongs to it. Next.js 16.2 and later ships it in `node_modules/next/dist/docs/`, with an index in `llms.txt`.
- **WEB-02** **The platform before a package.** Check whether HTML, CSS or the browser can do it: dialog, popover, form validation, container queries, `Intl`, `URLSearchParams`. Name the reason when you add a dependency.
- **WEB-03** **The address holds the state.** What somebody would want to share, reload or go back to belongs in the URL: filter, tab, search, open entry.
- **WEB-04** **Real elements.** `<a href>` for going somewhere, `<button>` for doing something, `<label>` for every field, `<dialog>` for dialogs.
- **WEB-05** **Measure, then speed up.** Find out what is slow before changing anything. Targets are in speed.md.
- **WEB-06** **Phone first.** Look at 360 px width, with a touch screen, slow network and the keyboard open, before calling it done.
- **WEB-07** **It has to look good.** Load `rulebook:look` for every visible change. The web has no fixed components, so palette, type, spacing and one own element are decided before the first page.

## Done means

Type check, lint and build pass, the built version was opened (not only the dev server), the console is empty, the path works with the keyboard and at 360 px, and one reload on the changed page leads to the same view.
