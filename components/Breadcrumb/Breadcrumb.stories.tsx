import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { fn } from "storybook/test";
import { Breadcrumb } from "./Breadcrumb";
import {
  SampleBreadcrumbs,
  SamplelargerBreadcrumbs,
  SamplelDisabledBreadcrumbs,
} from "./SampleBreadcrumbs";

const meta = {
  title: "Breadcrumb",
  component: Breadcrumb,
  args: {
    items: SamplelargerBreadcrumbs,
    onPress: fn(), // Mock function for onPress
  },
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultVariantLight: Story = {
  args: { variant: "default" },
  decorators: [withLightTheme],
};

export const DefaultVariantDark: Story = {
  args: {
    variant: "default",
  },
  decorators: [withDarkTheme],
};

export const OutlinedVariantLight: Story = {
  args: { variant: "outlined" },
  decorators: [withLightTheme],
};

export const OutlinedVariantDark: Story = {
  args: {
    variant: "outlined",
  },
  decorators: [withDarkTheme],
};

export const FilledVariantLight: Story = {
  args: { variant: "filled" },
  decorators: [withLightTheme],
};

export const FilledVariantDark: Story = {
  args: {
    variant: "filled",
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

export const TwoItemsLight: Story = {
  args: { items: SampleBreadcrumbs.slice(0, 2) },
  decorators: [withLightTheme],
};

export const TwoItemsDark: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 2),
  },
  decorators: [withDarkTheme],
};

export const ThreeItemsLight: Story = {
  args: { items: SampleBreadcrumbs.slice(0, 3) },
  decorators: [withLightTheme],
};

export const ThreeItemsDark: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 3),
  },
  decorators: [withDarkTheme],
};

export const FiveItemsLight: Story = {
  args: { items: SampleBreadcrumbs.slice(0, 5) },
  decorators: [withLightTheme],
};

export const FiveItemsDark: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 5),
  },
  decorators: [withDarkTheme],
};

export const SevenItemsLight: Story = {
  args: { items: SampleBreadcrumbs.slice(0, 7) },
  decorators: [withLightTheme],
};

export const SevenItemsDark: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 7),
  },
  decorators: [withDarkTheme],
};

export const SingleItemLight: Story = {
  args: { items: [{ key: "home", label: "Home" }] },
  decorators: [withLightTheme],
};

export const SingleItemDark: Story = {
  args: {
    items: [{ key: "home", label: "Home" }],
  },
  decorators: [withDarkTheme],
};

export const MaxItemsThreeLight: Story = {
  args: { items: SampleBreadcrumbs, maxItems: 3 },
  decorators: [withLightTheme],
};

export const MaxItemsThreeDark: Story = {
  args: {
    items: SampleBreadcrumbs,
    maxItems: 3,
  },
  decorators: [withDarkTheme],
};

export const MaxItemsFourLight: Story = {
  args: { items: SampleBreadcrumbs, maxItems: 4 },
  decorators: [withLightTheme],
};

export const MaxItemsFourDark: Story = {
  args: {
    items: SampleBreadcrumbs,
    maxItems: 4,
  },
  decorators: [withDarkTheme],
};

export const MaxItemsFiveLight: Story = {
  args: { items: SampleBreadcrumbs, maxItems: 5 },
  decorators: [withLightTheme],
};

export const MaxItemsFiveDark: Story = {
  args: {
    items: SampleBreadcrumbs,
    maxItems: 5,
  },
  decorators: [withDarkTheme],
};

export const ChevronSeparatorLight: Story = {
  args: { items: SampleBreadcrumbs.slice(0, 3), separator: "›" },
  decorators: [withLightTheme],
};

export const ChevronSeparatorDark: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 3),
    separator: "›",
  },
  decorators: [withDarkTheme],
};

export const SlashSeparatorLight: Story = {
  args: { items: SampleBreadcrumbs.slice(0, 3), separator: "/" },
  decorators: [withLightTheme],
};

export const SlashSeparatorDark: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 3),
    separator: "/",
  },
  decorators: [withDarkTheme],
};

export const ArrowSeparatorLight: Story = {
  args: { items: SampleBreadcrumbs.slice(0, 3), separator: "→" },
  decorators: [withLightTheme],
};

export const ArrowSeparatorDark: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 3),
    separator: "→",
  },
  decorators: [withDarkTheme],
};

export const DotSeparatorLight: Story = {
  args: { items: SampleBreadcrumbs.slice(0, 3), separator: "·" },
  decorators: [withLightTheme],
};

export const DotSeparatorDark: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 3),
    separator: "·",
  },
  decorators: [withDarkTheme],
};

export const WithPressHandlerLight: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 3),
  },
  decorators: [withLightTheme],
};

export const WithPressHandlerDark: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 3),
  },
  decorators: [withDarkTheme],
};

export const FilledWithPressLight: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 5),
  },
  decorators: [withLightTheme],
};

export const FilledWithPressDark: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 5),
  },
  decorators: [withDarkTheme],
};

export const WithDisabledItemLight: Story = {
  args: {
    items: SamplelDisabledBreadcrumbs,
  },
  decorators: [withLightTheme],
};

export const WithDisabledItemDark: Story = {
  args: {
    items: SamplelDisabledBreadcrumbs,
  },
  decorators: [withDarkTheme],
};

export const AllDisabledLight: Story = {
  args: {
    items: SamplelDisabledBreadcrumbs,
  },
  decorators: [withLightTheme],
};

export const AllDisabledDark: Story = {
  args: {
    items: SamplelDisabledBreadcrumbs,
  },
  decorators: [withDarkTheme],
};

export const LongLabelsLight: Story = {
  args: {
    items: SamplelargerBreadcrumbs,
  },
  decorators: [withLightTheme],
};

export const LongLabelsDark: Story = {
  args: {
    items: SamplelargerBreadcrumbs,
  },
  decorators: [withDarkTheme],
};

export const FilledSmallLight: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 3),
    variant: "filled",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const FilledSmallDark: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 3),
    variant: "filled",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const OutlinedLargeLight: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 3),
    variant: "outlined",
    size: "large",
  },
  decorators: [withLightTheme],
};

export const OutlinedLargeDark: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 3),
    variant: "outlined",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const FilledWithTruncationLight: Story = {
  args: { items: SampleBreadcrumbs, variant: "filled", maxItems: 4 },
  decorators: [withLightTheme],
};

export const FilledWithTruncationDark: Story = {
  args: {
    items: SampleBreadcrumbs,
    variant: "filled",
    maxItems: 4,
  },
  decorators: [withDarkTheme],
};

export const OutlinedFiveItemsLight: Story = {
  args: { items: SampleBreadcrumbs.slice(0, 5), variant: "outlined" },
  decorators: [withLightTheme],
};

export const OutlinedFiveItemsDark: Story = {
  args: {
    items: SampleBreadcrumbs.slice(0, 5),
    variant: "outlined",
  },
  decorators: [withDarkTheme],
};

export const OutlinedSmallLight: Story = {
  args: {
    variant: "outlined",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const OutlinedSmallDark: Story = {
  args: {
    variant: "outlined",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const FilledLargeLight: Story = {
  args: {
    variant: "filled",
    size: "large",
  },
  decorators: [withLightTheme],
};

export const FilledLargeDark: Story = {
  args: {
    variant: "filled",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const OutlinedWithTruncationLight: Story = {
  args: {
    items: SampleBreadcrumbs,
    variant: "outlined",
    maxItems: 4,
  },
  decorators: [withLightTheme],
};

export const OutlinedWithTruncationDark: Story = {
  args: {
    items: SampleBreadcrumbs,
    variant: "outlined",
    maxItems: 4,
  },
  decorators: [withDarkTheme],
};
