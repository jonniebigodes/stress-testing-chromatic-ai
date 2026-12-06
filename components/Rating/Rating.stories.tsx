import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { Rating } from "./Rating";

const meta = {
  title: "Rating",
  component: Rating,
} satisfies Meta<typeof Rating>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const EmptyLight: Story = {
  args: {
    value: 0,
  },
  decorators: [withLightTheme],
};

export const EmptyDark: Story = {
  args: {
    value: 0,
  },
  decorators: [withDarkTheme],
};

export const OneStarLight: Story = {
  args: {
    value: 1,
  },
  decorators: [withLightTheme],
};

export const OneStarDark: Story = {
  args: {
    value: 1,
  },
  decorators: [withDarkTheme],
};

export const TwoStarsLight: Story = {
  args: {
    value: 2,
  },
  decorators: [withLightTheme],
};

export const TwoStarsDark: Story = {
  args: {
    value: 2,
  },
  decorators: [withDarkTheme],
};

export const ThreeStarsLight: Story = {
  args: {
    value: 3,
  },
  decorators: [withLightTheme],
};

export const ThreeStarsDark: Story = {
  args: {
    value: 3,
  },
  decorators: [withDarkTheme],
};

export const FourStarsLight: Story = {
  args: {
    value: 4,
  },
  decorators: [withLightTheme],
};

export const FourStarsDark: Story = {
  args: {
    value: 4,
  },
  decorators: [withDarkTheme],
};

export const FiveStarsLight: Story = {
  args: {
    value: 5,
  },
  decorators: [withLightTheme],
};

export const FiveStarsDark: Story = {
  args: {
    value: 5,
  },
  decorators: [withDarkTheme],
};

export const SizeSmallLight: Story = {
  args: {
    value: 3,
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SizeSmallDark: Story = {
  args: {
    value: 3,
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const SizeMediumLight: Story = {
  args: {
    value: 3,
    size: "medium",
  },
  decorators: [withLightTheme],
};

export const SizeMediumDark: Story = {
  args: {
    value: 3,
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const SizeLargeLight: Story = {
  args: {
    value: 3,
    size: "large",
  },
  decorators: [withLightTheme],
};

export const SizeLargeDark: Story = {
  args: {
    value: 3,
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const AllSizesLight: Story = {
  args: {
    value: 3,
  },
  render: (args) => (
    <View style={{ gap: 16 }}>
      <Rating {...args} size="small" />
      <Rating {...args} size="medium" />
      <Rating {...args} size="large" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const AllSizesDark: Story = {
  args: {
    value: 3,
  },
  decorators: [withDarkTheme],
};

export const VariantDefaultLight: Story = {
  args: {
    value: 4,
    variant: "default",
  },
  decorators: [withLightTheme],
};

export const VariantDefaultDark: Story = {
  args: {
    value: 4,
    variant: "default",
  },
  decorators: [withDarkTheme],
};

export const VariantSuccessLight: Story = {
  args: {
    value: 4,
    variant: "success",
  },
  decorators: [withLightTheme],
};

export const VariantSuccessDark: Story = {
  args: {
    value: 4,
    variant: "success",
  },
  decorators: [withDarkTheme],
};

export const VariantWarningLight: Story = {
  args: {
    value: 2,
    variant: "warning",
  },
  decorators: [withLightTheme],
};

export const VariantWarningDark: Story = {
  args: {
    value: 2,
    variant: "warning",
  },
  decorators: [withDarkTheme],
};

export const VariantErrorLight: Story = {
  args: {
    value: 1,
    variant: "error",
  },
  decorators: [withLightTheme],
};

export const VariantErrorDark: Story = {
  args: {
    value: 1,
    variant: "error",
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: {
    value: 3,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    value: 3,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledEmptyLight: Story = {
  args: {
    value: 0,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledEmptyDark: Story = {
  args: {
    value: 0,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledFullLight: Story = {
  args: {
    value: 5,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledFullDark: Story = {
  args: {
    value: 5,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const ReadOnlyLight: Story = {
  args: {
    value: 4,
    readOnly: true,
  },
  decorators: [withLightTheme],
};

export const ReadOnlyDark: Story = {
  args: {
    value: 4,
    readOnly: true,
  },
  decorators: [withDarkTheme],
};

export const ReadOnlyFullLight: Story = {
  args: {
    value: 5,
    readOnly: true,
  },
  decorators: [withLightTheme],
};

export const ReadOnlyFullDark: Story = {
  args: {
    value: 5,
    readOnly: true,
  },
  decorators: [withDarkTheme],
};

export const ReadOnlyLargeLight: Story = {
  args: {
    value: 3,
    size: "large",
    readOnly: true,
  },
  decorators: [withLightTheme],
};

export const ReadOnlyLargeDark: Story = {
  args: {
    value: 3,
    size: "large",
    readOnly: true,
  },
  decorators: [withDarkTheme],
};

export const WithLabelLight: Story = {
  args: {
    value: 3,
    showLabel: true,
  },
  decorators: [withLightTheme],
};

export const WithLabelDark: Story = {
  args: {
    value: 3,
    showLabel: true,
  },
  decorators: [withDarkTheme],
};

export const WithLabelFullLight: Story = {
  args: {
    value: 5,
    showLabel: true,
  },
  decorators: [withLightTheme],
};

export const WithLabelFullDark: Story = {
  args: {
    value: 5,
    showLabel: true,
  },
  decorators: [withDarkTheme],
};

export const WithLabelEmptyLight: Story = {
  args: {
    value: 0,
    showLabel: true,
  },
  decorators: [withLightTheme],
};

export const WithLabelEmptyDark: Story = {
  args: {
    value: 0,
    showLabel: true,
  },
  decorators: [withDarkTheme],
};

export const LargeWithLabelLight: Story = {
  args: {
    value: 4,
    size: "large",
    showLabel: true,
  },
  decorators: [withLightTheme],
};

export const LargeWithLabelDark: Story = {
  args: {
    value: 4,
    size: "large",
    showLabel: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledWithLabelLight: Story = {
  args: {
    value: 3,
    showLabel: true,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledWithLabelDark: Story = {
  args: {
    value: 3,
    showLabel: true,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledLargeLight: Story = {
  args: {
    value: 2,
    disabled: true,
    size: "large",
  },
  decorators: [withLightTheme],
};

export const DisabledLargeDark: Story = {
  args: {
    value: 2,
    disabled: true,
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const ReadOnlySmallLight: Story = {
  args: {
    value: 3,
    readOnly: true,
    size: "small",
  },
  decorators: [withLightTheme],
};

export const ReadOnlySmallDark: Story = {
  args: {
    value: 3,
    readOnly: true,
    size: "small",
  },
  decorators: [withDarkTheme],
};
