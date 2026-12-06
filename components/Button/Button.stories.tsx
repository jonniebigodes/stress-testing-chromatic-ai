import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { fn } from "storybook/test";
import { Button } from "./Button";

const meta = {
  title: "Button",
  component: Button,
  args: { onPress: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const PrimaryLight: Story = {
  args: {
    primary: true,
    label: "Button",
  },
  decorators: [withLightTheme],
};

export const PrimaryDark: Story = {
  args: {
    primary: true,
    label: "Button",
  },
  decorators: [withDarkTheme],
};

export const SecondaryLight: Story = {
  args: {
    label: "Button",
  },
  decorators: [withLightTheme],
};

export const SecondaryDark: Story = {
  args: {
    label: "Button",
  },
  decorators: [withDarkTheme],
};

export const LargeLight: Story = {
  args: {
    size: "large",
    label: "Button",
  },
  decorators: [withLightTheme],
};

export const LargeDark: Story = {
  args: {
    size: "large",
    label: "Button",
  },
  decorators: [withDarkTheme],
};

export const SmallLight: Story = {
  args: {
    size: "small",
    label: "Button",
  },
  decorators: [withLightTheme],
};

export const SmallDark: Story = {
  args: {
    size: "small",
    label: "Button",
  },
  decorators: [withDarkTheme],
};

export const PrimarySmallLight: Story = {
  args: {
    primary: true,
    size: "small",
    label: "Small Primary",
  },
  decorators: [withLightTheme],
};

export const PrimarySmallDark: Story = {
  args: {
    primary: true,
    size: "small",
    label: "Small Primary",
  },
  decorators: [withDarkTheme],
};

export const PrimaryMediumLight: Story = {
  args: {
    primary: true,
    size: "medium",
    label: "Medium Primary",
  },
  decorators: [withLightTheme],
};

export const PrimaryMediumDark: Story = {
  args: {
    primary: true,
    size: "medium",
    label: "Medium Primary",
  },
  decorators: [withDarkTheme],
};

export const PrimaryLargeLight: Story = {
  args: {
    primary: true,
    size: "large",
    label: "Large Primary",
  },
  decorators: [withLightTheme],
};

export const PrimaryLargeDark: Story = {
  args: {
    primary: true,
    size: "large",
    label: "Large Primary",
  },
  decorators: [withDarkTheme],
};

export const SecondarySmallLight: Story = {
  args: {
    primary: false,
    size: "small",
    label: "Small Secondary",
  },
  decorators: [withLightTheme],
};

export const SecondarySmallDark: Story = {
  args: {
    primary: false,
    size: "small",
    label: "Small Secondary",
  },
  decorators: [withDarkTheme],
};

export const SecondaryMediumLight: Story = {
  args: {
    primary: false,
    size: "medium",
    label: "Medium Secondary",
  },
  decorators: [withLightTheme],
};

export const SecondaryMediumDark: Story = {
  args: {
    primary: false,
    size: "medium",
    label: "Medium Secondary",
  },
  decorators: [withDarkTheme],
};

export const SecondaryLargeLight: Story = {
  args: {
    primary: false,
    size: "large",
    label: "Large Secondary",
  },
  decorators: [withLightTheme],
};

export const SecondaryLargeDark: Story = {
  args: {
    primary: false,
    size: "large",
    label: "Large Secondary",
  },
  decorators: [withDarkTheme],
};

export const CustomBackgroundRedLight: Story = {
  args: {
    primary: true,
    backgroundColor: "#FF3B30",
    label: "Custom Red",
  },
  decorators: [withLightTheme],
};

export const CustomBackgroundRedDark: Story = {
  args: {
    primary: true,
    backgroundColor: "#FF3B30",
    label: "Custom Red",
  },
  decorators: [withDarkTheme],
};

export const CustomBackgroundGreenLight: Story = {
  args: {
    primary: true,
    backgroundColor: "#34C759",
    label: "Custom Green",
  },
  decorators: [withLightTheme],
};

export const CustomBackgroundGreenDark: Story = {
  args: {
    primary: true,
    backgroundColor: "#34C759",
    label: "Custom Green",
  },
  decorators: [withDarkTheme],
};

export const CustomBackgroundPurpleLight: Story = {
  args: {
    primary: true,
    backgroundColor: "#AF52DE",
    label: "Custom Purple",
  },
  decorators: [withLightTheme],
};

export const CustomBackgroundPurpleDark: Story = {
  args: {
    primary: true,
    backgroundColor: "#AF52DE",
    label: "Custom Purple",
  },
  decorators: [withDarkTheme],
};

export const CustomBackgroundOrangeLight: Story = {
  args: {
    primary: true,
    backgroundColor: "#FF9500",
    label: "Custom Orange",
  },
  decorators: [withLightTheme],
};

export const CustomBackgroundOrangeDark: Story = {
  args: {
    primary: true,
    backgroundColor: "#FF9500",
    label: "Custom Orange",
  },
  decorators: [withDarkTheme],
};

export const LongLabelLight: Story = {
  args: {
    primary: true,
    label: "This is a very long button label that might wrap",
  },
  decorators: [withLightTheme],
};

export const LongLabelDark: Story = {
  args: {
    primary: true,
    label: "This is a very long button label that might wrap",
  },
  decorators: [withDarkTheme],
};

export const VeryLongLabelLight: Story = {
  args: {
    primary: false,
    label:
      "This is an extremely long button label that will definitely wrap to multiple lines and test the button's behavior",
  },
  decorators: [withLightTheme],
};

export const VeryLongLabelDark: Story = {
  args: {
    primary: false,
    label:
      "This is an extremely long button label that will definitely wrap to multiple lines and test the button's behavior",
  },
  decorators: [withDarkTheme],
};

export const ShortLabelLight: Story = {
  args: {
    primary: true,
    label: "Short",
  },
  decorators: [withLightTheme],
};

export const ShortLabelDark: Story = {
  args: {
    primary: true,
    label: "Short",
  },
  decorators: [withDarkTheme],
};

export const SingleCharacterLight: Story = {
  args: {
    primary: true,
    label: "A",
  },
  decorators: [withLightTheme],
};

export const SingleCharacterDark: Story = {
  args: {
    primary: true,
    label: "A",
  },
  decorators: [withDarkTheme],
};

export const WithEmojiLight: Story = {
  args: {
    primary: true,
    label: "👍 Like",
  },
  decorators: [withLightTheme],
};

export const WithEmojiDark: Story = {
  args: {
    primary: true,
    label: "👍 Like",
  },
  decorators: [withDarkTheme],
};

export const WithMultipleEmojiLight: Story = {
  args: {
    primary: false,
    label: "🚀 Launch 🎉",
  },
  decorators: [withLightTheme],
};

export const WithMultipleEmojiDark: Story = {
  args: {
    primary: false,
    label: "🚀 Launch 🎉",
  },
  decorators: [withDarkTheme],
};

export const NumericLabelLight: Story = {
  args: {
    primary: true,
    label: "123",
  },
  decorators: [withLightTheme],
};

export const NumericLabelDark: Story = {
  args: {
    primary: true,
    label: "123",
  },
  decorators: [withDarkTheme],
};

export const MixedCaseLabelLight: Story = {
  args: {
    primary: false,
    label: "cLiCk HeRe",
  },
  decorators: [withLightTheme],
};

export const MixedCaseLabelDark: Story = {
  args: {
    primary: false,
    label: "cLiCk HeRe",
  },
  decorators: [withDarkTheme],
};

export const AllCapsLabelLight: Story = {
  args: {
    primary: true,
    label: "SUBMIT NOW",
  },
  decorators: [withLightTheme],
};

export const AllCapsLabelDark: Story = {
  args: {
    primary: true,
    label: "SUBMIT NOW",
  },
  decorators: [withDarkTheme],
};

export const LowercaseLabelLight: Story = {
  args: {
    primary: false,
    label: "continue",
  },
  decorators: [withLightTheme],
};

export const LowercaseLabelDark: Story = {
  args: {
    primary: false,
    label: "continue",
  },
  decorators: [withDarkTheme],
};

export const SmallCustomBackgroundLight: Story = {
  args: {
    primary: true,
    size: "small",
    backgroundColor: "#5AC8FA",
    label: "Small Custom",
  },
  decorators: [withLightTheme],
};

export const SmallCustomBackgroundDark: Story = {
  args: {
    primary: true,
    size: "small",
    backgroundColor: "#5AC8FA",
    label: "Small Custom",
  },
  decorators: [withDarkTheme],
};

export const LargeCustomBackgroundLight: Story = {
  args: {
    primary: true,
    size: "large",
    backgroundColor: "#FF2D55",
    label: "Large Custom",
  },
  decorators: [withLightTheme],
};

export const LargeCustomBackgroundDark: Story = {
  args: {
    primary: true,
    size: "large",
    backgroundColor: "#FF2D55",
    label: "Large Custom",
  },
  decorators: [withDarkTheme],
};

export const MediumCustomBackgroundLight: Story = {
  args: {
    primary: true,
    size: "medium",
    backgroundColor: "#FF9500",
    label: "Medium Custom",
  },
  decorators: [withLightTheme],
};

export const MediumCustomBackgroundDark: Story = {
  args: {
    primary: true,
    size: "medium",
    backgroundColor: "#FF9500",
    label: "Medium Custom",
  },
  decorators: [withDarkTheme],
};
