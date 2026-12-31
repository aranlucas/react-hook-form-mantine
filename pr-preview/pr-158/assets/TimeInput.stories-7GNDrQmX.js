import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dt as d,Et as s,J as c,K as i,Sn as a,it as o,n,r,rt as l}from"./iframe-CIlcz7eT.js";import{n as u,t}from"./use-resolved-styles-api-g5FEl68s.js";import{n as f,t as p}from"./InputBase-x3g76-23.js";import{n as m,t as h}from"./useFieldController-5dVZOXL9.js";var g;function _(){return(_=e((()=>{g={input:`m_468e7eda`}})))()}var v,y;function b(){return(b=e((()=>{d(),f(),c(),l(),t(),_(),v=a(),y=i(e=>{let d=o([`Input`,`InputWrapper`,`TimeInput`],null,e),{classNames:c,styles:i,unstyled:a,vars:n,withSeconds:r,minTime:l,maxTime:t,value:f,onChange:m,step:h,..._}=d,{resolvedClassNames:y,resolvedStyles:b}=u({classNames:c,styles:i,props:d}),x=e=>{if(l!==void 0||t!==void 0){let[d,s,c]=e.split(`:`).map(Number);if(l){let[e,i,a]=l.split(`:`).map(Number);if(d<e||d===e&&s<i||r&&d===e&&s===i&&c<a)return-1}if(t){let[e,i,a]=t.split(`:`).map(Number);if(d>e||d===e&&s>i||r&&d===e&&s===i&&c>a)return 1}}return 0},S=e=>{if(d.onBlur?.(e),l!==void 0||t!==void 0){let s=e.currentTarget.value;if(s){let c=x(s);c===1?(t&&(e.currentTarget.value=t),d.onChange?.(e)):c===-1&&(l&&(e.currentTarget.value=l),d.onChange?.(e))}}};return v.jsx(p,{classNames:{...y,input:s(g.input,y?.input)},styles:b,unstyled:a,value:f,step:h??(r?1:60),..._,onChange:m,onBlur:S,type:`time`,__staticSelector:`TimeInput`})}),y.classes=p.classes,y.displayName=`@mantine/dates/TimeInput`})))()}function x(e){let{field:d,fieldState:s,props:c}=m(e);return S.jsx(y,{...d,error:s.error?.message,...c})}var S;function C(){return(C=e((()=>{h(),b(),S=a()})))()}var w,T,E,D;function O(){return(O=e((()=>{n(),C(),w=r.meta({title:`Dates/TimeInput`,component:x}),T=w.story({args:{name:`test`,label:`Pick a time`,placeholder:`Pick a time`,description:`Select a time`},parameters:{form:{defaultValues:{test:``}}}}),E=w.story({args:{name:`test`,label:`Time input`,placeholder:`Pick a time`},parameters:{form:{defaultValues:{test:`14:30`}}}}),D=[`Primary`,`WithValue`],T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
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