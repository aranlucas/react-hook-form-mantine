import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gn as t,n,r}from"./iframe-Cx0S_IyL.js";import{n as i,t as a}from"./Input-rIK0MR7P.js";import{n as o,t as s}from"./useFieldController-gefz1xlk.js";function c(e){let{field:t,fieldState:n,props:r}=o(e);return(0,l.jsx)(a,{...t,error:n.error?.message,...r})}var l;function u(){return(u=e((()=>{s(),i(),l=t()})))()}var d,f,p,m,h;function g(){return(g=e((()=>{n(),u(),d=t(),f=r.meta({title:`Inputs/Input`,component:c,render:e=>(0,d.jsx)(c,{...e,"aria-label":`Answer`})}),p=f.story({args:{name:`test`},parameters:{form:{defaultValues:{test:``}}}}),m=f.story({tags:[`validation`],args:{name:`test`,rules:{required:{value:!0,message:`Required`}}},parameters:{form:{defaultValues:{test:``}}}}),h=[`Primary`,`WithError`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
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