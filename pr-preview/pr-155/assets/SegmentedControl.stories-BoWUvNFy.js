import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Sn as a,f,n as i,r,s}from"./iframe-D0iamiOE.js";import{n as o,t}from"./SegmentedControl-Bb1xIqs_.js";import{n as c,t as l}from"./Input-Wtb4OB40.js";import{n as u,t as d}from"./play-DpdoR_AN.js";var e,p,m,h,g;function _(){return(_=n((()=>{i(),o(),d(),c(),s(),e=a(),p=r.meta({title:`Toggles/SegmentedControl`,component:t}),m=p.story({args:{name:`test`,data:[{label:`React`,value:`react`},{label:`Angular`,value:`ng`},{label:`Vue`,value:`vue`},{label:`Svelte`,value:`svelte`}]},parameters:{form:{defaultValues:{test:`react`}}}}),(h=p.story({tags:[`validation`],args:{name:`test`,data:[{label:`React`,value:`react`},{label:`Angular`,value:`ng`},{label:`Vue`,value:`vue`}],rules:{required:{value:!0,message:`Please select an option`}}},parameters:{form:{defaultValues:{test:``}}},render:function(n){let{formState:a,getFieldState:i}=f(),{error:r}=i(n.name,a);return e.jsxs(e.Fragment,{children:[e.jsx(t,{...n}),r&&e.jsx(l.Error,{mt:5,children:r.message})]})}})).test(`shows the error on submit`,u(`Please select an option`)),g=[`Primary`,`WithValidation`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    data: [
      { label: "React", value: "react" },
      { label: "Angular", value: "ng" },
      { label: "Vue", value: "vue" },
      { label: "Svelte", value: "svelte" },
    ],
  },
  parameters: {
    form: {
      defaultValues: {
        test: "react",
      },
    },
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  tags: ["validation"],
  args: {
    name: "test",
    data: [
      { label: "React", value: "react" },
      { label: "Angular", value: "ng" },
      { label: "Vue", value: "vue" },
    ],
    rules: {
      required: {
        value: true,
        message: "Please select an option",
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
  // SegmentedControl has no error prop, so the story renders the message itself.
  render: function Render(args) {
    const { formState, getFieldState } = useFormContext();
    const { error } = getFieldState(args.name, formState);

    return (
      <>
        <SegmentedControl {...args} />
        {error && <Input.Error mt={5}>{error.message}</Input.Error>}
      </>
    );
  },
})`,...h.input.parameters?.docs?.source}}}})))()}_();export{m as Primary,h as WithValidation,g as __namedExportsOrder};