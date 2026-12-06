import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { fn } from "storybook/test";
import { Tag } from "./Tag";

const meta = {
  title: "Tag",
  component: Tag,
  args: {
    onPress: fn(),
    onClose: fn(),
  },
} satisfies Meta<typeof Tag>;

export default meta;

type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  args: {
    label: "Default Tag",
  },
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  args: {
    label: "Default Tag",
  },
  decorators: [withDarkTheme],
};

export const PrimaryLight: Story = {
  args: {
    variant: "primary",
    label: "Primary",
  },
  decorators: [withLightTheme],
};

export const PrimaryDark: Story = {
  args: {
    variant: "primary",
    label: "Primary",
  },
  decorators: [withDarkTheme],
};

export const SuccessLight: Story = {
  args: {
    variant: "success",
    label: "Success",
  },
  decorators: [withLightTheme],
};

export const SuccessDark: Story = {
  args: {
    variant: "success",
    label: "Success",
  },
  decorators: [withDarkTheme],
};

export const WarningLight: Story = {
  args: {
    variant: "warning",
    label: "Warning",
  },
  decorators: [withLightTheme],
};

export const WarningDark: Story = {
  args: {
    variant: "warning",
    label: "Warning",
  },
  decorators: [withDarkTheme],
};

export const ErrorLight: Story = {
  args: {
    variant: "error",
    label: "Error",
  },
  decorators: [withLightTheme],
};

export const ErrorDark: Story = {
  args: {
    variant: "error",
    label: "Error",
  },
  decorators: [withDarkTheme],
};

export const InfoLight: Story = {
  args: {
    variant: "info",
    label: "Info",
  },
  decorators: [withLightTheme],
};

export const InfoDark: Story = {
  args: {
    variant: "info",
    label: "Info",
  },
  decorators: [withDarkTheme],
};

export const SmallLight: Story = {
  args: {
    size: "small",
    variant: "primary",
    label: "Small",
  },
  decorators: [withLightTheme],
};

export const SmallDark: Story = {
  args: {
    size: "small",
    variant: "primary",
    label: "Small",
  },
  decorators: [withDarkTheme],
};

export const MediumLight: Story = {
  args: {
    size: "medium",
    variant: "primary",
    label: "Medium",
  },
  decorators: [withLightTheme],
};

export const MediumDark: Story = {
  args: {
    size: "medium",
    variant: "primary",
    label: "Medium",
  },
  decorators: [withDarkTheme],
};

export const LargeLight: Story = {
  args: {
    size: "large",
    variant: "primary",
    label: "Large",
  },
  decorators: [withLightTheme],
};

export const LargeDark: Story = {
  args: {
    size: "large",
    variant: "primary",
    label: "Large",
  },
  decorators: [withDarkTheme],
};

export const OutlinedDefaultLight: Story = {
  args: {
    outlined: true,
    label: "Outlined",
  },
  decorators: [withLightTheme],
};

export const OutlinedDefaultDark: Story = {
  args: {
    outlined: true,
    label: "Outlined",
  },
  decorators: [withDarkTheme],
};

export const OutlinedPrimaryLight: Story = {
  args: {
    outlined: true,
    variant: "primary",
    label: "Outlined Primary",
  },
  decorators: [withLightTheme],
};

export const OutlinedPrimaryDark: Story = {
  args: {
    outlined: true,
    variant: "primary",
    label: "Outlined Primary",
  },
  decorators: [withDarkTheme],
};

export const OutlinedSuccessLight: Story = {
  args: {
    outlined: true,
    variant: "success",
    label: "Outlined Success",
  },
  decorators: [withLightTheme],
};

export const OutlinedSuccessDark: Story = {
  args: {
    outlined: true,
    variant: "success",
    label: "Outlined Success",
  },
  decorators: [withDarkTheme],
};

export const OutlinedErrorLight: Story = {
  args: {
    outlined: true,
    variant: "error",
    label: "Outlined Error",
  },
  decorators: [withLightTheme],
};

export const OutlinedErrorDark: Story = {
  args: {
    outlined: true,
    variant: "error",
    label: "Outlined Error",
  },
  decorators: [withDarkTheme],
};

export const RoundedLight: Story = {
  args: {
    rounded: true,
    variant: "default",
    label: "Rounded",
  },
  decorators: [withLightTheme],
};

export const RoundedDark: Story = {
  args: {
    rounded: true,
    variant: "default",
    label: "Rounded",
  },
  decorators: [withDarkTheme],
};

export const RoundedPrimaryLight: Story = {
  args: {
    rounded: true,
    variant: "primary",
    label: "Rounded Primary",
  },
  decorators: [withLightTheme],
};

export const RoundedPrimaryDark: Story = {
  args: {
    rounded: true,
    variant: "primary",
    label: "Rounded Primary",
  },
  decorators: [withDarkTheme],
};

export const ClosableLight: Story = {
  args: {
    closable: true,
    variant: "info",
    label: "Closable Tag",
  },
  decorators: [withLightTheme],
};

export const ClosableDark: Story = {
  args: {
    closable: true,
    variant: "info",
    label: "Closable Tag",
  },
  decorators: [withDarkTheme],
};

export const ClosableWithIconLight: Story = {
  args: {
    closable: true,
    showIcon: true,
    variant: "success",
    label: "Closable with Icon",
  },
  decorators: [withLightTheme],
};

export const ClosableWithIconDark: Story = {
  args: {
    closable: true,
    showIcon: true,
    variant: "success",
    label: "Closable with Icon",
  },
  decorators: [withDarkTheme],
};

export const WithIconLight: Story = {
  args: {
    showIcon: true,
    variant: "warning",
    label: "With Icon",
  },
  decorators: [withLightTheme],
};

export const WithIconDark: Story = {
  args: {
    showIcon: true,
    variant: "warning",
    label: "With Icon",
  },
  decorators: [withDarkTheme],
};

export const BoldLight: Story = {
  args: {
    bold: true,
    variant: "primary",
    label: "Bold Text",
  },
  decorators: [withLightTheme],
};

export const BoldDark: Story = {
  args: {
    bold: true,
    variant: "primary",
    label: "Bold Text",
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: {
    disabled: true,
    variant: "primary",
    label: "Disabled",
  },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    disabled: true,
    variant: "primary",
    label: "Disabled",
  },
  decorators: [withDarkTheme],
};

export const DisabledClosableLight: Story = {
  args: {
    disabled: true,
    closable: true,
    variant: "success",
    label: "Disabled Closable",
  },
  decorators: [withLightTheme],
};

export const DisabledClosableDark: Story = {
  args: {
    disabled: true,
    closable: true,
    variant: "success",
    label: "Disabled Closable",
  },
  decorators: [withDarkTheme],
};

export const LargeRoundedPrimaryLight: Story = {
  args: {
    size: "large",
    rounded: true,
    variant: "primary",
    label: "Large Rounded",
  },
  decorators: [withLightTheme],
};

export const LargeRoundedPrimaryDark: Story = {
  args: {
    size: "large",
    rounded: true,
    variant: "primary",
    label: "Large Rounded",
  },
  decorators: [withDarkTheme],
};

export const SmallOutlinedSuccessWithIconLight: Story = {
  args: {
    size: "small",
    outlined: true,
    variant: "success",
    showIcon: true,
    label: "Small Outlined Icon",
  },
  decorators: [withLightTheme],
};

export const SmallOutlinedSuccessWithIconDark: Story = {
  args: {
    size: "small",
    outlined: true,
    variant: "success",
    showIcon: true,
    label: "Small Outlined Icon",
  },
  decorators: [withDarkTheme],
};

export const CustomColorsLight: Story = {
  args: {
    backgroundColor: "#9c27b0",
    textColor: "#ffffff",
    label: "Custom Colors",
  },
  decorators: [withLightTheme],
};

export const CustomColorsDark: Story = {
  args: {
    backgroundColor: "#9c27b0",
    textColor: "#ffffff",
    label: "Custom Colors",
  },
  decorators: [withDarkTheme],
};

export const AllFeaturesCombinedLight: Story = {
  args: {
    size: "large",
    variant: "primary",
    rounded: true,
    closable: true,
    showIcon: true,
    bold: true,
    label: "All Features",
  },
  decorators: [withLightTheme],
};

export const AllFeaturesCombinedDark: Story = {
  args: {
    size: "large",
    variant: "primary",
    rounded: true,
    closable: true,
    showIcon: true,
    bold: true,
    label: "All Features",
  },
  decorators: [withDarkTheme],
};

export const BoldOutlinedLight: Story = {
  args: {
    bold: true,
    outlined: true,
    variant: "primary",
    label: "Bold Outlined",
  },
  decorators: [withLightTheme],
};

export const BoldOutlinedDark: Story = {
  args: {
    bold: true,
    outlined: true,
    variant: "primary",
    label: "Bold Outlined",
  },
  decorators: [withDarkTheme],
};

export const LargeClosableErrorLight: Story = {
  args: {
    size: "large",
    closable: true,
    variant: "error",
    label: "Large Error",
  },
  decorators: [withLightTheme],
};

export const LargeClosableErrorDark: Story = {
  args: {
    size: "large",
    closable: true,
    variant: "error",
    label: "Large Error",
  },
  decorators: [withDarkTheme],
};
