import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$ as t,B as n,Bt as r,En as i,G as a,Q as o,U as s,Vt as c,et as l,gn as u,n as d,r as f,tt as p,wt as m,z as h}from"./iframe-BFLR286J.js";import{t as g}from"./clamp-DjKj1GPk.js";import{n as _,t as v}from"./use-callback-ref-CDCzQQ0w.js";import{n as y,r as b}from"./use-merged-ref-BJwqgDXF.js";import{n as x,t as S}from"./use-uncontrolled-gEVFVfxt.js";import{t as C}from"./find-closest-number-BvoJ29VZ.js";import{n as w,t as T}from"./useFieldController-BhkMkuj6.js";function E(e){return 180/Math.PI*e}function D(e){let t=e.getBoundingClientRect();return[t.left+t.width/2,t.top+t.height/2]}function O(e,t){let n=D(t),r=e[0]-n[0],i=e[1]-n[1];return 360-(E(Math.atan2(r,i))+180)}function k(e,t){return parseFloat(e.toFixed(t))}function A(e){return e.toString().split(`.`)[1]?.length||0}function j(e,t){let n=g(e,0,360),r=k(Math.round(n/t)*t,A(t));return r>=360||360-n<=Math.abs(n-r)?0:r}function M(e,{step:t=.01,onChangeEnd:n,onScrubStart:r,onScrubEnd:i}={}){let[a,o]=(0,N.useState)(!1),s=(0,N.useRef)(null),c=_(e),l=_(n),u=_(r),d=_(i),f=(0,N.useRef)(t);return f.current=t,(0,N.useEffect)(()=>()=>{s.current?.()},[]),{ref:(0,N.useCallback)(e=>{let t=(t,n=!1)=>{if(e){e.style.userSelect=`none`;let r=j(O([t.clientX,t.clientY],e),f.current||1);c(r),n&&l(r)}},n=()=>{document.removeEventListener(`mousemove`,p,!1),document.removeEventListener(`mouseup`,m,!1),document.removeEventListener(`touchmove`,h,!1),document.removeEventListener(`touchend`,g,!1)},r=()=>{u(),o(!0),s.current=n,document.addEventListener(`mousemove`,p,!1),document.addEventListener(`mouseup`,m,!1),document.addEventListener(`touchmove`,h,{passive:!1}),document.addEventListener(`touchend`,g,!1)},i=()=>{d(),o(!1),n(),s.current=null},a=e=>{r(),t(e)},p=e=>{t(e)},m=e=>{t(e,!0),i()},h=e=>{e.preventDefault(),t(e.touches[0])},g=e=>{t(e.changedTouches[0],!0),i()},_=e=>{e.preventDefault(),r(),t(e.touches[0])};return e?.addEventListener(`mousedown`,a),e?.addEventListener(`touchstart`,_,{passive:!1}),()=>{e&&(e.removeEventListener(`mousedown`,a),e.removeEventListener(`touchstart`,_))}},[]),active:a}}var N;function P(){return(P=e((()=>{N=i(),v()})))()}function F(e){return j((Math.ceil(360/e)-1)*e,e)}function I(e,t,n){let r=e+n*t;return r<0?F(t):r>=360?0:j(r,t)}function L(){return(L=e((()=>{P()})))()}var R;function z(){return(z=e((()=>{R={root:`m_48204f9b`,marks:`m_bb9cdbad`,mark:`m_481dd586`,thumb:`m_bc02ba3d`,label:`m_bb8e875b`}})))()}var B,V,H,U,W;function G(){return(G=e((()=>{B=i(),y(),P(),S(),n(),a(),r(),l(),o(),L(),z(),V=u(),H={step:1,withLabel:!0},U=m((e,{size:t,thumbSize:n})=>({root:{"--slider-size":c(t),"--thumb-size":c(n)}})),W=s(e=>{let n=p(`AngleSlider`,H,e),{classNames:r,className:i,style:a,styles:o,unstyled:s,vars:c,step:l,value:u,defaultValue:d,onChange:f,onMouseDown:m,withLabel:g,marks:_,thumbSize:v,restrictToMarks:y,formatLabel:S,onChangeEnd:w,disabled:T,onTouchStart:E,name:D,hiddenInputProps:O,"aria-label":k,tabIndex:A,onScrubStart:j,onScrubEnd:N,mod:P,attributes:F,ref:L,...z}=n,W=(0,B.useRef)(null),[G,K]=x({value:u,defaultValue:d,finalValue:0,onChange:f}),{ref:q}=M(e=>{if(W.current&&!T){let t=y&&Array.isArray(_)?C(e,_.map(e=>e.value)):e;K(t)}},{step:l,onChangeEnd:w,onScrubStart:j,onScrubEnd:N}),J=t({name:`AngleSlider`,classes:R,props:n,className:i,style:a,classNames:r,styles:o,unstyled:s,attributes:F,vars:c,varsResolver:U}),Y=e=>{if(T)return;let t=G;if((e.key===`ArrowLeft`||e.key===`ArrowDown`)&&(e.preventDefault(),t=I(G,l,-1)),(e.key===`ArrowRight`||e.key===`ArrowUp`)&&(e.preventDefault(),t=I(G,l,1)),e.key===`Home`&&(t=0),e.key===`End`&&(t=359),y&&Array.isArray(_)){let n=_.map(e=>e.value),r=n.indexOf(G);t=r===-1?C(t,n):e.key===`ArrowLeft`||e.key===`ArrowDown`?n[r===0?n.length-1:r-1]:e.key===`ArrowRight`||e.key===`ArrowUp`?n[r===n.length-1?0:r+1]:C(t,n)}K(t),w?.(t)},X=_?.map((e,t)=>(0,B.createElement)(`div`,{...J(`mark`,{style:{"--angle":`${e.value}deg`}}),"data-label":e.label||void 0,key:t}));return(0,V.jsxs)(h,{ref:b(L,W,q),...J(`root`,{focusable:!0}),mod:[{disabled:T},P],...z,children:[X&&X.length>0&&(0,V.jsx)(`div`,{...J(`marks`),children:X}),g&&(0,V.jsx)(`div`,{...J(`label`),children:typeof S==`function`?S(G):G}),(0,V.jsx)(`div`,{tabIndex:A??(T?-1:0),role:`slider`,"aria-valuemax":360,"aria-valuemin":0,"aria-valuenow":G,"aria-disabled":T,onKeyDown:Y,"aria-label":k,...J(`thumb`,{style:{transform:`rotate(${G}deg)`}})}),(0,V.jsx)(`input`,{type:`hidden`,name:D,value:G,...O})]})}),W.displayName=`@mantine/core/AngleSlider`,W.classes=R,W.varsResolver=U})))()}function K(e){let{field:t,props:n}=w(e);return(0,q.jsx)(W,{...t,...n})}var q;function J(){return(J=e((()=>{T(),G(),q=u()})))()}var Y,X,Z,Q;function $(){return($=e((()=>{d(),J(),Y=f.meta({title:`Sliders/AngleSlider`,component:K,args:{"aria-label":`Angle`}}),X=Y.story({args:{name:`test`,marks:[{value:0,label:`0`},{value:90,label:`90`},{value:180,label:`180`},{value:270,label:`270`}],size:96},parameters:{form:{defaultValues:{test:45}}}}),Z=Y.story({args:{name:`test`,size:120},parameters:{form:{defaultValues:{test:0}}}}),Q=[`Primary`,`WithoutMarks`],X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...X.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...Z.input.parameters?.docs?.source}}}})))()}$();export{X as Primary,Z as WithoutMarks,Q as __namedExportsOrder};