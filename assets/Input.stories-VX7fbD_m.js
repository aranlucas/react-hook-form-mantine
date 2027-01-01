import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Sn as a,n as e,r}from"./iframe-BP-rzv_1.js";import{n as i,t}from"./Input-BHTaVQ22.js";import{n as o,t as s}from"./useFieldController-eJJ0RK_u.js";import{t as c}from"./getFieldError-DdAvK34-.js";function l(n){let{field:a,fieldState:e,props:r}=o(n);return u.jsx(t,{...a,error:c(e),...r})}var u;function d(){return(d=n((()=>{s(),i(),u=a()})))()}var f,p,m,h,g;function _(){return(_=n((()=>{e(),d(),f=a(),p=r.meta({title:`Inputs/Input`,component:l,render:n=>f.jsx(l,{...n,"aria-label":`Answer`})}),m=p.story({args:{name:`test`},parameters:{form:{defaultValues:{test:``}}}}),h=p.story({tags:[`validation`],args:{name:`test`,rules:{required:{value:!0,message:`Required`}}},parameters:{form:{defaultValues:{test:``}}}}),g=[`Primary`,`WithError`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
  },
  parameters: {
    form: {
      defaultValues: {
        test: "",
      },
    },
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  tags: ["validation"],
  args: {
    name: "test",
    rules: {
      required: {
        value: true,
        message: "Required",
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
})`,...h.input.parameters?.docs?.source}}}})))()}_();export{m as Primary,h as WithError,g as __namedExportsOrder};