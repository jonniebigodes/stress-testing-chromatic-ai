import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { fn } from "storybook/test";
import { Chip } from "./Chip";

const meta = {
  title: "Form/Chip",
  component: Chip,
  args: {
    label: "Chip",
    onRemove: fn(),
    onPress: fn(),
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultVariantLight: Story = {
  args: { label: "Default", variant: "default" },
  decorators: [withLightTheme],
};

export const DefaultVariantDark: Story = {
  args: {
    label: "Default",
    variant: "default",
  },
  decorators: [withDarkTheme],
};

export const OutlinedVariantLight: Story = {
  args: { label: "Outlined", variant: "outlined" },
  decorators: [withLightTheme],
};

export const OutlinedVariantDark: Story = {
  args: {
    label: "Outlined",
    variant: "outlined",
  },
  decorators: [withDarkTheme],
};

export const FilledVariantLight: Story = {
  args: { label: "Filled", variant: "filled" },
  decorators: [withLightTheme],
};

export const FilledVariantDark: Story = {
  args: {
    label: "Filled",
    variant: "filled",
  },
  decorators: [withDarkTheme],
};

export const PrimaryColorLight: Story = {
  args: { label: "Primary", color: "primary" },
  decorators: [withLightTheme],
};

export const PrimaryColorDark: Story = {
  args: {
    label: "Primary",
    color: "primary",
  },
  decorators: [withDarkTheme],
};

export const SuccessColorLight: Story = {
  args: { label: "Success", color: "success" },
  decorators: [withLightTheme],
};

export const SuccessColorDark: Story = {
  args: {
    label: "Success",
    color: "success",
  },
  decorators: [withDarkTheme],
};

export const WarningColorLight: Story = {
  args: { label: "Warning", color: "warning" },
  decorators: [withLightTheme],
};

export const WarningColorDark: Story = {
  args: {
    label: "Warning",
    color: "warning",
  },
  decorators: [withDarkTheme],
};

export const ErrorColorLight: Story = {
  args: { label: "Error", color: "error" },
  decorators: [withLightTheme],
};

export const ErrorColorDark: Story = {
  args: {
    label: "Error",
    color: "error",
  },
  decorators: [withDarkTheme],
};

export const InfoColorLight: Story = {
  args: { label: "Info", color: "info" },
  decorators: [withLightTheme],
};

export const InfoColorDark: Story = {
  args: {
    label: "Info",
    color: "info",
  },
  decorators: [withDarkTheme],
};

export const NeutralColorLight: Story = {
  args: { label: "Neutral", color: "neutral" },
  decorators: [withLightTheme],
};

export const NeutralColorDark: Story = {
  args: {
    label: "Neutral",
    color: "neutral",
  },
  decorators: [withDarkTheme],
};

export const SmallSizeLight: Story = {
  args: { label: "Small", size: "small" },
  decorators: [withLightTheme],
};

export const SmallSizeDark: Story = {
  args: {
    label: "Small",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const MediumSizeLight: Story = {
  args: { label: "Medium", size: "medium" },
  decorators: [withLightTheme],
};

export const MediumSizeDark: Story = {
  args: {
    label: "Medium",
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const LargeSizeLight: Story = {
  args: { label: "Large", size: "large" },
  decorators: [withLightTheme],
};

export const LargeSizeDark: Story = {
  args: {
    label: "Large",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const SelectedLight: Story = {
  args: { label: "Selected", selected: true, color: "primary" },
  decorators: [withLightTheme],
};

export const SelectedDark: Story = {
  args: {
    label: "Selected",
    selected: true,
    color: "primary",
  },
  decorators: [withDarkTheme],
};

export const SelectedFilledLight: Story = {
  args: {
    label: "Selected Filled",
    selected: true,
    variant: "filled",
    color: "primary",
  },
  decorators: [withLightTheme],
};

export const SelectedFilledDark: Story = {
  args: {
    label: "Selected Filled",
    selected: true,
    variant: "filled",
    color: "primary",
  },
  decorators: [withDarkTheme],
};

export const SelectedOutlinedLight: Story = {
  args: {
    label: "Selected Outlined",
    selected: true,
    variant: "outlined",
    color: "primary",
  },
  decorators: [withLightTheme],
};

export const SelectedOutlinedDark: Story = {
  args: {
    label: "Selected Outlined",
    selected: true,
    variant: "outlined",
    color: "primary",
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: { label: "Disabled", disabled: true },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    label: "Disabled",
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledSelectedLight: Story = {
  args: {
    label: "Disabled Selected",
    disabled: true,
    selected: true,
    color: "primary",
  },
  decorators: [withLightTheme],
};

export const DisabledSelectedDark: Story = {
  args: {
    label: "Disabled Selected",
    disabled: true,
    selected: true,
    color: "primary",
  },
  decorators: [withDarkTheme],
};

export const RemovableLight: Story = {
  args: {
    label: "Removable",
    removable: true,
  },
  decorators: [withLightTheme],
};

export const RemovableDark: Story = {
  args: {
    label: "Removable",
    removable: true,
  },
  decorators: [withDarkTheme],
};

export const RemovableSelectedLight: Story = {
  args: {
    label: "Removable Selected",
    removable: true,
    selected: true,
    color: "primary",
  },
  decorators: [withLightTheme],
};

export const RemovableSelectedDark: Story = {
  args: {
    label: "Removable Selected",
    removable: true,
    selected: true,
    color: "primary",
  },
  decorators: [withDarkTheme],
};

export const RemovableDisabledLight: Story = {
  args: {
    label: "Removable Disabled",
    removable: true,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const RemovableDisabledDark: Story = {
  args: {
    label: "Removable Disabled",
    removable: true,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const RemovableFilledLight: Story = {
  args: {
    label: "Tag",
    variant: "filled",
    color: "primary",
    removable: true,
  },
  decorators: [withLightTheme],
};

export const RemovableFilledDark: Story = {
  args: {
    label: "Tag",
    variant: "filled",
    color: "primary",
    removable: true,
  },
  decorators: [withDarkTheme],
};

export const FilledPrimaryLight: Story = {
  args: { label: "Primary", variant: "filled", color: "primary" },
  decorators: [withLightTheme],
};

export const FilledPrimaryDark: Story = {
  args: {
    label: "Primary",
    variant: "filled",
    color: "primary",
  },
  decorators: [withDarkTheme],
};

export const FilledSuccessLight: Story = {
  args: { label: "Success", variant: "filled", color: "success" },
  decorators: [withLightTheme],
};

export const FilledSuccessDark: Story = {
  args: {
    label: "Success",
    variant: "filled",
    color: "success",
  },
  decorators: [withDarkTheme],
};

export const FilledErrorLight: Story = {
  args: { label: "Error", variant: "filled", color: "error" },
  decorators: [withLightTheme],
};

export const FilledErrorDark: Story = {
  args: {
    label: "Error",
    variant: "filled",
    color: "error",
  },
  decorators: [withDarkTheme],
};

export const OutlinedSuccessLight: Story = {
  args: { label: "Success", variant: "outlined", color: "success" },
  decorators: [withLightTheme],
};

export const OutlinedSuccessDark: Story = {
  args: {
    label: "Success",
    variant: "outlined",
    color: "success",
  },
  decorators: [withDarkTheme],
};

export const OutlinedWarningLight: Story = {
  args: { label: "Warning", variant: "outlined", color: "warning" },
  decorators: [withLightTheme],
};

export const OutlinedWarningDark: Story = {
  args: {
    label: "Warning",
    variant: "outlined",
    color: "warning",
  },
  decorators: [withDarkTheme],
};

export const OutlinedInfoLight: Story = {
  args: { label: "Info", variant: "outlined", color: "info" },
  decorators: [withLightTheme],
};

export const OutlinedInfoDark: Story = {
  args: {
    label: "Info",
    variant: "outlined",
    color: "info",
  },
  decorators: [withDarkTheme],
};

export const SmallFilledPrimaryLight: Story = {
  args: { label: "Small", size: "small", variant: "filled", color: "primary" },
  decorators: [withLightTheme],
};

export const SmallFilledPrimaryDark: Story = {
  args: {
    label: "Small",
    size: "small",
    variant: "filled",
    color: "primary",
  },
  decorators: [withDarkTheme],
};

export const LargeOutlinedWarningLight: Story = {
  args: {
    label: "Large Warning",
    size: "large",
    variant: "outlined",
    color: "warning",
  },
  decorators: [withLightTheme],
};

export const LargeOutlinedWarningDark: Story = {
  args: {
    label: "Large Warning",
    size: "large",
    variant: "outlined",
    color: "warning",
  },
  decorators: [withDarkTheme],
};

export const ShortLabelLight: Story = {
  args: { label: "OK" },
  decorators: [withLightTheme],
};

export const ShortLabelDark: Story = {
  args: {
    label: "OK",
  },
  decorators: [withDarkTheme],
};

export const LongLabelLight: Story = {
  args: { label: "This is a very long chip label" },
  decorators: [withLightTheme],
};

export const LongLabelDark: Story = {
  args: {
    label: "This is a very long chip label",
  },
  decorators: [withDarkTheme],
};

export const AllColorsFilledRowLight: Story = {
  args: {
    variant: "filled",
  },
  render: (args) => (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      {(
        ["primary", "success", "warning", "error", "info", "neutral"] as const
      ).map((c) => (
        <Chip {...args} key={c} label={c} color={c} />
      ))}
    </View>
  ),
  decorators: [withLightTheme],
};

export const AllColorsFilledRowDark: Story = {
  args: {
    variant: "filled",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      {(
        ["primary", "success", "warning", "error", "info", "neutral"] as const
      ).map((c) => (
        <Chip {...args} key={c} label={c} color={c} />
      ))}
    </View>
  ),
};

export const AllColorsOutlinedRowLight: Story = {
  args: {
    variant: "outlined",
  },
  render: (args) => (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      {(
        ["primary", "success", "warning", "error", "info", "neutral"] as const
      ).map((c) => (
        <Chip {...args} key={c} label={c} color={c} />
      ))}
    </View>
  ),
  decorators: [withLightTheme],
};

export const AllColorsOutlinedRowDark: Story = {
  args: {
    variant: "outlined",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      {(
        ["primary", "success", "warning", "error", "info", "neutral"] as const
      ).map((c) => (
        <Chip {...args} key={c} label={c} color={c} />
      ))}
    </View>
  ),
};
