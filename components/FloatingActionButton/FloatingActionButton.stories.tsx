import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { fn } from "storybook/test";
import { FloatingActionButton } from "./FloatingActionButton";

const meta = {
  title: "FloatingActionButton",
  component: FloatingActionButton,
  args: {
    onPress: fn(),
  },
} satisfies Meta<typeof FloatingActionButton>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const PrimaryVariantLight: Story = {
  args: { variant: "primary", icon: "+" },
  decorators: [withLightTheme],
};

export const PrimaryVariantDark: Story = {
  args: {
    variant: "primary",
    icon: "+",
  },
  decorators: [withDarkTheme],
};

export const SecondaryVariantLight: Story = {
  args: { variant: "secondary", icon: "+" },
  decorators: [withLightTheme],
};

export const SecondaryVariantDark: Story = {
  args: {
    variant: "secondary",
    icon: "+",
  },
  decorators: [withDarkTheme],
};

export const SuccessVariantLight: Story = {
  args: { variant: "success", icon: "✓" },
  decorators: [withLightTheme],
};

export const SuccessVariantDark: Story = {
  args: {
    variant: "success",
    icon: "✓",
  },
  decorators: [withDarkTheme],
};

export const ErrorVariantLight: Story = {
  args: { variant: "error", icon: "✕" },
  decorators: [withLightTheme],
};

export const ErrorVariantDark: Story = {
  args: {
    variant: "error",
    icon: "✕",
  },
  decorators: [withDarkTheme],
};

export const SmallSizeLight: Story = {
  args: { size: "small", icon: "+" },
  decorators: [withLightTheme],
};

export const SmallSizeDark: Story = {
  args: {
    size: "small",
    icon: "+",
  },
  decorators: [withDarkTheme],
};

export const MediumSizeLight: Story = {
  args: { size: "medium", icon: "+" },
  decorators: [withLightTheme],
};

export const MediumSizeDark: Story = {
  args: {
    size: "medium",
    icon: "+",
  },
  decorators: [withDarkTheme],
};

export const LargeSizeLight: Story = {
  args: { size: "large", icon: "+" },
  decorators: [withLightTheme],
};

export const LargeSizeDark: Story = {
  args: {
    size: "large",
    icon: "+",
  },
  decorators: [withDarkTheme],
};

export const ExtendedPrimaryLight: Story = {
  args: { extended: true, icon: "+", label: "New Post" },
  decorators: [withLightTheme],
};

export const ExtendedPrimaryDark: Story = {
  args: {
    extended: true,
    icon: "+",
    label: "New Post",
  },
  decorators: [withDarkTheme],
};

export const ExtendedSuccessLight: Story = {
  args: { extended: true, icon: "✓", label: "Save", variant: "success" },
  decorators: [withLightTheme],
};

export const ExtendedSuccessDark: Story = {
  args: {
    extended: true,
    icon: "✓",
    label: "Save",
    variant: "success",
  },
  decorators: [withDarkTheme],
};

export const ExtendedSmallLight: Story = {
  args: { extended: true, icon: "✏", label: "Edit", size: "small" },
  decorators: [withLightTheme],
};

export const ExtendedSmallDark: Story = {
  args: {
    extended: true,
    icon: "✏",
    label: "Edit",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const ExtendedLargeLight: Story = {
  args: { extended: true, icon: "📤", label: "Share", size: "large" },
  decorators: [withLightTheme],
};

export const ExtendedLargeDark: Story = {
  args: {
    extended: true,
    icon: "📤",
    label: "Share",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const ExtendedNoIconLight: Story = {
  args: { extended: true, label: "Add New", icon: "" },
  decorators: [withLightTheme],
};

export const ExtendedNoIconDark: Story = {
  args: {
    extended: true,
    label: "Add New",
    icon: "",
  },
  decorators: [withDarkTheme],
};

export const PlusIconLight: Story = {
  args: { icon: "+" },
  decorators: [withLightTheme],
};

export const PlusIconDark: Story = {
  args: {
    icon: "+",
  },
  decorators: [withDarkTheme],
};

export const EditIconLight: Story = {
  args: { icon: "✏" },
  decorators: [withLightTheme],
};

export const EditIconDark: Story = {
  args: {
    icon: "✏",
  },
  decorators: [withDarkTheme],
};

export const ShareIconLight: Story = {
  args: { icon: "↑" },
  decorators: [withLightTheme],
};

export const ShareIconDark: Story = {
  args: {
    icon: "↑",
  },
  decorators: [withDarkTheme],
};

export const HeartIconLight: Story = {
  args: { icon: "♥" },
  decorators: [withLightTheme],
};

export const HeartIconDark: Story = {
  args: {
    icon: "♥",
  },
  decorators: [withDarkTheme],
};

export const CameraIconLight: Story = {
  args: { icon: "📷" },
  decorators: [withLightTheme],
};

export const CameraIconDark: Story = {
  args: {
    icon: "📷",
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: { icon: "+", disabled: true },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    icon: "+",
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledExtendedLight: Story = {
  args: { extended: true, icon: "+", label: "Disabled", disabled: true },
  decorators: [withLightTheme],
};

export const DisabledExtendedDark: Story = {
  args: {
    extended: true,
    icon: "+",
    label: "Disabled",
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const BottomRightLight: Story = {
  args: {
    position: "bottom-right",
    icon: "+",
  },
  render: (args) => (
    <View
      style={{
        height: 250,
        position: "relative",
        backgroundColor: "#F5F5F5",
        borderRadius: 8,
      }}
    >
      <FloatingActionButton {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const BottomRightDark: Story = {
  args: {
    position: "bottom-right",
    icon: "+",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View
      style={{
        height: 250,
        position: "relative",
        backgroundColor: "#F5F5F5",
        borderRadius: 8,
      }}
    >
      <FloatingActionButton {...args} />
    </View>
  ),
};

export const BottomLeftLight: Story = {
  args: {
    position: "bottom-left",
    icon: "+",
  },
  render: (args) => (
    <View
      style={{
        height: 250,
        position: "relative",
        backgroundColor: "#F5F5F5",
        borderRadius: 8,
      }}
    >
      <FloatingActionButton {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const BottomLeftDark: Story = {
  args: {
    position: "bottom-left",
    icon: "+",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View
      style={{
        height: 250,
        position: "relative",
        backgroundColor: "#F5F5F5",
        borderRadius: 8,
      }}
    >
      <FloatingActionButton {...args} />
    </View>
  ),
};

export const BottomCenterLight: Story = {
  args: {
    position: "bottom-center",
    icon: "+",
  },
  render: (args) => (
    <View
      style={{
        height: 250,
        position: "relative",
        backgroundColor: "#F5F5F5",
        borderRadius: 8,
      }}
    >
      <FloatingActionButton {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const BottomCenterDark: Story = {
  args: {
    position: "bottom-center",
    icon: "+",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View
      style={{
        height: 250,
        position: "relative",
        backgroundColor: "#F5F5F5",
        borderRadius: 8,
      }}
    >
      <FloatingActionButton {...args} />
    </View>
  ),
};

export const TopRightLight: Story = {
  args: {
    position: "top-right",
    icon: "+",
  },
  render: (args) => (
    <View
      style={{
        height: 250,
        position: "relative",
        backgroundColor: "#F5F5F5",
        borderRadius: 8,
      }}
    >
      <FloatingActionButton {...args} />
    </View>
  ),

  decorators: [withLightTheme],
};

export const TopRightDark: Story = {
  args: {
    position: "top-right",
    icon: "+",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View
      style={{
        height: 250,
        position: "relative",
        backgroundColor: "#F5F5F5",
        borderRadius: 8,
      }}
    >
      <FloatingActionButton {...args} />
    </View>
  ),
};

export const TopLeftLight: Story = {
  args: {
    position: "top-left",
    icon: "+",
  },
  render: (args) => (
    <View
      style={{
        height: 250,
        position: "relative",
        backgroundColor: "#F5F5F5",
        borderRadius: 8,
      }}
    >
      <FloatingActionButton {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const TopLeftDark: Story = {
  args: {
    position: "top-left",
    icon: "+",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View
      style={{
        height: 250,
        position: "relative",
        backgroundColor: "#F5F5F5",
        borderRadius: 8,
      }}
    >
      <FloatingActionButton {...args} />
    </View>
  ),
};

export const LargePrimaryExtendedLight: Story = {
  args: {
    size: "large",
    variant: "primary",
    extended: true,
    icon: "+",
    label: "Create",
  },
  decorators: [withLightTheme],
};

export const LargePrimaryExtendedDark: Story = {
  args: {
    size: "large",
    variant: "primary",
    extended: true,
    icon: "+",
    label: "Create",
  },
  decorators: [withDarkTheme],
};

export const SmallSuccessExtendedLight: Story = {
  args: {
    size: "small",
    variant: "success",
    extended: true,
    icon: "✓",
    label: "Done",
  },
  decorators: [withLightTheme],
};

export const SmallSuccessExtendedDark: Story = {
  args: {
    size: "small",
    variant: "success",
    extended: true,
    icon: "✓",
    label: "Done",
  },
  decorators: [withDarkTheme],
};

export const ErrorWithIconLight: Story = {
  args: { variant: "error", icon: "🗑", size: "medium" },
  decorators: [withLightTheme],
};

export const ErrorWithIconDark: Story = {
  args: {
    variant: "error",
    icon: "🗑",
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const AllVariantsRowLight: Story = {
  args: {
    onPress: fn(),
  },
  render: (args) => (
    <View style={{ flexDirection: "row", gap: 16, alignItems: "center" }}>
      {(["primary", "secondary", "success", "error"] as const).map((v) => (
        <FloatingActionButton key={v} variant={v} icon="+" {...args} />
      ))}
    </View>
  ),
  decorators: [withLightTheme],
};

export const AllVariantsRowDark: Story = {
  args: {
    onPress: fn(),
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ flexDirection: "row", gap: 16, alignItems: "center" }}>
      {(["primary", "secondary", "success", "error"] as const).map((v) => (
        <FloatingActionButton key={v} variant={v} icon="+" {...args} />
      ))}
    </View>
  ),
};

export const SecondaryExtendedLight: Story = {
  args: {
    variant: "secondary",
    extended: true,
    icon: "↑",
    label: "Share",
  },
  decorators: [withLightTheme],
};

export const SecondaryExtendedDark: Story = {
  args: {
    variant: "secondary",
    extended: true,
    icon: "↑",
    label: "Share",
  },
  decorators: [withDarkTheme],
};

export const ErrorDisabledLight: Story = {
  args: {
    variant: "error",
    icon: "🗑",
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const ErrorDisabledDark: Story = {
  args: {
    variant: "error",
    icon: "🗑",
    disabled: true,
  },
  decorators: [withDarkTheme],
};
