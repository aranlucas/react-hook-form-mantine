---
name: verify
description: Verify react-hook-form-mantine the way a consumer gets it. Packs the library, installs the tarball in a copy of the example app, and fills in forms in a headless browser. Use after changing a component, `bindFields`, `useFieldController`, exports, peer ranges or the build. Skip for docs-only or test-only changes.
---

# Verify the form components

`pnpm check` is the repo's own gate. Its E2E runs the example against `src/`. This skill runs the same app against the packed tarball. It never publishes.

## Launch

Use Bash or zsh with `ps` and `lsof`. Keep the same shell throughout. Start the proxy with `--foreground` so its saved PID stays valid. Each server holds the run marker open on descriptor 9. Stop on any error. If ownership cannot be checked, keep the directories and retry after restoring inspection.

Needs Python 3, Node 26, pnpm 12, `jq`, Chrome and the npm registry. No secrets. Run everything in one shell, from the repo root. The build happens in a copy under `$RUN`, and portless picks free ports in a private state folder, so the checkout stays unchanged and two runs can go side by side.

`ISO` gives a command a temporary home folder, so your own stores, settings, browser sessions and portless routes are neither read nor changed. Do not use `pnpm storybook` here: it loads real settings from Infisical.

```sh
scratch_dir() { local d; d=$(mktemp -d "${TMPDIR:-/tmp}/verify.XXXXXXXX") && [ -n "$d" ] && cd "$d" && pwd -P; }
prepare() {
  umask 077
  RUN= EVIDENCE= SEAL= REPO=$PWD APP= CHECKED= OPENED= SAVED=::: PROXY= VITE= PORTLESS_PORT= PORTLESS_STATE_DIR=
  EVIDENCE=${VERIFY_EVIDENCE:-$(scratch_dir)} && [ -n "$EVIDENCE" ] && [ ! -L "$EVIDENCE" ] && mkdir -p "$EVIDENCE" &&
    EVIDENCE=$(cd "$EVIDENCE" && pwd -P) && RUN=$(scratch_dir) &&
    mkdir "$RUN/home" "$RUN/src" && owned init && SEAL=$(cat "$RUN/.verify-run") && echo "evidence kept in $EVIDENCE"
}
owned() {
  [ "${APP+x}${VITE+x}${PROXY+x}${PORTLESS_PORT+x}" = xxxx ] && [ "$SAVED" = "$PROXY:$PORTLESS_PORT:$APP:$VITE" ] || return 1
  python3 - "$1" "$SEAL" "$RUN" "$EVIDENCE" "$REPO" "$APP" "$PROXY" "$VITE" "$PORTLESS_PORT" "$PORTLESS_STATE_DIR" <<'PYTHON'
import json, os, signal, subprocess, sys, time
from pathlib import Path
mode, seal, *args = sys.argv[1:]
run, evidence, repo = dirs = list(map(Path, args[:3]))
def need(ok):
    if not ok: sys.exit("STOP: cannot verify ownership")
for d in dirs:
    need(d.is_absolute() and d.resolve(strict=True) == d and d.is_dir())
need(len(set(dirs)) == 3 and run not in evidence.parents and run not in repo.parents)
marker = run / ".verify-run"
identity = json.dumps([(str(d), d.stat().st_dev, d.stat().st_ino) for d in dirs])
if mode == "init":
    with marker.open("x") as out: out.write(identity)
    sys.exit()
need(marker.is_file() and not marker.is_symlink() and marker.read_text() == seal == identity)
app, proxy, vite, port, state = args[3:]
need(state == str(run / "portless") and not Path(state).is_symlink())
child = run / "vite"
need(not child.is_symlink() and (not child.exists() or child.is_file()))
saved = child.read_text().strip() if child.exists() else ""
need((not child.exists() or saved.isdecimal()) and (not vite or vite == saved))
proxy_file = Path(state) / "proxy.pid"
need(not proxy_file.is_symlink() and (not proxy_file.exists() or (proxy_file.is_file() and proxy_file.read_text().strip() == proxy)))
roles = [(app, run / "app"), (saved, run / "app"), (proxy, run)]
def inspect():
    live = []
    for value, cwd in roles:
        if not value: continue
        need(value.isdecimal() and int(value) > 1)
        try: os.kill(int(value), 0)
        except ProcessLookupError: continue
        live.append((int(value), cwd))
    ids = [os.getpid(), os.getppid()] + [p for p, _ in live]
    query = ",".join(map(str, ids))
    ps = subprocess.check_output(["ps","-p",query,"-o","pid="], text=True)
    files = subprocess.check_output(["lsof","-a","-p",query,"-d","cwd,9","-Fpfni"], text=True)
    rows = {int(row.splitlines()[0]): row.splitlines() for row in ("\n"+files).split("\np")[1:]}
    need(len(ids) == len(set(ids)) and set(map(int, ps.split())) == set(ids) == rows.keys())
    for p, cwd in live:
        need({"n"+str(cwd), "f9", "n"+str(marker), "i"+str(marker.stat().st_ino)} <= set(rows[p]))
    if vite and (int(proxy), run) in live: need(proxy_file.is_file())
    if port and (int(proxy), run) not in live:
        import socket
        with socket.socket() as sock:
            sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            sock.bind(("127.0.0.1", int(port)))
    return live
live = inspect()
if mode == "gone": need(not live)
if mode == "ready": need(len(live) == len(roles))
if mode == "stop":
    for p, cwd in live:
        if (p, cwd) in inspect(): os.kill(p, signal.SIGTERM)
        for _ in range(100):
            try: os.kill(p, 0)
            except ProcessLookupError: break
            time.sleep(.1)
        else: sys.exit("STOP: still running")
    need(not inspect())
PYTHON
}
if prepare; then
export PORTLESS_STATE_DIR="$RUN/portless" PORTLESS_HTTPS=0 PORTLESS_SYNC_HOSTS=0
ISO=(env -u PNPM_HOME -u XDG_CONFIG_HOME -u XDG_CACHE_HOME -u XDG_DATA_HOME -u XDG_STATE_HOME HOME="${RUN:?}/home")
iso() { "${ISO[@]}" "$@" < /dev/null; }
files() { (cd "$REPO" && comm -23 <(git ls-files -co --exclude-standard | sort -u) <(git ls-files -d | sort -u)); }
sums() { files | (cd "$REPO" && tr '\n' '\0' | xargs -0 shasum 2>/dev/null); }
SUMS=$(sums); files | tar -C "$REPO" -cf - -T - | tar -xf - -C "$RUN/src"
(cd "$RUN/src" && iso pnpm install --frozen-lockfile && iso pnpm build && iso pnpm pack --pack-destination "$RUN") > "$EVIDENCE/pack.txt" 2>&1; echo "pack exit $?"
else echo "STOP: setup failed"; false; fi
```

Expect `pack exit 0`. If not, stop, read `$EVIDENCE/pack.txt`, clean up and start again. (Seen once: pnpm reported `Broken pipe` for `.pnpmfile.cjs`.) Then install the tarball in a copy of the example and start it. The example's own Vite and TypeScript configs point the import at `src/`, so both are replaced.

```sh
BIN="$RUN/src/node_modules/.bin" NAME=verify.react-hook-form-mantine
portless() { iso "$BIN/portless" "$@"; }
browser() { (cd "$RUN" && iso "$RUN/src/node_modules/.bin/playwright" cli -s="$(basename "$RUN")" "$@"); }
pw() { [ -n "$CHECKED" ] || { echo "STOP: Doctor has not passed" >&2; return 1; }; browser "$@"; }
proxy_ok() { [ -n "$PROXY" ] && portless doctor > "$EVIDENCE/portless.txt" && grep -qF "PID file points to the responding proxy process: $PROXY" "$EVIDENCE/portless.txt"; }
start_servers() {
  owned check && [ -z "$PROXY" ] || return 1
  PORTLESS_PORT=$(node -e 'const s=require("net").createServer().listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})') && [ -n "$PORTLESS_PORT" ] || return 1
  export PORTLESS_PORT
  (cd "$RUN" && exec "${ISO[@]}" "$BIN/portless" proxy start --foreground --no-tls -p "$PORTLESS_PORT") 9< "$RUN/.verify-run" > "$EVIDENCE/proxy.log" 2>&1 < /dev/null & PROXY=$!
  SAVED="$PROXY:$PORTLESS_PORT::"
  for i in {1..30}; do proxy_ok && break; sleep .2; done
  proxy_ok && owned check || return 1
  (cd "$RUN/app" && exec "${ISO[@]}" "$BIN/portless" run --name "$NAME" --no-worktree sh -c 'echo $$ > "$1/vite" && exec node_modules/.bin/vite --host 127.0.0.1 --port "$PORT" --strictPort 9< "$1/.verify-run"' sh "$RUN") 9< "$RUN/.verify-run" > "$EVIDENCE/app.log" 2>&1 < /dev/null & APP=$!
  SAVED="$PROXY:$PORTLESS_PORT:$APP:"
  for i in {1..50}; do [ -s "$RUN/vite" ] && break; sleep .2; done
  [ -s "$RUN/vite" ] && VITE=$(cat "$RUN/vite") &&
    SAVED="$PROXY:$PORTLESS_PORT:$APP:$VITE" && owned ready
}
owned check && (cd "$RUN" && tar -C src --exclude node_modules -cf - example | tar -xf - && mv example app && cd app && rm -r src/App.stories.tsx test vitest.config.ts &&
  echo 'import react from "@vitejs/plugin-react"; export default { plugins: [react()] };' > vite.config.ts &&
  echo '{"extends":"./tsconfig.json","compilerOptions":{"paths":{}}}' > tsconfig.verify.json &&
  iso pnpm pkg set "dependencies.react-hook-form-mantine=file:$(ls "$RUN"/*.tgz)" && iso pnpm install) > "$EVIDENCE/install.txt" 2>&1; rc=$?; echo "install exit $rc"
[ "$rc" = 0 ] && start_servers &&
URL=$(portless get "$NAME" --no-worktree) && echo "$URL" &&
curl -s --retry 40 --retry-delay 1 --retry-all-errors -f -o /dev/null -w '%{http_code}\n' "$URL/" && OPENED=yes && browser open "$URL/" | grep Title
```

Ready when it prints `install exit 0`, `200` and the title `Vite + React + TS`.

## Doctor

Read-only. Expect the commit you mean to test, then six `ok` lines: `proxy is ours`, `route is ours`, `build matches the checkout`, `installed files match`, `page uses the package` and `browser shows the page`. Without all six, the browser helper `pw` refuses to run.

```sh
AT="$RUN/app/node_modules/react-hook-form-mantine" KEYS='{version,type,exports,dependencies,peerDependencies,sideEffects}'
checks() {
  git -C "$REPO" log -1 --format='%h %s'; git -C "$REPO" status --short; node --version; iso pnpm --version
  proxy_ok && echo 'ok: proxy is ours'
  [ "$(portless list --json | jq -r '.routes[] | "\(.hostname) \(.pid)"')" = "$NAME.localhost $APP" ] && echo 'ok: route is ours'
  [ -n "$SUMS" ] && [ "$SUMS" = "$(sums)" ] && echo 'ok: build matches the checkout'
  (for d in dist README.md LICENSE; do diff -r "$RUN/src/$d" "$AT/$d" || exit 1; done) &&
    diff <(jq "$KEYS" "$RUN/src/package.json") <(jq "$KEYS" "$AT/package.json") && echo 'ok: installed files match'
  curl -s "$URL/src/App.tsx" | grep -q '/deps/react-hook-form-mantine.js' && echo 'ok: page uses the package'
  browser --raw eval "() => document.title + ' ' + location.origin" | grep -qF "Vite + React + TS $URL" && echo 'ok: browser shows the page'
}
doctor() { CHECKED=; owned ready || return 1; checks 2>&1 | tee "$EVIDENCE/doctor.txt"; [ "$(grep -c '^ok: ' "$EVIDENCE/doctor.txt")" = 6 ] && CHECKED=$RUN || { echo 'STOP: Doctor failed'; return 1; }; }
doctor
```

## Drive

Run both, in this order. [features/README.md](features/README.md) holds the baseline and proof rules.

- [features/form.md](features/form.md): validation, every input in the example, submit and reset.
- [features/binding.md](features/binding.md): `bindFields`, `useFieldController` and the types, with the README's own code.

If you changed a component, also use that field by hand and check its value in the submitted JSON.

## Evidence

`$EVIDENCE` holds `pack.txt`, `install.txt`, `app.log`, `form.txt`, `binding.txt` and the screenshots `empty.png`, `filled.png` and `binding.png`. Look at the screenshots.

## Clean up

```sh
clean_up() {
  owned check && [ "${OPENED+x}" = x ] && { [ -z "$OPENED" ] || browser close; } && owned stop && echo 'server stopped' &&
  cd "$REPO" && [ "$SUMS" = "$(sums)" ] && echo 'checkout unchanged' &&
  owned gone && rm -rf "${RUN:?}" && ls "$EVIDENCE" && echo "evidence kept: $EVIDENCE"
}
clean_up
```

Expect `server stopped` and `checkout unchanged`. `$VITE` is the server itself: it can outlive portless, so it is stopped by its own ID.

## Report

Give the messages, the submitted JSON, the screenshots and the result of each break attempt. Say which components are not in the example and were not touched, and that nothing was published.
