import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as a,r,xn as e}from"./iframe-BT8i0mWQ.js";import{n as i,t}from"./Input-B9DpNbQn.js";import{n as o,t as s}from"./useFieldController-BwXiNr7m.js";function c(n){let{field:a,fieldState:r,props:e}=o(n);return l.jsx(t,{...a,error:r.error?.message,...e})}var l;function u(){return(u=n((()=>{s(),i(),l=e()})))()}var d,f,p,m,h;function g(){return(g=n((()=>{a(),u(),d=e(),f=r.meta({title:`Inputs/Input`,component:c,render:n=>d.jsx(c,{...n,"aria-label":`Answer`})}),p=f.story({args:{name:`test`},parameters:{form:{defaultValues:{test:``}}}}),m=f.story({tags:[`validation`],args:{name:`test`,rules:{required:{value:!0,message:`Required`}}},parameters:{form:{defaultValues:{test:``}}}}),h=[`Primary`,`WithError`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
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