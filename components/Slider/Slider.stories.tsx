import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Slider } from "./Slider";

const meta = {
  title: "Slider",
  component: Slider,
} satisfies Meta<typeof Slider>;

export default meta;

type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultHorizontalLight: Story = {
  args: {
    value: 50,
    label: "Slider Label",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const DefaultHorizontalDark: Story = {
  args: {
    value: 50,
    label: "Slider Label",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const DefaultVerticalLight: Story = {
  args: {
    value: 50,
    label: "Slider Label",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const DefaultVerticalDark: Story = {
  args: {
    value: 50,
    label: "Slider Label",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const MinValueHorizontalLight: Story = {
  args: {
    value: 0,
    label: "Min Value",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const MinValueHorizontalDark: Story = {
  args: {
    value: 0,
    label: "Min Value",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const MinValueVerticalLight: Story = {
  args: {
    value: 0,
    label: "Min Value",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const MinValueVerticalDark: Story = {
  args: {
    value: 0,
    label: "Min Value",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const MaxValueHorizontalLight: Story = {
  args: {
    value: 100,
    label: "Max Value",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const MaxValueHorizontalDark: Story = {
  args: {
    value: 100,
    label: "Max Value",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const MaxValueVerticalLight: Story = {
  args: {
    value: 100,
    label: "Max Value",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const MaxValueVerticalDark: Story = {
  args: {
    value: 100,
    label: "Max Value",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const QuarterValueHorizontalLight: Story = {
  args: {
    value: 25,
    label: "Quarter",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const QuarterValueHorizontalDark: Story = {
  args: {
    value: 25,
    label: "Quarter",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const QuarterValueVerticalLight: Story = {
  args: {
    value: 25,
    label: "Quarter",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const QuarterValueVerticalDark: Story = {
  args: {
    value: 25,
    label: "Quarter",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ThreeQuarterValueHorizontalLight: Story = {
  args: {
    value: 75,
    label: "Three Quarters",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ThreeQuarterValueHorizontalDark: Story = {
  args: {
    value: 75,
    label: "Three Quarters",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ThreeQuarterValueVerticalLight: Story = {
  args: {
    value: 75,
    label: "Three Quarters",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const ThreeQuarterValueVerticalDark: Story = {
  args: {
    value: 75,
    label: "Three Quarters",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SmallSizeHorizontalLight: Story = {
  args: {
    value: 40,
    label: "Small Slider",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SmallSizeHorizontalDark: Story = {
  args: {
    value: 40,
    label: "Small Slider",
    size: "small",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SmallSizeVerticalLight: Story = {
  args: {
    value: 40,
    label: "Small Slider",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SmallSizeVerticalDark: Story = {
  args: {
    value: 40,
    label: "Small Slider",
    size: "small",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const MediumSizeHorizontalLight: Story = {
  args: {
    value: 60,
    label: "Medium Slider",
    size: "medium",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const MediumSizeHorizontalDark: Story = {
  args: {
    value: 60,
    label: "Medium Slider",
    size: "medium",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const MediumSizeVerticalLight: Story = {
  args: {
    value: 60,
    label: "Medium Slider",
    size: "medium",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const MediumSizeVerticalDark: Story = {
  args: {
    value: 60,
    label: "Medium Slider",
    size: "medium",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LargeSizeHorizontalLight: Story = {
  args: {
    value: 80,
    label: "Large Slider",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LargeSizeHorizontalDark: Story = {
  args: {
    value: 80,
    label: "Large Slider",
    size: "large",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LargeSizeVerticalLight: Story = {
  args: {
    value: 80,
    label: "Large Slider",
    size: "large",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LargeSizeVerticalDark: Story = {
  args: {
    value: 80,
    label: "Large Slider",
    size: "large",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const NoLabelHorizontalLight: Story = {
  args: {
    value: 50,
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const NoLabelHorizontalDark: Story = {
  args: {
    value: 50,
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const NoLabelVerticalLight: Story = {
  args: {
    value: 50,
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const NoLabelVerticalDark: Story = {
  args: {
    value: 50,
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const CustomRangeHorizontalLight: Story = {
  args: {
    value: 250,
    min: 100,
    max: 500,
    label: "Custom Range",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const CustomRangeHorizontalDark: Story = {
  args: {
    value: 250,
    min: 100,
    max: 500,
    label: "Custom Range",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const CustomRangeVerticalLight: Story = {
  args: {
    value: 250,
    min: 100,
    max: 500,
    label: "Custom Range",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const CustomRangeVerticalDark: Story = {
  args: {
    value: 250,
    min: 100,
    max: 500,
    label: "Custom Range",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LowValueHorizontalLight: Story = {
  args: {
    value: 10,
    label: "Low Value",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LowValueHorizontalDark: Story = {
  args: {
    value: 10,
    label: "Low Value",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LowValueVerticalLight: Story = {
  args: {
    value: 10,
    label: "Low Value",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LowValueVerticalDark: Story = {
  args: {
    value: 10,
    label: "Low Value",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const HighValueHorizontalLight: Story = {
  args: {
    value: 90,
    label: "High Value",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const HighValueHorizontalDark: Story = {
  args: {
    value: 90,
    label: "High Value",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const HighValueVerticalLight: Story = {
  args: {
    value: 90,
    label: "High Value",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const HighValueVerticalDark: Story = {
  args: {
    value: 90,
    label: "High Value",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const CustomRangeMinValueLight: Story = {
  args: {
    value: 100,
    min: 100,
    max: 500,
    label: "Custom Min",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const CustomRangeMinValueDark: Story = {
  args: {
    value: 100,
    min: 100,
    max: 500,
    label: "Custom Min",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const CustomRangeMaxValueLight: Story = {
  args: {
    value: 500,
    min: 100,
    max: 500,
    label: "Custom Max",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const CustomRangeMaxValueDark: Story = {
  args: {
    value: 500,
    min: 100,
    max: 500,
    label: "Custom Max",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ZeroValueHorizontalLight: Story = {
  args: {
    value: 0,
    label: "Zero Value",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ZeroValueHorizontalDark: Story = {
  args: {
    value: 0,
    label: "Zero Value",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};
