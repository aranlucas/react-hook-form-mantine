import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Bn as o,n as e,r,zn as i}from"./iframe-BwKmLDaN.js";import{n as a,t}from"./PasswordInput-BKYIKfwx.js";import{n as s,t as c}from"./play--WvSXy-y.js";var l,u,d,f,p;function m(){return(m=n((()=>{i(),e(),a(),c(),o(),{expect:l}=__STORYBOOK_MODULE_TEST__,u=r.meta({title:`Inputs/PasswordInput`,component:t}),(d=u.story({args:{name:`test`,placeholder:`Password`,label:`Password`,description:`Password must include at least one letter, number and special character`},parameters:{form:{defaultValues:{test:``}}}})).test(`the visibility button reveals the password`,async({canvas:n,userEvent:o})=>{let e=n.getByPlaceholderText(`Password`);await l(e).toHaveAttribute(`type`,`password`),await o.click(n.getByRole(`button`,{name:`Toggle password visibility`})),await l(e).toHaveAttribute(`type`,`text`)}),(f=u.story({tags:[`validation`],args:{name:`test`,placeholder:`Password`,label:`Password`,rules:{required:{value:!0,message:`Password is required`},minLength:{value:8,message:`Password must be at least 8 characters`}}},parameters:{form:{defaultValues:{test:``}}}})).test(`shows the error on submit`,s(`Password is required`)),p=[`Primary`,`WithValidation`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    placeholder: "Password",
    label: "Password",
    description: "Password must include at least one letter, number and special character",
  },
  parameters: {
    form: {
      defaultValues: {
        test: "",
      },
    },
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  tags: ["validation"],
  args: {
    name: "test",
    placeholder: "Password",
    label: "Password",
    rules: {
      required: {
        value: true,
        message: "Password is required",
      },
      minLength: {
        value: 8,
        message: "Password must be at least 8 characters",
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
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{d as Primary,f as WithValidation,p as __namedExportsOrder};