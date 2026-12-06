import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { fn } from "storybook/test";
import {
  ColorsSelectData,
  CountriesSelectData,
  LargeSampleSelectData,
  MixedSampleSelectData,
  MonthsSelectData,
  SampleSelectData,
  SizesSelectData,
  SmallSampleSelectData,
} from "./SampleSelectData";
import { Select } from "./Select";

const meta = {
  title: "Form/Select",
  component: Select,
  args: {
    onChange: fn(),
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  args: {
    options: SampleSelectData,
    placeholder: "Select an option",
  },
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  args: {
    options: SampleSelectData,
    placeholder: "Select an option",
  },
  decorators: [withDarkTheme],
};

export const WithValueLight: Story = {
  args: {
    options: SampleSelectData,
    value: "2",
  },
  decorators: [withLightTheme],
};

export const WithValueDark: Story = {
  args: {
    options: SampleSelectData,
    value: "2",
  },
  decorators: [withDarkTheme],
};

export const WithPlaceholderLight: Story = {
  args: {
    options: SmallSampleSelectData,
    placeholder: "Choose one...",
  },
  decorators: [withLightTheme],
};

export const WithPlaceholderDark: Story = {
  args: {
    options: SmallSampleSelectData,
    placeholder: "Choose one...",
  },
  decorators: [withDarkTheme],
};

export const LongPlaceholderLight: Story = {
  args: {
    options: SmallSampleSelectData,
    placeholder: "Please select an option from the list below",
  },
  decorators: [withLightTheme],
};

export const LongPlaceholderDark: Story = {
  args: {
    options: SmallSampleSelectData,
    placeholder: "Please select an option from the list below",
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: {
    options: LargeSampleSelectData,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    options: LargeSampleSelectData,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledWithValueLight: Story = {
  args: {
    options: LargeSampleSelectData,
    value: "1",
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledWithValueDark: Story = {
  args: {
    options: LargeSampleSelectData,
    value: "1",
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const ErrorLight: Story = {
  args: {
    options: SmallSampleSelectData,
    error: true,
  },
  decorators: [withLightTheme],
};

export const ErrorDark: Story = {
  args: {
    options: SmallSampleSelectData,
    error: true,
  },
  decorators: [withDarkTheme],
};

export const ErrorWithValueLight: Story = {
  args: {
    options: SmallSampleSelectData,
    value: "3",
    error: true,
  },
  decorators: [withLightTheme],
};

export const ErrorWithValueDark: Story = {
  args: {
    options: SmallSampleSelectData,
    value: "3",
    error: true,
  },
  decorators: [withDarkTheme],
};

export const WithDisabledOptionLight: Story = {
  args: {
    options: SampleSelectData,
  },
  decorators: [withLightTheme],
};

export const WithDisabledOptionDark: Story = {
  args: {
    options: SampleSelectData,
  },
  decorators: [withDarkTheme],
};

export const MultipleDisabledLight: Story = {
  args: {
    options: SampleSelectData,
  },
  decorators: [withLightTheme],
};

export const MultipleDisabledDark: Story = {
  args: {
    options: SampleSelectData,
  },
  decorators: [withDarkTheme],
};

export const TwoOptionsLight: Story = {
  args: {
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
    ],
  },
  decorators: [withLightTheme],
};

export const TwoOptionsDark: Story = {
  args: {
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
    ],
  },
  decorators: [withDarkTheme],
};

export const ManyOptionsLight: Story = {
  args: {
    options: LargeSampleSelectData,
    placeholder: "Select from 20 options",
  },
  decorators: [withLightTheme],
};

export const ManyOptionsDark: Story = {
  args: {
    options: LargeSampleSelectData,
    placeholder: "Select from 20 options",
  },
  decorators: [withDarkTheme],
};

export const LongLabelsLight: Story = {
  args: {
    options: MixedSampleSelectData,
  },
  decorators: [withLightTheme],
};

export const LongLabelsDark: Story = {
  args: {
    options: MixedSampleSelectData,
  },
  decorators: [withDarkTheme],
};

export const ShortLabelsLight: Story = {
  args: {
    options: [
      { value: "a", label: "A" },
      { value: "b", label: "B" },
      { value: "c", label: "C" },
    ],
  },
  decorators: [withLightTheme],
};

export const ShortLabelsDark: Story = {
  args: {
    options: [
      { value: "a", label: "A" },
      { value: "b", label: "B" },
      { value: "c", label: "C" },
    ],
  },
  decorators: [withDarkTheme],
};

export const CountriesLight: Story = {
  args: {
    options: CountriesSelectData,
    placeholder: "Select a country",
  },
  decorators: [withLightTheme],
};

export const CountriesDark: Story = {
  args: {
    options: CountriesSelectData,
    placeholder: "Select a country",
  },
  decorators: [withDarkTheme],
};

export const ColorsLight: Story = {
  args: {
    options: ColorsSelectData,
    placeholder: "Choose a color",
  },
  decorators: [withLightTheme],
};

export const ColorsDark: Story = {
  args: {
    options: ColorsSelectData,
    placeholder: "Choose a color",
  },
  decorators: [withDarkTheme],
};

export const SizesLight: Story = {
  args: {
    options: SizesSelectData,
    placeholder: "Select size",
  },
  decorators: [withLightTheme],
};

export const SizesDark: Story = {
  args: {
    options: SizesSelectData,
    placeholder: "Select size",
  },
  decorators: [withDarkTheme],
};

export const PriorityLight: Story = {
  args: {
    options: [
      { value: "low", label: "Low Priority" },
      { value: "medium", label: "Medium Priority" },
      { value: "high", label: "High Priority" },
      { value: "urgent", label: "Urgent" },
    ],
    placeholder: "Set priority",
    value: "medium",
  },
  decorators: [withLightTheme],
};

export const PriorityDark: Story = {
  args: {
    options: [
      { value: "low", label: "Low Priority" },
      { value: "medium", label: "Medium Priority" },
      { value: "high", label: "High Priority" },
      { value: "urgent", label: "Urgent" },
    ],
    placeholder: "Set priority",
    value: "medium",
  },
  decorators: [withDarkTheme],
};

export const SingleOptionLight: Story = {
  args: {
    options: [{ value: "only", label: "Only Option" }],
  },
  decorators: [withLightTheme],
};

export const SingleOptionDark: Story = {
  args: {
    options: [{ value: "only", label: "Only Option" }],
  },
  decorators: [withDarkTheme],
};

export const AllDisabledLight: Story = {
  args: {
    options: SampleSelectData,
  },
  decorators: [withLightTheme],
};

export const AllDisabledDark: Story = {
  args: {
    options: SampleSelectData,
  },
  decorators: [withDarkTheme],
};

export const FormExampleLight: Story = {
  args: { options: [] },
  render: (args) => (
    <View style={{ gap: 16 }}>
      <Select
        options={[
          { value: "mr", label: "Mr." },
          { value: "ms", label: "Ms." },
          { value: "mrs", label: "Mrs." },
          { value: "dr", label: "Dr." },
        ]}
        placeholder="Title"
      />
      <Select options={args.options} placeholder="Country" />
      <Select
        options={[
          { value: "male", label: "Male" },
          { value: "female", label: "Female" },
          { value: "other", label: "Other" },
          { value: "prefer-not", label: "Prefer not to say" },
        ]}
        placeholder="Gender"
      />
    </View>
  ),
  decorators: [withLightTheme],
};

export const FormExampleDark: Story = {
  args: {
    options: [],
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ gap: 16 }}>
      <Select
        options={[
          { value: "mr", label: "Mr." },
          { value: "ms", label: "Ms." },
          { value: "mrs", label: "Mrs." },
          { value: "dr", label: "Dr." },
        ]}
        placeholder="Title"
      />
      <Select options={args.options} placeholder="Country" />
      <Select
        options={[
          { value: "male", label: "Male" },
          { value: "female", label: "Female" },
          { value: "other", label: "Other" },
          { value: "prefer-not", label: "Prefer not to say" },
        ]}
        placeholder="Gender"
      />
    </View>
  ),
};

export const WithCallbackLight: Story = {
  args: {
    options: SampleSelectData,
  },
  decorators: [withLightTheme],
};

export const WithCallbackDark: Story = {
  args: {
    options: SampleSelectData,
  },
  decorators: [withDarkTheme],
};

export const MonthSelectLight: Story = {
  args: {
    options: MonthsSelectData,
    placeholder: "Select month",
  },
  decorators: [withLightTheme],
};

export const MonthSelectDark: Story = {
  args: {
    options: MonthsSelectData,
    placeholder: "Select month",
  },
  decorators: [withDarkTheme],
};

export const ErrorDisabledLight: Story = {
  args: {
    options: SmallSampleSelectData,
    error: true,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const ErrorDisabledDark: Story = {
  args: {
    options: SmallSampleSelectData,
    error: true,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const WithLastOptionSelectedLight: Story = {
  args: {
    options: [
      { value: "a", label: "First Option" },
      { value: "b", label: "Second Option" },
      { value: "c", label: "Third Option" },
      { value: "d", label: "Last Option" },
    ],
    value: "d",
  },
  decorators: [withLightTheme],
};

export const WithLastOptionSelectedDark: Story = {
  args: {
    options: [
      { value: "a", label: "First Option" },
      { value: "b", label: "Second Option" },
      { value: "c", label: "Third Option" },
      { value: "d", label: "Last Option" },
    ],
    value: "d",
  },
  decorators: [withDarkTheme],
};

export const WithFirstOptionSelectedLight: Story = {
  args: {
    options: [
      { value: "a", label: "First Option" },
      { value: "b", label: "Second Option" },
      { value: "c", label: "Third Option" },
      { value: "d", label: "Last Option" },
    ],
    value: "a",
  },
  decorators: [withLightTheme],
};

export const WithFirstOptionSelectedDark: Story = {
  args: {
    options: [
      { value: "a", label: "First Option" },
      { value: "b", label: "Second Option" },
      { value: "c", label: "Third Option" },
      { value: "d", label: "Last Option" },
    ],
    value: "a",
  },
  decorators: [withDarkTheme],
};
