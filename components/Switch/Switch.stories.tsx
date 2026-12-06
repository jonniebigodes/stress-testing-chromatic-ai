import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { fn } from "storybook/test";
import { Switch } from "./Switch";

const meta = {
  title: "Switch",
  component: Switch,
  args: { onChange: fn() },
} satisfies Meta<typeof Switch>;

export default meta;

type Story = StoryObj<typeof meta>;

// Theme variants
export const OffHorizontalLight: Story = {
  args: {
    isOn: false,
    label: "Switch Label",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const OffHorizontalDark: Story = {
  args: {
    isOn: false,
    label: "Switch Label",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const OffVerticalLight: Story = {
  args: {
    isOn: false,
    label: "Switch Label",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const OffVerticalDark: Story = {
  args: {
    isOn: false,
    label: "Switch Label",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const OnHorizontalLight: Story = {
  args: {
    isOn: true,
    label: "Switch Label",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const OnHorizontalDark: Story = {
  args: {
    isOn: true,
    label: "Switch Label",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const OnVerticalLight: Story = {
  args: {
    isOn: true,
    label: "Switch Label",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const OnVerticalDark: Story = {
  args: {
    isOn: true,
    label: "Switch Label",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LargeLabelDisabledOffHorizontalLight: Story = {
  args: {
    isOn: false,
    label:
      "Disabled Switch with a very long label that should wrap to multiple lines to test text wrapping in the switch component",
    disabled: true,
    orientation: "horizontal",
    size: "large",
  },
  decorators: [withLightTheme],
};

export const LargeLabelDisabledOffHorizontalDark: Story = {
  args: {
    isOn: false,
    label:
      "Disabled Switch with a very long label that should wrap to multiple lines to test text wrapping in the switch component",
    disabled: true,
    orientation: "horizontal",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const DisabledOffVerticalLight: Story = {
  args: {
    isOn: false,
    label: "Disabled Switch",
    disabled: true,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const DisabledOffVerticalDark: Story = {
  args: {
    isOn: false,
    label: "Disabled Switch",
    disabled: true,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LargeLabelDisabledOnVerticalLight: Story = {
  args: {
    isOn: true,
    label:
      "Disabled Switch with a very long label that should wrap to multiple lines to test text wrapping in the switch component",
    disabled: true,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LargeLabelDisabledOnVerticalDark: Story = {
  args: {
    isOn: true,
    label:
      "Disabled Switch with a very long label that should wrap to multiple lines to test text wrapping in the switch component",
    disabled: true,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const DisabledOnVerticalLight: Story = {
  args: {
    isOn: true,
    label: "Disabled On",
    disabled: true,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const DisabledOnVerticalDark: Story = {
  args: {
    isOn: true,
    label: "Disabled On",
    disabled: true,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SmallOffLight: Story = {
  args: {
    isOn: false,
    label: "Small Switch",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SmallOffDark: Story = {
  args: {
    isOn: false,
    label: "Small Switch",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SmallOffVerticalLight: Story = {
  args: {
    isOn: false,
    label: "Small Switch",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SmallOffVerticalDark: Story = {
  args: {
    isOn: false,
    label: "Small Switch",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SmallOnLight: Story = {
  args: {
    isOn: true,
    label: "Small Switch",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SmallOnDark: Story = {
  args: {
    isOn: true,
    label: "Small Switch",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SmallOnVerticalLight: Story = {
  args: {
    isOn: true,
    label: "Small Switch",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SmallOnVerticalDark: Story = {
  args: {
    isOn: true,
    label: "Small Switch",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LargeOffLight: Story = {
  args: {
    isOn: false,
    label: "Large Switch",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LargeOffDark: Story = {
  args: {
    isOn: false,
    label: "Large Switch",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LargeOffVerticalLight: Story = {
  args: {
    isOn: false,
    label: "Large Switch",
    size: "large",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LargeOffVerticalDark: Story = {
  args: {
    isOn: false,
    label: "Large Switch",
    size: "large",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LargeOnLight: Story = {
  args: {
    isOn: true,
    label: "Large Switch",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LargeOnDark: Story = {
  args: {
    isOn: true,
    label: "Large Switch",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LargeOnVerticalLight: Story = {
  args: {
    isOn: true,
    label: "Large Switch",
    size: "large",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LargeOnVerticalDark: Story = {
  args: {
    isOn: true,
    label: "Large Switch",
    size: "large",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const NoLabelOffLight: Story = {
  args: {
    isOn: false,
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const NoLabelOffDark: Story = {
  args: {
    isOn: false,
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const NoLabelOnLight: Story = {
  args: {
    isOn: true,
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const NoLabelOnDark: Story = {
  args: {
    isOn: true,
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LongLabelHorizontalLight: Story = {
  args: {
    isOn: false,
    label: "This is a very long switch label that should wrap",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LongLabelHorizontalDark: Story = {
  args: {
    isOn: false,
    label: "This is a very long switch label that should wrap",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LongLabelVerticalLight: Story = {
  args: {
    isOn: false,
    label: "This is a very long switch label that should wrap",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LongLabelVerticalDark: Story = {
  args: {
    isOn: false,
    label: "This is a very long switch label that should wrap",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const MediumOnHorizontalLight: Story = {
  args: {
    isOn: true,
    label: "Medium Switch",
    size: "medium",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const MediumOnHorizontalDark: Story = {
  args: {
    isOn: true,
    label: "Medium Switch",
    size: "medium",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const MediumOnVerticalLight: Story = {
  args: {
    isOn: true,
    label: "Medium Switch",
    size: "medium",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const MediumOnVerticalDark: Story = {
  args: {
    isOn: true,
    label: "Medium Switch",
    size: "medium",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ShortLabelLight: Story = {
  args: {
    isOn: true,
    label: "On",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ShortLabelDark: Story = {
  args: {
    isOn: true,
    label: "On",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ShortLabelVerticalLight: Story = {
  args: {
    isOn: true,
    label: "On",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const ShortLabelVerticalDark: Story = {
  args: {
    isOn: true,
    label: "On",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const NoLabelOnVerticalLight: Story = {
  args: {
    isOn: true,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const NoLabelOnVerticalDark: Story = {
  args: {
    isOn: true,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const DisabledOffHorizontalLight: Story = {
  args: {
    isOn: false,
    disabled: true,
    label: "Disabled Switch",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const DisabledOffHorizontalDark: Story = {
  args: {
    isOn: false,
    disabled: true,
    label: "Disabled Switch",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const DisabledOnHorizontalLight: Story = {
  args: {
    isOn: true,
    disabled: true,
    label: "Disabled Switch",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const DisabledOnHorizontalDark: Story = {
  args: {
    isOn: true,
    disabled: true,
    label: "Disabled Switch",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};
