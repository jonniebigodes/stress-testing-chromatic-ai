import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { fn } from "storybook/test";
import { Toggle } from "./Toggle";

const meta = {
  title: "Toggle",
  component: Toggle,
  args: {
    onChange: fn(),
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const OnLight: Story = {
  args: {
    value: true,
  },
  decorators: [withLightTheme],
};

export const OnDark: Story = {
  args: {
    value: true,
  },
  decorators: [withDarkTheme],
};

export const OffLight: Story = {
  args: {
    value: false,
  },
  decorators: [withLightTheme],
};

export const OffDark: Story = {
  args: {
    value: false,
  },
  decorators: [withDarkTheme],
};

export const WithLabelLight: Story = {
  args: {
    value: true,
    label: "Enable notifications",
  },
  decorators: [withLightTheme],
};

export const WithLabelDark: Story = {
  args: {
    value: true,
    label: "Enable notifications",
  },
  decorators: [withDarkTheme],
};

export const WithLabelOffLight: Story = {
  args: {
    value: false,
    label: "Dark mode",
  },
  decorators: [withLightTheme],
};

export const WithLabelOffDark: Story = {
  args: {
    value: false,
    label: "Dark mode",
  },
  decorators: [withDarkTheme],
};

export const LongLabelLight: Story = {
  args: {
    value: true,
    label: "This is a very long toggle label that demonstrates text wrapping",
  },
  decorators: [withLightTheme],
};

export const LongLabelDark: Story = {
  args: {
    value: true,
    label: "This is a very long toggle label that demonstrates text wrapping",
  },
  decorators: [withDarkTheme],
};

export const ShortLabelLight: Story = {
  args: {
    value: true,
    label: "On",
  },
  decorators: [withLightTheme],
};

export const ShortLabelDark: Story = {
  args: {
    value: true,
    label: "On",
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: {
    value: false,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    value: false,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledOnLight: Story = {
  args: {
    value: true,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledOnDark: Story = {
  args: {
    value: true,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledWithLabelLight: Story = {
  args: {
    value: true,
    label: "Disabled feature",
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledWithLabelDark: Story = {
  args: {
    value: true,
    label: "Disabled feature",
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const SmallLight: Story = {
  args: {
    value: true,
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallDark: Story = {
  args: {
    value: true,
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const MediumLight: Story = {
  args: {
    value: true,
    size: "medium",
  },
  decorators: [withLightTheme],
};

export const MediumDark: Story = {
  args: {
    value: true,
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const LargeLight: Story = {
  args: {
    value: true,
    size: "large",
  },
  decorators: [withLightTheme],
};

export const LargeDark: Story = {
  args: {
    value: true,
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const SmallWithLabelLight: Story = {
  args: {
    value: true,
    size: "small",
    label: "Small toggle",
  },
  decorators: [withLightTheme],
};

export const SmallWithLabelDark: Story = {
  args: {
    value: true,
    size: "small",
    label: "Small toggle",
  },
  decorators: [withDarkTheme],
};

export const LargeWithLabelLight: Story = {
  args: {
    value: true,
    size: "large",
    label: "Large toggle",
  },
  decorators: [withLightTheme],
};

export const LargeWithLabelDark: Story = {
  args: {
    value: true,
    size: "large",
    label: "Large toggle",
  },
  decorators: [withDarkTheme],
};

export const PrimaryLight: Story = {
  args: {
    value: true,
    variant: "primary",
    label: "Primary",
  },
  decorators: [withLightTheme],
};

export const PrimaryDark: Story = {
  args: {
    value: true,
    variant: "primary",
    label: "Primary",
  },
  decorators: [withDarkTheme],
};

export const SuccessLight: Story = {
  args: {
    value: true,
    variant: "success",
    label: "Success",
  },
  decorators: [withLightTheme],
};

export const SuccessDark: Story = {
  args: {
    value: true,
    variant: "success",
    label: "Success",
  },
  decorators: [withDarkTheme],
};

export const WarningLight: Story = {
  args: {
    value: true,
    variant: "warning",
    label: "Warning",
  },
  decorators: [withLightTheme],
};

export const WarningDark: Story = {
  args: {
    value: true,
    variant: "warning",
    label: "Warning",
  },
  decorators: [withDarkTheme],
};

export const ErrorLight: Story = {
  args: {
    value: true,
    variant: "error",
    label: "Error",
  },
  decorators: [withLightTheme],
};

export const ErrorDark: Story = {
  args: {
    value: true,
    variant: "error",
    label: "Error",
  },
  decorators: [withDarkTheme],
};

export const PrimaryOffLight: Story = {
  args: {
    value: false,
    variant: "primary",
    label: "Primary off",
  },
  decorators: [withLightTheme],
};

export const PrimaryOffDark: Story = {
  args: {
    value: false,
    variant: "primary",
    label: "Primary off",
  },
  decorators: [withDarkTheme],
};

export const SuccessOffLight: Story = {
  args: {
    value: false,
    variant: "success",
    label: "Success off",
  },
  decorators: [withLightTheme],
};

export const SuccessOffDark: Story = {
  args: {
    value: false,
    variant: "success",
    label: "Success off",
  },
  decorators: [withDarkTheme],
};

export const WithCallbackLight: Story = {
  args: {
    label: "Interactive",
  },
  decorators: [withLightTheme],
};

export const WithCallbackDark: Story = {
  args: {
    label: "Interactive",
  },
  decorators: [withDarkTheme],
};

export const MultipleLight: Story = {
  render: () => (
    <View style={{ gap: 16 }}>
      <Toggle value={true} label="Notifications" />
      <Toggle value={false} label="Email alerts" />
      <Toggle value={true} label="Dark mode" />
      <Toggle value={false} label="Auto-save" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const MultipleDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 16 }}>
      <Toggle value={true} label="Notifications" />
      <Toggle value={false} label="Email alerts" />
      <Toggle value={true} label="Dark mode" />
      <Toggle value={false} label="Auto-save" />
    </View>
  ),
};

export const AllVariantsLight: Story = {
  render: () => (
    <View style={{ gap: 16 }}>
      <Toggle value={true} variant="primary" label="Primary" />
      <Toggle value={true} variant="success" label="Success" />
      <Toggle value={true} variant="warning" label="Warning" />
      <Toggle value={true} variant="error" label="Error" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const AllVariantsDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 16 }}>
      <Toggle value={true} variant="primary" label="Primary" />
      <Toggle value={true} variant="success" label="Success" />
      <Toggle value={true} variant="warning" label="Warning" />
      <Toggle value={true} variant="error" label="Error" />
    </View>
  ),
};

export const AllSizesLight: Story = {
  render: () => (
    <View style={{ gap: 16 }}>
      <Toggle value={true} size="small" label="Small" />
      <Toggle value={true} size="medium" label="Medium" />
      <Toggle value={true} size="large" label="Large" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const AllSizesDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 16 }}>
      <Toggle value={true} size="small" label="Small" />
      <Toggle value={true} size="medium" label="Medium" />
      <Toggle value={true} size="large" label="Large" />
    </View>
  ),
};

export const WarningOffLight: Story = {
  args: {
    value: false,
    variant: "warning",
    label: "Warning Toggle",
    size: "medium",
  },
  decorators: [withLightTheme],
};

export const WarningOffDark: Story = {
  args: {
    value: false,
    variant: "warning",
    label: "Warning Toggle",
    size: "medium",
  },
  decorators: [withDarkTheme],
};
