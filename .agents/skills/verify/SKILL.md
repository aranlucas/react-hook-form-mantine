---
name: verify
description: Verify react-hook-form-mantine the way a consumer gets it. Packs the library, installs the tarball in a copy of the example app, and fills in the form in a headless browser. Use after changing a component, `useFieldController`, exports, peer ranges or the build. Skip for docs-only or test-only changes.
---

# Verify the form components

`pnpm check` is the repo's own gate. Its E2E runs the example against `src/`. This skill runs the same app against the packed tarball.

## Launch

Needs Node 26, pnpm and Chrome. No secrets. Uses port 5291: if it is taken, pick another, and never kill a server you did not start. Run everything in one shell, from the repo root.

```sh
pnpm install --frozen-lockfile && pnpm build
OUT=$(mktemp -d)
pnpm pack --pack-destination "$OUT"
cp -R example "$OUT/app" && rm -rf "$OUT/app/node_modules" && cd "$OUT/app"
pnpm pkg set "dependencies.react-hook-form-mantine=file:$(ls "$OUT"/*.tgz)"
# The example's own config points the import at src/. This one uses the installed package.
echo 'import react from "@vitejs/plugin-react"; export default { plugins: [react()] };' > vite.config.ts
pnpm install
pnpm exec vite --host 127.0.0.1 --port 5291 --strictPort > "$OUT/vite.log" 2>&1 & VITE=$!
curl -s --retry 20 --retry-delay 1 --retry-connrefused -o /dev/null -w '%{http_code}\n' http://127.0.0.1:5291/
cd "$OUT"
pw() { npx -y @playwright/cli@latest -s=rhf-mantine "$@"; }
pw open http://127.0.0.1:5291/
```

Ready when curl prints `200` and the page title is `Vite + React + TS`.

## Drive

1. Submit the empty form. Nine messages appear, among them `Enter your full name` and `You must accept the terms`, and focus moves to `fullName`.

```sh
pw click "getByRole('button', { name: 'Submit' })" > /dev/null
pw --raw snapshot | grep -E 'paragraph.*(Enter|must|Pick|Use)'
pw --raw eval "() => document.activeElement.name"
pw screenshot --full-page --filename="$OUT/empty.png"
```

2. Fill it in and submit. The JSON holds typed values: `"checkbox":true`, `"multiSelect":["react"]`, `"numberInput":18` (a number), `"pinInput":"1234"`, `"select":"vue"` and a `datePicker` ending in `-15`.

```sh
cat > fill.js <<'JS'
async (page) => {
  const field = (role, name) => page.getByRole(role, { name });
  const option = (list, name) => field("listbox", list).getByRole("option", { name });
  await field("textbox", /Full name/).fill("Ada Example");
  await field("checkbox", "I accept the terms").check();
  await field("group", /Frameworks you have used/).getByRole("checkbox", { name: "React" }).check();
  await page.getByLabel(/Start date/).click();
  await field("button", /^15 /).click();
  await field("combobox", /Frameworks your team uses/).click();
  await option(/Frameworks your team uses/, "React").click();
  await page.keyboard.press("Escape");
  await page.getByLabel(/^Password/).fill("example-password");
  await field("group", "Verification code").getByRole("textbox").first().click();
  await page.keyboard.type("1234");
  await field("radiogroup", /Favorite framework/).getByRole("radio", { name: "React" }).check();
  await field("combobox", /Framework you know best/).click();
  await option(/Framework you know best/, "Vue").click();
  await field("button", "Submit").click();
  return JSON.parse(await page.getByTestId("submitted").textContent());
}
JS
pw --raw run-code --filename=fill.js
pw screenshot --full-page --filename="$OUT/filled.png"
```

Look at both screenshots. If you changed a component, also use that field by hand and check its value in the JSON.

Then try to break it:

3. A cleared number is an error, not `0`. Expect `[1,1,"17"]`: `Enter your age`, then `You must be at least 18`, and typed letters are ignored.

```sh
pw --raw run-code 'async (page) => {
  const age = page.getByRole("textbox", { name: "Your age" });
  const shown = (text) => page.getByText(text).count();
  await age.fill(""); await page.getByRole("button", { name: "Submit" }).click(); const empty = await shown("Enter your age");
  await age.fill("17"); const young = await shown("You must be at least 18");
  await age.pressSequentially("abc"); return [empty, young, await age.inputValue()]; }'
```

4. Reset. Every field goes back to its default and the submitted values go away: `["", "18", false]`. The console has no errors.

```sh
pw click "getByRole('button', { name: 'Reset' })" > /dev/null
pw --raw eval "() => [document.querySelector('[name=fullName]').value, document.querySelector('[name=numberInput]').value, !!document.querySelector('[data-testid=submitted]')]"
pw console error
```

## Clean up

```sh
pw close; kill $VITE; cd - > /dev/null; rm -rf "${OUT:?}"
```

## Report

Give the messages from step 1, the JSON from step 2, both screenshots, and the result of each break attempt. Say which fields you did not touch.
