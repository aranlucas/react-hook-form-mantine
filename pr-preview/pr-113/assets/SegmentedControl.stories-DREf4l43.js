import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gn as t,n,o as r,r as i,u as a}from"./iframe-SjavD-RN.js";import{n as o,t as s}from"./SegmentedControl-XtPf7gcB.js";import{n as c,t as l}from"./Input-7dNq6UAP.js";import{n as u,t as d}from"./play-20e0Cxta.js";var f,p,m,h,g;function _(){return(_=e((()=>{n(),o(),d(),c(),r(),f=t(),p=i.meta({title:`Toggles/SegmentedControl`,component:s}),m=p.story({args:{name:`test`,data:[{label:`React`,value:`react`},{label:`Angular`,value:`ng`},{label:`Vue`,value:`vue`},{label:`Svelte`,value:`svelte`}]},parameters:{form:{defaultValues:{test:`react`}}}}),h=p.story({tags:[`validation`],args:{name:`test`,data:[{label:`React`,value:`react`},{label:`Angular`,value:`ng`},{label:`Vue`,value:`vue`}],rules:{required:{value:!0,message:`Please select an option`}}},parameters:{form:{defaultValues:{test:``}}},render:function(e){let{formState:t,getFieldState:n}=a(),{error:r}=n(e.name,t);return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(s,{...e}),r&&(0,f.jsx)(l.Error,{mt:5,children:r.message})]})}}),h.test(`shows the error on submit`,u(`Please select an option`)),g=[`Primary`,`WithValidation`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{code:`const Primary = () => (
  <SegmentedControl
    name="test"
    data={[
      { label: "React", value: "react" },
      { label: "Angular", value: "ng" },
      { label: "Vue", value: "vue" },
      { label: "Svelte", value: "svelte" },
    ]}
  />
);
`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{code:`const WithValidation = (args) => {
  const { formState, getFieldState } = useFormContext();
  const { error } = getFieldState(args.name, formState);

  return (
    <>
      <SegmentedControl
        name="test"
        data={[
          { label: "React", value: "react" },
          { label: "Angular", value: "ng" },
          { label: "Vue", value: "vue" },
        ]}
        rules={{
          required: {
            value: true,
            message: "Please select an option",
          },
        }}
      />
      {error && <Input.Error mt={5}>{error.message}</Input.Error>}
    </>
  );
};
`,...h.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    data: [{
      label: "React",
      value: "react"
    }, {
      label: "Angular",
      value: "ng"
    }, {
      label: "Vue",
      value: "vue"
    }, {
      label: "Svelte",
      value: "svelte"
    }]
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
    data: [{
      label: "React",
      value: "react"
    }, {
      label: "Angular",
      value: "ng"
    }, {
      label: "Vue",
      value: "vue"
    }],
    rules: {
      required: {
        value: true,
        message: "Please select an option"
      }
    }
  },
  parameters: {
    form: {
      defaultValues: {
        test: ""
      }
    }
  },
  // SegmentedControl has no error prop, so the story renders the message itself.
  render: function Render(args) {
    const {
      formState,
      getFieldState
    } = useFormContext();
    const {
      error
    } = getFieldState(args.name, formState);
    return <>
        <SegmentedControl {...args} />
        {error && <Input.Error mt={5}>{error.message}</Input.Error>}
      </>;
  }
})`,...h.input.parameters?.docs?.source}}}})))()}_();export{m as Primary,h as WithValidation,g as __namedExportsOrder};