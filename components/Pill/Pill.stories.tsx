import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Text, View } from "react-native";
import { fn } from "storybook/test";
import { Pill } from "./Pill";

const meta = {
  title: "Pill",
  component: Pill,
  args: {
    onPress: fn(),
  },
} satisfies Meta<typeof Pill>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  args: {
    label: "Label",
  },
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  args: {
    label: "Label",
  },
  decorators: [withDarkTheme],
};

export const PrimaryLight: Story = {
  args: {
    label: "Primary",
    variant: "primary",
  },
  decorators: [withLightTheme],
};

export const PrimaryDark: Story = {
  args: {
    label: "Primary",
    variant: "primary",
  },
  decorators: [withDarkTheme],
};

export const SuccessLight: Story = {
  args: {
    label: "Success",
    variant: "success",
  },
  decorators: [withLightTheme],
};

export const SuccessDark: Story = {
  args: {
    label: "Success",
    variant: "success",
  },
  decorators: [withDarkTheme],
};

export const WarningLight: Story = {
  args: {
    label: "Warning",
    variant: "warning",
  },
  decorators: [withLightTheme],
};

export const WarningDark: Story = {
  args: {
    label: "Warning",
    variant: "warning",
  },
  decorators: [withDarkTheme],
};

export const ErrorLight: Story = {
  args: {
    label: "Error",
    variant: "error",
  },
  decorators: [withLightTheme],
};

export const ErrorDark: Story = {
  args: {
    label: "Error",
    variant: "error",
  },
  decorators: [withDarkTheme],
};

export const SmallLight: Story = {
  args: {
    label: "Small",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallDark: Story = {
  args: {
    label: "Small",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const MediumLight: Story = {
  args: {
    label: "Medium",
    size: "medium",
  },
  decorators: [withLightTheme],
};

export const MediumDark: Story = {
  args: {
    label: "Medium",
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const LargeLight: Story = {
  args: {
    label: "Large",
    size: "large",
  },
  decorators: [withLightTheme],
};

export const LargeDark: Story = {
  args: {
    label: "Large",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const SmallPrimaryLight: Story = {
  args: {
    label: "Small",
    size: "small",
    variant: "primary",
  },
  decorators: [withLightTheme],
};

export const SmallPrimaryDark: Story = {
  args: {
    label: "Small",
    size: "small",
    variant: "primary",
  },
  decorators: [withDarkTheme],
};

export const LargePrimaryLight: Story = {
  args: {
    label: "Large",
    size: "large",
    variant: "primary",
  },
  decorators: [withLightTheme],
};

export const LargePrimaryDark: Story = {
  args: {
    label: "Large",
    size: "large",
    variant: "primary",
  },
  decorators: [withDarkTheme],
};

export const DefaultOutlineLight: Story = {
  args: {
    label: "Outline",
    outline: true,
  },
  decorators: [withLightTheme],
};

export const DefaultOutlineDark: Story = {
  args: {
    label: "Outline",
    outline: true,
  },
  decorators: [withDarkTheme],
};

export const PrimaryOutlineLight: Story = {
  args: {
    label: "Primary",
    variant: "primary",
    outline: true,
  },
  decorators: [withLightTheme],
};

export const PrimaryOutlineDark: Story = {
  args: {
    label: "Primary",
    variant: "primary",
    outline: true,
  },
  decorators: [withDarkTheme],
};

export const SuccessOutlineLight: Story = {
  args: {
    label: "Success",
    variant: "success",
    outline: true,
  },
  decorators: [withLightTheme],
};

export const SuccessOutlineDark: Story = {
  args: {
    label: "Success",
    variant: "success",
    outline: true,
  },
  decorators: [withDarkTheme],
};

export const WarningOutlineLight: Story = {
  args: {
    label: "Warning",
    variant: "warning",
    outline: true,
  },
  decorators: [withLightTheme],
};

export const WarningOutlineDark: Story = {
  args: {
    label: "Warning",
    variant: "warning",
    outline: true,
  },
  decorators: [withDarkTheme],
};

export const ErrorOutlineLight: Story = {
  args: {
    label: "Error",
    variant: "error",
    outline: true,
  },
  decorators: [withLightTheme],
};

export const ErrorOutlineDark: Story = {
  args: {
    label: "Error",
    variant: "error",
    outline: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: {
    label: "Disabled",
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    label: "Disabled",
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledPrimaryLight: Story = {
  args: {
    label: "Disabled",
    variant: "primary",
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledPrimaryDark: Story = {
  args: {
    label: "Disabled",
    variant: "primary",
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledOutlineLight: Story = {
  args: {
    label: "Disabled",
    variant: "primary",
    outline: true,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledOutlineDark: Story = {
  args: {
    label: "Disabled",
    variant: "primary",
    outline: true,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const WithIconLight: Story = {
  args: {
    label: "Tag",
  },
  render: (args) => (
    <Pill {...args} icon={<Text style={{ fontSize: 12 }}>🏷️</Text>} />
  ),
  decorators: [withLightTheme],
};

export const WithIconDark: Story = {
  args: {
    label: "Tag",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Pill {...args} icon={<Text style={{ fontSize: 12 }}>🏷️</Text>} />
  ),
};

export const WithIconPrimaryLight: Story = {
  args: {
    label: "Star",
    variant: "primary",
  },
  render: (args) => (
    <Pill {...args} icon={<Text style={{ fontSize: 12 }}>⭐</Text>} />
  ),
  decorators: [withLightTheme],
};

export const WithIconPrimaryDark: Story = {
  args: {
    label: "Star",
    variant: "primary",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Pill {...args} icon={<Text style={{ fontSize: 12 }}>⭐</Text>} />
  ),
};

export const LongLabelLight: Story = {
  args: {
    label: "This is a very long pill label",
    variant: "primary",
  },
  decorators: [withLightTheme],
};

export const LongLabelDark: Story = {
  args: {
    label: "This is a very long pill label",
    variant: "primary",
  },
  decorators: [withDarkTheme],
};

export const ShortLabelLight: Story = {
  args: {
    label: "A",
    variant: "primary",
  },
  decorators: [withLightTheme],
};

export const ShortLabelDark: Story = {
  args: {
    label: "A",
    variant: "primary",
  },
  decorators: [withDarkTheme],
};

export const WithOnPressLight: Story = {
  args: {
    label: "Clickable",
    variant: "primary",
  },
  decorators: [withLightTheme],
};

export const WithOnPressDark: Story = {
  args: {
    label: "Clickable",
    variant: "primary",
  },
  decorators: [withDarkTheme],
};

export const MultipleVariantsLight: Story = {
  render: () => (
    <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
      <Pill label="Default" />
      <Pill label="Primary" variant="primary" />
      <Pill label="Success" variant="success" />
      <Pill label="Warning" variant="warning" />
      <Pill label="Error" variant="error" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const MultipleVariantsDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
      <Pill label="Default" />
      <Pill label="Primary" variant="primary" />
      <Pill label="Success" variant="success" />
      <Pill label="Warning" variant="warning" />
      <Pill label="Error" variant="error" />
    </View>
  ),
};

export const MultipleSizesLight: Story = {
  args: {
    variant: "primary",
  },
  render: (args) => (
    <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
      <Pill {...args} label="Small" size="small" />
      <Pill {...args} label="Medium" size="medium" />
      <Pill {...args} label="Large" size="large" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const MultipleSizesDark: Story = {
  args: {
    variant: "primary",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
      <Pill {...args} label="Small" size="small" />
      <Pill {...args} label="Medium" size="medium" />
      <Pill {...args} label="Large" size="large" />
    </View>
  ),
};

export const StatusPillsLight: Story = {
  render: () => (
    <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
      <Pill label="Active" variant="success" />
      <Pill label="Pending" variant="warning" />
      <Pill label="Inactive" variant="error" />
      <Pill label="Draft" variant="default" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const StatusPillsDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
      <Pill label="Active" variant="success" />
      <Pill label="Pending" variant="warning" />
      <Pill label="Inactive" variant="error" />
      <Pill label="Draft" variant="default" />
    </View>
  ),
};

export const SmallSuccessLight: Story = {
  args: {
    label: "Small Success",
    variant: "success",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallSuccessDark: Story = {
  args: {
    label: "Small Success",
    variant: "success",
    size: "small",
  },
  decorators: [withDarkTheme],
};
