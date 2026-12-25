# Example form

One form with 26 fields from the library, checked by a Zod schema. It shows errors next to the fields and prints the submitted values.

## Sub-features

- An empty submit shows every error and focuses the first bad field
- Each input writes a typed value to the form
- A cleared or too low number is an error
- Reset restores every default

## How to get to it (user POV)

Open the example app and use the form on the first page.

## Driving it with playwright cli

Preconditions: the browser and baseline from [README.md](README.md).

1. Submit the empty form. Expect `"focus":"fullName"` and nine messages, among them `Enter your full name` and `You must accept the terms`.

   ```sh
   run() { pw --raw run-code "async (page) => { $1 }" | tee -a "$EVIDENCE/form.txt"; }
   run 'await page.getByRole("button", { name: "Submit" }).click();
     await page.getByText("Enter your full name").waitFor();
     return { focus: await page.evaluate(() => document.activeElement.name), errors: await page.getByText(/^(Enter (your|all)|You must|Pick a|Use at least)/).allTextContents() };'
   pw screenshot --full-page --filename="$EVIDENCE/empty.png" > /dev/null
   ```

2. Fill in the required fields and submit. Expect `"checkbox":true`, `"checkboxGroup":["react"]`, `"multiSelect":["react"]`, `"numberInput":18`, `"pinInput":"1234"`, `"radio":"react"`, `"select":"vue"` and a `datePicker` that ends in `-15`.

   ```sh
   run 'const field = (role, name) => page.getByRole(role, { name });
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
     return JSON.parse(await page.getByTestId("submitted").textContent());'
   ```

3. Change every other input and submit again. Expect `"autocomplete":"Rust"`, `"chip":false`, `"chipGroupSingle":"vue"`, `"chipGroupMultiple":["react","ng"]`, `"colorInput":"#ff0000"`, a `colorPicker` that is not empty, `"fileInput":{}`, `"jsonInput":"{\n  \"a\": 1\n}"`, `"nativeSelect":"Vue"`, `"rangeSlider":[21,80]`, `"rating":3`, `"segmentedControl":"svelte"`, `"slider":41`, `"switch":true`, `"tagsInput":["one","two"]`, `"textarea":"Hello"` and `"resume":"resume.txt"`. `shown` lists what looks selected: `I accept the terms`, `React`, `Vue`, `React`, `Angular`, `React`, `3`, `Svelte`, `Subscribe to the newsletter`.

   ```sh
   echo hi > "$RUN/resume.txt"; pw click "getByRole('button', { name: 'Your resume' })" > /dev/null; pw upload "$RUN/resume.txt" > /dev/null
   run 'const field = (role, name) => page.getByRole(role, { name, exact: true });
     const pick = (label, name) => page.getByText(label, { exact: true }).locator("..").getByText(name, { exact: true }).click();
     await field("combobox", "Favorite language").fill("Rust"); await page.keyboard.press("Escape");
     await page.getByText("Awesome chip", { exact: true }).click();
     await pick("Primary framework", "Vue");
     await pick("Frameworks you want to learn", "React"); await pick("Frameworks you want to learn", "Angular");
     await field("textbox", "Your favorite color").fill("#ff0000"); await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => setTimeout(done))));
     await page.keyboard.press("Escape");
     await field("slider", "Accent hue").press("ArrowRight");
     await field("textbox", "Your package.json").fill("{\"a\":1}"); await field("textbox", "Your package.json").blur();
     await field("combobox", "Framework for your next project").selectOption("Vue");
     await field("slider", "Minimum price").press("ArrowRight");
     await field("radio", "2").press("ArrowRight"); await page.keyboard.press("Space");
     await pick("Preferred framework", "Svelte");
     await field("slider", "Volume").press("ArrowRight");
     await field("switch", "Subscribe to the newsletter").click();
     for (const tag of ["one", "two"]) { await field("combobox", "Tags").fill(tag); await page.keyboard.press("Enter"); }
     await field("textbox", "Your comment").fill("Hello");
     await field("button", "Submit").click();
     await page.getByTestId("submitted").getByText("Hello").waitFor();
     return { ...JSON.parse(await page.getByTestId("submitted").textContent()), resume: await field("button", "Your resume").textContent(),
       shown: await page.locator("input:checked").evaluateAll((inputs) => inputs.map((input) => input.labels[0]?.textContent.trim() || input.value)) };'
   pw screenshot --full-page --filename="$EVIDENCE/filled.png" > /dev/null
   ```

4. Break the number. Expect `[1,1,"17"]`: a cleared number is an error and not `0`, 17 is too low, and typed letters are ignored.

   ```sh
   run 'const age = page.getByRole("textbox", { name: "Your age" });
     const shown = async (text) => { await page.getByText(text).waitFor(); return page.getByText(text).count(); };
     await age.fill(""); await page.getByRole("button", { name: "Submit" }).click(); const empty = await shown("Enter your age");
     await age.fill("17"); const young = await shown("You must be at least 18");
     await age.pressSequentially("abc"); return [empty, young, await age.inputValue()];'
   ```

5. Reset and submit again. Expect `submitted` gone, `"name":""`, `"age":"18"`, `"tags":0`, `"chip":true`, `"color":""`, the nine errors of step 1, and no console errors.

   ```sh
   run 'await page.getByRole("button", { name: "Reset" }).click();
     await page.getByTestId("submitted").waitFor({ state: "detached" });
     const value = (name) => page.locator(`[name=${name}]`).first().inputValue();
     const after = { name: await value("fullName"), age: await value("numberInput"), tags: await page.getByText("two", { exact: true }).count(), chip: await page.getByRole("checkbox", { name: "Awesome chip" }).isChecked(), color: await page.getByLabel("Your favorite color", { exact: true }).inputValue() };
     await page.getByRole("button", { name: "Submit" }).click(); await page.getByText("Enter your full name").waitFor();
     return { ...after, errors: await page.getByText(/^(Enter (your|all)|You must|Pick a|Use at least)/).count() };'
   pw console error | tee -a "$EVIDENCE/form.txt"
   ```

## Gotchas

- Chips and segments hide the real input. Click their text.
- Mantine's color input drops a color when it loses focus in the same frame, with or without this library. Step 3 waits one frame.
- In the star rating, arrow keys only preview. Space sets the value.
- Upload a file with `pw upload`. A file chooser opened inside `run-code` blocks every later command.
- A file is not JSON, so the submitted `fileInput` prints as `{}`. Read the file name from the field.
