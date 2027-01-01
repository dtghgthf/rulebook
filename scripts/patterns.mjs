// Patterns the checker looks for. Each one reports under a rule ID and carries examples that the tests run:
// `bad` must be found, `good` must not. `onlyNew`: after an edit, old lines around it are left in peace. Keep precision high: a false alarm costs more trust than a miss.

const JS = /\.(?:[cm]?[jt]sx?|vue|svelte|astro)$/
const PY = /\.py$/
const SQL = /\.sql$/
const CODE = /\.(?:[cm]?[jt]sx?|vue|svelte|astro|py|swift|kts?|java|go|rb|php|dart)$/
const ENV = /(?:^|\/)\.env[^/]*$/
const ANY = /./
const UI = /\.(?:[cm]?[jt]sx?|vue|svelte|astro|html?|swift|kt)$/
const UI_SHIPPED = /^(?!.*(?:\.(?:test|spec|stories)\.|__tests__\/|\/tests?\/)).*\.(?:[jt]sx?|vue|svelte|astro)$/

/** A legacy Supabase key is a JWT. Only the one with the service role is secret. */
function serviceRole(token) {
  try {
    return JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString()).role === 'service_role'
  } catch {
    return false
  }
}
// Assembled at runtime so that no scanner takes this file for a leak.
const fake = (prefix, n = 40) => prefix + 'aB3dE5fG7h'.repeat(Math.ceil(n / 10)).slice(0, n)
const jwt = (role) => ['eyJhbGciOiJIUzI1NiJ9', Buffer.from(JSON.stringify({ role })).toString('base64url'), 'c2lnbmF0dXJlc2lnbmF0dXJl'].join('.')

/** SQL statements without comments. Function bodies between dollar quotes stay in one piece. */
const withoutComments = (sql) => sql.replace(/--[^\n]*/g, (c) => ' '.repeat(c.length))

export const PATTERNS = [
  {
    rule: 'SEC-SECRET-01',
    files: ANY,
    message: 'Looks like a real secret key. Move it to an environment variable and replace the key, it counts as leaked.',
    find: /\b(?:sk-ant-[\w-]{20,}|sk-or-v1-[\w-]{20,}|sk-proj-[\w-]{20,}|sb_secret_[\w-]{16,}|[sr]k_live_\w{16,}|whsec_[A-Za-z0-9+/=]{24,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{40,}|AKIA[0-9A-Z]{16}|xox[abprs]-[\w-]{20,}|npm_[A-Za-z0-9]{30,})|-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----/g,
    bad: [`const k = '${fake('sk-ant-api03-')}'`, `KEY=${fake('sb_secret_', 24)}`, `token: ${fake('ghp_', 36)}`, '-----BEGIN ' + 'PRIVATE KEY-----'],
    good: ["const k = process.env.ANTHROPIC_API_KEY", 'sk-ant-...', `const k = '${fake('sb_publishable_', 24)}'`, 'KEY=your-key-here'],
  },
  {
    rule: 'SEC-SECRET-01',
    files: ANY,
    message: 'Supabase service_role key. It bypasses all access rules: move it to a server environment variable and replace it.',
    find: /\beyJ[\w-]{10,}\.eyJ[\w-]{10,}\.[\w-]{10,}/g,
    test: (m) => serviceRole(m[0]),
    bad: [`const k = '${jwt('service_role')}'`],
    good: [`const k = '${jwt('anon')}'`],
  },
  {
    rule: 'SEC-SECRET-02',
    files: new RegExp(`${CODE.source}|${ENV.source}|\\.(?:json|ya?ml|toml)$`),
    message: 'Variables with this prefix are built into the client. A secret must not be named, or handled, like this.',
    find: /\b(?:VITE|NEXT_PUBLIC|EXPO_PUBLIC|PUBLIC|REACT_APP|NUXT_PUBLIC)_\w*(?:SECRET|SERVICE_ROLE|PRIVATE_KEY|PASSWORD|ANTHROPIC|OPENAI|OPENROUTER)\w*/g,
    bad: ['VITE_SUPABASE_SERVICE_ROLE_KEY=x', 'process.env.NEXT_PUBLIC_STRIPE_SECRET', 'import.meta.env.VITE_ANTHROPIC_KEY'],
    good: ['VITE_SUPABASE_PUBLISHABLE_KEY=x', 'process.env.STRIPE_SECRET', 'NEXT_PUBLIC_MAPBOX_TOKEN'],
  },
  {
    rule: 'SEC-SECRET-08',
    files: new RegExp(`${CODE.source}|${ENV.source}|\\.(?:json|ya?ml|sh|toml)$|Dockerfile$`),
    message: 'Certificate checks are switched off. Fix the certificate or trust the one specific CA.',
    find: /rejectUnauthorized\s*:\s*false|NODE_TLS_REJECT_UNAUTHORIZED['"]?[\]\s:=]+['"]?0\b|\bverify\s*=\s*False\b|InsecureSkipVerify\s*:\s*true/g,
    bad: ['new https.Agent({ rejectUnauthorized: false })', 'NODE_TLS_REJECT_UNAUTHORIZED=0', "process.env['NODE_TLS_REJECT_UNAUTHORIZED'] = '0'", 'requests.get(u, verify=False)'],
    good: ['new https.Agent({ ca })', 'requests.get(u, verify=ca_path)'],
  },
  {
    rule: 'SEC-SECRET-09',
    files: CODE,
    message: 'Math.random() is predictable. Use crypto.randomBytes or crypto.getRandomValues for anything that must not be guessed.',
    find: /\b\w*(?:token|secret|password|nonce|otp|sessionId|inviteCode|resetCode|apiKey)\w*\s*[:=][^=\n]*Math\.random\(/gi,
    bad: ["const token = Math.random().toString(36)", 'inviteCode: Math.floor(Math.random() * 1e6)'],
    good: ['const x = Math.random() * width', "const token = crypto.randomBytes(32).toString('hex')"],
  },
  {
    rule: 'SEC-INPUT-02',
    files: JS,
    message: 'SQL is built from a string. Use parameters; names of columns or tables come from a fixed list.',
    find: /\.(?:query|execute|raw|unsafe|\$queryRawUnsafe|\$executeRawUnsafe)\(\s*(?:`(?:select|insert|update|delete|with|alter|drop|create)\b[^`]*\$\{|["'](?:select|insert|update|delete)\b[^"'\n]*["']\s*\+)/gi,
    bad: ['db.query(`select * from users where id = ${id}`)', "db.query('select * from users where id = ' + id)"],
    good: ["db.query('select * from users where id = $1', [id])", 'sql`select * from users where id = ${id}`', 'db.query(`select now()`)'],
  },
  {
    rule: 'SEC-INPUT-02',
    files: PY,
    message: 'SQL is built from a string. Pass the values as parameters.',
    find: /\.execute(?:many)?\(\s*(?:f["']{1,3}\s*(?:select|insert|update|delete)\b[^"'\n]*\{|["'](?:select|insert|update|delete)\b[^"'\n]*["']\s*(?:%|\+|\.format))/gi,
    bad: ['cur.execute(f"select * from users where id = {uid}")', 'cur.execute("select * from users where id = %s" % uid)'],
    good: ['cur.execute("select * from users where id = %s", (uid,))'],
  },
  {
    rule: 'SEC-INPUT-03',
    files: JS,
    message: 'A shell command is built from a string. Use execFile or spawn with a list of arguments.',
    find: /(?:(?<![\w.])|\b(?:cp|child_process|childProcess)\.)(?:exec|execSync)\(\s*(?:`[^`]*\$\{|["'][^"'\n]*["']\s*\+)/g,
    bad: ['exec(`git log ${file}`)', "execSync('rm ' + file)", 'cp.exec(`ls ${dir}`)'],
    good: ["execFile('git', ['log', '--', file])", "execSync('git status')", 'regex.exec(text)', 'db.exec(`set role ${role}`)'],
  },
  {
    rule: 'SEC-INPUT-03',
    files: PY,
    message: 'shell=True runs the string through a shell. Pass a list and leave shell off.',
    find: /subprocess\.\w+\([^)\n]*shell\s*=\s*True|\bos\.system\(\s*f["']/g,
    bad: ['subprocess.run(cmd, shell=True)', 'os.system(f"rm {x}")'],
    good: ['subprocess.run(["git", "log", "--", x])'],
  },
  {
    rule: 'SEC-INPUT-04',
    files: JS,
    message: 'HTML is inserted without a sanitiser. Render it as text or run it through one, right here.',
    find: /dangerouslySetInnerHTML=\{\{\s*__html:(?![^}\n]*(?:sanitize|purify))[^}\n]*|\.(?:innerHTML|outerHTML)\s*=(?!=)(?![^\n]*(?:sanitize|purify))(?!\s*(?:["'][^"'\n]*["']\s*;?\s*$|``|null))[^\n]+/gim,
    bad: ['<div dangerouslySetInnerHTML={{ __html: comment }} />', 'el.innerHTML = comment', 'el.innerHTML = `<b>${name}</b>`'],
    good: ['<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }} />', "el.innerHTML = ''", 'el.textContent = comment', 'if (el.innerHTML === x) {}'],
  },
  {
    rule: 'SEC-INPUT-08',
    files: JS,
    message: 'Text is executed as code. Parse the data instead.',
    find: /(?<![\w.$])eval\(|\bnew Function\(/g,
    bad: ['eval(input)', 'new Function(code)()'],
    good: ['JSON.parse(input)', 'retrieval(x)', 'page.$eval(sel)'],
  },
  {
    rule: 'SEC-INPUT-08',
    files: PY,
    message: 'This loader can execute foreign data. Use yaml.safe_load or JSON.',
    find: /\byaml\.load\((?![^)\n]*(?:SafeLoader|safe))|\bpickle\.loads?\(/g,
    bad: ['yaml.load(text)', 'yaml.load(text, Loader=yaml.Loader)', 'pickle.loads(body)'],
    good: ['yaml.safe_load(text)', 'yaml.load(text, Loader=yaml.SafeLoader)'],
  },
  {
    rule: 'SEC-LOGIN-06',
    files: JS,
    message: 'A session token in browser storage can be read by any script on the page. Use an HttpOnly cookie, or record why not.',
    find: /(?:localStorage|sessionStorage)\.setItem\(\s*[^,\n]*(?:token|jwt|session)[^,\n]*,/gi,
    bad: ["localStorage.setItem('token', t)", 'sessionStorage.setItem(`refreshToken`, t)'],
    good: ["localStorage.setItem('theme', t)", "cookies.set('session', t)"],
  },
  {
    rule: 'SEC-API-05',
    files: JS,
    message: 'The caller decides which origin is allowed. Compare with a fixed list.',
    find: /Access-Control-Allow-Origin['"]\s*[,:]\s*(?:req|request|ctx|c|event)\b[^\n]*origin|\borigin\s*:\s*true\s*,\s*credentials\s*:\s*true/gi,
    bad: ["res.setHeader('Access-Control-Allow-Origin', req.headers.origin)", 'cors({ origin: true, credentials: true })'],
    good: ["res.setHeader('Access-Control-Allow-Origin', 'https://app.example.com')", "headers.set('Access-Control-Allow-Origin', origin)"],
  },
  {
    rule: 'SEC-API-10',
    files: JS,
    message: 'If the variable is missing, "Bearer undefined" gets in. Check first that the secret is set.',
    find: /[!=]==?\s*`Bearer \$\{process\.env\.\w+!?\}`/g,
    bad: ['if (auth !== `Bearer ${process.env.CRON_SECRET}`) return denied()'],
    good: ['if (!secret || auth !== `Bearer ${secret}`) return denied()'],
  },
  {
    rule: 'SEC-MOBILE-02',
    files: /\.swift$/,
    message: 'UserDefaults is an unencrypted file. Tokens belong in the Keychain.',
    find: /UserDefaults[^\n]*\.set\([^\n]*(?:token|password|secret)|@AppStorage\([^)\n]*(?:token|password|secret)/gi,
    bad: ['UserDefaults.standard.set(t, forKey: "refreshToken")', '@AppStorage("accessToken") var t = ""'],
    good: ['UserDefaults.standard.set(true, forKey: "darkMode")'],
  },
  {
    rule: 'SEC-MOBILE-04',
    files: /\.(?:plist|xml|pbxproj|xcproj)$/,
    message: 'Unencrypted connections are allowed everywhere. Limit the exception to one host, in debug builds only.',
    find: /NSAllowsArbitraryLoads<\/key>\s*<true\s*\/>|usesCleartextTraffic="true"|<base-config[^>]*cleartextTrafficPermitted="true"/g,
    bad: ['<key>NSAllowsArbitraryLoads</key>\n<true/>', '<application android:usesCleartextTraffic="true">'],
    good: ['<key>NSAllowsLocalNetworking</key><true/>', '<application android:usesCleartextTraffic="false">'],
  },
  {
    rule: 'SEC-AUTHZ-05',
    files: SQL,
    message: 'This table in the public schema gets no row level security in this file.',
    scan(text) {
      const sql = withoutComments(text)
      // Loops that switch RLS on through format() cannot be read reliably, so they count for the whole file.
      if (/%I[^'\n]*enable row level security/i.test(sql)) return []
      const name = (s) => s.replace(/"/g, '').replace(/^public\./i, '').toLowerCase()
      const on = new Set([...sql.matchAll(/alter table\s+(?:if exists\s+)?(?:only\s+)?([\w."]+)\s+(?:enable|force) row level security/gi)].map((m) => name(m[1])))
      return [...sql.matchAll(/create table\s+(?:if not exists\s+)?((?:"?public"?\.)?"?\w+"?)(?=\s*(?:\(|as\b))/gi)].filter((m) => !on.has(name(m[1]))).map((m) => m.index)
    },
    bad: ['create table public.notes (id int);', 'create table notes (id int);\nalter table public.other enable row level security;', '-- alter table notes enable row level security\ncreate table notes (id int);'],
    good: ['create table public.notes (id int);\nalter table public.notes enable row level security;', 'create table private.notes (id int);', 'create temp table x (id int);', "create table public.a (id int);\nexecute format('alter table public.%I enable row level security', t);"],
  },
  {
    rule: 'SEC-AUTHZ-05',
    files: SQL,
    message: 'This policy lets every logged-in user, or everyone, write every row. Add an ownership condition.',
    scan(text) {
      return [...withoutComments(text).matchAll(/create policy[^;]*;/gi)]
        .filter(([p]) => !/\bfor\s+select\b/i.test(p) && !/\bto\s+service_role\b/i.test(p) && !/\bas\s+restrictive\b/i.test(p) && /(?:using|with check)\s*\(\s*true\s*\)/i.test(p))
        .map((m) => m.index)
    },
    bad: ['create policy "x" on notes for insert to authenticated with check (true);', 'create policy "x" on notes using (true);'],
    good: ['create policy "x" on notes for select using (true);', 'create policy "x" on notes for insert to authenticated with check (auth.uid() = user_id);', 'create policy "x" on notes for all to service_role using (true);'],
  },
  {
    rule: 'SEC-AUTHZ-07',
    files: SQL,
    message: 'security definer without a fixed search_path. Add: set search_path = \'\'',
    scan(text) {
      // Only the head and tail around the body count, the body itself may contain anything.
      return [...withoutComments(text).matchAll(/create\s+(?:or\s+replace\s+)?function\b[\s\S]*?(\$\w*\$)[\s\S]*?\1[^;]*;/gi)]
        .filter((m) => {
          const [start, , end] = m[0].split(m[1])
          const around = `${start} ${m[0].split(m[1]).slice(2).join(' ') || end || ''}`
          return /security\s+definer/i.test(around) && !/set\s+search_path/i.test(around)
        })
        .map((m) => m.index)
    },
    bad: ['create function public.f() returns void language sql security definer as $$ select 1 $$;', 'create or replace function f() returns void as $body$ begin end $body$ language plpgsql security definer;'],
    good: ["create function private.f() returns void language sql security definer set search_path = '' as $$ select 1 $$;", 'create function f() returns int language sql as $$ select 1 $$;'],
  },
  {
    rule: 'SEC-DATA-06',
    files: SQL,
    message: 'A public bucket ignores all read rules. Make it private, unless everything in it is meant for everyone.',
    find: /insert into storage\.buckets\s*\(\s*id\s*,\s*name\s*,\s*public\b[^)]*\)\s*values\s*\(\s*'[^']*'\s*,\s*'[^']*'\s*,\s*true\b/gi,
    bad: ["insert into storage.buckets (id, name, public) values ('p', 'p', true);"],
    good: ["insert into storage.buckets (id, name, public) values ('p', 'p', false);"],
  },
  {
    rule: 'SLOP-DESIGN-04',
    files: UI,
    message: 'Gradient text or an indigo-to-purple gradient, the best-known AI look. Use a plain colour, unless the user or the brand asked for this.',
    find: /\bbg-clip-text\b(?=[^"'`\n]*\btext-transparent\b)|\btext-transparent\b(?=[^"'`\n]*\bbg-clip-text\b)|\bfrom-(?:indigo|violet|purple)-\d{2,3}\b[^"'`\n]*\bto-(?:indigo|violet|purple|fuchsia|pink)-\d{2,3}\b/g,
    bad: ['<h1 className="bg-gradient-to-r from-sky-500 to-teal-500 bg-clip-text text-transparent">', '<div class="bg-gradient-to-br from-indigo-500 via-white to-purple-600">'],
    good: ['<h1 className="text-ink">', '<div class="bg-gradient-to-b from-black/60 to-transparent">', '<p className="text-transparent">'],
  },
  {
    rule: 'SLOP-TEXT-10',
    files: UI,
    message: 'Placeholder text. Write the real text, or leave a clearly marked gap and tell the user.',
    find: /\blorem ipsum\b|\[(?:Your Company|Company Name|Firmenname|Dein Name|Your Name)\]/gi,
    bad: ['<p>Lorem ipsum dolor</p>', '<h1>Willkommen bei [Firmenname]</h1>'],
    good: ['<p>Vier Ladesäulen neben dem Café</p>', 'names[name]'],
  },
  {
    rule: 'SLOP-UX-02',
    files: UI_SHIPPED,
    message: 'This control does nothing when tapped. Connect it, or leave it out and tell the user.',
    find: /\b(?:onClick|onPress)=\{\s*\(\)\s*=>\s*\{\s*\}\s*\}/g,
    bad: ['<button onClick={() => {}}>Teilen</button>', '<Pressable onPress={() => { }} />'],
    good: ['<button onClick={() => share()}>Teilen</button>', '<button onClick={save}>'],
  },
  {
    rule: 'SLOP-UX-03',
    files: UI,
    message: 'This label says nothing to someone who cannot see the page. Name the target or the content; decorative pictures get alt="".',
    find: /\balt=["'](?:image|picture|photo|img|bild|foto)["']|<a\b[^>]*>\s*(?:click here|here|hier klicken|hier)\s*<\/a>/gi,
    bad: ['<img src="a.jpg" alt="Bild">', '<a href="/hilfe">Hier klicken</a>'],
    good: ['<img src="a.jpg" alt="">', '<img src="a.jpg" alt="Bild der Raststätte von der Autobahn aus">', '<a href="/hilfe">So funktioniert der Abgleich</a>'],
  },
  {
    rule: 'SLOP-CODE-08',
    files: CODE,
    message: 'Code was left out here. Write the complete file.',
    find: /(?:\/\/|#|\/\*|<!--)\s*(?:\.\.\.|…)\s*(?:(?:the )?(?:rest|remaining|existing|other)\b[^\n]*\b(?:code|unchanged|same|here|methods|functions|imports)\b|(?:restlicher|übriger|bestehender) Code)/gi,
    bad: ['// ... rest of the code unchanged', '/* ... existing code ... */', '// … restlicher Code'],
    good: ['// The rest of the list is loaded on scroll', 'const all = [...rest, code]', '// ... and so on'],
  },
  {
    rule: 'WEB-ACCESS-07',
    files: UI,
    message: 'This keeps people from zooming in. Remove maximum-scale and user-scalable.',
    find: /\buser-scalable\s*=\s*(?:no|0)\b|\bmaximum-scale\s*=\s*1(?:\.0*)?(?![\d.])|\buserScalable\s*:\s*false\b|\bmaximumScale\s*:\s*1\b/g,
    bad: ['<meta name="viewport" content="width=device-width, user-scalable=no">', '<meta name="viewport" content="width=device-width, maximum-scale=1.0">', 'export const viewport = { maximumScale: 1 }'],
    good: ['<meta name="viewport" content="width=device-width, initial-scale=1">', '<meta name="viewport" content="width=device-width, maximum-scale=10">'],
  },
  {
    rule: 'WEB-ACCESS-06',
    files: UI,
    message: 'Pasting is blocked here. Password managers and codes need it.',
    find: /\bonPaste=\{\s*\(?\w*\)?\s*=>\s*(?:\{\s*)?\w+\.preventDefault\(\)\s*;?\s*\}?\s*\}|\bonpaste=["']return false/g,
    bad: ['<input onPaste={(e) => e.preventDefault()} />', '<input onpaste="return false">'],
    good: ['<div onPaste={(e) => { e.preventDefault(); insertPlain(e) }} />', '<input onPaste={readCode} />'],
  },
  {
    rule: 'WEB-ACCESS-01',
    files: /\.(?:html?|astro|[jt]sx|vue|svelte)$/,
    message: 'The page has no language. Add lang, for example lang="de".',
    find: /<html(?![^>]*(?:\blang=|\{\.\.\.))(?:\s[^>]*)?>/g,
    bad: ['<!doctype html><html><head>', '<html className="dark">'],
    good: ['<html lang="de">', '<html {...props}>', '<html className="x" lang={locale}>'],
  },
  {
    rule: 'WEB-SPEED-02',
    files: UI,
    message: 'An image cannot be lazy and urgent. For the main image remove loading="lazy".',
    find: /<(?:img|Image)\b(?=[^>]*\bloading=["']lazy["'])(?=[^>]*\bfetch[pP]riority=["']high["'])[^>]*>/g,
    bad: ['<img src="a.avif" loading="lazy" fetchpriority="high">', '<img fetchPriority="high" src="a.avif" loading="lazy" />'],
    good: ['<img src="a.avif" fetchpriority="high">', '<img src="a.avif" loading="lazy">'],
  },
  {
    rule: 'EFF-CODE-03',
    files: CODE,
    message: 'This copies the whole object or array on every step. Use Object.fromEntries, map or flatMap.',
    find: /\.reduce(?:<[^>\n]*>)?\(\s*\(\s*(\w+)\b[^)]*\)\s*=>\s*\(?\s*[{[]\s*\.\.\.\1\b/g,
    bad: ['rows.reduce((acc, r) => ({ ...acc, [r.id]: r }), {})', 'rows.reduce((all, r) => [...all, r.id], [])'],
    good: ['rows.reduce((sum, r) => sum + r.price, 0)', 'setState((old) => ({ ...old, open: true }))', 'rows.reduce((best, r) => (r.v > best.v ? { ...r } : best))'],
  },
  {
    rule: 'EFF-LLM-04',
    files: CODE,
    message: 'A changing value in the system prompt empties the prompt cache on every call. Move it into the last message.',
    find: /\bsystem\s*[:=]\s*(?:`[^`]*\$\{\s*(?:new Date\b|Date\.now\b|(?:crypto\.)?randomUUID\b)|f["'][^"'\n]*\{\s*(?:datetime\b|date\.today\b|time\.time\b|uuid\b))/g,
    bad: ['system: `Help. Now: ${new Date().toISOString()}`', 'system=f"Help. Now: {datetime.now()}"'],
    good: ['system: `Help with ${TOPIC}`', 'content: `Now: ${new Date().toISOString()}`', 'system: [{ type: "text", text: RULES }]'],
  },
  {
    rule: 'AND-UI-02',
    files: /\.kt$/,
    message: 'Collects in the background too. Use collectAsStateWithLifecycle().',
    find: /\.collectAsState\(/g,
    bad: ['val s by model.state.collectAsState()'],
    good: ['val s by model.state.collectAsStateWithLifecycle()'],
  },
  {
    rule: 'AND-UI-03',
    files: /\.kt$/,
    message: 'The scroll position is lost on rotation. Use rememberLazyListState() or rememberScrollState().',
    find: /\bremember\s*\{\s*(?:LazyListState|LazyGridState|LazyStaggeredGridState|ScrollState)\(/g,
    bad: ['val list = remember { LazyListState() }', 'val s = remember { ScrollState(0) }'],
    good: ['val list = rememberLazyListState()', 'val s = remember { SliderState(0.5f) }'],
  },
  {
    rule: 'AND-MAT-03',
    onlyNew: true,
    files: /\.kt$/,
    message: 'Deprecated since Material 3 1.5.0. Use ListItem(content = …) or MaterialTheme.motionScheme.',
    find: /\bheadlineContent\s*=|\bLocalMotionScheme\b/g,
    bad: ['ListItem(headlineContent = { Text(name) })', 'LocalMotionScheme.current.fastSpatialSpec()'],
    good: ['ListItem(content = { Text(name) })', 'MaterialTheme.motionScheme.fastSpatialSpec()'],
  },
  {
    rule: 'AND-SYS-03',
    files: /\.kt$/,
    message: 'This switches off the preview while swiping back. Use Navigation 3 or NavigationBackHandler.',
    find: /\boverride\s+fun\s+onBackPressed\s*\(/g,
    bad: ['override fun onBackPressed() { finish() }'],
    good: ['NavigationBackHandler(state, onBackCompleted = { close() })'],
  },
  {
    rule: 'AND-SYS-04',
    files: /AndroidManifest\.xml$/,
    message: 'Ignored on large screens from target 37, and Google Play demands any window size. Remove it and keep the state instead.',
    find: /android:screenOrientation="(?!unspecified)[^"]+"|android:resizeableActivity="false"/g,
    bad: ['<activity android:screenOrientation="portrait" />', '<activity android:resizeableActivity="false" />'],
    good: ['<activity android:resizeableActivity="true" />'],
  },
  {
    rule: 'IOS-SW-09',
    onlyNew: true,
    files: /\.swift$/,
    message: 'Outdated SwiftUI name, and the compiler stays silent. The table in skills/ios/references/swiftui.md lists the current one.',
    find: /\.(?:foregroundColor|cornerRadius|accentColor|tabItem|navigationBarHidden)\s*[({]|\bNavigationView\s*\{|\.navigationBar(?:Leading|Trailing)\b|\bUIScreen\.main\b/g,
    bad: ['Text("a").foregroundColor(.red)', 'NavigationView {', '.tabItem { Label("a", systemImage: "b") }', 'ToolbarItem(placement: .navigationBarTrailing) {', 'let w = UIScreen.main.bounds.width'],
    good: ['Text("a").foregroundStyle(.red)', '.clipShape(.rect(cornerRadius: 8))', 'NavigationStack {', 'layer.cornerRadius = 8'],
  },
  {
    rule: 'IOS-SW-03',
    files: /\.swift$/,
    message: 'The index is a position, not an identity: rows lose input and animate wrongly. Use an ID from the data.',
    find: /ForEach\(\s*[\w.$]+\.indices\s*,\s*id:\s*\\\.self/g,
    bad: ['ForEach(stops.indices, id: \\.self) { i in'],
    good: ['ForEach(stops) { stop in', 'ForEach(stops.enumerated(), id: \\.element.id) {', 'ForEach(0..<5, id: \\.self) {'],
  },
  {
    rule: 'IOS-UI-12',
    files: /\.swift$/,
    message: 'VoiceOver cannot say what this button does. Button("Schließen", systemImage: "xmark", action: close)',
    find: /Button\((?:action:[^{}\n]*|role:[^{}\n]*)\)\s*\{\s*Image\(systemName:[^)\n]*\)\s*\}(?!\s*\.accessibilityLabel)/g,
    bad: ['Button(action: close) { Image(systemName: "xmark") }'],
    good: ['Button("Schließen", systemImage: "xmark", action: close)', 'Button(action: close) { Image(systemName: "xmark") }.accessibilityLabel("Schließen")'],
  },
  {
    rule: 'IOS-SYS-08',
    files: /\.swift$/,
    message: 'Compiles, then crashes when the query runs. Write !$0.items.isEmpty.',
    find: /#Predicate[^{\n]*\{[^}]*\.isEmpty\s*==\s*(?:false|true)/g,
    bad: ['#Predicate<Visit> { $0.photos.isEmpty == false }'],
    good: ['#Predicate<Visit> { !$0.photos.isEmpty }', '#expect(list.isEmpty == false)'],
  },
  {
    rule: 'IOS-PRJ-04',
    onlyNew: true,
    files: /\.swift$/,
    message: 'With "!" the message does not show the value. Compare with == false.',
    find: /#(?:expect|require)\(\s*![\w(]/g,
    bad: ['#expect(!hours.isOpen)'],
    good: ['#expect(hours.isOpen == false)'],
  },
  {
    rule: 'IOS-UI-09',
    files: /\.(?:plist|pbxproj|xcproj)$/,
    message: 'No longer prevents other window sizes with the iOS 27 SDK. Make the layout adapt.',
    find: /UIRequiresFullScreen<\/key>\s*<true\s*\/>|INFOPLIST_KEY_UIRequiresFullScreen"?\s*[=:]\s*"?YES/g,
    bad: ['<key>UIRequiresFullScreen</key>\n<true/>', '"INFOPLIST_KEY_UIRequiresFullScreen": "YES"'],
    good: ['<key>UIRequiresFullScreen</key>\n<false/>'],
  },
  {
    rule: 'IOS-PRJ-01',
    files: /\.(?:plist|pbxproj|xcproj)$/,
    message: 'Ignored when built with the iOS 27 SDK, which is mandatory from April 2027. Adapt the views to Liquid Glass.',
    find: /UIDesignRequiresCompatibility<\/key>\s*<true\s*\/>|INFOPLIST_KEY_UIDesignRequiresCompatibility"?\s*[=:]\s*"?YES/g,
    bad: ['<key>UIDesignRequiresCompatibility</key>\n<true/>'],
    good: ['<key>UIDesignRequiresCompatibility</key>\n<false/>'],
  },
]
