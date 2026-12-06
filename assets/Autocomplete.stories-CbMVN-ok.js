import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./iframe-CJaO0F4L.js";import{n as r,t as i}from"./Autocomplete-7AGTyJuL.js";import{n as a,t as o}from"./play-20e0Cxta.js";var s,c,l,u;function d(){return(d=e((()=>{t(),r(),o(),s=n.meta({title:`Combobox/Autocomplete`,component:i}),c=s.story({args:{name:`test`,label:`Your favorite framework`,placeholder:`Pick one`,description:`Start typing to see suggestions`,data:[`React`,`Angular`,`Vue`,`Svelte`]},parameters:{form:{defaultValues:{test:`React`}}}}),l=s.story({tags:[`validation`],args:{name:`test`,label:`Required framework`,placeholder:`Pick one`,data:[`React`,`Angular`,`Vue`,`Svelte`],rules:{required:{value:!0,message:`Please select a framework`}}},parameters:{form:{defaultValues:{test:``}}}}),l.test(`shows the error on submit`,a(`Please select a framework`)),u=[`Primary`,`WithValidation`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{code:`const Primary = () => (
  <Autocomplete
    name="test"
    label="Your favorite framework"
    placeholder="Pick one"
    description="Start typing to see suggestions"
    data={["React", "Angular", "Vue", "Svelte"]}
  />
);
`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{code:`const WithValidation = () => (
  <Autocomplete
    name="test"
    label="Required framework"
    placeholder="Pick one"
    data={["React", "Angular", "Vue", "Svelte"]}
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
    label: "Your favorite framework",
    placeholder: "Pick one",
    description: "Start typing to see suggestions",
    data: ["React", "Angular", "Vue", "Svelte"]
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
    label: "Required framework",
    placeholder: "Pick one",
    data: ["React", "Angular", "Vue", "Svelte"],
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