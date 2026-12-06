import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Card } from "./Card";

const meta = {
  title: "Card",
  component: Card,
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  args: {
    title: "Card Title",
    content: "This is the card content",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  args: {
    title: "Card Title",
    content: "This is the card content",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const HorizontalLight: Story = {
  args: {
    title: "Card Title",
    content: "This is the card content",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const HorizontalDark: Story = {
  args: {
    title: "Card Title",
    content: "This is the card content",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ElevatedLight: Story = {
  args: {
    title: "Elevated Card",
    content: "This card has elevation",
    variant: "elevated",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const ElevatedDark: Story = {
  args: {
    title: "Elevated Card",
    content: "This card has elevation",
    variant: "elevated",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ElevatedHorizontalLight: Story = {
  args: {
    title: "Elevated Card",
    content: "This card has elevation",
    variant: "elevated",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ElevatedHorizontalDark: Story = {
  args: {
    title: "Elevated Card",
    content: "This card has elevation",
    variant: "elevated",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const OutlinedLight: Story = {
  args: {
    title: "Outlined Card",
    content: "This card has an outline",
    variant: "outlined",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const OutlinedDark: Story = {
  args: {
    title: "Outlined Card",
    content: "This card has an outline",
    variant: "outlined",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const OutlinedHorizontalLight: Story = {
  args: {
    title: "Outlined Card",
    content: "This card has an outline",
    variant: "outlined",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const OutlinedHorizontalDark: Story = {
  args: {
    title: "Outlined Card",
    content: "This card has an outline",
    variant: "outlined",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const TitleOnlyLight: Story = {
  args: {
    title: "Title Only Card",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const TitleOnlyDark: Story = {
  args: {
    title: "Title Only Card",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const TitleOnlyHorizontalLight: Story = {
  args: {
    title: "Title Only Card",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const TitleOnlyHorizontalDark: Story = {
  args: {
    title: "Title Only Card",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ContentOnlyLight: Story = {
  args: {
    content: "Content Only Card",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const ContentOnlyDark: Story = {
  args: {
    content: "Content Only Card",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ContentOnlyHorizontalLight: Story = {
  args: {
    content: "Content Only Card",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ContentOnlyHorizontalDark: Story = {
  args: {
    content: "Content Only Card",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LongTitleLight: Story = {
  args: {
    title: "This is a very long card title that should wrap",
    content: "Card content",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LongTitleDark: Story = {
  args: {
    title: "This is a very long card title that should wrap",
    content: "Card content",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LongTitleHorizontalLight: Story = {
  args: {
    title: "This is a very long card title that should wrap",
    content: "Card content",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LongTitleHorizontalDark: Story = {
  args: {
    title: "This is a very long card title that should wrap",
    content: "Card content",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LongContentLight: Story = {
  args: {
    title: "Card Title",
    content:
      "This is a very long card content that should wrap to multiple lines. It contains a lot of text to demonstrate how the card handles longer content.",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LongContentDark: Story = {
  args: {
    title: "Card Title",
    content:
      "This is a very long card content that should wrap to multiple lines. It contains a lot of text to demonstrate how the card handles longer content.",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LongContentHorizontalLight: Story = {
  args: {
    title: "Card Title",
    content:
      "This is a very long card content that should wrap to multiple lines.",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LongContentHorizontalDark: Story = {
  args: {
    title: "Card Title",
    content:
      "This is a very long card content that should wrap to multiple lines.",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const DefaultVariantVerticalLight: Story = {
  args: {
    title: "Default Variant",
    content: "Default background",
    variant: "default",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const DefaultVariantVerticalDark: Story = {
  args: {
    title: "Default Variant",
    content: "Default background",
    variant: "default",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const DefaultVariantHorizontalLight: Story = {
  args: {
    title: "Default Variant",
    content: "Default background",
    variant: "default",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const DefaultVariantHorizontalDark: Story = {
  args: {
    title: "Default Variant",
    content: "Default background",
    variant: "default",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const MinimalVerticalLight: Story = {
  args: {
    title: "Minimal",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const MinimalVerticalDark: Story = {
  args: {
    title: "Minimal",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const MinimalHorizontalLight: Story = {
  args: {
    title: "Minimal",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const MinimalHorizontalDark: Story = {
  args: {
    title: "Minimal",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ElevatedLongContentLight: Story = {
  args: {
    title: "Elevated with Long Content",
    content:
      "This is an elevated card with a lot of content to demonstrate the shadow effect.",
    variant: "elevated",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const ElevatedLongContentDark: Story = {
  args: {
    title: "Elevated with Long Content",
    content:
      "This is an elevated card with a lot of content to demonstrate the shadow effect.",
    variant: "elevated",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ElevatedLongContentHorizontalLight: Story = {
  args: {
    title: "Elevated with Long Content",
    content: "This is an elevated card with a lot of content.",
    variant: "elevated",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ElevatedLongContentHorizontalDark: Story = {
  args: {
    title: "Elevated with Long Content",
    content: "This is an elevated card with a lot of content.",
    variant: "elevated",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const OutlinedMinimalLight: Story = {
  args: {
    title: "Outlined Minimal",
    variant: "outlined",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const OutlinedMinimalDark: Story = {
  args: {
    title: "Outlined Minimal",
    variant: "outlined",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const OutlinedMinimalHorizontalLight: Story = {
  args: {
    title: "Outlined Minimal",
    variant: "outlined",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const OutlinedMinimalHorizontalDark: Story = {
  args: {
    title: "Outlined Minimal",
    variant: "outlined",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const EmptyVerticalLight: Story = {
  args: {
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const EmptyVerticalDark: Story = {
  args: {
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const EmptyHorizontalLight: Story = {
  args: {
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const EmptyHorizontalDark: Story = {
  args: {
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ElevatedEmptyLight: Story = {
  args: {
    variant: "elevated",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const ElevatedEmptyDark: Story = {
  args: {
    variant: "elevated",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ElevatedEmptyHorizontalLight: Story = {
  args: {
    variant: "elevated",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ElevatedEmptyHorizontalDark: Story = {
  args: {
    variant: "elevated",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const OutlinedEmptyLight: Story = {
  args: {
    variant: "outlined",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const OutlinedEmptyDark: Story = {
  args: {
    variant: "outlined",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const DefaultEmptyHorizontalLight: Story = {
  args: {
    variant: "default",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const DefaultEmptyHorizontalDark: Story = {
  args: {
    variant: "default",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};
