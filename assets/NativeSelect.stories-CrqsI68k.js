import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as i,r}from"./iframe-zj9Yn7fe.js";import{n as e,t}from"./NativeSelect-BVQgjCbA.js";import{n as a,t as o}from"./play-BhWCteZp.js";var s,c,l,u;function d(){return(d=n((()=>{i(),e(),o(),s=r.meta({title:`Combobox/NativeSelect`,component:t}),c=s.story({args:{name:`test`,label:`Select your favorite framework/library`,description:`This is anonymous`,data:[`React`,`Vue`,`Angular`,`Svelte`]},parameters:{form:{defaultValues:{test:`React`}}}}),(l=s.story({tags:[`validation`],args:{name:`test`,label:`Required selection`,data:[`React`,`Vue`,`Angular`,`Svelte`],rules:{required:{value:!0,message:`Please select a framework`}}},parameters:{form:{defaultValues:{test:``}}}})).test(`shows the error on submit`,a(`Please select a framework`)),u=[`Primary`,`WithValidation`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    label: "Select your favorite framework/library",
    description: "This is anonymous",
    data: ["React", "Vue", "Angular", "Svelte"],
  },
  parameters: {
    form: {
      defaultValues: {
        test: "React",
      },
    },
  },
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  tags: ["validation"],
  args: {
    name: "test",
    label: "Required selection",
    data: ["React", "Vue", "Angular", "Svelte"],
    rules: {
      required: {
        value: true,
        message: "Please select a framework",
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
})`,...l.input.parameters?.docs?.source}}}})))()}d();export{c as Primary,l as WithValidation,u as __namedExportsOrder};