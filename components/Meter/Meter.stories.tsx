import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { Meter } from "./Meter";

const meta = {
  title: "Meter",
  component: Meter,
  args: {
    value: 50,
  },
} satisfies Meta<typeof Meter>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const PrimaryLight: Story = {
  args: {
    variant: "primary",
  },
  decorators: [withLightTheme],
};

export const PrimaryDark: Story = {
  args: {
    variant: "primary",
  },
  decorators: [withDarkTheme],
};

export const SuccessLight: Story = {
  args: {
    variant: "success",
  },
  decorators: [withLightTheme],
};

export const SuccessDark: Story = {
  args: {
    variant: "success",
  },
  decorators: [withDarkTheme],
};

export const WarningLight: Story = {
  args: {
    variant: "warning",
  },
  decorators: [withLightTheme],
};

export const WarningDark: Story = {
  args: {
    variant: "warning",
  },
  decorators: [withDarkTheme],
};

export const ErrorLight: Story = {
  args: {
    variant: "error",
  },
  decorators: [withLightTheme],
};

export const ErrorDark: Story = {
  args: {
    variant: "error",
  },
  decorators: [withDarkTheme],
};

export const SmallLight: Story = {
  args: {
    size: "small",
    variant: "primary",
  },
  decorators: [withLightTheme],
};

export const SmallDark: Story = {
  args: {
    size: "small",
    variant: "primary",
  },
  decorators: [withDarkTheme],
};

export const MediumLight: Story = {
  args: {
    size: "medium",
    variant: "primary",
  },
  decorators: [withLightTheme],
};

export const MediumDark: Story = {
  args: {
    size: "medium",
    variant: "primary",
  },
  decorators: [withDarkTheme],
};

export const LargeLight: Story = {
  args: {
    size: "large",
    variant: "primary",
  },
  decorators: [withLightTheme],
};

export const LargeDark: Story = {
  args: {
    size: "large",
    variant: "primary",
  },
  decorators: [withDarkTheme],
};

export const ZeroPercentLight: Story = {
  args: {
    value: 0,
    variant: "primary",
  },
  decorators: [withLightTheme],
};

export const ZeroPercentDark: Story = {
  args: {
    value: 0,
    variant: "primary",
  },
  decorators: [withDarkTheme],
};

export const TwentyFivePercentLight: Story = {
  args: {
    value: 25,
    variant: "primary",
  },
  decorators: [withLightTheme],
};

export const TwentyFivePercentDark: Story = {
  args: {
    value: 25,
    variant: "primary",
  },
  decorators: [withDarkTheme],
};

export const FiftyPercentLight: Story = {
  args: {
    variant: "primary",
  },
  decorators: [withLightTheme],
};

export const FiftyPercentDark: Story = {
  args: {
    variant: "primary",
  },
  decorators: [withDarkTheme],
};

export const SeventyFivePercentLight: Story = {
  args: {
    value: 75,
    variant: "primary",
  },
  decorators: [withLightTheme],
};

export const SeventyFivePercentDark: Story = {
  args: {
    value: 75,
    variant: "primary",
  },
  decorators: [withDarkTheme],
};

export const OneHundredPercentLight: Story = {
  args: {
    value: 100,
    variant: "primary",
  },
  decorators: [withLightTheme],
};

export const OneHundredPercentDark: Story = {
  args: {
    value: 100,
    variant: "primary",
  },
  decorators: [withDarkTheme],
};

export const WithLabelLight: Story = {
  args: {
    value: 60,
    variant: "primary",
    showLabel: true,
  },
  decorators: [withLightTheme],
};

export const WithLabelDark: Story = {
  args: {
    value: 60,
    variant: "primary",
    showLabel: true,
  },
  decorators: [withDarkTheme],
};

export const CustomLabelLight: Story = {
  args: {
    value: 75,
    variant: "primary",
    label: "Loading...",
  },
  decorators: [withLightTheme],
};

export const CustomLabelDark: Story = {
  args: {
    value: 75,
    variant: "primary",
    label: "Loading...",
  },
  decorators: [withDarkTheme],
};

export const WithValueLight: Story = {
  args: {
    value: 65,
    variant: "primary",
    showLabel: true,
    showValue: true,
  },
  decorators: [withLightTheme],
};

export const WithValueDark: Story = {
  args: {
    value: 65,
    variant: "primary",
    showLabel: true,
    showValue: true,
  },
  decorators: [withDarkTheme],
};

export const CustomLabelWithValueLight: Story = {
  args: {
    value: 80,
    variant: "success",
    label: "Download Progress",
    showValue: true,
  },
  decorators: [withLightTheme],
};

export const CustomLabelWithValueDark: Story = {
  args: {
    value: 80,
    variant: "success",
    label: "Download Progress",
    showValue: true,
  },
  decorators: [withDarkTheme],
};

export const CustomRangeLight: Story = {
  args: {
    min: 0,
    max: 200,
    variant: "primary",
    label: "Custom range (0-200)",
    showValue: true,
  },
  decorators: [withLightTheme],
};

export const CustomRangeDark: Story = {
  args: {
    min: 0,
    max: 200,
    variant: "primary",
    label: "Custom range (0-200)",
    showValue: true,
  },
  decorators: [withDarkTheme],
};

export const NegativeMinLight: Story = {
  args: {
    value: 0,
    min: -100,
    max: 100,
    variant: "primary",
    label: "Range -100 to 100",
    showValue: true,
  },
  decorators: [withLightTheme],
};

export const NegativeMinDark: Story = {
  args: {
    value: 0,
    min: -100,
    max: 100,
    variant: "primary",
    label: "Range -100 to 100",
    showValue: true,
  },
  decorators: [withDarkTheme],
};

export const SmallRangeLight: Story = {
  args: {
    value: 5,
    min: 0,
    max: 10,
    variant: "success",
    label: "Score",
    showValue: true,
  },
  decorators: [withLightTheme],
};

export const SmallRangeDark: Story = {
  args: {
    value: 5,
    min: 0,
    max: 10,
    variant: "success",
    label: "Score",
    showValue: true,
  },
  decorators: [withDarkTheme],
};

export const LowValueLight: Story = {
  args: {
    value: 10,
    variant: "error",
    label: "Battery Low",
    showValue: true,
  },
  decorators: [withLightTheme],
};

export const LowValueDark: Story = {
  args: {
    value: 10,
    variant: "error",
    label: "Battery Low",
    showValue: true,
  },
  decorators: [withDarkTheme],
};

export const HighValueLight: Story = {
  args: {
    value: 95,
    variant: "success",
    label: "Almost Complete",
    showValue: true,
  },
  decorators: [withLightTheme],
};

export const HighValueDark: Story = {
  args: {
    value: 95,
    variant: "success",
    label: "Almost Complete",
    showValue: true,
  },
  decorators: [withDarkTheme],
};

export const MultipleSizesLight: Story = {
  args: {
    value: 60,
    variant: "primary",
  },
  render: (args) => (
    <View style={{ gap: 16 }}>
      <Meter {...args} size="small" />
      <Meter {...args} size="medium" />
      <Meter {...args} size="large" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const MultipleSizesDark: Story = {
  args: {
    value: 60,
    variant: "primary",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ gap: 16 }}>
      <Meter {...args} size="small" />
      <Meter {...args} size="medium" />
      <Meter {...args} size="large" />
    </View>
  ),
};

export const MultipleVariantsLight: Story = {
  args: {
    showLabel: true,
  },
  render: (args) => (
    <View style={{ gap: 16 }}>
      <Meter {...args} value={40} variant="default" label="Default" />
      <Meter {...args} value={50} variant="primary" label="Primary" />
      <Meter {...args} value={70} variant="success" label="Success" />
      <Meter {...args} value={85} variant="warning" label="Warning" />
      <Meter {...args} value={25} variant="error" label="Error" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const MultipleVariantsDark: Story = {
  args: {
    showLabel: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ gap: 16 }}>
      <Meter {...args} value={40} variant="default" label="Default" />
      <Meter {...args} value={50} variant="primary" label="Primary" />
      <Meter {...args} value={70} variant="success" label="Success" />
      <Meter {...args} value={85} variant="warning" label="Warning" />
      <Meter {...args} value={25} variant="error" label="Error" />
    </View>
  ),
};

export const ProgressStepsLight: Story = {
  args: {
    showValue: true,
    size: "large",
    variant: "primary",
  },
  render: (args) => (
    <View style={{ gap: 12 }}>
      <Meter {...args} value={20} label="Step 1" />
      <Meter {...args} value={40} label="Step 2" />
      <Meter {...args} value={60} label="Step 3" />
      <Meter {...args} value={80} label="Step 4" />
      <Meter {...args} value={100} variant="success" label="Complete" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const ProgressStepsDark: Story = {
  args: {
    showValue: true,
    size: "large",
    variant: "primary",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ gap: 12 }}>
      <Meter {...args} value={20} label="Step 1" />
      <Meter {...args} value={40} label="Step 2" />
      <Meter {...args} value={60} label="Step 3" />
      <Meter {...args} value={80} label="Step 4" />
      <Meter {...args} value={100} variant="success" label="Complete" />
    </View>
  ),
};

export const WarningLargeLight: Story = {
  args: {
    value: 85,
    variant: "warning",
    size: "large",
    showLabel: true,
    label: "Disk Usage",
  },
  decorators: [withLightTheme],
};

export const WarningLargeDark: Story = {
  args: {
    value: 85,
    variant: "warning",
    size: "large",
    showLabel: true,
    label: "Disk Usage",
  },
  decorators: [withDarkTheme],
};

export const ErrorSmallWithValueLight: Story = {
  args: {
    value: 15,
    variant: "error",
    size: "small",
    showValue: true,
  },
  decorators: [withLightTheme],
};

export const ErrorSmallWithValueDark: Story = {
  args: {
    value: 15,
    variant: "error",
    size: "small",
    showValue: true,
  },
  decorators: [withDarkTheme],
};

export const ErrorLargeLight: Story = {
  args: {
    value: 90,
    variant: "error",
    size: "large",
  },
  decorators: [withLightTheme],
};

export const ErrorLargeDark: Story = {
  args: {
    value: 90,
    variant: "error",
    size: "large",
  },
  decorators: [withDarkTheme],
};
