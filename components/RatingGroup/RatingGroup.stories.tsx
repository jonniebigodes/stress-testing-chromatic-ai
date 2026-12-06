import type { Meta, StoryObj } from "@storybook/react-native";

import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import { fn } from "storybook/test";
import { RatingGroup } from "./RatingGroup";

const meta = {
  title: "RatingGroup",
  component: RatingGroup,
  args: {
    onChange: fn(),
  },
} satisfies Meta<typeof RatingGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const ZeroStarsLight: Story = {
  args: {
    value: 0,
  },
  decorators: [withLightTheme],
};

export const ZeroStarsDark: Story = {
  args: {
    value: 0,
  },
  decorators: [withDarkTheme],
};

export const OneStarLight: Story = {
  args: {
    value: 1,
  },
  decorators: [withLightTheme],
};

export const OneStarDark: Story = {
  args: {
    value: 1,
  },
  decorators: [withDarkTheme],
};

export const TwoStarsLight: Story = {
  args: {
    value: 2,
  },
  decorators: [withLightTheme],
};

export const TwoStarsDark: Story = {
  args: {
    value: 2,
  },
  decorators: [withDarkTheme],
};

export const ThreeStarsLight: Story = {
  args: {
    value: 3,
  },
  decorators: [withLightTheme],
};

export const ThreeStarsDark: Story = {
  args: {
    value: 3,
  },
  decorators: [withDarkTheme],
};

export const FourStarsLight: Story = {
  args: {
    value: 4,
  },
  decorators: [withLightTheme],
};

export const FourStarsDark: Story = {
  args: {
    value: 4,
  },
  decorators: [withDarkTheme],
};

export const FiveStarsLight: Story = {
  args: {
    value: 5,
  },
  decorators: [withLightTheme],
};

export const FiveStarsDark: Story = {
  args: {
    value: 5,
  },
  decorators: [withDarkTheme],
};

export const SmallLight: Story = {
  args: {
    value: 3,
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallDark: Story = {
  args: {
    value: 3,
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const MediumLight: Story = {
  args: {
    value: 3,
    size: "medium",
  },
  decorators: [withLightTheme],
};

export const MediumDark: Story = {
  args: {
    value: 3,
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const LargeLight: Story = {
  args: {
    value: 3,
    size: "large",
  },
  decorators: [withLightTheme],
};

export const LargeDark: Story = {
  args: {
    value: 3,
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const SmallFullLight: Story = {
  args: {
    value: 5,
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallFullDark: Story = {
  args: {
    value: 5,
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const LargeFullLight: Story = {
  args: {
    value: 5,
    size: "large",
  },
  decorators: [withLightTheme],
};

export const LargeFullDark: Story = {
  args: {
    value: 5,
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: {
    value: 3,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    value: 3,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledFullLight: Story = {
  args: {
    value: 5,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledFullDark: Story = {
  args: {
    value: 5,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledEmptyLight: Story = {
  args: {
    value: 0,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledEmptyDark: Story = {
  args: {
    value: 0,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const ThreeMaxLight: Story = {
  args: {
    max: 3,
    value: 2,
  },
  decorators: [withLightTheme],
};

export const ThreeMaxDark: Story = {
  args: {
    max: 3,
    value: 2,
  },
  decorators: [withDarkTheme],
};

export const TenMaxLight: Story = {
  args: {
    max: 10,
    value: 7,
  },
  decorators: [withLightTheme],
};

export const TenMaxDark: Story = {
  args: {
    max: 10,
    value: 7,
  },
  decorators: [withDarkTheme],
};

export const OneMaxLight: Story = {
  args: {
    max: 1,
    value: 1,
  },
  decorators: [withLightTheme],
};

export const OneMaxDark: Story = {
  args: {
    max: 1,
    value: 1,
  },
  decorators: [withDarkTheme],
};

export const HalfRatingLight: Story = {
  args: {
    value: 2.5,
    allowHalf: true,
  },
  decorators: [withLightTheme],
};

export const HalfRatingDark: Story = {
  args: {
    value: 2.5,
    allowHalf: true,
  },
  decorators: [withDarkTheme],
};

export const ThreeAndHalfLight: Story = {
  args: {
    value: 3.5,
    allowHalf: true,
  },
  decorators: [withLightTheme],
};

export const ThreeAndHalfDark: Story = {
  args: {
    value: 3.5,
    allowHalf: true,
  },
  decorators: [withDarkTheme],
};

export const FourAndHalfLight: Story = {
  args: {
    value: 4.5,
    allowHalf: true,
  },
  decorators: [withLightTheme],
};

export const FourAndHalfDark: Story = {
  args: {
    value: 4.5,
    allowHalf: true,
  },
  decorators: [withDarkTheme],
};

export const CustomIconHeartLight: Story = {
  args: {
    value: 3,
    icon: "❤️",
  },
  decorators: [withLightTheme],
};

export const CustomIconHeartDark: Story = {
  args: {
    value: 3,
    icon: "❤️",
  },
  decorators: [withDarkTheme],
};

export const CustomIconThumbLight: Story = {
  args: {
    value: 4,
    icon: "👍",
  },
  decorators: [withLightTheme],
};

export const CustomIconThumbDark: Story = {
  args: {
    value: 4,
    icon: "👍",
  },
  decorators: [withDarkTheme],
};

export const CustomIconCircleLight: Story = {
  args: {
    value: 3,
    icon: "●",
  },
  decorators: [withLightTheme],
};

export const CustomIconCircleDark: Story = {
  args: {
    value: 3,
    icon: "●",
  },
  decorators: [withDarkTheme],
};

export const WithCallbackLight: Story = {
  args: {
    value: 0,
  },
  decorators: [withLightTheme],
};

export const WithCallbackDark: Story = {
  args: {
    value: 0,
  },
  decorators: [withDarkTheme],
};

export const InteractiveLight: Story = {
  args: {
    onChange: fn(),
  },
  decorators: [withLightTheme],
};

export const InteractiveDark: Story = {
  args: {
    onChange: fn(),
  },
  decorators: [withDarkTheme],
};

export const SmallSizeLight: Story = {
  args: {
    value: 3,
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallSizeDark: Story = {
  args: {
    value: 3,
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const LargeSizeLight: Story = {
  args: {
    value: 3,
    size: "large",
  },
  decorators: [withLightTheme],
};

export const LargeSizeDark: Story = {
  args: {
    value: 3,
    size: "large",
  },
  decorators: [withDarkTheme],
};
