import preview from "../../.storybook/preview";
import { Slider } from "./Slider";

const meta = preview.meta({
  title: "Sliders/Slider",
  component: Slider,
  args: {
    thumbLabel: "Volume",
  },
});

export const Primary = meta.story({
  args: {
    name: "test",
    marks: [
      { value: 20, label: "20%" },
      { value: 50, label: "50%" },
      { value: 80, label: "80%" },
    ],
  },
  parameters: {
    form: {
      defaultValues: {
        test: 50,
      },
    },
  },
});
