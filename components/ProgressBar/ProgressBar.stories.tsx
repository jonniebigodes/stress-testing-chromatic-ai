import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { ProgressBar } from "./ProgressBar";

const meta = {
  title: "ProgressBar",
  component: ProgressBar,
} satisfies Meta<typeof ProgressBar>;

export default meta;

type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultHorizontalLight: Story = {
  args: {
    value: 50,
    label: "Progress",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const DefaultHorizontalDark: Story = {
  args: {
    value: 50,
    label: "Progress",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const DefaultVerticalLight: Story = {
  args: {
    value: 50,
    label: "Progress",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const DefaultVerticalDark: Story = {
  args: {
    value: 50,
    label: "Progress",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ZeroProgressHorizontalLight: Story = {
  args: {
    value: 0,
    label: "Starting",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ZeroProgressHorizontalDark: Story = {
  args: {
    value: 0,
    label: "Starting",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ZeroProgressVerticalLight: Story = {
  args: {
    value: 0,
    label: "Starting",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const ZeroProgressVerticalDark: Story = {
  args: {
    value: 0,
    label: "Starting",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const CompleteHorizontalLight: Story = {
  args: {
    value: 100,
    label: "Complete",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const CompleteHorizontalDark: Story = {
  args: {
    value: 100,
    label: "Complete",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const CompleteVerticalLight: Story = {
  args: {
    value: 100,
    label: "Complete",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const CompleteVerticalDark: Story = {
  args: {
    value: 100,
    label: "Complete",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const QuarterHorizontalLight: Story = {
  args: {
    value: 25,
    label: "25% Complete",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const QuarterHorizontalDark: Story = {
  args: {
    value: 25,
    label: "25% Complete",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const QuarterVerticalLight: Story = {
  args: {
    value: 25,
    label: "25% Complete",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const QuarterVerticalDark: Story = {
  args: {
    value: 25,
    label: "25% Complete",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ThreeQuarterHorizontalLight: Story = {
  args: {
    value: 75,
    label: "75% Complete",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ThreeQuarterHorizontalDark: Story = {
  args: {
    value: 75,
    label: "75% Complete",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ThreeQuarterVerticalLight: Story = {
  args: {
    value: 75,
    label: "75% Complete",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const ThreeQuarterVerticalDark: Story = {
  args: {
    value: 75,
    label: "75% Complete",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SuccessVariantHorizontalLight: Story = {
  args: {
    value: 80,
    label: "Success Progress",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SuccessVariantHorizontalDark: Story = {
  args: {
    value: 80,
    label: "Success Progress",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SuccessVariantVerticalLight: Story = {
  args: {
    value: 80,
    label: "Success Progress",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SuccessVariantVerticalDark: Story = {
  args: {
    value: 80,
    label: "Success Progress",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const WarningVariantHorizontalLight: Story = {
  args: {
    value: 60,
    label: "Warning Progress",
    variant: "warning",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const WarningVariantHorizontalDark: Story = {
  args: {
    value: 60,
    label: "Warning Progress",
    variant: "warning",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const WarningVariantVerticalLight: Story = {
  args: {
    value: 60,
    label: "Warning Progress",
    variant: "warning",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const WarningVariantVerticalDark: Story = {
  args: {
    value: 60,
    label: "Warning Progress",
    variant: "warning",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ErrorVariantHorizontalLight: Story = {
  args: {
    value: 40,
    label: "Error Progress",
    variant: "error",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ErrorVariantHorizontalDark: Story = {
  args: {
    value: 40,
    label: "Error Progress",
    variant: "error",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ErrorVariantVerticalLight: Story = {
  args: {
    value: 40,
    label: "Error Progress",
    variant: "error",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const ErrorVariantVerticalDark: Story = {
  args: {
    value: 40,
    label: "Error Progress",
    variant: "error",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SmallSizeHorizontalLight: Story = {
  args: {
    value: 45,
    label: "Small Size",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SmallSizeHorizontalDark: Story = {
  args: {
    value: 45,
    label: "Small Size",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SmallSizeVerticalLight: Story = {
  args: {
    value: 45,
    label: "Small Size",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SmallSizeVerticalDark: Story = {
  args: {
    value: 45,
    label: "Small Size",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LargeSizeHorizontalLight: Story = {
  args: {
    value: 65,
    label: "Large Size",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LargeSizeHorizontalDark: Story = {
  args: {
    value: 65,
    label: "Large Size",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LargeSizeVerticalLight: Story = {
  args: {
    value: 65,
    label: "Large Size",
    size: "large",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LargeSizeVerticalDark: Story = {
  args: {
    value: 65,
    label: "Large Size",
    size: "large",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const NoLabelHorizontalLight: Story = {
  args: {
    value: 55,
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const NoLabelHorizontalDark: Story = {
  args: {
    value: 55,
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const NoLabelVerticalLight: Story = {
  args: {
    value: 55,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const NoLabelVerticalDark: Story = {
  args: {
    value: 55,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const NearCompleteHorizontalLight: Story = {
  args: {
    value: 95,
    label: "Almost Done",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const NearCompleteHorizontalDark: Story = {
  args: {
    value: 95,
    label: "Almost Done",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const NearCompleteVerticalLight: Story = {
  args: {
    value: 95,
    label: "Almost Done",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const NearCompleteVerticalDark: Story = {
  args: {
    value: 95,
    label: "Almost Done",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LowProgressHorizontalLight: Story = {
  args: {
    value: 10,
    label: "Just Started",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LowProgressHorizontalDark: Story = {
  args: {
    value: 10,
    label: "Just Started",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SuccessLargeHorizontalLight: Story = {
  args: {
    value: 85,
    variant: "success",
    size: "large",
    label: "Success",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SuccessLargeHorizontalDark: Story = {
  args: {
    value: 85,
    variant: "success",
    size: "large",
    label: "Success",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};
