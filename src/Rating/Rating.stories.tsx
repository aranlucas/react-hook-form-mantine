import preview from "../../.storybook/preview";
import { Rating } from "./Rating";

const meta = preview.meta({
  title: "Toggles/Rating",
  component: Rating,
});

export const Primary = meta.story({
  args: {
    name: "test",
  },
  parameters: {
    form: {
      defaultValues: {
        test: 2,
      },
    },
  },
});
