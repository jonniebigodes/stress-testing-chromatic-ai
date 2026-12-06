import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { Spinner } from "./Spinner";

const meta = {
  title: "Spinner",
  component: Spinner,
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const SmallDefaultLight: Story = {
  args: {
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallDefaultDark: Story = {
  args: {
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const LargeDefaultLight: Story = {
  args: {
    size: "large",
  },
  decorators: [withLightTheme],
};

export const LargeDefaultDark: Story = {
  args: {
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const SmallPrimaryLight: Story = {
  args: {
    size: "small",
    color: "#007AFF",
  },
  decorators: [withLightTheme],
};

export const SmallPrimaryDark: Story = {
  args: {
    size: "small",
    color: "#007AFF",
  },
  decorators: [withDarkTheme],
};

export const LargePrimaryLight: Story = {
  args: {
    size: "large",
    color: "#007AFF",
  },
  decorators: [withLightTheme],
};

export const LargePrimaryDark: Story = {
  args: {
    size: "large",
    color: "#007AFF",
  },
  decorators: [withDarkTheme],
};

export const SmallSuccessLight: Story = {
  args: {
    size: "small",
    color: "#34C759",
  },
  decorators: [withLightTheme],
};

export const SmallSuccessDark: Story = {
  args: {
    size: "small",
    color: "#34C759",
  },
  decorators: [withDarkTheme],
};

export const LargeSuccessLight: Story = {
  args: {
    size: "large",
    color: "#34C759",
  },
  decorators: [withLightTheme],
};

export const LargeSuccessDark: Story = {
  args: {
    size: "large",
    color: "#34C759",
  },
  decorators: [withDarkTheme],
};

export const SmallWarningLight: Story = {
  args: {
    size: "small",
    color: "#FF9500",
  },
  decorators: [withLightTheme],
};

export const SmallWarningDark: Story = {
  args: {
    size: "small",
    color: "#FF9500",
  },
  decorators: [withDarkTheme],
};

export const LargeWarningLight: Story = {
  args: {
    size: "large",
    color: "#FF9500",
  },
  decorators: [withLightTheme],
};

export const LargeWarningDark: Story = {
  args: {
    size: "large",
    color: "#FF9500",
  },
  decorators: [withDarkTheme],
};

export const SmallErrorLight: Story = {
  args: {
    size: "small",
    color: "#FF3B30",
  },
  decorators: [withLightTheme],
};

export const SmallErrorDark: Story = {
  args: {
    size: "small",
    color: "#FF3B30",
  },
  decorators: [withDarkTheme],
};

export const LargeErrorLight: Story = {
  args: {
    size: "large",
    color: "#FF3B30",
  },
  decorators: [withLightTheme],
};

export const LargeErrorDark: Story = {
  args: {
    size: "large",
    color: "#FF3B30",
  },
  decorators: [withDarkTheme],
};

export const SmallWhiteLight: Story = {
  args: {
    size: "small",
    color: "#FFFFFF",
  },
  decorators: [
    (Story) => (
      <View style={{ padding: 44, flex: 1, backgroundColor: "#000000" }}>
        <Story />
      </View>
    ),
    withLightTheme,
  ],
};

export const SmallWhiteDark: Story = {
  args: {
    size: "small",
    color: "#FFFFFF",
  },
  decorators: [
    (Story) => (
      <View style={{ padding: 44, flex: 1, backgroundColor: "#000000" }}>
        <Story />
      </View>
    ),
    withDarkTheme,
  ],
};

export const LargeWhiteLight: Story = {
  args: {
    size: "large",
    color: "#FFFFFF",
  },
  decorators: [
    (Story) => (
      <View style={{ padding: 44, flex: 1, backgroundColor: "#000000" }}>
        <Story />
      </View>
    ),
    withLightTheme,
  ],
};

export const LargeWhiteDark: Story = {
  args: {
    size: "large",
    color: "#FFFFFF",
  },
  decorators: [withDarkTheme],
};

export const SmallBlackLight: Story = {
  args: {
    size: "small",
    color: "#000000",
  },
  decorators: [withLightTheme],
};

export const SmallBlackDark: Story = {
  args: {
    size: "small",
    color: "#000000",
  },
  decorators: [withDarkTheme],
};

export const LargeBlackLight: Story = {
  args: {
    size: "large",
    color: "#000000",
  },
  decorators: [withLightTheme],
};

export const LargeBlackDark: Story = {
  args: {
    size: "large",
    color: "#000000",
  },
  decorators: [withDarkTheme],
};

export const SmallGrayLight: Story = {
  args: {
    size: "small",
    color: "#8E8E93",
  },
  decorators: [withLightTheme],
};

export const SmallGrayDark: Story = {
  args: {
    size: "small",
    color: "#8E8E93",
  },
  decorators: [withDarkTheme],
};

export const LargeGrayLight: Story = {
  args: {
    size: "large",
    color: "#8E8E93",
  },
  decorators: [withLightTheme],
};

export const LargeGrayDark: Story = {
  args: {
    size: "large",
    color: "#8E8E93",
  },
  decorators: [withDarkTheme],
};

export const SmallPurpleLight: Story = {
  args: {
    size: "small",
    color: "#AF52DE",
  },
  decorators: [withLightTheme],
};

export const SmallPurpleDark: Story = {
  args: {
    size: "small",
    color: "#AF52DE",
  },
  decorators: [withDarkTheme],
};

export const LargePurpleLight: Story = {
  args: {
    size: "large",
    color: "#AF52DE",
  },
  decorators: [withLightTheme],
};

export const LargePurpleDark: Story = {
  args: {
    size: "large",
    color: "#AF52DE",
  },
  decorators: [withDarkTheme],
};

export const SmallPinkLight: Story = {
  args: {
    size: "small",
    color: "#FF2D55",
  },
  decorators: [withLightTheme],
};

export const SmallPinkDark: Story = {
  args: {
    size: "small",
    color: "#FF2D55",
  },
  decorators: [withDarkTheme],
};

export const LargePinkLight: Story = {
  args: {
    size: "large",
    color: "#FF2D55",
  },
  decorators: [withLightTheme],
};

export const LargePinkDark: Story = {
  args: {
    size: "large",
    color: "#FF2D55",
  },
  decorators: [withDarkTheme],
};

export const SmallTealLight: Story = {
  args: {
    size: "small",
    color: "#5AC8FA",
  },
  decorators: [withLightTheme],
};

export const SmallTealDark: Story = {
  args: {
    size: "small",
    color: "#5AC8FA",
  },
  decorators: [withDarkTheme],
};

export const LargeTealLight: Story = {
  args: {
    size: "large",
    color: "#5AC8FA",
  },
  decorators: [withLightTheme],
};

export const LargeTealDark: Story = {
  args: {
    size: "large",
    color: "#5AC8FA",
  },
  decorators: [withDarkTheme],
};

export const OnLightBackgroundLight: Story = {
  args: {
    size: "large",
    color: "#007AFF",
  },
  decorators: [
    (Story) => (
      <View style={{ padding: 44, flex: 1, backgroundColor: "#FFFFFF" }}>
        <Story />
      </View>
    ),
    withLightTheme,
  ],
};

export const OnLightBackgroundDark: Story = {
  args: {
    size: "large",
    color: "#007AFF",
  },
  decorators: [
    (Story) => (
      <View style={{ padding: 44, flex: 1, backgroundColor: "#FFFFFF" }}>
        <Story />
      </View>
    ),
    withDarkTheme,
  ],
};

export const OnDarkBackgroundLight: Story = {
  args: {
    size: "large",
    color: "#FFFFFF",
  },
  decorators: [
    (Story) => (
      <View style={{ padding: 44, flex: 1, backgroundColor: "#333333" }}>
        <Story />
      </View>
    ),
    withLightTheme,
  ],
};

export const OnDarkBackgroundDark: Story = {
  args: {
    size: "large",
    color: "#FFFFFF",
  },
  decorators: [
    (Story) => (
      <View style={{ padding: 44, flex: 1, backgroundColor: "#333333" }}>
        <Story />
      </View>
    ),
    withDarkTheme,
  ],
};

export const OnColoredBackgroundLight: Story = {
  args: {
    size: "large",
    color: "#FFFFFF",
  },
  decorators: [
    (Story) => (
      <View style={{ padding: 44, flex: 1, backgroundColor: "#007AFF" }}>
        <Story />
      </View>
    ),
    withLightTheme,
  ],
};

export const OnColoredBackgroundDark: Story = {
  args: {
    size: "large",
    color: "#FFFFFF",
  },
  decorators: [
    (Story) => (
      <View style={{ padding: 44, flex: 1, backgroundColor: "#007AFF" }}>
        <Story />
      </View>
    ),
    withDarkTheme,
  ],
};

export const CenteredLight: Story = {
  args: {
    size: "large",
    color: "#007AFF",
  },
  decorators: [
    (Story) => (
      <View
        style={{
          padding: 44,
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Story />
      </View>
    ),
    withLightTheme,
  ],
};

export const CenteredDark: Story = {
  args: {
    size: "large",
    color: "#007AFF",
  },
  decorators: [
    (Story) => (
      <View
        style={{
          padding: 44,
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Story />
      </View>
    ),
    withDarkTheme,
  ],
};

export const CustomSize30Light: Story = {
  args: {
    size: 30,
    color: "#007AFF",
  },
  decorators: [withLightTheme],
};

export const CustomSize30Dark: Story = {
  args: {
    size: 30,
    color: "#007AFF",
  },
  decorators: [withDarkTheme],
};

export const CustomSize50Light: Story = {
  args: {
    size: 50,
    color: "#34C759",
  },
  decorators: [withLightTheme],
};

export const CustomSize50Dark: Story = {
  args: {
    size: 50,
    color: "#34C759",
  },
  decorators: [withDarkTheme],
};

export const CustomSize20Light: Story = {
  args: {
    size: 20,
    color: "#007AFF",
  },
  decorators: [withLightTheme],
};

export const CustomSize20Dark: Story = {
  args: {
    size: 20,
    color: "#007AFF",
  },
  decorators: [withDarkTheme],
};
