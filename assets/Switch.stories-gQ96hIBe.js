import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./iframe-CJaO0F4L.js";import{n as r,t as i}from"./Switch-ChrK5vjX.js";var a,o,s,c;function l(){return(l=e((()=>{t(),r(),a=n.meta({title:`Toggles/Switch`,component:i}),o=a.story({args:{name:`test`,label:`Enable notifications`,description:`Receive email notifications`},parameters:{form:{defaultValues:{test:!0}}}}),s=a.story({args:{name:`test`,label:`Dark mode`,description:`Use dark theme`,thumbIcon:`🌙`},parameters:{form:{defaultValues:{test:!1}}}}),c=[`Primary`,`WithLabel`],o.input.parameters={...o.input.parameters,docs:{...o.input.parameters?.docs,source:{code:`const Primary = () => (
  <Switch
    name="test"
    label="Enable notifications"
    description="Receive email notifications"
  />
);
`,...o.input.parameters?.docs?.source}}},s.input.parameters={...s.input.parameters,docs:{...s.input.parameters?.docs,source:{code:`const WithLabel = () => (
  <Switch
    name="test"
    label="Dark mode"
    description="Use dark theme"
    thumbIcon="🌙"
  />
);
`,...s.input.parameters?.docs?.source}}},o.input.parameters={...o.input.parameters,docs:{...o.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    label: "Enable notifications",
    description: "Receive email notifications"
  },
  parameters: {
    form: {
      defaultValues: {
        test: true
      }
    }
  }
})`,...o.input.parameters?.docs?.source}}},s.input.parameters={...s.input.parameters,docs:{...s.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    label: "Dark mode",
    description: "Use dark theme",
    thumbIcon: "🌙"
  },
  parameters: {
    form: {
      defaultValues: {
        test: false
      }
    }
  }
})`,...s.input.parameters?.docs?.source}}}})))()}l();export{o as Primary,s as WithLabel,c as __namedExportsOrder};