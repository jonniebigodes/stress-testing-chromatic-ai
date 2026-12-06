import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Avatar } from "./Avatar";

const meta = {
  title: "Avatar",
  component: Avatar,
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultCircleLight: Story = {
  args: {
    label: "JD",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withLightTheme],
};

export const DefaultCircleDark: Story = {
  args: {
    label: "JD",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withDarkTheme],
};

export const DefaultCircleVerticalLight: Story = {
  args: {
    label: "JD",
    orientation: "vertical",
    shape: "circle",
  },
  decorators: [withLightTheme],
};

export const DefaultCircleVerticalDark: Story = {
  args: {
    label: "JD",
    orientation: "vertical",
    shape: "circle",
  },
  decorators: [withDarkTheme],
};

export const SmallCircleLight: Story = {
  args: {
    label: "AB",
    size: "small",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withLightTheme],
};

export const SmallCircleDark: Story = {
  args: {
    label: "AB",
    size: "small",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withDarkTheme],
};

export const SmallCircleVerticalLight: Story = {
  args: {
    label: "AB",
    size: "small",
    orientation: "vertical",
    shape: "circle",
  },
  decorators: [withLightTheme],
};

export const SmallCircleVerticalDark: Story = {
  args: {
    label: "AB",
    size: "small",
    orientation: "vertical",
    shape: "circle",
  },
  decorators: [withDarkTheme],
};

export const MediumCircleLight: Story = {
  args: {
    label: "CD",
    size: "medium",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withLightTheme],
};

export const MediumCircleDark: Story = {
  args: {
    label: "CD",
    size: "medium",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withDarkTheme],
};

export const MediumCircleVerticalLight: Story = {
  args: {
    label: "CD",
    size: "medium",
    orientation: "vertical",
    shape: "circle",
  },
  decorators: [withLightTheme],
};

export const MediumCircleVerticalDark: Story = {
  args: {
    label: "CD",
    size: "medium",
    orientation: "vertical",
    shape: "circle",
  },
  decorators: [withDarkTheme],
};

export const LargeCircleLight: Story = {
  args: {
    label: "EF",
    size: "large",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withLightTheme],
};

export const LargeCircleDark: Story = {
  args: {
    label: "EF",
    size: "large",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withDarkTheme],
};

export const LargeCircleVerticalLight: Story = {
  args: {
    label: "EF",
    size: "large",
    orientation: "vertical",
    shape: "circle",
  },
  decorators: [withLightTheme],
};

export const LargeCircleVerticalDark: Story = {
  args: {
    label: "EF",
    size: "large",
    orientation: "vertical",
    shape: "circle",
  },
  decorators: [withDarkTheme],
};

export const XLargeCircleLight: Story = {
  args: {
    label: "GH",
    size: "xlarge",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withLightTheme],
};

export const XLargeCircleDark: Story = {
  args: {
    label: "GH",
    size: "xlarge",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withDarkTheme],
};

export const XLargeCircleVerticalLight: Story = {
  args: {
    label: "GH",
    size: "xlarge",
    orientation: "vertical",
    shape: "circle",
  },
  decorators: [withLightTheme],
};

export const XLargeCircleVerticalDark: Story = {
  args: {
    label: "GH",
    size: "xlarge",
    orientation: "vertical",
    shape: "circle",
  },
  decorators: [withDarkTheme],
};

export const SquareSmallLight: Story = {
  args: {
    label: "IJ",
    size: "small",
    orientation: "horizontal",
    shape: "square",
  },
  decorators: [withLightTheme],
};

export const SquareSmallDark: Story = {
  args: {
    label: "IJ",
    size: "small",
    orientation: "horizontal",
    shape: "square",
  },
  decorators: [withDarkTheme],
};

export const SquareSmallVerticalLight: Story = {
  args: {
    label: "IJ",
    size: "small",
    orientation: "vertical",
    shape: "square",
  },
  decorators: [withLightTheme],
};

export const SquareSmallVerticalDark: Story = {
  args: {
    label: "IJ",
    size: "small",
    orientation: "vertical",
    shape: "square",
  },
  decorators: [withDarkTheme],
};

export const SquareMediumLight: Story = {
  args: {
    label: "KL",
    size: "medium",
    orientation: "horizontal",
    shape: "square",
  },
  decorators: [withLightTheme],
};

export const SquareMediumDark: Story = {
  args: {
    label: "KL",
    size: "medium",
    orientation: "horizontal",
    shape: "square",
  },
  decorators: [withDarkTheme],
};

export const SquareMediumVerticalLight: Story = {
  args: {
    label: "KL",
    size: "medium",
    orientation: "vertical",
    shape: "square",
  },
  decorators: [withLightTheme],
};

export const SquareMediumVerticalDark: Story = {
  args: {
    label: "KL",
    size: "medium",
    orientation: "vertical",
    shape: "square",
  },
  decorators: [withDarkTheme],
};

export const RoundedSmallLight: Story = {
  args: {
    label: "MN",
    size: "small",
    orientation: "horizontal",
    shape: "rounded",
  },
  decorators: [withLightTheme],
};

export const RoundedSmallDark: Story = {
  args: {
    label: "MN",
    size: "small",
    orientation: "horizontal",
    shape: "rounded",
  },
  decorators: [withDarkTheme],
};

export const RoundedSmallVerticalLight: Story = {
  args: {
    label: "MN",
    size: "small",
    orientation: "vertical",
    shape: "rounded",
  },
  decorators: [withLightTheme],
};

export const RoundedSmallVerticalDark: Story = {
  args: {
    label: "MN",
    size: "small",
    orientation: "vertical",
    shape: "rounded",
  },
  decorators: [withDarkTheme],
};

export const RoundedMediumLight: Story = {
  args: {
    label: "MN",
    size: "medium",
    orientation: "horizontal",
    shape: "rounded",
  },
  decorators: [withLightTheme],
};

export const RoundedMediumDark: Story = {
  args: {
    label: "MN",
    size: "medium",
    orientation: "horizontal",
    shape: "rounded",
  },
  decorators: [withDarkTheme],
};

export const RoundedMediumVerticalLight: Story = {
  args: {
    label: "MN",
    size: "medium",
    orientation: "vertical",
    shape: "rounded",
  },
  decorators: [withLightTheme],
};

export const RoundedMediumVerticalDark: Story = {
  args: {
    label: "MN",
    size: "medium",
    orientation: "vertical",
    shape: "rounded",
  },
  decorators: [withDarkTheme],
};

export const CustomColorLight: Story = {
  args: {
    label: "QR",
    backgroundColor: "#FF3B30",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withLightTheme],
};

export const CustomColorDark: Story = {
  args: {
    label: "QR",
    backgroundColor: "#FF3B30",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withDarkTheme],
};

export const CustomColorVerticalLight: Story = {
  args: {
    label: "QR",
    backgroundColor: "#FF3B30",
    orientation: "vertical",
    shape: "circle",
  },
  decorators: [withLightTheme],
};

export const CustomColorVerticalDark: Story = {
  args: {
    label: "QR",
    backgroundColor: "#FF3B30",
    orientation: "vertical",
    shape: "circle",
  },
  decorators: [withDarkTheme],
};

export const GreenBackgroundLight: Story = {
  args: {
    label: "ST",
    backgroundColor: "#34C759",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withLightTheme],
};

export const GreenBackgroundDark: Story = {
  args: {
    label: "ST",
    backgroundColor: "#34C759",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withDarkTheme],
};

export const PurpleBackgroundLight: Story = {
  args: {
    label: "UV",
    backgroundColor: "#5856D6",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withLightTheme],
};

export const PurpleBackgroundDark: Story = {
  args: {
    label: "UV",
    backgroundColor: "#5856D6",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withDarkTheme],
};

export const SingleLetterLight: Story = {
  args: {
    label: "W",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withLightTheme],
};

export const SingleLetterDark: Story = {
  args: {
    label: "W",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withDarkTheme],
};

export const ThreeLettersLight: Story = {
  args: {
    label: "XYZ",
    size: "large",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withLightTheme],
};

export const ThreeLettersDark: Story = {
  args: {
    label: "XYZ",
    size: "large",
    orientation: "horizontal",
    shape: "circle",
  },
  decorators: [withDarkTheme],
};

export const OrangeBackgroundLight: Story = {
  args: {
    label: "AB",
    backgroundColor: "#FF9500",
    orientation: "horizontal",
    shape: "rounded",
  },
  decorators: [withLightTheme],
};

export const OrangeBackgroundDark: Story = {
  args: {
    label: "AB",
    backgroundColor: "#FF9500",
    orientation: "horizontal",
    shape: "rounded",
  },
  decorators: [withDarkTheme],
};

export const SquareLargeLight: Story = {
  args: {
    label: "JD",
    size: "large",
    shape: "square",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SquareLargeDark: Story = {
  args: {
    label: "JD",
    size: "large",
    shape: "square",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const RoundedLargeLight: Story = {
  args: {
    label: "JD",
    size: "large",
    shape: "rounded",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const RoundedLargeDark: Story = {
  args: {
    label: "JD",
    size: "large",
    shape: "rounded",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SquareXLargeLight: Story = {
  args: {
    label: "JD",
    size: "xlarge",
    shape: "square",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SquareXLargeDark: Story = {
  args: {
    label: "JD",
    size: "xlarge",
    shape: "square",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};
