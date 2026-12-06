import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,gn as n,k as r,n as i,r as a}from"./iframe-BQjpn0Lj.js";import{i as o,n as s,r as c,t as l}from"./Checkbox-BFme72Ds.js";import{n as u,t as d}from"./play-20e0Cxta.js";var f,p,m,h,g;function _(){return(_=e((()=>{i(),t(),o(),s(),d(),f=n(),p=a.meta({title:`Toggles/CheckboxGroup`,component:c,args:{children:(0,f.jsxs)(r,{mt:`xs`,children:[(0,f.jsx)(l.Item,{value:`react`,label:`React`}),(0,f.jsx)(l.Item,{value:`svelte`,label:`Svelte`}),(0,f.jsx)(l.Item,{value:`ng`,label:`Angular`}),(0,f.jsx)(l.Item,{value:`vue`,label:`Vue`})]})}}),m=p.story({args:{name:`test`,label:`Select your favorite frameworks/libraries`,description:`Choose all that apply`},parameters:{form:{defaultValues:{test:[`react`]}}}}),h=p.story({tags:[`validation`],args:{name:`test`,label:`Required selection`,rules:{required:{value:!0,message:`Please select at least one option`}}},parameters:{form:{defaultValues:{test:[]}}}}),h.test(`shows the error on submit`,u(`Please select at least one option`)),g=[`Primary`,`WithValidation`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{code:`const Primary = () => (
  <CheckboxGroup
    name="test"
    label="Select your favorite frameworks/libraries"
    description="Choose all that apply"
  >
    (
    <Group mt="xs">
      <Checkbox.Item value="react" label="React" />
      <Checkbox.Item value="svelte" label="Svelte" />
      <Checkbox.Item value="ng" label="Angular" />
      <Checkbox.Item value="vue" label="Vue" />
    </Group>
    )
  </CheckboxGroup>
);
`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{code:`const WithValidation = () => (
  <CheckboxGroup
    name="test"
    label="Required selection"
    rules={{
      required: {
        value: true,
        message: "Please select at least one option",
      },
    }}
  >
    (
    <Group mt="xs">
      <Checkbox.Item value="react" label="React" />
      <Checkbox.Item value="svelte" label="Svelte" />
      <Checkbox.Item value="ng" label="Angular" />
      <Checkbox.Item value="vue" label="Vue" />
    </Group>
    )
  </CheckboxGroup>
);
`,...h.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    label: "Select your favorite frameworks/libraries",
    description: "Choose all that apply"
  },
  parameters: {
    form: {
      defaultValues: {
        test: ["react"]
      }
    }
  }
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  tags: ["validation"],
  args: {
    name: "test",
    label: "Required selection",
    rules: {
      required: {
        value: true,
        message: "Please select at least one option"
      }
    }
  },
  parameters: {
    form: {
      defaultValues: {
        test: []
      }
    }
  }
})`,...h.input.parameters?.docs?.source}}}})))()}_();export{m as Primary,h as WithValidation,g as __namedExportsOrder};