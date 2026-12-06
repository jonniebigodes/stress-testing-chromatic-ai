import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { fn } from "storybook/test";
import { Radio } from "./Radio";

const meta = {
  title: "Radio",
  component: Radio,
  args: { onChange: fn() },
} satisfies Meta<typeof Radio>;

export default meta;

type Story = StoryObj<typeof meta>;

// Theme variants
export const UnselectedHorizontalLight: Story = {
  args: {
    selected: false,
    label: "Radio Label",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const UnselectedHorizontalDark: Story = {
  args: {
    selected: false,
    label: "Radio Label",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const UnselectedVerticalLight: Story = {
  args: {
    selected: false,
    label: "Radio Label",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const UnselectedVerticalDark: Story = {
  args: {
    selected: false,
    label: "Radio Label",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SelectedHorizontalLight: Story = {
  args: {
    selected: true,
    label: "Radio Label",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SelectedHorizontalDark: Story = {
  args: {
    selected: true,
    label: "Radio Label",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SelectedVerticalLight: Story = {
  args: {
    selected: true,
    label: "Radio Label",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SelectedVerticalDark: Story = {
  args: {
    selected: true,
    label: "Radio Label",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const DisabledUnselectedHorizontalLight: Story = {
  args: {
    selected: false,
    label: "Disabled Radio",
    disabled: true,
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const DisabledUnselectedHorizontalDark: Story = {
  args: {
    selected: false,
    label: "Disabled Radio",
    disabled: true,
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const DisabledUnselectedVerticalLight: Story = {
  args: {
    selected: false,
    label: "Disabled Radio",
    disabled: true,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const DisabledUnselectedVerticalDark: Story = {
  args: {
    selected: false,
    label: "Disabled Radio",
    disabled: true,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const DisabledSelectedHorizontalLight: Story = {
  args: {
    selected: true,
    label: "Disabled Selected",
    disabled: true,
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const DisabledSelectedHorizontalDark: Story = {
  args: {
    selected: true,
    label: "Disabled Selected",
    disabled: true,
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const DisabledSelectedVerticalLight: Story = {
  args: {
    selected: true,
    label: "Disabled Selected",
    disabled: true,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const DisabledSelectedVerticalDark: Story = {
  args: {
    selected: true,
    label: "Disabled Selected",
    disabled: true,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SmallUnselectedLight: Story = {
  args: {
    selected: false,
    label: "Small Radio",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SmallUnselectedDark: Story = {
  args: {
    selected: false,
    label: "Small Radio",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SmallUnselectedVerticalLight: Story = {
  args: {
    selected: false,
    label: "Small Radio",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SmallUnselectedVerticalDark: Story = {
  args: {
    selected: false,
    label: "Small Radio",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SmallSelectedLight: Story = {
  args: {
    selected: true,
    label: "Small Radio",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SmallSelectedDark: Story = {
  args: {
    selected: true,
    label: "Small Radio",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SmallSelectedVerticalLight: Story = {
  args: {
    selected: true,
    label: "Small Radio",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SmallSelectedVerticalDark: Story = {
  args: {
    selected: true,
    label: "Small Radio",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LargeUnselectedLight: Story = {
  args: {
    selected: false,
    label: "Large Radio",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LargeUnselectedDark: Story = {
  args: {
    selected: false,
    label: "Large Radio",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LargeUnselectedVerticalLight: Story = {
  args: {
    selected: false,
    label: "Large Radio",
    size: "large",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LargeUnselectedVerticalDark: Story = {
  args: {
    selected: false,
    label: "Large Radio",
    size: "large",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LargeSelectedLight: Story = {
  args: {
    selected: true,
    label: "Large Radio",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LargeSelectedDark: Story = {
  args: {
    selected: true,
    label: "Large Radio",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LargeSelectedVerticalLight: Story = {
  args: {
    selected: true,
    label: "Large Radio",
    size: "large",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LargeSelectedVerticalDark: Story = {
  args: {
    selected: true,
    label: "Large Radio",
    size: "large",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const NoLabelUnselectedLight: Story = {
  args: {
    selected: false,
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const NoLabelUnselectedDark: Story = {
  args: {
    selected: false,
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const NoLabelSelectedLight: Story = {
  args: {
    selected: true,
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const NoLabelSelectedDark: Story = {
  args: {
    selected: true,
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LongLabelHorizontalLight: Story = {
  args: {
    selected: false,
    label: "This is a very long radio label that should wrap",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LongLabelHorizontalDark: Story = {
  args: {
    selected: false,
    label: "This is a very long radio label that should wrap",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LongLabelVerticalLight: Story = {
  args: {
    selected: false,
    label: "This is a very long radio label that should wrap",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LongLabelVerticalDark: Story = {
  args: {
    selected: false,
    label: "This is a very long radio label that should wrap",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const MediumSelectedHorizontalLight: Story = {
  args: {
    selected: true,
    label: "Medium Radio",
    size: "medium",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const MediumSelectedHorizontalDark: Story = {
  args: {
    selected: true,
    label: "Medium Radio",
    size: "medium",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const MediumSelectedVerticalLight: Story = {
  args: {
    selected: true,
    label: "Medium Radio",
    size: "medium",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const MediumSelectedVerticalDark: Story = {
  args: {
    selected: true,
    label: "Medium Radio",
    size: "medium",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ShortLabelLight: Story = {
  args: {
    selected: true,
    label: "Yes",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ShortLabelDark: Story = {
  args: {
    selected: true,
    label: "Yes",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ShortLabelVerticalLight: Story = {
  args: {
    selected: true,
    label: "Yes",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const ShortLabelVerticalDark: Story = {
  args: {
    selected: true,
    label: "Yes",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const NoLabelSelectedVerticalLight: Story = {
  args: {
    selected: true,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const NoLabelSelectedVerticalDark: Story = {
  args: {
    selected: true,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const DisabledUnselectedLight: Story = {
  args: {
    selected: false,
    disabled: true,
    label: "Disabled Radio",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const DisabledUnselectedDark: Story = {
  args: {
    selected: false,
    disabled: true,
    label: "Disabled Radio",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const DisabledSelectedLight: Story = {
  args: {
    selected: true,
    disabled: true,
    label: "Disabled Radio",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const DisabledSelectedDark: Story = {
  args: {
    selected: true,
    disabled: true,
    label: "Disabled Radio",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};
