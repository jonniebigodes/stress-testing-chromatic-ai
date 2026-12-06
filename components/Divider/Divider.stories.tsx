import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Text, View } from "react-native";
import { Divider } from "./Divider";

const meta = {
  title: "Divider",
  component: Divider,
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ColorLight: Story = {
  args: {
    orientation: "horizontal",
    color: "#F5F5F5",
  },
};
export const ColorDark: Story = {
  args: {
    orientation: "horizontal",
    color: "#000000",
  },
};

// Theme variants
export const HorizontalDefaultLight: Story = {
  args: {
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const HorizontalDefaultDark: Story = {
  args: {
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const VerticalDefaultLight: Story = {
  args: {
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const VerticalDefaultDark: Story = {
  args: {
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const Horizontal1pxLight: Story = {
  args: {
    orientation: "horizontal",
    thickness: 1,
  },
  decorators: [withLightTheme],
};

export const Horizontal1pxDark: Story = {
  args: {
    orientation: "horizontal",
    thickness: 1,
  },
  decorators: [withDarkTheme],
};

export const Horizontal2pxLight: Story = {
  args: {
    orientation: "horizontal",
    thickness: 2,
  },
  decorators: [withLightTheme],
};

export const Horizontal2pxDark: Story = {
  args: {
    orientation: "horizontal",
    thickness: 2,
  },
  decorators: [withDarkTheme],
};

export const Horizontal4pxLight: Story = {
  args: {
    orientation: "horizontal",
    thickness: 4,
  },
  decorators: [withLightTheme],
};

export const Horizontal4pxDark: Story = {
  args: {
    orientation: "horizontal",
    thickness: 4,
  },
  decorators: [withDarkTheme],
};

export const Horizontal8pxLight: Story = {
  args: {
    orientation: "horizontal",
    thickness: 8,
  },
  decorators: [withLightTheme],
};

export const Horizontal8pxDark: Story = {
  args: {
    orientation: "horizontal",
    thickness: 8,
  },
  decorators: [withDarkTheme],
};

export const Vertical1pxLight: Story = {
  args: {
    orientation: "vertical",
    thickness: 1,
  },
  decorators: [withLightTheme],
};

export const Vertical1pxDark: Story = {
  args: {
    orientation: "vertical",
    thickness: 1,
  },
  decorators: [withDarkTheme],
};

export const Vertical2pxLight: Story = {
  args: {
    orientation: "vertical",
    thickness: 2,
  },
  decorators: [withLightTheme],
};

export const Vertical2pxDark: Story = {
  args: {
    orientation: "vertical",
    thickness: 2,
  },
  decorators: [withDarkTheme],
};

export const Vertical4pxLight: Story = {
  args: {
    orientation: "vertical",
    thickness: 4,
  },
  decorators: [withLightTheme],
};

export const Vertical4pxDark: Story = {
  args: {
    orientation: "vertical",
    thickness: 4,
  },
  decorators: [withDarkTheme],
};

export const ColorPrimaryLight: Story = {
  args: {
    orientation: "horizontal",
    color: "#007AFF",
  },
  decorators: [withLightTheme],
};

export const ColorPrimaryDark: Story = {
  args: {
    orientation: "horizontal",
    color: "#007AFF",
  },
  decorators: [withDarkTheme],
};

export const ColorSuccessLight: Story = {
  args: {
    orientation: "horizontal",
    color: "#34C759",
  },
  decorators: [withLightTheme],
};

export const ColorSuccessDark: Story = {
  args: {
    orientation: "horizontal",
    color: "#34C759",
  },
  decorators: [withDarkTheme],
};

export const ColorWarningLight: Story = {
  args: {
    orientation: "horizontal",
    color: "#FF9500",
  },
  decorators: [withLightTheme],
};

export const ColorWarningDark: Story = {
  args: {
    orientation: "horizontal",
    color: "#FF9500",
  },
  decorators: [withDarkTheme],
};

export const ColorErrorLight: Story = {
  args: {
    orientation: "horizontal",
    color: "#FF3B30",
  },
  decorators: [withLightTheme],
};

export const ColorErrorDark: Story = {
  args: {
    orientation: "horizontal",
    color: "#FF3B30",
  },
  decorators: [withDarkTheme],
};

export const ThickPrimaryHorizontalLight: Story = {
  args: {
    orientation: "horizontal",
    thickness: 4,
    color: "#007AFF",
  },
  decorators: [withLightTheme],
};

export const ThickPrimaryHorizontalDark: Story = {
  args: {
    orientation: "horizontal",
    thickness: 4,
    color: "#007AFF",
  },
  decorators: [withDarkTheme],
};

export const VerticalThickLight: Story = {
  args: {
    orientation: "vertical",
    thickness: 4,
  },
  decorators: [withLightTheme],
};

export const VerticalThickDark: Story = {
  args: {
    orientation: "vertical",
    thickness: 4,
  },
  decorators: [withDarkTheme],
};

export const VerticalColoredLight: Story = {
  args: {
    orientation: "vertical",
    color: "#34C759",
  },
  decorators: [withLightTheme],
};

export const VerticalColoredDark: Story = {
  args: {
    orientation: "vertical",
    color: "#34C759",
  },
  decorators: [withDarkTheme],
};

export const ThickSuccessVerticalLight: Story = {
  args: {
    orientation: "vertical",
    thickness: 4,
    color: "#34C759",
  },
  decorators: [withLightTheme],
};

export const ThickSuccessVerticalDark: Story = {
  args: {
    orientation: "vertical",
    thickness: 4,
    color: "#34C759",
  },
  decorators: [withDarkTheme],
};

export const BetweenTextHorizontalLight: Story = {
  decorators: [
    (Story) => (
      <View style={{ padding: 44, flex: 1 }}>
        <Text>Content above</Text>
        <View style={{ marginVertical: 16 }}>
          <Story />
        </View>
        <Text>Content below</Text>
      </View>
    ),
    withLightTheme,
  ],
  args: {
    orientation: "horizontal",
  },
};

export const BetweenTextHorizontalDark: Story = {
  args: {
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const BetweenTextVerticalLight: Story = {
  decorators: [
    (Story) => (
      <View style={{ padding: 44, flex: 1, flexDirection: "row", height: 200 }}>
        <Text>Left</Text>
        <View style={{ marginHorizontal: 16 }}>
          <Story />
        </View>
        <Text>Right</Text>
      </View>
    ),
    withLightTheme,
  ],
  args: {
    orientation: "vertical",
  },
};

export const BetweenTextVerticalDark: Story = {
  args: {
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ThinGrayLight: Story = {
  args: {
    orientation: "horizontal",
    thickness: 1,
    color: "#D1D1D6",
  },
  decorators: [withLightTheme],
};

export const ThinGrayDark: Story = {
  args: {
    orientation: "horizontal",
    thickness: 1,
    color: "#D1D1D6",
  },
  decorators: [withDarkTheme],
};

export const ThickGrayLight: Story = {
  args: {
    orientation: "horizontal",
    thickness: 3,
    color: "#8E8E93",
  },
  decorators: [withLightTheme],
};

export const ThickGrayDark: Story = {
  args: {
    orientation: "horizontal",
    thickness: 3,
    color: "#8E8E93",
  },
  decorators: [withDarkTheme],
};

export const SectionSeparatorLight: Story = {
  decorators: [
    (Story) => (
      <View style={{ padding: 44, flex: 1 }}>
        <View style={{ padding: 16, backgroundColor: "#F9F9F9" }}>
          <Text>Section 1</Text>
        </View>
        <Story />
        <View style={{ padding: 16, backgroundColor: "#F9F9F9" }}>
          <Text>Section 2</Text>
        </View>
      </View>
    ),
    withLightTheme,
  ],
  args: {
    orientation: "horizontal",
    thickness: 2,
  },
};

export const SectionSeparatorDark: Story = {
  args: {
    orientation: "horizontal",
    thickness: 2,
  },
  decorators: [withDarkTheme],
};

export const ColorCustomPurpleLight: Story = {
  args: {
    orientation: "horizontal",
    thickness: 2,
    color: "#AF52DE",
  },
  decorators: [withLightTheme],
};

export const ColorCustomPurpleDark: Story = {
  args: {
    orientation: "horizontal",
    thickness: 2,
    color: "#AF52DE",
  },
  decorators: [withDarkTheme],
};

export const ColorCustomPinkLight: Story = {
  args: {
    orientation: "horizontal",
    thickness: 2,
    color: "#FF2D55",
  },
  decorators: [withLightTheme],
};

export const ColorCustomPinkDark: Story = {
  args: {
    orientation: "horizontal",
    thickness: 2,
    color: "#FF2D55",
  },
  decorators: [withDarkTheme],
};

export const ColorCustomTealLight: Story = {
  args: {
    orientation: "horizontal",
    thickness: 2,
    color: "#5AC8FA",
  },
  decorators: [withLightTheme],
};

export const ColorCustomTealDark: Story = {
  args: {
    orientation: "horizontal",
    thickness: 2,
    color: "#5AC8FA",
  },
  decorators: [withDarkTheme],
};

export const VeryThickLight: Story = {
  args: {
    orientation: "horizontal",
    thickness: 16,
    color: "#E5E5EA",
  },
  decorators: [withLightTheme],
};

export const VeryThickDark: Story = {
  args: {
    orientation: "horizontal",
    thickness: 16,
    color: "#E5E5EA",
  },
  decorators: [withDarkTheme],
};

export const VeryThickColoredLight: Story = {
  args: {
    orientation: "horizontal",
    thickness: 12,
    color: "#007AFF",
  },
  decorators: [withLightTheme],
};

export const VeryThickColoredDark: Story = {
  args: {
    orientation: "horizontal",
    thickness: 12,
    color: "#007AFF",
  },
  decorators: [withDarkTheme],
};

export const SubtleSeparatorLight: Story = {
  args: {
    orientation: "horizontal",
    thickness: 1,
    color: "#F0F0F0",
  },
  decorators: [withLightTheme],
};

export const SubtleSeparatorDark: Story = {
  args: {
    orientation: "horizontal",
    thickness: 1,
    color: "#F0F0F0",
  },
  decorators: [withDarkTheme],
};

export const BoldSeparatorLight: Story = {
  args: {
    orientation: "horizontal",
    thickness: 5,
    color: "#000000",
  },
  decorators: [withLightTheme],
};

export const BoldSeparatorDark: Story = {
  args: {
    orientation: "horizontal",
    thickness: 5,
    color: "#000000",
  },
  decorators: [withDarkTheme],
};

export const ThinGrayVerticalLight: Story = {
  args: {
    orientation: "vertical",
    thickness: 1,
    color: "#E5E5EA",
  },
  decorators: [withLightTheme],
};

export const ThinGrayVerticalDark: Story = {
  args: {
    orientation: "vertical",
    thickness: 1,
    color: "#E5E5EA",
  },
  decorators: [withDarkTheme],
};
