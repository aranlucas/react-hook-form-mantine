import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./iframe-DTfF4J2l.js";import{n as r,t as i}from"./Select-Cpt8R51U.js";import{n as a,t as o}from"./play-Bvy4Demc.js";var s,c,l,u,d;function f(){return(f=e((()=>{t(),r(),o(),s=n.meta({title:`Combobox/Select`,component:i,args:{data:[{label:`React`,value:`react`},{label:`Angular`,value:`ng`},{label:`Vue`,value:`vue`},{label:`Svelte`,value:`svelte`}]}}),c=s.story({args:{name:`test`,label:`Your favorite framework/library`,placeholder:`Pick one`,description:`Select one option`},parameters:{form:{defaultValues:{test:`react`}}}}),(l=s.story({tags:[`validation`],args:{name:`test`,label:`Required selection`,placeholder:`Pick one`,rules:{required:{value:!0,message:`Please select a framework`}}},parameters:{form:{defaultValues:{test:null}}}})).test(`shows the error on submit`,a(`Please select a framework`)),u=s.story({args:{name:`test`,label:`Searchable select`,placeholder:`Search...`,searchable:!0,nothingFoundMessage:`No options found`},parameters:{form:{defaultValues:{test:null}}}}),d=[`Primary`,`WithValidation`,`Searchable`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    label: "Your favorite framework/library",
    placeholder: "Pick one",
    description: "Select one option",
  },
  parameters: {
    form: {
      defaultValues: {
        test: "react",
      },
    },
  },
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  tags: ["validation"],
  args: {
    name: "test",
    label: "Required selection",
    placeholder: "Pick one",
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
        test: null,
      },
    },
  },
})`,...l.input.parameters?.docs?.source}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    label: "Searchable select",
    placeholder: "Search...",
    searchable: true,
    nothingFoundMessage: "No options found",
  },
  parameters: {
    form: {
      defaultValues: {
        test: null,
      },
    },
  },
})`,...u.input.parameters?.docs?.source}}}})))()}f();export{c as Primary,u as Searchable,l as WithValidation,d as __namedExportsOrder};