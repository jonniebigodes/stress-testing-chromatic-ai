import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { useState } from "react";
import { ChipInput } from "./ChipInput";

const meta = {
  title: "Form/ChipInput",
  component: ChipInput,
} satisfies Meta<typeof ChipInput>;

export default meta;
type Story = StoryObj<typeof meta>;

const ControlledChipInput = () => {
  const [chips, setChips] = useState<string[]>(["React", "Native"]);

  return (
    <ChipInput
      label="Controlled (edit me)"
      value={chips}
      onChange={setChips}
      placeholder="Add technology…"
    />
  );
};

const ControlledChipInputWithMax = () => {
  const [chips, setChips] = useState<string[]>(["React"]);

  return (
    <ChipInput
      label="Max 4 chips"
      value={chips}
      onChange={setChips}
      maxChips={4}
      placeholder="Add up to 4…"
    />
  );
};

// Theme variants
export const EmptyLight: Story = {
  decorators: [withLightTheme],
};

export const EmptyDark: Story = {
  decorators: [withDarkTheme],
};

export const WithPlaceholderLight: Story = {
  args: { placeholder: "Type and press Enter…" },
  decorators: [withLightTheme],
};

export const WithPlaceholderDark: Story = {
  args: {
    placeholder: "Type and press Enter…",
  },
  decorators: [withDarkTheme],
};

export const WithLabelLight: Story = {
  args: { label: "Tags" },
  decorators: [withLightTheme],
};

export const WithLabelDark: Story = {
  args: {
    label: "Tags",
  },
  decorators: [withDarkTheme],
};

export const WithLabelAndPlaceholderLight: Story = {
  args: { label: "Skills", placeholder: "Add a skill…" },
  decorators: [withLightTheme],
};

export const WithLabelAndPlaceholderDark: Story = {
  args: {
    label: "Skills",
    placeholder: "Add a skill…",
  },
  decorators: [withDarkTheme],
};

export const DefaultVariantLight: Story = {
  args: { variant: "default", label: "Default" },
  decorators: [withLightTheme],
};

export const DefaultVariantDark: Story = {
  args: {
    variant: "default",
    label: "Default",
  },
  decorators: [withDarkTheme],
};

export const OutlinedVariantLight: Story = {
  args: { variant: "outlined", label: "Outlined" },
  decorators: [withLightTheme],
};

export const OutlinedVariantDark: Story = {
  args: {
    variant: "outlined",
    label: "Outlined",
  },
  decorators: [withDarkTheme],
};

export const SmallSizeLight: Story = {
  args: { size: "small", label: "Small" },
  decorators: [withLightTheme],
};

export const SmallSizeDark: Story = {
  args: {
    size: "small",
    label: "Small",
  },
  decorators: [withDarkTheme],
};

export const MediumSizeLight: Story = {
  args: { size: "medium", label: "Medium" },
  decorators: [withLightTheme],
};

export const MediumSizeDark: Story = {
  args: {
    size: "medium",
    label: "Medium",
  },
  decorators: [withDarkTheme],
};

export const LargeSizeLight: Story = {
  args: { size: "large", label: "Large" },
  decorators: [withLightTheme],
};

export const LargeSizeDark: Story = {
  args: {
    size: "large",
    label: "Large",
  },
  decorators: [withDarkTheme],
};

export const OneChipLight: Story = {
  args: { value: ["React Native"] },
  decorators: [withLightTheme],
};

export const OneChipDark: Story = {
  args: {
    value: ["React Native"],
  },
  decorators: [withDarkTheme],
};

export const ThreeChipsLight: Story = {
  args: { value: ["React", "TypeScript", "Expo"] },
  decorators: [withLightTheme],
};

export const ThreeChipsDark: Story = {
  args: {
    value: ["React", "TypeScript", "Expo"],
  },
  decorators: [withDarkTheme],
};

export const ManyChipsLight: Story = {
  args: {
    value: ["React", "TypeScript", "Expo", "Storybook", "Chromatic", "Testing"],
  },
  decorators: [withLightTheme],
};

export const ManyChipsDark: Story = {
  args: {
    value: ["React", "TypeScript", "Expo", "Storybook", "Chromatic", "Testing"],
  },
  decorators: [withDarkTheme],
};

export const LongChipLabelsLight: Story = {
  args: {
    value: ["React Native Development", "TypeScript Strict Mode", "Expo SDK"],
  },
  decorators: [withLightTheme],
};

export const LongChipLabelsDark: Story = {
  args: {
    value: ["React Native Development", "TypeScript Strict Mode", "Expo SDK"],
  },
  decorators: [withDarkTheme],
};

export const MaxThreeChipsLight: Story = {
  args: { value: ["React", "Native"], maxChips: 3, label: "Max 3 tags" },
  decorators: [withLightTheme],
};

export const MaxThreeChipsDark: Story = {
  args: {
    value: ["React", "Native"],
    maxChips: 3,
    label: "Max 3 tags",
  },
  decorators: [withDarkTheme],
};

export const MaxReachedLight: Story = {
  args: {
    value: ["React", "Native", "JS"],
    maxChips: 3,
    label: "Max reached (3/3)",
  },
  decorators: [withLightTheme],
};

export const MaxReachedDark: Story = {
  args: {
    value: ["React", "Native", "JS"],
    maxChips: 3,
    label: "Max reached (3/3)",
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: {
    value: ["React", "Native"],
    disabled: true,
    label: "Disabled",
  },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    value: ["React", "Native"],
    disabled: true,
    label: "Disabled",
  },
  decorators: [withDarkTheme],
};

export const DisabledEmptyLight: Story = {
  args: { disabled: true, label: "Disabled (empty)" },
  decorators: [withLightTheme],
};

export const DisabledEmptyDark: Story = {
  args: {
    disabled: true,
    label: "Disabled (empty)",
  },
  decorators: [withDarkTheme],
};

export const WithErrorLight: Story = {
  args: {
    value: ["bad-tag"],
    error: true,
    label: "With error",
  },
  decorators: [withLightTheme],
};

export const WithErrorDark: Story = {
  args: {
    value: ["bad-tag"],
    error: true,
    label: "With error",
  },
  decorators: [withDarkTheme],
};

export const WithErrorEmptyLight: Story = {
  args: { error: true, label: "Error state (empty)" },
  decorators: [withLightTheme],
};

export const WithErrorEmptyDark: Story = {
  args: {
    error: true,
    label: "Error state (empty)",
  },
  decorators: [withDarkTheme],
};

export const ControlledLight: Story = {
  render: () => <ControlledChipInput />,
  decorators: [withLightTheme],
};

export const ControlledDark: Story = {
  decorators: [withDarkTheme],
};

export const ControlledWithMaxLight: Story = {
  render: () => <ControlledChipInputWithMax />,
  decorators: [withLightTheme],
};

export const ControlledWithMaxDark: Story = {
  decorators: [withDarkTheme],
  render: () => <ControlledChipInputWithMax />,
};

export const OutlinedWithChipsLight: Story = {
  args: {
    variant: "outlined",
    value: ["React", "TypeScript"],
    label: "Outlined with chips",
  },
  decorators: [withLightTheme],
};

export const OutlinedWithChipsDark: Story = {
  args: {
    variant: "outlined",
    value: ["React", "TypeScript"],
    label: "Outlined with chips",
  },
  decorators: [withDarkTheme],
};

export const SmallWithChipsLight: Story = {
  args: {
    size: "small",
    value: ["tag1", "tag2", "tag3"],
    label: "Small chips",
  },
  decorators: [withLightTheme],
};

export const SmallWithChipsDark: Story = {
  args: {
    size: "small",
    value: ["tag1", "tag2", "tag3"],
    label: "Small chips",
  },
  decorators: [withDarkTheme],
};

export const LargeWithChipsLight: Story = {
  args: {
    size: "large",
    value: ["Big Tag", "Another"],
    label: "Large chips",
  },
  decorators: [withLightTheme],
};

export const LargeWithChipsDark: Story = {
  args: {
    size: "large",
    value: ["Big Tag", "Another"],
    label: "Large chips",
  },
  decorators: [withDarkTheme],
};

export const EmailRecipientsLight: Story = {
  args: {
    label: "Recipients",
    placeholder: "Add email…",
    value: ["alice@example.com", "bob@example.com"],
  },
  decorators: [withLightTheme],
};

export const EmailRecipientsDark: Story = {
  args: {
    label: "Recipients",
    placeholder: "Add email…",
    value: ["alice@example.com", "bob@example.com"],
  },
  decorators: [withDarkTheme],
};

export const CategoryFilterLight: Story = {
  args: {
    label: "Filter by category",
    placeholder: "Add category…",
    value: ["Electronics", "Books"],
    maxChips: 5,
  },
  decorators: [withLightTheme],
};

export const CategoryFilterDark: Story = {
  args: {
    label: "Filter by category",
    placeholder: "Add category…",
    value: ["Electronics", "Books"],
    maxChips: 5,
  },
  decorators: [withDarkTheme],
};

export const EmptyWithMaxLabelLight: Story = {
  args: {
    label: "Interests (max 5)",
    placeholder: "Add interest…",
    maxChips: 5,
  },
  decorators: [withLightTheme],
};

export const EmptyWithMaxLabelDark: Story = {
  args: {
    label: "Interests (max 5)",
    placeholder: "Add interest…",
    maxChips: 5,
  },
  decorators: [withDarkTheme],
};

export const OutlinedErrorLight: Story = {
  args: {
    variant: "outlined",
    error: true,
    label: "Tags",
    placeholder: "Add tag…",
  },
  decorators: [withLightTheme],
};

export const OutlinedErrorDark: Story = {
  args: {
    variant: "outlined",
    error: true,
    label: "Tags",
    placeholder: "Add tag…",
  },
  decorators: [withDarkTheme],
};
