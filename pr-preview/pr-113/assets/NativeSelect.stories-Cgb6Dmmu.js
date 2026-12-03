import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./iframe-SjavD-RN.js";import{n as r,t as i}from"./NativeSelect-Hr3NrnB-.js";import{n as a,t as o}from"./play-20e0Cxta.js";var s,c,l,u;function d(){return(d=e((()=>{t(),r(),o(),s=n.meta({title:`Combobox/NativeSelect`,component:i}),c=s.story({args:{name:`test`,label:`Select your favorite framework/library`,description:`This is anonymous`,data:[`React`,`Vue`,`Angular`,`Svelte`]},parameters:{form:{defaultValues:{test:`React`}}}}),l=s.story({tags:[`validation`],args:{name:`test`,label:`Required selection`,data:[`React`,`Vue`,`Angular`,`Svelte`],rules:{required:{value:!0,message:`Please select a framework`}}},parameters:{form:{defaultValues:{test:``}}}}),l.test(`shows the error on submit`,a(`Please select a framework`)),u=[`Primary`,`WithValidation`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{code:`const Primary = () => (
  <NativeSelect
    name="test"
    label="Select your favorite framework/library"
    description="This is anonymous"
    data={["React", "Vue", "Angular", "Svelte"]}
  />
);
`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{code:`const WithValidation = () => (
  <NativeSelect
    name="test"
    label="Required selection"
    data={["React", "Vue", "Angular", "Svelte"]}
    rules={{
      required: {
        value: true,
        message: "Please select a framework",
      },
    }}
  />
);
`,...l.input.parameters?.docs?.source}}},c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    label: "Select your favorite framework/library",
    description: "This is anonymous",
    data: ["React", "Vue", "Angular", "Svelte"]
  },
  parameters: {
    form: {
      defaultValues: {
        test: "React"
      }
    }
  }
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  tags: ["validation"],
  args: {
    name: "test",
    label: "Required selection",
    data: ["React", "Vue", "Angular", "Svelte"],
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
})`,...l.input.parameters?.docs?.source}}}})))()}d();export{c as Primary,l as WithValidation,u as __namedExportsOrder};