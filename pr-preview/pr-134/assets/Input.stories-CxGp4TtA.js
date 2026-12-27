import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n,vn as r}from"./iframe-D_xab1fb.js";import{n as i,t as a}from"./Input-W198wrje.js";import{n as o,t as s}from"./useFieldController-DDomrSXm.js";function c(e){let{field:t,fieldState:n,props:r}=o(e);return l.jsx(a,{...t,error:n.error?.message,...r})}var l;function u(){return(u=e((()=>{s(),i(),l=r()})))()}var d,f,p,m,h;function g(){return(g=e((()=>{t(),u(),d=r(),f=n.meta({title:`Inputs/Input`,component:c,render:e=>d.jsx(c,{...e,"aria-label":`Answer`})}),p=f.story({args:{name:`test`},parameters:{form:{defaultValues:{test:``}}}}),m=f.story({tags:[`validation`],args:{name:`test`,rules:{required:{value:!0,message:`Required`}}},parameters:{form:{defaultValues:{test:``}}}}),h=[`Primary`,`WithError`],p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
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