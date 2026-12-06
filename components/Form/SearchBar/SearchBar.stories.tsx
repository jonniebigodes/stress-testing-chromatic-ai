import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { useState } from "react";
import { SearchBar } from "./SearchBar";

const meta = {
  title: "Form/SearchBar",
  component: SearchBar,
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

const ControlledSearchBar = () => {
  const [query, setQuery] = useState("");

  return (
    <SearchBar
      value={query}
      onChange={setQuery}
      placeholder="Type to search…"
      showCancel
      onCancel={() => setQuery("")}
    />
  );
};

const ControlledRoundedSearchBar = () => {
  const [query, setQuery] = useState("TypeScript");
  return (
    <SearchBar
      variant="rounded"
      value={query}
      onChange={setQuery}
      showCancel
      onCancel={() => setQuery("")}
    />
  );
};

const ControlledLoadingSearchBar = () => {
  const [query, setQuery] = useState("React");

  return (
    <SearchBar
      value={query}
      onChange={setQuery}
      loading
      placeholder="Search…"
    />
  );
};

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

export const RoundedVariantLight: Story = {
  args: { variant: "rounded" },
  decorators: [withLightTheme],
};

export const RoundedVariantDark: Story = {
  args: {
    variant: "rounded",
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

export const EmptyStateLight: Story = {
  decorators: [withLightTheme],
};

export const EmptyStateDark: Story = {
  decorators: [withDarkTheme],
};

export const WithValueLight: Story = {
  args: { value: "React Native" },
  decorators: [withLightTheme],
};

export const WithValueDark: Story = {
  args: {
    value: "React Native",
  },
  decorators: [withDarkTheme],
};

export const LoadingLight: Story = {
  args: { loading: true, value: "searching…" },
  decorators: [withLightTheme],
};

export const LoadingDark: Story = {
  args: {
    loading: true,
    value: "searching…",
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: { disabled: true },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledWithValueLight: Story = {
  args: { disabled: true, value: "Disabled search" },
  decorators: [withLightTheme],
};

export const DisabledWithValueDark: Story = {
  args: {
    disabled: true,
    value: "Disabled search",
  },
  decorators: [withDarkTheme],
};

export const WithCancelLight: Story = {
  args: { showCancel: true },
  decorators: [withLightTheme],
};

export const WithCancelDark: Story = {
  args: {
    showCancel: true,
  },
  decorators: [withDarkTheme],
};

export const WithCancelAndValueLight: Story = {
  args: { showCancel: true, value: "React Native" },
  decorators: [withLightTheme],
};

export const WithCancelAndValueDark: Story = {
  args: {
    showCancel: true,
    value: "React Native",
  },
  decorators: [withDarkTheme],
};

export const RoundedWithCancelLight: Story = {
  args: { variant: "rounded", showCancel: true },
  decorators: [withLightTheme],
};

export const RoundedWithCancelDark: Story = {
  args: {
    variant: "rounded",
    showCancel: true,
  },
  decorators: [withDarkTheme],
};

export const MinimalWithCancelLight: Story = {
  args: { variant: "minimal", showCancel: true },
  decorators: [withLightTheme],
};

export const MinimalWithCancelDark: Story = {
  args: {
    variant: "minimal",
    showCancel: true,
  },
  decorators: [withDarkTheme],
};

export const CustomPlaceholderLight: Story = {
  args: { placeholder: "Search products…" },
  decorators: [withLightTheme],
};

export const CustomPlaceholderDark: Story = {
  args: {
    placeholder: "Search products…",
  },
  decorators: [withDarkTheme],
};

export const LongPlaceholderLight: Story = {
  args: { placeholder: "Search by name, category, or description…" },
  decorators: [withLightTheme],
};

export const LongPlaceholderDark: Story = {
  args: {
    placeholder: "Search by name, category, or description…",
  },
  decorators: [withDarkTheme],
};

export const ControlledLight: Story = {
  render: () => <ControlledSearchBar />,
  decorators: [withLightTheme],
};

export const ControlledDark: Story = {
  decorators: [withDarkTheme],
  render: () => <ControlledSearchBar />,
};

export const ControlledRoundedLight: Story = {
  decorators: [withLightTheme],
  render: () => <ControlledRoundedSearchBar />,
};

export const ControlledRoundedDark: Story = {
  decorators: [withDarkTheme],
  render: () => <ControlledRoundedSearchBar />,
};

export const ControlledWithLoadingLight: Story = {
  decorators: [withLightTheme],
  render: () => <ControlledLoadingSearchBar />,
};

export const ControlledWithLoadingDark: Story = {
  decorators: [withDarkTheme],
  render: () => <ControlledLoadingSearchBar />,
};

export const RoundedSmallLight: Story = {
  args: { variant: "rounded", size: "small" },
  decorators: [withLightTheme],
};

export const RoundedSmallDark: Story = {
  args: {
    variant: "rounded",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const RoundedLargeLight: Story = {
  args: { variant: "rounded", size: "large" },
  decorators: [withLightTheme],
};

export const RoundedLargeDark: Story = {
  args: {
    variant: "rounded",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const MinimalLargeWithValueLight: Story = {
  args: { variant: "minimal", size: "large", value: "React Native" },
  decorators: [withLightTheme],
};

export const MinimalLargeWithValueDark: Story = {
  args: {
    variant: "minimal",
    size: "large",
    value: "React Native",
  },
  decorators: [withDarkTheme],
};

export const DefaultSmallWithCancelLight: Story = {
  args: { size: "small", showCancel: true },
  decorators: [withLightTheme],
};

export const DefaultSmallWithCancelDark: Story = {
  args: {
    size: "small",
    showCancel: true,
  },
  decorators: [withDarkTheme],
};

export const DefaultLargeLoadingLight: Story = {
  args: { size: "large", loading: true, value: "loading…" },
  decorators: [withLightTheme],
};

export const DefaultLargeLoadingDark: Story = {
  args: {
    size: "large",
    loading: true,
    value: "loading…",
  },
  decorators: [withDarkTheme],
};

export const MinimalSmallWithCancelLight: Story = {
  args: { variant: "minimal", size: "small", showCancel: true },
  decorators: [withLightTheme],
};

export const MinimalSmallWithCancelDark: Story = {
  args: {
    variant: "minimal",
    size: "small",
    showCancel: true,
  },
  decorators: [withDarkTheme],
};

export const MinimalLargeWithCancelLight: Story = {
  args: {
    variant: "minimal",
    size: "large",
    showCancel: true,
  },
  decorators: [withLightTheme],
};

export const MinimalLargeWithCancelDark: Story = {
  args: {
    variant: "minimal",
    size: "large",
    showCancel: true,
  },
  decorators: [withDarkTheme],
};
