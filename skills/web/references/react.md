# React

### WEB-REACT-01 · No effect for what can be calculated · MUST
An effect keeps something outside React in step: a map, a subscription, the document title. Everything else has a simpler place:

| Wanted | Do |
|---|---|
| value from props or state | calculate it while rendering |
| reaction to a click or submit | put it in the event handler |
| start again when the entry changes | `key={entry.id}` on the component |
| tell the parent | call its callback in the same handler |
| follow an outside store | `useSyncExternalStore` |
```tsx
// Don't
useEffect(() => { setOpen(stops.filter((s) => s.open)) }, [stops])
// Do
const open = stops.filter((s) => s.open)
```

### WEB-REACT-02 · Load data with something made for it · MUST
Fetching in an effect brings races, no cache and one request after another. Use the framework's way, or TanStack Query or SWR, or the cache the project already has. If it has to be an effect, ignore outdated answers and handle errors.
```tsx
// Don't: typing "hello" can end with the results for "hell"
useEffect(() => { search(query).then(setResults) }, [query])
// Do
useEffect(() => {
  const stop = new AbortController()
  search(query, { signal: stop.signal }).then(setResults, (e) => { if (!stop.signal.aborted) setError(e) })
  return () => stop.abort()
}, [query])
```

### WEB-REACT-03 · Requests side by side · MUST
Independent requests start together. Start them as high up as possible, not in the child that appears only after the parent has loaded.
```ts
// Don't
const trip = await loadTrip(id); const visits = await loadVisits(id)
// Do
const [trip, visits] = await Promise.all([loadTrip(id), loadVisits(id)])
```

### WEB-REACT-04 · Let the compiler memoise · SHOULD
React Compiler 1.0 is stable and does the work of `useMemo`, `useCallback` and `memo`, usually more precisely. Where it is on, write none by hand, except where a value is the dependency of an effect. Where it is off, add them only for something measured as slow. Do not remove existing ones without testing. With Vite 8:
```ts
// Don't: useCallback around every handler "for performance"
// Do
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
export default defineConfig({ plugins: [react(), babel({ presets: [reactCompilerPreset()] })] })
```

### WEB-REACT-05 · Write React 19 · SHOULD
`ref` is an ordinary prop, `forwardRef` is on its way out. `<Context value>` instead of `<Context.Provider>`. Forms: `useActionState` for result and pending state. `useEffectEvent` for reading current values in an effect without making them dependencies. `<ViewTransition>` is stable since 19.3 and animates only updates inside a transition.
```tsx
// Don't
const Field = forwardRef<HTMLInputElement, Props>((props, ref) => <input ref={ref} {...props} />)
// Do
const Field = ({ ref, ...props }: Props & { ref?: Ref<HTMLInputElement> }) => <input ref={ref} {...props} />
```

### WEB-REACT-06 · One home for each piece of state · MUST
Keep state where it is used, lift it only as far as needed. Do not copy server data into `useState`, and do not store what follows from other state. States that exclude each other are one variable.
```tsx
// Don't
const [loading, setLoading] = useState(false); const [error, setError] = useState<Error>(); const [data, setData] = useState<Trip>()
// Do
const [state, setState] = useState<{ is: 'loading' } | { is: 'failed'; error: Error } | { is: 'ready'; trip: Trip }>({ is: 'loading' })
```

### WEB-REACT-07 · Browser values and server rendering · MUST
Time, time zone, locale, `localStorage` and screen size differ between server and browser. Since React 19.3 a component can say that it belongs in the browser only; the nearest `<Suspense>` shows its fallback until then. A saved colour scheme needs a small script in the head, otherwise the page flashes.
```tsx
// Don't
const [zone, setZone] = useState(''); useEffect(() => setZone(localZone()), [])
// Do
import { use } from 'react'; import { browser } from 'react-dom'
function LocalTime() { use(browser()); return <time>{new Date().toLocaleTimeString('de-DE')}</time> }
```

### WEB-REACT-08 · Catch errors per area · SHOULD
One broken widget must not empty the page. An error boundary around each independent area, with a sentence and a way to try again. Boundaries do not catch errors in event handlers or in promises.
```tsx
// Don't: a single boundary around <App />
// Do
<ErrorBoundary fallback={<MapFailed />}><Map /></ErrorBoundary>
```
