import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Tooltip } from "./Tooltip";

const meta = {
  title: "Tooltip",
  component: Tooltip,
} satisfies Meta<typeof Tooltip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SmallDark: Story = {
  args: {
    text: "Small tooltip",
    size: "small",
    variant: "dark",
    orientation: "horizontal",
  },
};

// Theme variants
export const DarkHorizontalLight: Story = {
  args: {
    text: "This is a tooltip",
    variant: "dark",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const DarkHorizontalDark: Story = {
  args: {
    text: "This is a tooltip",
    variant: "dark",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const DarkVerticalLight: Story = {
  args: {
    text: "This is a tooltip",
    variant: "dark",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const DarkVerticalDark: Story = {
  args: {
    text: "This is a tooltip",
    variant: "dark",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LightHorizontalLight: Story = {
  args: {
    text: "Light tooltip",
    variant: "light",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LightHorizontalDark: Story = {
  args: {
    text: "Light tooltip",
    variant: "light",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LightVerticalLight: Story = {
  args: {
    text: "Light tooltip",
    variant: "light",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LightVerticalDark: Story = {
  args: {
    text: "Light tooltip",
    variant: "light",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const PrimaryHorizontalLight: Story = {
  args: {
    text: "Primary tooltip",
    variant: "primary",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const PrimaryHorizontalDark: Story = {
  args: {
    text: "Primary tooltip",
    variant: "primary",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const PrimaryVerticalLight: Story = {
  args: {
    text: "Primary tooltip",
    variant: "primary",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const PrimaryVerticalDark: Story = {
  args: {
    text: "Primary tooltip",
    variant: "primary",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SuccessHorizontalLight: Story = {
  args: {
    text: "Success tooltip",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SuccessHorizontalDark: Story = {
  args: {
    text: "Success tooltip",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SuccessVerticalLight: Story = {
  args: {
    text: "Success tooltip",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SuccessVerticalDark: Story = {
  args: {
    text: "Success tooltip",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const WarningHorizontalLight: Story = {
  args: {
    text: "Warning tooltip",
    variant: "warning",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const WarningHorizontalDark: Story = {
  args: {
    text: "Warning tooltip",
    variant: "warning",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const WarningVerticalLight: Story = {
  args: {
    text: "Warning tooltip",
    variant: "warning",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const WarningVerticalDark: Story = {
  args: {
    text: "Warning tooltip",
    variant: "warning",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ErrorHorizontalLight: Story = {
  args: {
    text: "Error tooltip",
    variant: "error",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ErrorHorizontalDark: Story = {
  args: {
    text: "Error tooltip",
    variant: "error",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ErrorVerticalLight: Story = {
  args: {
    text: "Error tooltip",
    variant: "error",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const ErrorVerticalDark: Story = {
  args: {
    text: "Error tooltip",
    variant: "error",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SmallDarkVerticalLight: Story = {
  args: {
    text: "Small tooltip",
    size: "small",
    variant: "dark",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SmallDarkVerticalDark: Story = {
  args: {
    text: "Small tooltip",
    size: "small",
    variant: "dark",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const MediumPrimaryLight: Story = {
  args: {
    text: "Medium tooltip",
    size: "medium",
    variant: "primary",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const MediumPrimaryDark: Story = {
  args: {
    text: "Medium tooltip",
    size: "medium",
    variant: "primary",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const MediumPrimaryVerticalLight: Story = {
  args: {
    text: "Medium tooltip",
    size: "medium",
    variant: "primary",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const MediumPrimaryVerticalDark: Story = {
  args: {
    text: "Medium tooltip",
    size: "medium",
    variant: "primary",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LargeSuccessLight: Story = {
  args: {
    text: "Large tooltip",
    size: "large",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LargeSuccessDark: Story = {
  args: {
    text: "Large tooltip",
    size: "large",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LargeSuccessVerticalLight: Story = {
  args: {
    text: "Large tooltip",
    size: "large",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LargeSuccessVerticalDark: Story = {
  args: {
    text: "Large tooltip",
    size: "large",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ShortTextLight: Story = {
  args: {
    text: "Tip",
    variant: "dark",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ShortTextDark: Story = {
  args: {
    text: "Tip",
    variant: "dark",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LongTextHorizontalLight: Story = {
  args: {
    text: "This is a very long tooltip text that should wrap appropriately",
    variant: "dark",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LongTextHorizontalDark: Story = {
  args: {
    text: "This is a very long tooltip text that should wrap appropriately",
    variant: "dark",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LongTextVerticalLight: Story = {
  args: {
    text: "This is a very long tooltip text that should wrap appropriately",
    variant: "dark",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LongTextVerticalDark: Story = {
  args: {
    text: "This is a very long tooltip text that should wrap appropriately",
    variant: "dark",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const TopPositionLight: Story = {
  args: {
    text: "Top tooltip",
    position: "top",
    variant: "dark",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const TopPositionDark: Story = {
  args: {
    text: "Top tooltip",
    position: "top",
    variant: "dark",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const BottomPositionLight: Story = {
  args: {
    text: "Bottom tooltip",
    position: "bottom",
    variant: "dark",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const BottomPositionDark: Story = {
  args: {
    text: "Bottom tooltip",
    position: "bottom",
    variant: "dark",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LeftPositionLight: Story = {
  args: {
    text: "Left tooltip",
    position: "left",
    variant: "primary",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LeftPositionDark: Story = {
  args: {
    text: "Left tooltip",
    position: "left",
    variant: "primary",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const RightPositionLight: Story = {
  args: {
    text: "Right tooltip",
    position: "right",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const RightPositionDark: Story = {
  args: {
    text: "Right tooltip",
    position: "right",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SmallDarkHorizontalLight: Story = {
  args: {
    text: "Small tooltip",
    size: "small",
    variant: "dark",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};
