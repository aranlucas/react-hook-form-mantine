import preview from "../../.storybook/preview";
import { HueSlider } from "./HueSlider";

const meta = preview.meta({
  title: "Color/HueSlider",
  component: HueSlider,
  args: {
    "aria-label": "Hue",
  },
});

export const Primary = meta.story({
  args: {
    name: "test",
  },
  parameters: {
    form: {
      defaultValues: {
        test: 200,
      },
    },
  },
});
