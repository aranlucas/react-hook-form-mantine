import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as i,r}from"./iframe-BwKmLDaN.js";import{n as e,t}from"./NumberInput-o8PCMURV.js";import{n as a,t as o}from"./play--WvSXy-y.js";var s,c,l,u;function d(){return(d=n((()=>{i(),e(),o(),s=r.meta({title:`Inputs/NumberInput`,component:t}),c=s.story({args:{name:`test`,placeholder:`Your age`,label:`Your age`,description:`Must be 18 or older`,min:0,max:120},parameters:{form:{defaultValues:{test:18}}}}),(l=s.story({tags:[`validation`],args:{name:`test`,placeholder:`Quantity`,label:`Quantity`,min:1,max:10,rules:{required:{value:!0,message:`Quantity is required`}}},parameters:{form:{defaultValues:{test:``}}}})).test(`shows the error on submit`,a(`Quantity is required`)),u=[`Primary`,`WithValidation`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    placeholder: "Your age",
    label: "Your age",
    description: "Must be 18 or older",
    min: 0,
    max: 120,
  },
  parameters: {
    form: {
      defaultValues: {
        test: 18,
      },
    },
  },
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  tags: ["validation"],
  args: {
    name: "test",
    placeholder: "Quantity",
    label: "Quantity",
    min: 1,
    max: 10,
    rules: {
      required: {
        value: true,
        message: "Quantity is required",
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