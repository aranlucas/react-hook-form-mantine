import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Bn as o,n as e,r,zn as i}from"./iframe-BOokc6V-.js";import{n as a,t}from"./TextInput-CXbIsNrF.js";var s,c,l,u,d,f;function p(){return(p=n((()=>{i(),e(),a(),o(),{expect:s}=__STORYBOOK_MODULE_TEST__,c=r.meta({title:`Inputs/TextInput`,component:t}),(l=c.story({args:{name:`test`,placeholder:`Your name`,label:`Full name`,description:`First and last name`},parameters:{form:{defaultValues:{test:``}}}})).test(`calls your onChange and onBlur alongside the form's`,async({args:n,canvas:o,userEvent:e})=>{let r=o.getByRole(`textbox`,{name:`Full name`});await e.type(r,`Ada`),await e.tab(),await s(n.onChange).toHaveBeenCalledTimes(3),await s(n.onBlur).toHaveBeenCalledOnce(),await s(r).toHaveValue(`Ada`),await s(o.getByRole(`status`)).toHaveTextContent(`Unsaved changes`)}),(u=c.story({tags:[`validation`],args:{name:`test`,placeholder:`Your email`,label:`Email`,rules:{required:{value:!0,message:`Email is required`},pattern:{value:/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,message:`Invalid email address`}}},parameters:{form:{defaultValues:{test:``}}}})).test(`focuses the field and shows the error on submit`,async({canvas:n,userEvent:o})=>{await o.click(n.getByRole(`button`,{name:`Submit`})),await s(await n.findByText(`Email is required`)).toBeVisible(),await s(n.getByRole(`textbox`,{name:`Email`})).toHaveFocus()}),u.test(`validates the pattern as you type`,async({canvas:n,userEvent:o})=>{await o.type(n.getByRole(`textbox`,{name:`Email`}),`not-an-email`),await s(await n.findByText(`Invalid email address`)).toBeVisible(),await s(n.getByRole(`textbox`,{name:`Email`})).toHaveAttribute(`aria-invalid`,`true`)}),u.test(`submits a valid value`,async({canvas:n,userEvent:o})=>{await o.type(n.getByRole(`textbox`,{name:`Email`}),`ada@example.com`),await o.click(n.getByRole(`button`,{name:`Submit`})),await s(n.getByRole(`status`)).toHaveTextContent(`Submitted`),await s(n.queryByText(`Invalid email address`)).not.toBeInTheDocument()}),d=c.story({args:{name:`test`,label:`Display name`},parameters:{form:{defaultValues:{test:``}}},play:async({canvas:n,userEvent:o})=>{await o.type(n.getByRole(`textbox`,{name:`Display name`}),`Grace Hopper`)}}),f=[`Primary`,`WithValidation`,`Autofilled`],l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    placeholder: "Your name",
    label: "Full name",
    description: "First and last name",
  },
  parameters: {
    form: {
      defaultValues: {
        test: "",
      },
    },
  },
})`,...l.input.parameters?.docs?.source}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  tags: ["validation"],
  args: {
    name: "test",
    placeholder: "Your email",
    label: "Email",
    rules: {
      required: {
        value: true,
        message: "Email is required",
      },
      pattern: {
        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}$/i,
        message: "Invalid email address",
      },
    },
  },
  parameters: {
    form: {
      defaultValues: {
        test: "",
      },
    },
  },
})`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    label: "Display name",
  },
  parameters: {
    form: {
      defaultValues: {
        test: "",
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("textbox", { name: "Display name" }), "Grace Hopper");
  },
})`,...d.input.parameters?.docs?.source},description:{story:`A play function runs when the story opens: watch it fill the field in the Interactions panel.`,...d.input.parameters?.docs?.description}}}})))()}p();export{d as Autofilled,l as Primary,u as WithValidation,f as __namedExportsOrder};