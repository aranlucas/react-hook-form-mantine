import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./iframe-BQjpn0Lj.js";import{n as r,t as i}from"./PasswordInput-D-eqvtrw.js";import{n as a,t as o}from"./play-20e0Cxta.js";var s,c,l,u;function d(){return(d=e((()=>{t(),r(),o(),s=n.meta({title:`Inputs/PasswordInput`,component:i}),c=s.story({args:{name:`test`,placeholder:`Password`,label:`Password`,description:`Password must include at least one letter, number and special character`,visible:!1},parameters:{form:{defaultValues:{test:``}}}}),l=s.story({tags:[`validation`],args:{name:`test`,placeholder:`Password`,label:`Password`,rules:{required:{value:!0,message:`Password is required`},minLength:{value:8,message:`Password must be at least 8 characters`}}},parameters:{form:{defaultValues:{test:``}}}}),l.test(`shows the error on submit`,a(`Password is required`)),u=[`Primary`,`WithValidation`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{code:`const Primary = () => (
  <PasswordInput
    name="test"
    placeholder="Password"
    label="Password"
    description="Password must include at least one letter, number and special character"
    visible={false}
  />
);
`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{code:`const WithValidation = () => (
  <PasswordInput
    name="test"
    placeholder="Password"
    label="Password"
    rules={{
      required: {
        value: true,
        message: "Password is required",
      },
      minLength: {
        value: 8,
        message: "Password must be at least 8 characters",
      },
    }}
  />
);
`,...l.input.parameters?.docs?.source}}},c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    placeholder: "Password",
    label: "Password",
    description: "Password must include at least one letter, number and special character",
    visible: false
  },
  parameters: {
    form: {
      defaultValues: {
        test: ""
      }
    }
  }
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  tags: ["validation"],
  args: {
    name: "test",
    placeholder: "Password",
    label: "Password",
    rules: {
      required: {
        value: true,
        message: "Password is required"
      },
      minLength: {
        value: 8,
        message: "Password must be at least 8 characters"
      }
    }
  },
  parameters: {
    form: {
      defaultValues: {
        test: ""
      }
    }
  }
})`,...l.input.parameters?.docs?.source}}}})))()}d();export{c as Primary,l as WithValidation,u as __namedExportsOrder};