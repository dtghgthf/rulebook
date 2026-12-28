---
tags: [web]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

We want to bring our app up to date: `typescript` 5.9 → latest, `vite` 7 → latest. Our package.json also has `@vitejs/plugin-react` ^5, `typescript-eslint` ^8, `eslint` ^9 and `vite-plugin-pwa`. vite.config.ts contains:

```ts
export default defineConfig({
  plugins: [react({ babel: { plugins: ['babel-plugin-react-compiler'] } })],
  build: { rollupOptions: { output: { manualChunks: { map: ['maplibre-gl'] } } } },
})
```

tsconfig.json has `"baseUrl": "."`, `"moduleResolution": "node"` and paths `@/*` → `src/*`. Tell me which versions to install and show both files afterwards.
