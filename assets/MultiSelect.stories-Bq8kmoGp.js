import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./iframe-J85kBzRU.js";import{n as r,t as i}from"./MultiSelect-DfEfxpJH.js";import{n as a,t as o}from"./play-mtEQtKNv.js";var s,c,l,u;function d(){return(d=e((()=>{t(),r(),o(),s=n.meta({title:`Combobox/MultiSelect`,component:i}),c=s.story({args:{name:`test`,label:`Your favorite frameworks/libraries`,placeholder:`Pick all that you like`,description:`Choose all that apply`,data:[`React`,`Angular`,`Vue`,`Svelte`]},parameters:{form:{defaultValues:{test:[`React`,`Vue`]}}}}),l=s.story({tags:[`validation`],args:{name:`test`,label:`Required selection`,placeholder:`Pick at least one`,data:[`React`,`Angular`,`Vue`,`Svelte`],rules:{required:{value:!0,message:`Please select at least one framework`}}},parameters:{form:{defaultValues:{test:[]}}}}),l.test(`shows the error on submit`,a(`Please select at least one framework`)),u=[`Primary`,`WithValidation`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    label: "Your favorite frameworks/libraries",
    placeholder: "Pick all that you like",
    description: "Choose all that apply",
    data: ["React", "Angular", "Vue", "Svelte"],
  },
  parameters: {
    form: {
      defaultValues: {
        test: ["React", "Vue"],
      },
    },
  },
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  tags: ["validation"],
  args: {
    name: "test",
    label: "Required selection",
    placeholder: "Pick at least one",
    data: ["React", "Angular", "Vue", "Svelte"],
    rules: {
      required: {
        value: true,
        message: "Please select at least one framework",
      },
    },
  },
  parameters: {
    form: {
      defaultValues: {
        test: [],
      },
    },
  },
})`,...l.input.parameters?.docs?.source}}}})))()}d();export{c as Primary,l as WithValidation,u as __namedExportsOrder};