import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Et as t,G as n,H as r,Ht as i,On as a,Ut as o,V as s,et as c,n as l,nt as u,q as d,r as f,rt as p,tt as m,vn as h}from"./iframe-D_xab1fb.js";import{t as g}from"./clamp-DjKj1GPk.js";import{n as _,t as v}from"./use-callback-ref-CE__Ws1A.js";import{n as y,r as b}from"./use-merged-ref-DkLJRNw6.js";import{n as x,t as S}from"./use-uncontrolled-BKwfAlUD.js";import{t as C}from"./find-closest-number-BvoJ29VZ.js";import{n as w,t as T}from"./useFieldController-DDomrSXm.js";function E(e,t){let n=function(e){let t=e.getBoundingClientRect();return[t.left+t.width/2,t.top+t.height/2]}(t),r=e[0]-n[0],i=e[1]-n[1];return 360-(function(e){return 180/Math.PI*e}(Math.atan2(r,i))+180)}function D(e,t){let n=g(e,0,360),r=function(e,t){return parseFloat(e.toFixed(t))}(Math.round(n/t)*t,function(e){return e.toString().split(`.`)[1]?.length||0}(t));return r>=360||360-n<=Math.abs(n-r)?0:r}function O(e,{step:t=.01,onChangeEnd:n,onScrubStart:r,onScrubEnd:i}={}){let[a,o]=k.useState(!1),s=k.useRef(null),c=_(e),l=_(n),u=_(r),d=_(i),f=k.useRef(t);return f.current=t,k.useEffect(()=>()=>{s.current?.()},[]),{ref:k.useCallback(e=>{let t=(t,n=!1)=>{if(e){e.style.userSelect=`none`;let r=D(E([t.clientX,t.clientY],e),f.current||1);c(r),n&&l(r)}},n=()=>{document.removeEventListener(`mousemove`,p,!1),document.removeEventListener(`mouseup`,m,!1),document.removeEventListener(`touchmove`,h,!1),document.removeEventListener(`touchend`,g,!1)},r=()=>{u(),o(!0),s.current=n,document.addEventListener(`mousemove`,p,!1),document.addEventListener(`mouseup`,m,!1),document.addEventListener(`touchmove`,h,{passive:!1}),document.addEventListener(`touchend`,g,!1)},i=()=>{d(),o(!1),n(),s.current=null},a=e=>{r(),t(e)},p=e=>{t(e)},m=e=>{t(e,!0),i()},h=e=>{e.preventDefault(),t(e.touches[0])},g=e=>{t(e.changedTouches[0],!0),i()},_=e=>{e.preventDefault(),r(),t(e.touches[0])};return e?.addEventListener(`mousedown`,a),e?.addEventListener(`touchstart`,_,{passive:!1}),()=>{e&&(e.removeEventListener(`mousedown`,a),e.removeEventListener(`touchstart`,_))}},[]),active:a}}var k;function A(){return(A=e((()=>{k=a(),v()})))()}function j(e,t,n){let r=e+n*t;return r<0?D((Math.ceil(360/t)-1)*t,t):r>=360?0:D(r,t)}function M(){return(M=e((()=>{A()})))()}var N;function P(){return(P=e((()=>{N={root:`m_48204f9b`,marks:`m_bb9cdbad`,mark:`m_481dd586`,thumb:`m_bc02ba3d`,label:`m_bb8e875b`}})))()}var F,I,L,R,z;function B(){return(B=e((()=>{F=a(),y(),A(),S(),r(),d(),i(),u(),c(),M(),P(),I=h(),L={step:1,withLabel:!0},R=t((e,{size:t,thumbSize:n})=>({root:{"--slider-size":o(t),"--thumb-size":o(n)}})),z=n(e=>{let t=p(`AngleSlider`,L,e),{classNames:n,className:r,style:i,styles:a,unstyled:o,vars:c,step:l,value:u,defaultValue:d,onChange:f,onMouseDown:h,withLabel:g,marks:_,thumbSize:v,restrictToMarks:y,formatLabel:S,onChangeEnd:w,disabled:T,onTouchStart:E,name:D,hiddenInputProps:k,"aria-label":A,tabIndex:M,onScrubStart:P,onScrubEnd:z,mod:B,attributes:V,ref:H,...U}=t,W=F.useRef(null),[G,K]=x({value:u,defaultValue:d,finalValue:0,onChange:f}),{ref:q}=O(e=>{if(W.current&&!T){let t=y&&Array.isArray(_)?C(e,_.map(e=>e.value)):e;K(t)}},{step:l,onChangeEnd:w,onScrubStart:P,onScrubEnd:z}),J=m({name:`AngleSlider`,classes:N,props:t,className:r,style:i,classNames:n,styles:a,unstyled:o,attributes:V,vars:c,varsResolver:R}),Y=e=>{if(T)return;let t=G;if((e.key===`ArrowLeft`||e.key===`ArrowDown`)&&(e.preventDefault(),t=j(G,l,-1)),(e.key===`ArrowRight`||e.key===`ArrowUp`)&&(e.preventDefault(),t=j(G,l,1)),e.key===`Home`&&(t=0),e.key===`End`&&(t=359),y&&Array.isArray(_)){let n=_.map(e=>e.value),r=n.indexOf(G);t=r===-1?C(t,n):e.key===`ArrowLeft`||e.key===`ArrowDown`?n[r===0?n.length-1:r-1]:e.key===`ArrowRight`||e.key===`ArrowUp`?n[r===n.length-1?0:r+1]:C(t,n)}K(t),w?.(t)},X=_?.map((e,t)=>F.createElement(`div`,{...J(`mark`,{style:{"--angle":`${e.value}deg`}}),"data-label":e.label||void 0,key:t}));return I.jsxs(s,{ref:b(H,W,q),...J(`root`,{focusable:!0}),mod:[{disabled:T},B],...U,children:[X&&X.length>0&&I.jsx(`div`,{...J(`marks`),children:X}),g&&I.jsx(`div`,{...J(`label`),children:typeof S==`function`?S(G):G}),I.jsx(`div`,{tabIndex:M??(T?-1:0),role:`slider`,"aria-valuemax":360,"aria-valuemin":0,"aria-valuenow":G,"aria-disabled":T,onKeyDown:Y,"aria-label":A,...J(`thumb`,{style:{transform:`rotate(${G}deg)`}})}),I.jsx(`input`,{type:`hidden`,name:D,value:G,...k})]})}),z.displayName=`@mantine/core/AngleSlider`,z.classes=N,z.varsResolver=R})))()}function V(e){let{field:t,props:n}=w(e);return H.jsx(z,{...t,...n})}var H;function U(){return(U=e((()=>{T(),B(),H=h()})))()}var W,G,K,q;function J(){return(J=e((()=>{l(),U(),W=f.meta({title:`Sliders/AngleSlider`,component:V,args:{"aria-label":`Angle`}}),G=W.story({args:{name:`test`,marks:[{value:0,label:`0`},{value:90,label:`90`},{value:180,label:`180`},{value:270,label:`270`}],size:96},parameters:{form:{defaultValues:{test:45}}}}),K=W.story({args:{name:`test`,size:120},parameters:{form:{defaultValues:{test:0}}}}),q=[`Primary`,`WithoutMarks`],G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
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