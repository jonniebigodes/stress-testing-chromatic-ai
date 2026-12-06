import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { fn } from "storybook/test";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Checkbox",
  component: Checkbox,
  args: { onChange: fn() },
} satisfies Meta<typeof Checkbox>;

export default meta;

type Story = StoryObj<typeof meta>;

// Theme variants
export const UncheckedHorizontalLight: Story = {
  args: {
    checked: false,
    label: "Checkbox Label",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const UncheckedHorizontalDark: Story = {
  args: {
    checked: false,
    label: "Checkbox Label",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const UncheckedVerticalLight: Story = {
  args: {
    checked: false,
    label: "Checkbox Label",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const UncheckedVerticalDark: Story = {
  args: {
    checked: false,
    label: "Checkbox Label",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const CheckedHorizontalLight: Story = {
  args: {
    checked: true,
    label: "Checkbox Label",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const CheckedHorizontalDark: Story = {
  args: {
    checked: true,
    label: "Checkbox Label",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const CheckedVerticalLight: Story = {
  args: {
    checked: true,
    label: "Checkbox Label",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const CheckedVerticalDark: Story = {
  args: {
    checked: true,
    label: "Checkbox Label",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const DisabledUncheckedHorizontalLight: Story = {
  args: {
    checked: false,
    label: "Disabled Checkbox",
    disabled: true,
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const DisabledUncheckedHorizontalDark: Story = {
  args: {
    checked: false,
    label: "Disabled Checkbox",
    disabled: true,
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const DisabledUncheckedVerticalLight: Story = {
  args: {
    checked: false,
    label: "Disabled Checkbox",
    disabled: true,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const DisabledUncheckedVerticalDark: Story = {
  args: {
    checked: false,
    label: "Disabled Checkbox",
    disabled: true,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const DisabledCheckedHorizontalLight: Story = {
  args: {
    checked: true,
    label: "Disabled Checked",
    disabled: true,
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const DisabledCheckedHorizontalDark: Story = {
  args: {
    checked: true,
    label: "Disabled Checked",
    disabled: true,
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const DisabledCheckedVerticalLight: Story = {
  args: {
    checked: true,
    label: "Disabled Checked",
    disabled: true,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const DisabledCheckedVerticalDark: Story = {
  args: {
    checked: true,
    label: "Disabled Checked",
    disabled: true,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SmallUncheckedLight: Story = {
  args: {
    checked: false,
    label: "Small Checkbox",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SmallUncheckedDark: Story = {
  args: {
    checked: false,
    label: "Small Checkbox",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SmallUncheckedVerticalLight: Story = {
  args: {
    checked: false,
    label: "Small Checkbox",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SmallUncheckedVerticalDark: Story = {
  args: {
    checked: false,
    label: "Small Checkbox",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SmallCheckedLight: Story = {
  args: {
    checked: true,
    label: "Small Checkbox",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SmallCheckedDark: Story = {
  args: {
    checked: true,
    label: "Small Checkbox",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SmallCheckedVerticalLight: Story = {
  args: {
    checked: true,
    label: "Small Checkbox",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SmallCheckedVerticalDark: Story = {
  args: {
    checked: true,
    label: "Small Checkbox",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LargeUncheckedLight: Story = {
  args: {
    checked: false,
    label: "Large Checkbox",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LargeUncheckedDark: Story = {
  args: {
    checked: false,
    label: "Large Checkbox",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LargeUncheckedVerticalLight: Story = {
  args: {
    checked: false,
    label: "Large Checkbox",
    size: "large",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LargeUncheckedVerticalDark: Story = {
  args: {
    checked: false,
    label: "Large Checkbox",
    size: "large",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LargeCheckedLight: Story = {
  args: {
    checked: true,
    label: "Large Checkbox",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LargeCheckedDark: Story = {
  args: {
    checked: true,
    label: "Large Checkbox",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LargeCheckedVerticalLight: Story = {
  args: {
    checked: true,
    label: "Large Checkbox",
    size: "large",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LargeCheckedVerticalDark: Story = {
  args: {
    checked: true,
    label: "Large Checkbox",
    size: "large",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const NoLabelUncheckedLight: Story = {
  args: {
    checked: false,
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const NoLabelUncheckedDark: Story = {
  args: {
    checked: false,
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const NoLabelCheckedLight: Story = {
  args: {
    checked: true,
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const NoLabelCheckedDark: Story = {
  args: {
    checked: true,
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LongLabelHorizontalLight: Story = {
  args: {
    checked: false,
    label: "This is a very long checkbox label that should wrap",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LongLabelHorizontalDark: Story = {
  args: {
    checked: false,
    label: "This is a very long checkbox label that should wrap",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LongLabelVerticalLight: Story = {
  args: {
    checked: false,
    label: "This is a very long checkbox label that should wrap",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LongLabelVerticalDark: Story = {
  args: {
    checked: false,
    label: "This is a very long checkbox label that should wrap",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const MediumCheckedHorizontalLight: Story = {
  args: {
    checked: true,
    label: "Medium Checkbox",
    size: "medium",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const MediumCheckedHorizontalDark: Story = {
  args: {
    checked: true,
    label: "Medium Checkbox",
    size: "medium",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const MediumCheckedVerticalLight: Story = {
  args: {
    checked: true,
    label: "Medium Checkbox",
    size: "medium",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const MediumCheckedVerticalDark: Story = {
  args: {
    checked: true,
    label: "Medium Checkbox",
    size: "medium",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ShortLabelLight: Story = {
  args: {
    checked: true,
    label: "Yes",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ShortLabelDark: Story = {
  args: {
    checked: true,
    label: "Yes",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ShortLabelVerticalLight: Story = {
  args: {
    checked: true,
    label: "Yes",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const ShortLabelVerticalDark: Story = {
  args: {
    checked: true,
    label: "Yes",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const NoLabelCheckedVerticalLight: Story = {
  args: {
    checked: true,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const NoLabelCheckedVerticalDark: Story = {
  args: {
    checked: true,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SmallDisabledCheckedLight: Story = {
  args: {
    checked: true,
    disabled: true,
    size: "small",
    label: "Small disabled",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SmallDisabledCheckedDark: Story = {
  args: {
    checked: true,
    disabled: true,
    size: "small",
    label: "Small disabled",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LargeDisabledUncheckedLight: Story = {
  args: {
    checked: false,
    disabled: true,
    size: "large",
    label: "Large disabled",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LargeDisabledUncheckedDark: Story = {
  args: {
    checked: false,
    disabled: true,
    size: "large",
    label: "Large disabled",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LargeDisabledCheckedLight: Story = {
  args: {
    checked: true,
    disabled: true,
    size: "large",
    label: "Large disabled checked",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LargeDisabledCheckedDark: Story = {
  args: {
    checked: true,
    disabled: true,
    size: "large",
    label: "Large disabled checked",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};
