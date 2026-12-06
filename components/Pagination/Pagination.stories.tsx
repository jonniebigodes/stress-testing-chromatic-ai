import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { fn } from "storybook/test";
import { Pagination } from "./Pagination";

const meta = {
  title: "Pagination",
  component: Pagination,
  args: {
    totalPages: 10,
    currentPage: 5,
    onChange: fn(),
  },
} satisfies Meta<typeof Pagination>;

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

export const MinimalVariantLight: Story = {
  args: { variant: "minimal" },
  decorators: [withLightTheme],
};

export const MinimalVariantDark: Story = {
  args: {
    variant: "minimal",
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

export const FivePagesLight: Story = {
  args: { totalPages: 5, currentPage: 3 },
  decorators: [withLightTheme],
};

export const FivePagesDark: Story = {
  args: {
    totalPages: 5,
    currentPage: 3,
  },
  decorators: [withDarkTheme],
};

export const TenPagesLight: Story = {
  args: { totalPages: 10, currentPage: 5 },
  decorators: [withLightTheme],
};

export const TenPagesDark: Story = {
  args: {
    totalPages: 10,
    currentPage: 5,
  },
  decorators: [withDarkTheme],
};

export const TwentyPagesLight: Story = {
  args: { totalPages: 20, currentPage: 10 },
  decorators: [withLightTheme],
};

export const TwentyPagesDark: Story = {
  args: {
    totalPages: 20,
    currentPage: 10,
  },
  decorators: [withDarkTheme],
};

export const HundredPagesLight: Story = {
  args: { totalPages: 100, currentPage: 50 },
  decorators: [withLightTheme],
};

export const HundredPagesDark: Story = {
  args: {
    totalPages: 100,
    currentPage: 50,
  },
  decorators: [withDarkTheme],
};

export const FirstPageLight: Story = {
  args: { totalPages: 10, currentPage: 1 },
  decorators: [withLightTheme],
};

export const FirstPageDark: Story = {
  args: {
    totalPages: 10,
    currentPage: 1,
  },
  decorators: [withDarkTheme],
};

export const LastPageLight: Story = {
  args: { totalPages: 10, currentPage: 10 },
  decorators: [withLightTheme],
};

export const LastPageDark: Story = {
  args: {
    totalPages: 10,
    currentPage: 10,
  },
  decorators: [withDarkTheme],
};

export const MiddlePageLight: Story = {
  args: { totalPages: 10, currentPage: 5 },
  decorators: [withLightTheme],
};

export const MiddlePageDark: Story = {
  args: {
    totalPages: 10,
    currentPage: 5,
  },
  decorators: [withDarkTheme],
};

export const NearStartLight: Story = {
  args: { totalPages: 20, currentPage: 2 },
  decorators: [withLightTheme],
};

export const NearStartDark: Story = {
  args: {
    totalPages: 20,
    currentPage: 2,
  },
  decorators: [withDarkTheme],
};

export const NearEndLight: Story = {
  args: { totalPages: 20, currentPage: 19 },
  decorators: [withLightTheme],
};

export const NearEndDark: Story = {
  args: {
    totalPages: 20,
    currentPage: 19,
  },
  decorators: [withDarkTheme],
};

export const MaxVisibleThreeLight: Story = {
  args: { totalPages: 20, currentPage: 10, maxVisible: 3 },
  decorators: [withLightTheme],
};

export const MaxVisibleThreeDark: Story = {
  args: {
    totalPages: 20,
    currentPage: 10,
    maxVisible: 3,
  },
  decorators: [withDarkTheme],
};

export const MaxVisibleFiveLight: Story = {
  args: { totalPages: 20, currentPage: 10, maxVisible: 5 },
  decorators: [withLightTheme],
};

export const MaxVisibleFiveDark: Story = {
  args: {
    totalPages: 20,
    currentPage: 10,
    maxVisible: 5,
  },
  decorators: [withDarkTheme],
};

export const MaxVisibleSevenLight: Story = {
  args: { totalPages: 20, currentPage: 10, maxVisible: 7 },
  decorators: [withLightTheme],
};

export const MaxVisibleSevenDark: Story = {
  args: {
    totalPages: 20,
    currentPage: 10,
    maxVisible: 7,
  },
  decorators: [withDarkTheme],
};

export const WithFirstLastLight: Story = {
  args: { totalPages: 10, currentPage: 5, showFirstLast: true },
  decorators: [withLightTheme],
};

export const WithFirstLastDark: Story = {
  args: {
    totalPages: 10,
    currentPage: 5,
    showFirstLast: true,
  },
  decorators: [withDarkTheme],
};

export const WithoutFirstLastLight: Story = {
  args: { totalPages: 10, currentPage: 5, showFirstLast: false },
  decorators: [withLightTheme],
};

export const WithoutFirstLastDark: Story = {
  args: {
    totalPages: 10,
    currentPage: 5,
    showFirstLast: false,
  },
  decorators: [withDarkTheme],
};

export const EllipsisLeftLight: Story = {
  args: { totalPages: 20, currentPage: 18 },
  decorators: [withLightTheme],
};

export const EllipsisLeftDark: Story = {
  args: {
    totalPages: 20,
    currentPage: 18,
  },
  decorators: [withDarkTheme],
};

export const EllipsisRightLight: Story = {
  args: { totalPages: 20, currentPage: 3 },
  decorators: [withLightTheme],
};

export const EllipsisRightDark: Story = {
  args: {
    totalPages: 20,
    currentPage: 3,
  },
  decorators: [withDarkTheme],
};

export const EllipsisBothLight: Story = {
  args: { totalPages: 20, currentPage: 10 },
  decorators: [withLightTheme],
};

export const EllipsisBothDark: Story = {
  args: {
    totalPages: 20,
    currentPage: 10,
  },
  decorators: [withDarkTheme],
};

export const SinglePageLight: Story = {
  args: { totalPages: 1, currentPage: 1 },
  decorators: [withLightTheme],
};

export const SinglePageDark: Story = {
  args: {
    totalPages: 1,
    currentPage: 1,
  },
  decorators: [withDarkTheme],
};

export const TwoPagesLight: Story = {
  args: { totalPages: 2, currentPage: 1 },
  decorators: [withLightTheme],
};

export const TwoPagesDark: Story = {
  args: {
    totalPages: 2,
    currentPage: 1,
  },
  decorators: [withDarkTheme],
};

export const OutlinedLargeTenPagesLight: Story = {
  args: { totalPages: 10, currentPage: 5, variant: "outlined", size: "large" },
  decorators: [withLightTheme],
};

export const OutlinedLargeTenPagesDark: Story = {
  args: {
    totalPages: 10,
    currentPage: 5,
    variant: "outlined",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const MinimalSmallLight: Story = {
  args: { totalPages: 10, currentPage: 3, variant: "minimal", size: "small" },
  decorators: [withLightTheme],
};

export const MinimalSmallDark: Story = {
  args: {
    totalPages: 10,
    currentPage: 3,
    variant: "minimal",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const DefaultWithFirstLastLight: Story = {
  args: {
    totalPages: 10,
    currentPage: 5,
    showFirstLast: true,
    variant: "default",
  },
  decorators: [withLightTheme],
};

export const DefaultWithFirstLastDark: Story = {
  args: {
    totalPages: 10,
    currentPage: 5,
    showFirstLast: true,
    variant: "default",
  },
  decorators: [withDarkTheme],
};

export const OutlinedWithFirstLastLargeLight: Story = {
  args: {
    totalPages: 20,
    currentPage: 10,
    showFirstLast: true,
    variant: "outlined",
    size: "large",
  },
  decorators: [withLightTheme],
};

export const OutlinedWithFirstLastLargeDark: Story = {
  args: {
    totalPages: 20,
    currentPage: 10,
    showFirstLast: true,
    variant: "outlined",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const MinimalWithFirstLastLight: Story = {
  args: {
    totalPages: 10,
    currentPage: 5,
    variant: "minimal",
    showFirstLast: true,
  },
  decorators: [withLightTheme],
};

export const MinimalWithFirstLastDark: Story = {
  args: {
    totalPages: 10,
    currentPage: 5,
    variant: "minimal",
    showFirstLast: true,
  },
  decorators: [withDarkTheme],
};
