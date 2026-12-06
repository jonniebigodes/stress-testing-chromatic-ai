import { withDarkTheme, withLightTheme } from '@/.rnstorybook/theme-decorators';
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { Skeleton } from "./Skeleton";

const meta = {
  title: "Skeleton",
  component: Skeleton,
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const TextDefaultLight: Story = {
  args: {
    variant: "text",
  },
  decorators: [withLightTheme],
};

export const TextDefaultDark: Story = {
  args: {
    variant: "text",
  },
  decorators: [withDarkTheme],
};

export const TextPulseLight: Story = {
  args: {
    variant: "text",
    animation: "pulse",
  },
  decorators: [withLightTheme],
};

export const TextPulseDark: Story = {
  args: {
    variant: "text",
    animation: "pulse",
  },
  decorators: [withDarkTheme],
};

export const TextWaveLight: Story = {
  args: {
    variant: "text",
    animation: "wave",
  },
  decorators: [withLightTheme],
};

export const TextWaveDark: Story = {
  args: {
    variant: "text",
    animation: "wave",
  },
  decorators: [withDarkTheme],
};

export const TextNoneLight: Story = {
  args: {
    variant: "text",
    animation: "none",
  },
  decorators: [withLightTheme],
};

export const TextNoneDark: Story = {
  args: {
    variant: "text",
    animation: "none",
  },
  decorators: [withDarkTheme],
};

export const CircularDefaultLight: Story = {
  args: {
    variant: "circular",
  },
  decorators: [withLightTheme],
};

export const CircularDefaultDark: Story = {
  args: {
    variant: "circular",
  },
  decorators: [withDarkTheme],
};

export const CircularPulseLight: Story = {
  args: {
    variant: "circular",
    animation: "pulse",
  },
  decorators: [withLightTheme],
};

export const CircularPulseDark: Story = {
  args: {
    variant: "circular",
    animation: "pulse",
  },
  decorators: [withDarkTheme],
};

export const CircularWaveLight: Story = {
  args: {
    variant: "circular",
    animation: "wave",
  },
  decorators: [withLightTheme],
};

export const CircularWaveDark: Story = {
  args: {
    variant: "circular",
    animation: "wave",
  },
  decorators: [withDarkTheme],
};

export const RectangularDefaultLight: Story = {
  args: {
    variant: "rectangular",
  },
  decorators: [withLightTheme],
};

export const RectangularDefaultDark: Story = {
  args: {
    variant: "rectangular",
  },
  decorators: [withDarkTheme],
};

export const RectangularPulseLight: Story = {
  args: {
    variant: "rectangular",
    animation: "pulse",
  },
  decorators: [withLightTheme],
};

export const RectangularPulseDark: Story = {
  args: {
    variant: "rectangular",
    animation: "pulse",
  },
  decorators: [withDarkTheme],
};

export const RectangularWaveLight: Story = {
  args: {
    variant: "rectangular",
    animation: "wave",
  },
  decorators: [withLightTheme],
};

export const RectangularWaveDark: Story = {
  args: {
    variant: "rectangular",
    animation: "wave",
  },
  decorators: [withDarkTheme],
};

export const TextShortLight: Story = {
  args: {
    variant: "text",
    width: 100,
  },
  decorators: [withLightTheme],
};

export const TextShortDark: Story = {
  args: {
    variant: "text",
    width: 100,
  },
  decorators: [withDarkTheme],
};

export const TextMediumLight: Story = {
  args: {
    variant: "text",
    width: 200,
  },
  decorators: [withLightTheme],
};

export const TextMediumDark: Story = {
  args: {
    variant: "text",
    width: 200,
  },
  decorators: [withDarkTheme],
};

export const TextLongLight: Story = {
  args: {
    variant: "text",
    width: "100%",
  },
  decorators: [withLightTheme],
};

export const TextLongDark: Story = {
  args: {
    variant: "text",
    width: "100%",
  },
  decorators: [withDarkTheme],
};

export const CircularSmallLight: Story = {
  args: {
    variant: "circular",
    width: 24,
    height: 24,
  },
  decorators: [withLightTheme],
};

export const CircularSmallDark: Story = {
  args: {
    variant: "circular",
    width: 24,
    height: 24,
  },
  decorators: [withDarkTheme],
};

export const CircularMediumLight: Story = {
  args: {
    variant: "circular",
    width: 48,
    height: 48,
  },
  decorators: [withLightTheme],
};

export const CircularMediumDark: Story = {
  args: {
    variant: "circular",
    width: 48,
    height: 48,
  },
  decorators: [withDarkTheme],
};

export const CircularLargeLight: Story = {
  args: {
    variant: "circular",
    width: 80,
    height: 80,
  },
  decorators: [withLightTheme],
};

export const CircularLargeDark: Story = {
  args: {
    variant: "circular",
    width: 80,
    height: 80,
  },
  decorators: [withDarkTheme],
};

export const RectangularSmallLight: Story = {
  args: {
    variant: "rectangular",
    width: 100,
    height: 60,
  },
  decorators: [withLightTheme],
};

export const RectangularSmallDark: Story = {
  args: {
    variant: "rectangular",
    width: 100,
    height: 60,
  },
  decorators: [withDarkTheme],
};

export const RectangularMediumLight: Story = {
  args: {
    variant: "rectangular",
    width: 200,
    height: 120,
  },
  decorators: [withLightTheme],
};

export const RectangularMediumDark: Story = {
  args: {
    variant: "rectangular",
    width: 200,
    height: 120,
  },
  decorators: [withDarkTheme],
};

export const RectangularLargeLight: Story = {
  args: {
    variant: "rectangular",
    width: "100%",
    height: 200,
  },
  decorators: [withLightTheme],
};

export const RectangularLargeDark: Story = {
  args: {
    variant: "rectangular",
    width: "100%",
    height: 200,
  },
  decorators: [withDarkTheme],
};

export const ProfileCardSkeletonLight: Story = {
  render: () => (
    <View style={{ padding: 44, flex: 1 }}>
      <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
        <Skeleton variant="circular" width={50} height={50} />
        <View style={{ flex: 1, gap: 8 }}>
          <Skeleton variant="text" width="80%" />
          <Skeleton variant="text" width="60%" />
        </View>
      </View>
    </View>
  ),
  decorators: [withLightTheme],
};

export const ProfileCardSkeletonDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ padding: 44, flex: 1 }}>
      <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
        <Skeleton variant="circular" width={50} height={50} />
        <View style={{ flex: 1, gap: 8 }}>
          <Skeleton variant="text" width="80%" />
          <Skeleton variant="text" width="60%" />
        </View>
      </View>
    </View>
  ),
};

export const ListItemSkeletonLight: Story = {
  args: {
    variant: "rectangular",
    width: "100%",
    height: 80,
  },
  render: (args) => (
    <View style={{ padding: 44, flex: 1, gap: 16 }}>
      <Skeleton {...args} />
      <Skeleton {...args} />
      <Skeleton {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const ListItemSkeletonDark: Story = {
  args: {
    variant: "rectangular",
    width: "100%",
    height: 80,
  },
  decorators: [withDarkTheme],
};

export const ArticleSkeletonLight: Story = {
  args: {
    variant: "text",
    width: "100%",
  },
  render: (args) => (
    <View style={{ padding: 44, flex: 1, gap: 12 }}>
      <Skeleton {...args} width="90%" height={24} />
      <Skeleton {...args} width="70%" height={24} />
      <Skeleton {...args} variant="rectangular" height={200} />
      <Skeleton {...args} />
      <Skeleton {...args} />
      <Skeleton {...args} width="80%" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const ArticleSkeletonDark: Story = {
  args: {
    variant: "text",
    width: "100%",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ padding: 44, flex: 1, gap: 12 }}>
      <Skeleton {...args} width="90%" height={24} />
      <Skeleton {...args} width="70%" height={24} />
      <Skeleton {...args} variant="rectangular" height={200} />
      <Skeleton {...args} />
      <Skeleton {...args} />
      <Skeleton {...args} width="80%" />
    </View>
  ),
};

export const TextThinLight: Story = {
  args: {
    variant: "text",
    height: 12,
  },
  decorators: [withLightTheme],
};

export const TextThinDark: Story = {
  args: {
    variant: "text",
    height: 12,
  },
  decorators: [withDarkTheme],
};

export const TextThickLight: Story = {
  args: {
    variant: "text",
    height: 24,
  },
  decorators: [withLightTheme],
};

export const TextThickDark: Story = {
  args: {
    variant: "text",
    height: 24,
  },
  decorators: [withDarkTheme],
};

export const RectangularWideLight: Story = {
  args: {
    variant: "rectangular",
    width: "100%",
    height: 40,
  },
  decorators: [withLightTheme],
};

export const RectangularWideDark: Story = {
  args: {
    variant: "rectangular",
    width: "100%",
    height: 40,
  },
  decorators: [withDarkTheme],
};

export const RectangularTallLight: Story = {
  args: {
    variant: "rectangular",
    width: 100,
    height: 300,
  },
  decorators: [withLightTheme],
};

export const RectangularTallDark: Story = {
  args: {
    variant: "rectangular",
    width: 100,
    height: 300,
  },
  decorators: [withDarkTheme],
};

export const MultipleTextLinesLight: Story = {
  args: {
    variant: "text",
  },
  render: (args) => (
    <View style={{ padding: 44, flex: 1, gap: 8 }}>
      <Skeleton {...args} width="100%" />
      <Skeleton {...args} width="95%" />
      <Skeleton {...args} width="90%" />
      <Skeleton {...args} width="75%" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const MultipleTextLinesDark: Story = {
  args: {
    variant: "text",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ padding: 44, flex: 1, gap: 8 }}>
      <Skeleton {...args} width="100%" />
      <Skeleton {...args} width="95%" />
      <Skeleton {...args} width="90%" />
      <Skeleton {...args} width="75%" />
    </View>
  ),
};

export const TextNoPulseLight: Story = {
  args: {
    variant: "text",
    animation: "none",
    width: "80%",
  },
  decorators: [withLightTheme],
};

export const TextNoPulseDark: Story = {
  args: {
    variant: "text",
    animation: "none",
    width: "80%",
  },
  decorators: [withDarkTheme],
};

export const CircularNoPulseLight: Story = {
  args: {
    variant: "circular",
    animation: "none",
    width: 60,
    height: 60,
  },
  decorators: [withLightTheme],
};

export const CircularNoPulseDark: Story = {
  args: {
    variant: "circular",
    animation: "none",
    width: 60,
    height: 60,
  },
  decorators: [withDarkTheme],
};

export const RectangularNoPulseLight: Story = {
  args: {
    variant: "rectangular",
    animation: "none",
    width: 200,
    height: 100,
  },
  decorators: [withLightTheme],
};

export const RectangularNoPulseDark: Story = {
  args: {
    variant: "rectangular",
    animation: "none",
    width: 200,
    height: 100,
  },
  decorators: [withDarkTheme],
};
