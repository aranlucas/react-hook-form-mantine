import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./iframe-BQjpn0Lj.js";import{n as r,t as i}from"./NumberInput-Dy8FW6iY.js";import{n as a,t as o}from"./play-20e0Cxta.js";var s,c,l,u;function d(){return(d=e((()=>{t(),r(),o(),s=n.meta({title:`Inputs/NumberInput`,component:i}),c=s.story({args:{name:`test`,placeholder:`Your age`,label:`Your age`,description:`Must be 18 or older`,min:0,max:120},parameters:{form:{defaultValues:{test:18}}}}),l=s.story({tags:[`validation`],args:{name:`test`,placeholder:`Quantity`,label:`Quantity`,min:1,max:10,rules:{required:{value:!0,message:`Quantity is required`}}},parameters:{form:{defaultValues:{test:``}}}}),l.test(`shows the error on submit`,a(`Quantity is required`)),u=[`Primary`,`WithValidation`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{code:`const Primary = () => (
  <NumberInput
    name="test"
    placeholder="Your age"
    label="Your age"
    description="Must be 18 or older"
    min={0}
    max={120}
  />
);
`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{code:`const WithValidation = () => (
  <NumberInput
    name="test"
    placeholder="Quantity"
    label="Quantity"
    min={1}
    max={10}
    rules={{
      required: {
        value: true,
        message: "Quantity is required",
      },
    }}
  />
);
`,...l.input.parameters?.docs?.source}}},c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    placeholder: "Your age",
    label: "Your age",
    description: "Must be 18 or older",
    min: 0,
    max: 120
  },
  parameters: {
    form: {
      defaultValues: {
        test: 18
      }
    }
  }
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
        message: "Quantity is required"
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