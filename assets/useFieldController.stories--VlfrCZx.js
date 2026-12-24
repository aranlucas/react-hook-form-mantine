import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{In as t,Ln as n,n as r,r as i,vn as a}from"./iframe-DLUPxtwu.js";import{n as o,t as s}from"./useFieldController-Bfzc26f4.js";function c(e){let{field:t,fieldState:n,props:r}=o(e),{label:i,...a}=r;return l.jsxs(`label`,{children:[i,l.jsx(`input`,{...t,value:t.value??``,...a}),n.error?l.jsx(`span`,{role:`alert`,children:n.error.message}):null]})}var l,u,d,f,p;function m(){return(m=e((()=>{t(),r(),s(),l=a(),n(),{expect:u}=__STORYBOOK_MODULE_TEST__,d=i.meta({title:`Recipes/useFieldController`,component:c}),(f=d.story({name:`Custom input`,args:{name:`test`,label:`Nickname`,rules:{required:`Nickname is required`}},parameters:{form:{defaultValues:{test:``}}}})).test(`writes typed text to the form`,async({canvas:e,userEvent:t})=>{await t.type(e.getByRole(`textbox`,{name:`Nickname`}),`Ada`),await u(e.getByRole(`status`)).toHaveTextContent(`Unsaved changes`)}),f.test(`shows the validation error on submit`,async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Submit`})),await u(await e.findByRole(`alert`)).toHaveTextContent(`Nickname is required`)}),p=[`CustomInputStory`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  name: "Custom input",
  args: {
    name: "test",
    label: "Nickname",
    rules: { required: "Nickname is required" },
  },
  parameters: {
    form: {
      defaultValues: {
        test: "",
      },
    },
  },
})`,...f.input.parameters?.docs?.source}}}})))()}m();export{f as CustomInputStory,p as __namedExportsOrder};