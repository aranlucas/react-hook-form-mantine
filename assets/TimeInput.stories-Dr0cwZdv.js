import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Et as d,G as i,Tt as s,n,nt as a,q as o,r,rt as c,xn as l}from"./iframe-BT8i0mWQ.js";import{n as u,t}from"./use-resolved-styles-api-C9SwUhi3.js";import{n as f,t as p}from"./InputBase-DdpVnG1z.js";import{n as m,t as h}from"./useFieldController-BwXiNr7m.js";var g;function _(){return(_=e((()=>{g={input:`m_468e7eda`}})))()}var v,y;function b(){return(b=e((()=>{d(),f(),o(),a(),t(),_(),v=l(),y=i(e=>{let d=c([`Input`,`InputWrapper`,`TimeInput`],null,e),{classNames:i,styles:n,unstyled:a,vars:o,withSeconds:r,minTime:l,maxTime:t,value:f,onChange:m,step:h,..._}=d,{resolvedClassNames:y,resolvedStyles:b}=u({classNames:i,styles:n,props:d}),x=e=>{if(l!==void 0||t!==void 0){let[d,i,s]=e.split(`:`).map(Number);if(l){let[e,n,a]=l.split(`:`).map(Number);if(d<e||d===e&&i<n||r&&d===e&&i===n&&s<a)return-1}if(t){let[e,n,a]=t.split(`:`).map(Number);if(d>e||d===e&&i>n||r&&d===e&&i===n&&s>a)return 1}}return 0},S=e=>{if(d.onBlur?.(e),l!==void 0||t!==void 0){let i=e.currentTarget.value;if(i){let s=x(i);s===1?(t&&(e.currentTarget.value=t),d.onChange?.(e)):s===-1&&(l&&(e.currentTarget.value=l),d.onChange?.(e))}}};return v.jsx(p,{classNames:{...y,input:s(g.input,y?.input)},styles:b,unstyled:a,value:f,step:h??(r?1:60),..._,onChange:m,onBlur:S,type:`time`,__staticSelector:`TimeInput`})}),y.classes=p.classes,y.displayName=`@mantine/dates/TimeInput`})))()}function x(e){let{field:d,fieldState:i,props:s}=m(e);return S.jsx(y,{...d,error:i.error?.message,...s})}var S;function C(){return(C=e((()=>{h(),b(),S=l()})))()}var w,T,E,D;function O(){return(O=e((()=>{n(),C(),w=r.meta({title:`Dates/TimeInput`,component:x}),T=w.story({args:{name:`test`,label:`Pick a time`,placeholder:`Pick a time`,description:`Select a time`},parameters:{form:{defaultValues:{test:``}}}}),E=w.story({args:{name:`test`,label:`Time input`,placeholder:`Pick a time`},parameters:{form:{defaultValues:{test:`14:30`}}}}),D=[`Primary`,`WithValue`],T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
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