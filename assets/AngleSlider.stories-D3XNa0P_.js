import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{H as t,J as n,K as r,Kt as i,Mn as a,Ot as o,Sn as s,U,it as l,n as u,nt as d,qt as f,r as p,rt as m,tt as h}from"./iframe-CIlcz7eT.js";import{t as g}from"./clamp-BfNrmIDA.js";import{n as _,t as v}from"./use-callback-ref-DpWaDUHC.js";import{n as y,r as b}from"./use-merged-ref-oPKYOEhR.js";import{n as x,t as S}from"./use-uncontrolled-CwbI9a7J.js";import{t as C}from"./find-closest-number-xmoyhNK2.js";import{n as w,t as T}from"./useFieldController-5dVZOXL9.js";function E(e,t){let n=g(e,0,360),r=function(e,t){return parseFloat(e.toFixed(t))}(Math.round(n/t)*t,function(e){return e.toString().split(`.`)[1]?.length||0}(t));return r>=360||360-n<=Math.abs(n-r)?0:r}function D(e,{step:t=.01,onChangeEnd:n,onScrubStart:r,onScrubEnd:i}={}){let[a,o]=O.useState(!1),s=O.useRef(null),U=_(e),l=_(n),u=_(r),d=_(i),f=O.useRef(t);return f.current=t,O.useEffect(()=>()=>{s.current?.()},[]),{ref:O.useCallback(e=>{let t=(t,n=!1)=>{if(e){e.style.userSelect=`none`;let r=E(function(e,t){let n=function(e){let t=e.getBoundingClientRect();return[t.left+t.width/2,t.top+t.height/2]}(t),r=e[0]-n[0],i=e[1]-n[1];return 360-(function(e){return 180/Math.PI*e}(Math.atan2(r,i))+180)}([t.clientX,t.clientY],e),f.current||1);U(r),n&&l(r)}},n=()=>{document.removeEventListener(`mousemove`,p,!1),document.removeEventListener(`mouseup`,m,!1),document.removeEventListener(`touchmove`,h,!1),document.removeEventListener(`touchend`,g,!1)},r=()=>{u(),o(!0),s.current=n,document.addEventListener(`mousemove`,p,!1),document.addEventListener(`mouseup`,m,!1),document.addEventListener(`touchmove`,h,{passive:!1}),document.addEventListener(`touchend`,g,!1)},i=()=>{d(),o(!1),n(),s.current=null},a=e=>{r(),t(e)},p=e=>{t(e)},m=e=>{t(e,!0),i()},h=e=>{e.preventDefault(),t(e.touches[0])},g=e=>{t(e.changedTouches[0],!0),i()},_=e=>{e.preventDefault(),r(),t(e.touches[0])};return e?.addEventListener(`mousedown`,a),e?.addEventListener(`touchstart`,_,{passive:!1}),()=>{e&&(e.removeEventListener(`mousedown`,a),e.removeEventListener(`touchstart`,_))}},[]),active:a}}var O;function k(){return(k=e((()=>{O=a(),v()})))()}function A(e,t,n){let r=e+n*t;return r<0?E((Math.ceil(360/t)-1)*t,t):r>=360?0:E(r,t)}function j(){return(j=e((()=>{k()})))()}var M;function N(){return(N=e((()=>{M={root:`m_48204f9b`,marks:`m_bb9cdbad`,mark:`m_481dd586`,thumb:`m_bc02ba3d`,label:`m_bb8e875b`}})))()}var P,F,I,L,R,z;function B(){return(B=e((()=>{P=a(),y(),k(),S(),U(),n(),i(),m(),h(),j(),N(),F=s(),I={step:1,withLabel:!0},L=o((e,{size:t,thumbSize:n})=>({root:{"--slider-size":f(t),"--thumb-size":f(n)}})),R=[`ArrowLeft`,`ArrowDown`,`ArrowRight`,`ArrowUp`,`Home`,`End`],z=r(e=>{let n=l(`AngleSlider`,I,e),{classNames:r,className:i,style:a,styles:o,unstyled:s,vars:U,step:u,value:f,defaultValue:p,onChange:m,onMouseDown:h,withLabel:g,marks:_,thumbSize:v,restrictToMarks:y,formatLabel:S,onChangeEnd:w,disabled:T,onTouchStart:E,name:O,hiddenInputProps:k,"aria-label":j,tabIndex:N,onScrubStart:z,onScrubEnd:B,mod:V,attributes:H,ref:c,...W}=n,G=P.useRef(null),[K,q]=x({value:f,defaultValue:p,finalValue:0,onChange:m}),{ref:J}=D(e=>{if(G.current&&!T){let t=y&&Array.isArray(_)?C(e,_.map(e=>e.value)):e;q(t)}},{step:u,onChangeEnd:w,onScrubStart:z,onScrubEnd:B}),Y=d({name:`AngleSlider`,classes:M,props:n,className:i,style:a,classNames:r,styles:o,unstyled:s,attributes:H,vars:U,varsResolver:L}),X=e=>{if(T||!R.includes(e.key))return;let t=K;if((e.key===`ArrowLeft`||e.key===`ArrowDown`)&&(e.preventDefault(),t=A(K,u,-1)),(e.key===`ArrowRight`||e.key===`ArrowUp`)&&(e.preventDefault(),t=A(K,u,1)),e.key===`Home`&&(e.preventDefault(),t=0),e.key===`End`&&(e.preventDefault(),t=359),y&&Array.isArray(_)){let n=_.map(e=>e.value),r=n.indexOf(K);t=r===-1?C(t,n):e.key===`ArrowLeft`||e.key===`ArrowDown`?n[r===0?n.length-1:r-1]:e.key===`ArrowRight`||e.key===`ArrowUp`?n[r===n.length-1?0:r+1]:C(t,n)}q(t),w?.(t)},Z=_?.map((e,t)=>P.createElement(`div`,{...Y(`mark`,{style:{"--angle":`${e.value}deg`}}),"data-label":e.label||void 0,key:t}));return F.jsxs(t,{ref:b(c,G,J),...Y(`root`,{focusable:!0}),mod:[{disabled:T},V],...W,children:[Z&&Z.length>0&&F.jsx(`div`,{...Y(`marks`),children:Z}),g&&F.jsx(`div`,{...Y(`label`),children:typeof S==`function`?S(K):K}),F.jsx(`div`,{tabIndex:N??(T?-1:0),role:`slider`,"aria-valuemax":360,"aria-valuemin":0,"aria-valuenow":K,"aria-disabled":T,onKeyDown:X,"aria-label":j,...Y(`thumb`,{style:{transform:`rotate(${K}deg)`}})}),F.jsx(`input`,{type:`hidden`,name:O,value:K,...k})]})}),z.displayName=`@mantine/core/AngleSlider`,z.classes=M,z.varsResolver=L})))()}function V(e){let{field:t,props:n}=w(e);return H.jsx(z,{...t,...n})}var H;function c(){return(c=e((()=>{T(),B(),H=s()})))()}var W,G,K,q;function J(){return(J=e((()=>{u(),c(),W=p.meta({title:`Sliders/AngleSlider`,component:V,args:{"aria-label":`Angle`}}),G=W.story({args:{name:`test`,marks:[{value:0,label:`0`},{value:90,label:`90`},{value:180,label:`180`},{value:270,label:`270`}],size:96},parameters:{form:{defaultValues:{test:45}}}}),K=W.story({args:{name:`test`,size:120},parameters:{form:{defaultValues:{test:0}}}}),q=[`Primary`,`WithoutMarks`],G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    marks: [
      { value: 0, label: "0" },
      { value: 90, label: "90" },
      { value: 180, label: "180" },
      { value: 270, label: "270" },
    ],
    size: 96,
  },
  parameters: {
    form: {
      defaultValues: {
        test: 45,
      },
    },
  },
})`,...G.input.parameters?.docs?.source}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    size: 120,
  },
  parameters: {
    form: {
      defaultValues: {
        test: 0,
      },
    },
  },
})`,...K.input.parameters?.docs?.source}}}})))()}J();export{G as Primary,K as WithoutMarks,q as __namedExportsOrder};