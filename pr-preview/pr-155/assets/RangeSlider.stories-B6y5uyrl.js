import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as i,r}from"./iframe-D0iamiOE.js";import{n as e,t}from"./RangeSlider-CO28mmwX.js";var a,o,s,c;function l(){return(l=n((()=>{i(),e(),a=r.meta({title:`Sliders/RangeSlider`,component:t,args:{thumbFromLabel:`Minimum price`,thumbToLabel:`Maximum price`}}),o=a.story({args:{name:`test`,min:0,max:100,minRange:5,marks:[{value:0,label:`$0`},{value:50,label:`$50`},{value:100,label:`$100`}]},parameters:{form:{defaultValues:{test:[20,80]}}}}),s=a.story({args:{name:`test`,min:0,max:100,step:10,minRange:20},parameters:{form:{defaultValues:{test:[30,70]}}}}),c=[`Primary`,`WithStep`],o.input.parameters={...o.input.parameters,docs:{...o.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    min: 0,
    max: 100,
    minRange: 5,
    marks: [
      { value: 0, label: "$0" },
      { value: 50, label: "$50" },
      { value: 100, label: "$100" },
    ],
  },
  parameters: {
    form: {
      defaultValues: {
        test: [20, 80],
      },
    },
  },
})`,...o.input.parameters?.docs?.source}}},s.input.parameters={...s.input.parameters,docs:{...s.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    name: "test",
    min: 0,
    max: 100,
    step: 10,
    minRange: 20,
  },
  parameters: {
    form: {
      defaultValues: {
        test: [30, 70],
      },
    },
  },
})`,...s.input.parameters?.docs?.source}}}})))()}l();export{o as Primary,s as WithStep,c as __namedExportsOrder};