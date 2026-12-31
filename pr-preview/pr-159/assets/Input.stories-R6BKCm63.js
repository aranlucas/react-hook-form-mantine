import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{Sn as a,n as e,r}from"./iframe-CIlcz7eT.js";import{n as i,t}from"./Input-D6l7G35d.js";import{n as o,t as s}from"./useFieldController-5dVZOXL9.js";function c(n){let{field:a,fieldState:e,props:r}=o(n);return l.jsx(t,{...a,error:e.error?.message,...r})}var l;function u(){return(u=n((()=>{s(),i(),l=a()})))()}var d,f,p,m,h;function g(){return(g=n((()=>{e(),u(),d=a(),f=r.meta({title:`Inputs/Input`,component:c,render:n=>d.jsx(c,{...n,"aria-label":`Answer`})}),p=f.story({args:{name:`test`},parameters:{form:{defaultValues:{test:``}}}}),m=f.story({tags:[`validation`],args:{name:`test`,rules:{required:{value:!0,message:`Required`}}},parameters:{form:{defaultValues:{test:``}}}}),h=[`Primary`,`WithError`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...m.input.parameters?.docs?.source}}}})))()}g();export{p as Primary,m as WithError,h as __namedExportsOrder};