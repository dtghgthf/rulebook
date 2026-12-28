# Setup and upgrades

State December 2026: React 19.3, Next.js 16.5, Vite 8.4, TypeScript 7.1, ESLint 10, Vitest 5, Tailwind 4.3.

### WEB-SETUP-01 · Choose by what has to be on the server · MUST
- An app behind a login, a tool, a PWA: Vite with React. One HTML file, simple to host, easy to understand.
- Pages that strangers find through search or shared links, or that show data from a database: Next.js.
- Mostly text, little interaction: Astro or plain HTML.

Say in one sentence why. An existing project stays with what it has.
```text
Don't: Next.js for a family app behind a login "because it is the standard"
Do: Vite, plus a few server functions for the parts that need a secret key
```

### WEB-SETUP-02 · Check the partners before an upgrade · MUST
A new major version is of no use while a neighbour does not support it. Read `peerDependencies` of the packages around it, upgrade one thing at a time, run all checks in between.
```bash
# Don't
npm install typescript@latest vite@latest eslint@latest
# Do
npm view typescript-eslint peerDependencies   # December 2026: typescript >=4.8.4 <6.1.0
```

### WEB-SETUP-03 · TypeScript 7 only without typed linting · MUST
TypeScript 7 is a new compiler written in Go. `npm install typescript` now installs it, but typescript-eslint 8.77 ends at 6.0. With 7 it stops with an error as soon as it is loaded. With typescript-eslint stay on 6.0, which prepares for 7, or install both versions side by side as the TypeScript team describes.
```json
// Don't: "typescript": "latest" together with "typescript-eslint"
// Do: "typescript": "~6.0"
```

### WEB-SETUP-04 · Set what TypeScript no longer guesses · MUST
Since 6.0, `types` is empty by default and `rootDir` is the folder of the tsconfig. Many errors about missing `process`, `describe` or `node:fs` have this cause. `baseUrl`, `moduleResolution: node`, `target: es5`, `amd` and `umd` are deprecated in 6 and gone in 7. Do not hide this with `ignoreDeprecations`.
```json
// Don't
{ "compilerOptions": { "baseUrl": ".", "moduleResolution": "node", "paths": { "@/*": ["src/*"] } } }
// Do
{ "compilerOptions": { "types": ["node"], "rootDir": ".", "moduleResolution": "bundler", "paths": { "@/*": ["./src/*"] } } }
```

### WEB-SETUP-05 · Vite 8 builds with Rolldown · MUST
Rollup and esbuild are replaced by Rolldown and Oxc. `build.rollupOptions` is now `build.rolldownOptions`; if both are set, the old one is ignored without a warning. The object form of `manualChunks` makes the build fail, use `codeSplitting`. `esbuild` options move to `oxc`. `@vitejs/plugin-react` 6 needs Vite 8 and has no Babel option any more.
```ts
// Don't
build: { rollupOptions: { output: { manualChunks: { map: ['maplibre-gl'] } } } }
// Do
build: { rolldownOptions: { output: { codeSplitting: { groups: [{ name: 'map', test: /node_modules[\\/]maplibre-gl/ }] } } } }
```

### WEB-SETUP-06 · Let the linter watch React · SHOULD
`eslint-plugin-react-hooks` 7 with its recommended rules finds state set in effects, impure rendering and mutations. After an upgrade old code can fail. Change the code rather than the rule.
```js
// Don't
'react-hooks/set-state-in-effect': 'off'
// Do
reactHooks.configs.flat.recommended // and rewrite the effect, see WEB-REACT-01
```

### WEB-SETUP-07 · Fix versions, state the runtime · SHOULD
Commit the lock file, install with `npm ci` in CI, set `engines.node`, and use the same Node version locally, in CI and on the host.
```json
// Don't: no "engines", CI runs "npm install"
// Do
{ "engines": { "node": ">=22.18" } }
```
