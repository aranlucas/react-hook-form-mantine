import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,gn as n,k as r,n as i,r as a}from"./iframe-SjavD-RN.js";import{i as o,n as s,r as c,t as l}from"./Radio-jHYuOCC3.js";import{n as u,t as d}from"./play-20e0Cxta.js";var f,p,m,h,g;function _(){return(_=e((()=>{i(),o(),t(),s(),d(),f=n(),p=a.meta({title:`Toggles/RadioGroup`,component:c,args:{children:(0,f.jsxs)(r,{mt:`xs`,children:[(0,f.jsx)(l.Item,{value:`react`,label:`React`}),(0,f.jsx)(l.Item,{value:`svelte`,label:`Svelte`}),(0,f.jsx)(l.Item,{value:`ng`,label:`Angular`}),(0,f.jsx)(l.Item,{value:`vue`,label:`Vue`})]})}}),m=p.story({args:{name:`test`,label:`Select your favorite framework/library`,description:`This is anonymous`},parameters:{form:{defaultValues:{test:`react`}}}}),h=p.story({tags:[`validation`],args:{name:`test`,label:`Pick a framework`,rules:{required:{value:!0,message:`Please select a framework`}}},parameters:{form:{defaultValues:{test:``}}}}),h.test(`shows the error on submit`,u(`Please select a framework`)),g=[`Primary`,`WithValidation`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{code:`const Primary = () => (
  <RadioGroup
    name="test"
    label="Select your favorite framework/library"
    description="This is anonymous"
  >
    (
    <Group mt="xs">
      <Radio.Item value="react" label="React" />
      <Radio.Item value="svelte" label="Svelte" />
      <Radio.Item value="ng" label="Angular" />
      <Radio.Item value="vue" label="Vue" />
    </Group>
    )
  </RadioGroup>
);
`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{code:`const WithValidation = () => (
  <RadioGroup
    name="test"
    label="Pick a framework"
    rules={{
      required: {
        value: true,
        message: "Please select a framework",
      },
    }}
  >
    (
    <Group mt="xs">
      <Radio.Item value="react" label="React" />
      <Radio.Item value="svelte" label="Svelte" />
      <Radio.Item value="ng" label="Angular" />
      <Radio.Item value="vue" label="Vue" />
    </Group>
    )
  </RadioGroup>
);
`,...h.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    label: "Select your favorite framework/library",
    description: "This is anonymous"
  },
  parameters: {
    form: {
      defaultValues: {
        test: "react"
      }
    }
  }
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  tags: ["validation"],
  args: {
    name: "test",
    label: "Pick a framework",
    rules: {
      required: {
        value: true,
        message: "Please select a framework"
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
})`,...h.input.parameters?.docs?.source}}}})))()}_();export{m as Primary,h as WithValidation,g as __namedExportsOrder};