import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gn as t,n,r}from"./iframe-CJaO0F4L.js";import{i,n as a,r as o,t as s}from"./Chip-uuZKMn9L.js";var c,l,u,d,f;function p(){return(p=e((()=>{n(),i(),a(),c=t(),l=r.meta({title:`Toggles/ChipGroup`,component:o}),u=l.story({render:e=>(0,c.jsxs)(o,{...e,children:[(0,c.jsx)(s.Item,{value:`react`,children:`React`}),(0,c.jsx)(s.Item,{value:`ng`,children:`Angular`}),(0,c.jsx)(s.Item,{value:`svelte`,children:`Svelte`}),(0,c.jsx)(s.Item,{value:`vue`,children:`Vue`})]}),args:{name:`test`,multiple:!1},parameters:{form:{defaultValues:{test:`react`}}}}),d=l.story({render:e=>(0,c.jsxs)(o,{...e,children:[(0,c.jsx)(s.Item,{value:`react`,children:`React`}),(0,c.jsx)(s.Item,{value:`ng`,children:`Angular`}),(0,c.jsx)(s.Item,{value:`svelte`,children:`Svelte`}),(0,c.jsx)(s.Item,{value:`vue`,children:`Vue`})]}),args:{name:`test`,multiple:!0},parameters:{form:{defaultValues:{test:[`react`,`vue`]}}}}),f=[`Single`,`Multiple`],u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{code:`const Single = () => (
  <ChipGroup name="test" multiple={false}>
    <Chip.Item value="react">React</Chip.Item>
    <Chip.Item value="ng">Angular</Chip.Item>
    <Chip.Item value="svelte">Svelte</Chip.Item>
    <Chip.Item value="vue">Vue</Chip.Item>
  </ChipGroup>
);
`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{code:`const Multiple = () => (
  <ChipGroup name="test" multiple>
    <Chip.Item value="react">React</Chip.Item>
    <Chip.Item value="ng">Angular</Chip.Item>
    <Chip.Item value="svelte">Svelte</Chip.Item>
    <Chip.Item value="vue">Vue</Chip.Item>
  </ChipGroup>
);
`,...d.input.parameters?.docs?.source}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  render: args => <ChipGroup {...args}>
      <Chip.Item value="react">React</Chip.Item>
      <Chip.Item value="ng">Angular</Chip.Item>
      <Chip.Item value="svelte">Svelte</Chip.Item>
      <Chip.Item value="vue">Vue</Chip.Item>
    </ChipGroup>,
  args: {
    name: "test",
    multiple: false
  },
  parameters: {
    form: {
      defaultValues: {
        test: "react"
      }
    }
  }
})`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  render: args => <ChipGroup {...args}>
      <Chip.Item value="react">React</Chip.Item>
      <Chip.Item value="ng">Angular</Chip.Item>
      <Chip.Item value="svelte">Svelte</Chip.Item>
      <Chip.Item value="vue">Vue</Chip.Item>
    </ChipGroup>,
  args: {
    name: "test",
    multiple: true
  },
  parameters: {
    form: {
      defaultValues: {
        test: ["react", "vue"]
      }
    }
  }
})`,...d.input.parameters?.docs?.source}}}})))()}p();export{d as Multiple,u as Single,f as __namedExportsOrder};