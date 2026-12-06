import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { useState } from "react";
import { ColorPicker } from "./ColorPicker";

const meta = {
  title: "ColorPicker",
  component: ColorPicker,
} satisfies Meta<typeof ColorPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

const ControlledColorPicker = () => {
  const [color, setColor] = useState("#007AFF");

  return <ColorPicker value={color} onChange={setColor} showHexInput />;
};

const ControlledCompactColorPicker = () => {
  const [color, setColor] = useState("#34C759");

  return (
    <ColorPicker
      variant="compact"
      value={color}
      onChange={setColor}
      showHexInput
    />
  );
};

// Theme variants
export const GridVariantLight: Story = {
  args: { variant: "grid" },
  decorators: [withLightTheme],
};

export const GridVariantDark: Story = {
  args: {
    variant: "grid",
  },
  decorators: [withDarkTheme],
};

export const ListVariantLight: Story = {
  args: { variant: "list" },
  decorators: [withLightTheme],
};

export const ListVariantDark: Story = {
  args: {
    variant: "list",
  },
  decorators: [withDarkTheme],
};

export const CompactVariantLight: Story = {
  args: { variant: "compact" },
  decorators: [withLightTheme],
};

export const CompactVariantDark: Story = {
  args: {
    variant: "compact",
  },
  decorators: [withDarkTheme],
};

export const SmallSizeLight: Story = {
  args: { size: "small" },
  decorators: [withLightTheme],
};

export const SmallSizeDark: Story = {
  args: {
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const MediumSizeLight: Story = {
  args: { size: "medium" },
  decorators: [withLightTheme],
};

export const MediumSizeDark: Story = {
  args: {
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const LargeSizeLight: Story = {
  args: { size: "large" },
  decorators: [withLightTheme],
};

export const LargeSizeDark: Story = {
  args: {
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const GridWithHexInputLight: Story = {
  args: { variant: "grid", showHexInput: true },
  decorators: [withLightTheme],
};

export const GridWithHexInputDark: Story = {
  args: {
    variant: "grid",
    showHexInput: true,
  },
  decorators: [withDarkTheme],
};

export const ListWithHexInputLight: Story = {
  args: { variant: "list", showHexInput: true },
  decorators: [withLightTheme],
};

export const ListWithHexInputDark: Story = {
  args: {
    variant: "list",
    showHexInput: true,
  },
  decorators: [withDarkTheme],
};

export const CompactWithHexInputLight: Story = {
  args: { variant: "compact", showHexInput: true },
  decorators: [withLightTheme],
};

export const CompactWithHexInputDark: Story = {
  args: {
    variant: "compact",
    showHexInput: true,
  },
  decorators: [withDarkTheme],
};

export const PreSelectedRedLight: Story = {
  args: { value: "#FF3B30" },
  decorators: [withLightTheme],
};

export const PreSelectedRedDark: Story = {
  args: {
    value: "#FF3B30",
  },
  decorators: [withDarkTheme],
};

export const PreSelectedBlueLight: Story = {
  args: { value: "#007AFF" },
  decorators: [withLightTheme],
};

export const PreSelectedBlueDark: Story = {
  args: {
    value: "#007AFF",
  },
  decorators: [withDarkTheme],
};

export const PreSelectedGreenLight: Story = {
  args: { value: "#34C759" },
  decorators: [withLightTheme],
};

export const PreSelectedGreenDark: Story = {
  args: {
    value: "#34C759",
  },
  decorators: [withDarkTheme],
};

export const PreSelectedBlackLight: Story = {
  args: { value: "#000000" },
  decorators: [withLightTheme],
};

export const PreSelectedBlackDark: Story = {
  args: {
    value: "#000000",
  },
  decorators: [withDarkTheme],
};

export const PreSelectedWhiteLight: Story = {
  args: { value: "#FFFFFF" },
  decorators: [withLightTheme],
};

export const PreSelectedWhiteDark: Story = {
  args: {
    value: "#FFFFFF",
  },
  decorators: [withDarkTheme],
};

export const SmallPaletteLight: Story = {
  args: {
    palette: ["#FF3B30", "#FF9500", "#34C759", "#007AFF"],
  },
  decorators: [withLightTheme],
};

export const SmallPaletteDark: Story = {
  args: {
    palette: ["#FF3B30", "#FF9500", "#34C759", "#007AFF"],
  },
  decorators: [withDarkTheme],
};

export const GrayscalePaletteLight: Story = {
  args: {
    palette: [
      "#000000",
      "#1C1C1E",
      "#3A3A3C",
      "#636366",
      "#8E8E93",
      "#AEAEB2",
      "#C7C7CC",
      "#D1D1D6",
      "#E5E5EA",
      "#F2F2F7",
      "#FFFFFF",
    ],
  },
  decorators: [withLightTheme],
};

export const GrayscalePaletteDark: Story = {
  args: {
    palette: [
      "#000000",
      "#1C1C1E",
      "#3A3A3C",
      "#636366",
      "#8E8E93",
      "#AEAEB2",
      "#C7C7CC",
      "#D1D1D6",
      "#E5E5EA",
      "#F2F2F7",
      "#FFFFFF",
    ],
  },
  decorators: [withDarkTheme],
};

export const PastelPaletteLight: Story = {
  args: {
    palette: ["#FFB3BA", "#FFDFBA", "#FFFFBA", "#BAFFC9", "#BAE1FF", "#D4A5FF"],
  },
  decorators: [withLightTheme],
};

export const PastelPaletteDark: Story = {
  args: {
    palette: ["#FFB3BA", "#FFDFBA", "#FFFFBA", "#BAFFC9", "#BAE1FF", "#D4A5FF"],
  },
  decorators: [withDarkTheme],
};

export const ControlledLight: Story = {
  render: () => <ControlledColorPicker />,
  decorators: [withLightTheme],
};

export const ControlledDark: Story = {
  args: {},
  decorators: [withDarkTheme],
};

export const ControlledCompactLight: Story = {
  render: () => <ControlledCompactColorPicker />,
  decorators: [withLightTheme],
};

export const ControlledCompactDark: Story = {
  args: {},
  decorators: [withDarkTheme],
};

export const GridLargeWithHexLight: Story = {
  args: { variant: "grid", size: "large", showHexInput: true },
  decorators: [withLightTheme],
};

export const GridLargeWithHexDark: Story = {
  args: {
    variant: "grid",
    size: "large",
    showHexInput: true,
  },
  decorators: [withDarkTheme],
};

export const GridSmallWithHexLight: Story = {
  args: { variant: "grid", size: "small", showHexInput: true },
  decorators: [withLightTheme],
};

export const GridSmallWithHexDark: Story = {
  args: {
    variant: "grid",
    size: "small",
    showHexInput: true,
  },
  decorators: [withDarkTheme],
};

export const CompactLargeLight: Story = {
  args: { variant: "compact", size: "large" },
  decorators: [withLightTheme],
};

export const CompactLargeDark: Story = {
  args: {
    variant: "compact",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const ListSmallLight: Story = {
  args: { variant: "list", size: "small" },
  decorators: [withLightTheme],
};

export const ListSmallDark: Story = {
  args: {
    variant: "list",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const ListLargeWithHexLight: Story = {
  args: { variant: "list", size: "large", showHexInput: true },
  decorators: [withLightTheme],
};

export const ListLargeWithHexDark: Story = {
  args: {
    variant: "list",
    size: "large",
    showHexInput: true,
  },
  decorators: [withDarkTheme],
};

export const PreSelectedYellowLight: Story = {
  args: { value: "#FFCC00" },
  decorators: [withLightTheme],
};

export const PreSelectedYellowDark: Story = {
  args: {
    value: "#FFCC00",
  },
  decorators: [withDarkTheme],
};

export const SmallPaletteWithHexLight: Story = {
  args: {
    palette: ["#FF3B30", "#FF9500", "#34C759", "#007AFF"],
    showHexInput: true,
  },
  decorators: [withLightTheme],
};

export const SmallPaletteWithHexDark: Story = {
  args: {
    palette: ["#FF3B30", "#FF9500", "#34C759", "#007AFF"],
    showHexInput: true,
  },
  decorators: [withDarkTheme],
};

export const ListMediumLight: Story = {
  args: {
    variant: "list",
    size: "medium",
  },
  decorators: [withLightTheme],
};

export const ListMediumDark: Story = {
  args: {
    variant: "list",
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const CompactSmallWithHexLight: Story = {
  args: {
    variant: "compact",
    size: "small",
    showHexInput: true,
  },
  decorators: [withLightTheme],
};

export const CompactSmallWithHexDark: Story = {
  args: {
    variant: "compact",
    size: "small",
    showHexInput: true,
  },
  decorators: [withDarkTheme],
};

export const GridNoHexLight: Story = {
  args: {
    variant: "grid",
    showHexInput: false,
  },
  decorators: [withLightTheme],
};

export const GridNoHexDark: Story = {
  args: {
    variant: "grid",
    showHexInput: false,
  },
  decorators: [withDarkTheme],
};
