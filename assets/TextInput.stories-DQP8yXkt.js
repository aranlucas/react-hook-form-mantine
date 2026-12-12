import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Fn as t,Pn as n,n as r,r as i}from"./iframe-DplS9aiu.js";import{n as a,t as o}from"./TextInput-VnshcKWa.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{n(),r(),a(),t(),{expect:s}=__STORYBOOK_MODULE_TEST__,c=i.meta({title:`Inputs/TextInput`,component:o}),l=c.story({args:{name:`test`,placeholder:`Your name`,label:`Full name`,description:`First and last name`},parameters:{form:{defaultValues:{test:``}}}}),l.test(`calls your onChange and onBlur alongside the form's`,async({args:e,canvas:t,userEvent:n})=>{let r=t.getByRole(`textbox`,{name:`Full name`});await n.type(r,`Ada`),await n.tab(),await s(e.onChange).toHaveBeenCalledTimes(3),await s(e.onBlur).toHaveBeenCalledOnce(),await s(r).toHaveValue(`Ada`),await s(t.getByRole(`status`)).toHaveTextContent(`Unsaved changes`)}),u=c.story({tags:[`validation`],args:{name:`test`,placeholder:`Your email`,label:`Email`,rules:{required:{value:!0,message:`Email is required`},pattern:{value:/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,message:`Invalid email address`}}},parameters:{form:{defaultValues:{test:``}}}}),u.test(`focuses the field and shows the error on submit`,async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Submit`})),await s(await e.findByText(`Email is required`)).toBeVisible(),await s(e.getByRole(`textbox`,{name:`Email`})).toHaveFocus()}),u.test(`validates the pattern as you type`,async({canvas:e,userEvent:t})=>{await t.type(e.getByRole(`textbox`,{name:`Email`}),`not-an-email`),await s(await e.findByText(`Invalid email address`)).toBeVisible(),await s(e.getByRole(`textbox`,{name:`Email`})).toHaveAttribute(`aria-invalid`,`true`)}),u.test(`submits a valid value`,async({canvas:e,userEvent:t})=>{await t.type(e.getByRole(`textbox`,{name:`Email`}),`ada@example.com`),await t.click(e.getByRole(`button`,{name:`Submit`})),await s(e.getByRole(`status`)).toHaveTextContent(`Submitted`),await s(e.queryByText(`Invalid email address`)).not.toBeInTheDocument()}),d=c.story({args:{name:`test`,label:`Display name`},parameters:{form:{defaultValues:{test:``}}},play:async({canvas:e,userEvent:t})=>{await t.type(e.getByRole(`textbox`,{name:`Display name`}),`Grace Hopper`)}}),f=[`Primary`,`WithValidation`,`Autofilled`],l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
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