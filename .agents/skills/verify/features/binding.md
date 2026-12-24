# Binding inputs

`bindFields` ties a set of inputs to one form, so each field needs only a `name`. `useFieldController` binds an input that is not in the library.

## Sub-features

- The README's `bindFields` form works and keeps nested names
- The README's custom input shows its error and submits its value
- A wrong field name is a type error

## How to get to it (user POV)

Copy the two examples from the README into an app that has the package installed.

## Driving it with playwright cli and tsc

Preconditions: the browser and baseline from [README.md](README.md).

1. Put the README's code on a page, word for word, and type-check it. Expect `types exit 0`.

   ```sh
   example() { awk -v h="$1" 'index($0,h)==1{s=1} s&&/^```$/{exit} s==2{print} s&&/^```tsx/{s=2}' "$AT/README.md"; }
   example '## Stop repeating' > "$RUN/app/src/Profile.tsx"
   { example '## Bind your own input'; cat <<'TSX'
   import { useForm } from "react-hook-form";

   export function Nickname() {
     const { control, handleSubmit } = useForm({ defaultValues: { nickname: "" } });
     return (
       <form onSubmit={handleSubmit(console.log)}>
         <NicknameInput name="nickname" control={control} label="Nickname" rules={{ required: "Pick a nickname" }} />
         <button type="submit">Save nickname</button>
       </form>
     );
   }
   TSX
   } > "$RUN/app/src/Nickname.tsx"
   (cd "$RUN/app" && sed 's/^import App.*/import { Profile } from ".\/Both.tsx";/; s/<App \/>/<Profile \/>/' src/main.tsx > src/binding.tsx && sed 's/main.tsx/binding.tsx/' index.html > binding.html &&
     printf 'import { ProfileForm } from "./Profile.tsx";\nimport { Nickname } from "./Nickname.tsx";\n\nexport const Profile = () => (<><ProfileForm /><Nickname /></>);\n' > src/Both.tsx)
   types() { (cd "$RUN/app" && iso node_modules/.bin/tsc -p tsconfig.verify.json); echo "types exit $?"; }
   types 2>&1 | tee -a "$EVIDENCE/binding.txt"
   ```

2. Fill in the bound form. Expect `{"address":{"city":"Lima","zip":"15001"},"age":30}`, with `age` as a number, and `focused` true: typing did not remount the input.

   ```sh
   bind() { pw --raw run-code "async (page) => { const logged = () => page.waitForEvent('console').then((message) => message.args()[0].jsonValue()); $1 }" | tee -a "$EVIDENCE/binding.txt"; }
   pw goto "$URL/binding.html" > /dev/null
   bind 'await page.getByLabel("City").click(); await page.keyboard.type("Lima");
     const focused = await page.getByLabel("City").evaluate((input) => input === document.activeElement);
     await page.getByLabel("ZIP code").fill("15001"); await page.getByLabel("Age").fill("30");
     const values = logged(); await page.getByRole("button", { name: "Save profile" }).click(); return { focused, values: await values };'
   ```

3. Submit the custom input empty, then filled. Expect `["Pick a nickname",0,{"nickname":"Ada"}]`.

   ```sh
   bind 'await page.getByRole("button", { name: "Save nickname" }).click(); const error = await page.getByRole("alert").textContent();
     await page.getByLabel("Nickname").fill("Ada"); await page.getByRole("alert").waitFor({ state: "detached" }); const left = await page.getByRole("alert").count();
     const values = logged(); await page.getByRole("button", { name: "Save nickname" }).click(); return [error, left, await values];'
   pw screenshot --filename="$EVIDENCE/binding.png" > /dev/null; pw console error
   ```

4. Break a name. Expect an error that lists `"address.city"`, and `types exit 1` or `2`.

   ```sh
   sed -i.bak 's/name="address.city"/name="address.town"/' "$RUN/app/src/Profile.tsx"; types 2>&1 | head -4 | tee -a "$EVIDENCE/binding.txt"; types | tail -1
   mv "$RUN/app/src/Profile.tsx.bak" "$RUN/app/src/Profile.tsx"
   ```

## Gotchas

- `bindFields` must run in the component that renders the fields, with the inputs it needs.
