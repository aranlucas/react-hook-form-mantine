import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dt as d,Et as s,J as c,K as i,Sn as a,it as o,n,r,rt as l}from"./iframe-BP-rzv_1.js";import{n as u,t}from"./use-resolved-styles-api-C3lYRKd1.js";import{n as f,t as p}from"./InputBase-qmTXCkHl.js";import{n as m,t as h}from"./useFieldController-eJJ0RK_u.js";import{t as g}from"./getFieldError-DdAvK34-.js";var _;function v(){return(v=e((()=>{_={input:`m_468e7eda`}})))()}var y,b;function x(){return(x=e((()=>{d(),f(),c(),l(),t(),v(),y=a(),b=i(e=>{let d=o([`Input`,`InputWrapper`,`TimeInput`],null,e),{classNames:c,styles:i,unstyled:a,vars:n,withSeconds:r,minTime:l,maxTime:t,value:f,onChange:m,step:h,...g}=d,{resolvedClassNames:v,resolvedStyles:b}=u({classNames:c,styles:i,props:d}),x=e=>{if(l!==void 0||t!==void 0){let[d,s,c]=e.split(`:`).map(Number);if(l){let[e,i,a]=l.split(`:`).map(Number);if(d<e||d===e&&s<i||r&&d===e&&s===i&&c<a)return-1}if(t){let[e,i,a]=t.split(`:`).map(Number);if(d>e||d===e&&s>i||r&&d===e&&s===i&&c>a)return 1}}return 0},S=e=>{if(d.onBlur?.(e),l!==void 0||t!==void 0){let s=e.currentTarget.value;if(s){let c=x(s);c===1?(t&&(e.currentTarget.value=t),d.onChange?.(e)):c===-1&&(l&&(e.currentTarget.value=l),d.onChange?.(e))}}};return y.jsx(p,{classNames:{...v,input:s(_.input,v?.input)},styles:b,unstyled:a,value:f,step:h??(r?1:60),...g,onChange:m,onBlur:S,type:`time`,__staticSelector:`TimeInput`})}),b.classes=p.classes,b.displayName=`@mantine/dates/TimeInput`})))()}function S(e){let{field:d,fieldState:s,props:c}=m(e);return C.jsx(b,{...d,error:g(s),...c})}var C;function w(){return(w=e((()=>{h(),x(),C=a()})))()}var T,E,D,O;function k(){return(k=e((()=>{n(),w(),T=r.meta({title:`Dates/TimeInput`,component:S}),E=T.story({args:{name:`test`,label:`Pick a time`,placeholder:`Pick a time`,description:`Select a time`},parameters:{form:{defaultValues:{test:``}}}}),D=T.story({args:{name:`test`,label:`Time input`,placeholder:`Pick a time`},parameters:{form:{defaultValues:{test:`14:30`}}}}),O=[`Primary`,`WithValue`],E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...E.input.parameters?.docs?.source}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...D.input.parameters?.docs?.source}}}})))()}k();export{E as Primary,D as WithValue,O as __namedExportsOrder};