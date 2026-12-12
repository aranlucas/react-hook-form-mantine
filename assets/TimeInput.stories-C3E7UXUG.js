import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ct as t,G as n,St as r,U as i,et as a,gn as o,n as s,r as c,tt as l}from"./iframe-DplS9aiu.js";import{n as u,t as d}from"./use-resolved-styles-api-wF1Lagje.js";import{n as f,t as p}from"./InputBase-BbG2rmdl.js";import{n as m,t as h}from"./useFieldController-DtgLiYGT.js";var g;function _(){return(_=e((()=>{g={input:`m_468e7eda`}})))()}var v,y;function b(){return(b=e((()=>{t(),f(),n(),a(),d(),_(),v=o(),y=i(e=>{let t=l([`Input`,`InputWrapper`,`TimeInput`],null,e),{classNames:n,styles:i,unstyled:a,vars:o,withSeconds:s,minTime:c,maxTime:d,value:f,onChange:m,step:h,..._}=t,{resolvedClassNames:y,resolvedStyles:b}=u({classNames:n,styles:i,props:t}),x=e=>{if(c!==void 0||d!==void 0){let[t,n,r]=e.split(`:`).map(Number);if(c){let[e,i,a]=c.split(`:`).map(Number);if(t<e||t===e&&n<i||s&&t===e&&n===i&&r<a)return-1}if(d){let[e,i,a]=d.split(`:`).map(Number);if(t>e||t===e&&n>i||s&&t===e&&n===i&&r>a)return 1}}return 0},S=e=>{if(t.onBlur?.(e),c!==void 0||d!==void 0){let n=e.currentTarget.value;if(n){let r=x(n);r===1?(d&&(e.currentTarget.value=d),t.onChange?.(e)):r===-1&&(c&&(e.currentTarget.value=c),t.onChange?.(e))}}};return(0,v.jsx)(p,{classNames:{...y,input:r(g.input,y?.input)},styles:b,unstyled:a,value:f,step:h??(s?1:60),..._,onChange:m,onBlur:S,type:`time`,__staticSelector:`TimeInput`})}),y.classes=p.classes,y.displayName=`@mantine/dates/TimeInput`})))()}function x(e){let{field:t,fieldState:n,props:r}=m(e);return(0,S.jsx)(y,{...t,error:n.error?.message,...r})}var S;function C(){return(C=e((()=>{h(),b(),S=o()})))()}var w,T,E,D;function O(){return(O=e((()=>{s(),C(),w=c.meta({title:`Dates/TimeInput`,component:x}),T=w.story({args:{name:`test`,label:`Pick a time`,placeholder:`Pick a time`,description:`Select a time`},parameters:{form:{defaultValues:{test:``}}}}),E=w.story({args:{name:`test`,label:`Time input`,placeholder:`Pick a time`},parameters:{form:{defaultValues:{test:`14:30`}}}}),D=[`Primary`,`WithValue`],T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    label: "Pick a time",
    placeholder: "Pick a time",
    description: "Select a time",
  },
  parameters: {
    form: {
      defaultValues: {
        test: "",
      },
    },
  },
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    label: "Time input",
    placeholder: "Pick a time",
  },
  parameters: {
    form: {
      defaultValues: {
        test: "14:30",
      },
    },
  },
})`,...E.input.parameters?.docs?.source}}}})))()}O();export{T as Primary,E as WithValue,D as __namedExportsOrder};