import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{In as t,Ln as n,n as r,r as i}from"./iframe-DTfF4J2l.js";import{n as a,t as o}from"./PasswordInput-Dco_lijU.js";import{n as s,t as c}from"./play-Bvy4Demc.js";var l,u,d,f,p;function m(){return(m=e((()=>{t(),r(),a(),c(),n(),{expect:l}=__STORYBOOK_MODULE_TEST__,u=i.meta({title:`Inputs/PasswordInput`,component:o}),(d=u.story({args:{name:`test`,placeholder:`Password`,label:`Password`,description:`Password must include at least one letter, number and special character`},parameters:{form:{defaultValues:{test:``}}}})).test(`the visibility button reveals the password`,async({canvas:e,userEvent:t})=>{let n=e.getByPlaceholderText(`Password`);await l(n).toHaveAttribute(`type`,`password`),await t.click(e.getByRole(`button`,{name:`Toggle password visibility`})),await l(n).toHaveAttribute(`type`,`text`)}),(f=u.story({tags:[`validation`],args:{name:`test`,placeholder:`Password`,label:`Password`,rules:{required:{value:!0,message:`Password is required`},minLength:{value:8,message:`Password must be at least 8 characters`}}},parameters:{form:{defaultValues:{test:``}}}})).test(`shows the error on submit`,s(`Password is required`)),p=[`Primary`,`WithValidation`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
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