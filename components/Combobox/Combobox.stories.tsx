import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Text, View } from "react-native";
import { fn } from "storybook/test";
import { Combobox } from "./Combobox";
import {
  CountriesData,
  largeData,
  LongLabelsData,
  MixedDisabledData,
  numericData,
  PriorityData,
  SearchableWithIconsData,
  sizeData,
} from "./SampleComboBoxData";

const meta = {
  title: "Combobox",
  component: Combobox,
  args: {
    onChange: fn(),
  },
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  args: {
    options: largeData.slice(0, 3),
    placeholder: "Select an option",
  },
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  args: {
    options: largeData.slice(0, 3),
    placeholder: "Select an option",
  },
  decorators: [withDarkTheme],
};

export const WithValueLight: Story = {
  args: {
    options: largeData.slice(0, 3),
    value: "2",
  },
  decorators: [withLightTheme],
};

export const WithValueDark: Story = {
  args: {
    options: largeData.slice(0, 3),
    value: "2",
  },
  decorators: [withDarkTheme],
};

export const SearchableLight: Story = {
  args: {
    options: largeData.slice(0, 20),
    searchable: true,
  },
  decorators: [withLightTheme],
};

export const SearchableDark: Story = {
  args: {
    options: largeData.slice(0, 20),
    searchable: true,
  },
  decorators: [withDarkTheme],
};

export const NotSearchableLight: Story = {
  args: {
    options: largeData.slice(0, 3),
    searchable: false,
  },
  decorators: [withLightTheme],
};

export const NotSearchableDark: Story = {
  args: {
    options: largeData.slice(0, 3),
    searchable: false,
  },
  decorators: [withDarkTheme],
};

export const LoadingLight: Story = {
  args: {
    options: largeData.slice(0, 3),
    loading: true,
  },
  decorators: [withLightTheme],
};

export const LoadingDark: Story = {
  args: {
    options: largeData.slice(0, 3),
    loading: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: {
    options: largeData.slice(0, 3),
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    options: largeData.slice(0, 3),
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledWithValueLight: Story = {
  args: {
    options: largeData.slice(0, 3),
    value: "1",
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledWithValueDark: Story = {
  args: {
    options: largeData.slice(0, 3),
    value: "1",
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const WithDisabledOptionsLight: Story = {
  args: {
    options: MixedDisabledData,
  },
  decorators: [withLightTheme],
};

export const WithDisabledOptionsDark: Story = {
  args: {
    options: MixedDisabledData,
  },
  decorators: [withDarkTheme],
};

export const EmptyOptionsLight: Story = {
  args: {
    options: [],
    placeholder: "No options available",
  },
  decorators: [withLightTheme],
};

export const EmptyOptionsDark: Story = {
  args: {
    options: [],
    placeholder: "No options available",
  },
  decorators: [withDarkTheme],
};

export const SingleOptionLight: Story = {
  args: {
    options: [{ value: "1", label: "Only Option" }],
  },
  decorators: [withLightTheme],
};

export const SingleOptionDark: Story = {
  args: {
    options: [{ value: "1", label: "Only Option" }],
  },
  decorators: [withDarkTheme],
};

export const ManyOptionsLight: Story = {
  args: {
    options: largeData,
    searchable: true,
  },
  decorators: [withLightTheme],
};

export const ManyOptionsDark: Story = {
  args: {
    options: largeData,
    searchable: true,
  },
  decorators: [withDarkTheme],
};

export const LongLabelsLight: Story = {
  args: {
    options: LongLabelsData,
  },
  decorators: [withLightTheme],
};

export const LongLabelsDark: Story = {
  args: {
    options: LongLabelsData,
  },
  decorators: [withDarkTheme],
};

export const CountriesLight: Story = {
  args: {
    options: CountriesData,
    placeholder: "Select a country",
    searchable: true,
  },
  decorators: [withLightTheme],
};

export const CountriesDark: Story = {
  args: {
    options: CountriesData,
    placeholder: "Select a country",
    searchable: true,
  },
  decorators: [withDarkTheme],
};

export const CustomPlaceholderLight: Story = {
  args: {
    options: largeData.slice(0, 3),
    placeholder: "Choose your option...",
  },
  decorators: [withLightTheme],
};

export const CustomPlaceholderDark: Story = {
  args: {
    options: largeData.slice(0, 3),
    placeholder: "Choose your option...",
  },
  decorators: [withDarkTheme],
};

export const LongPlaceholderLight: Story = {
  args: {
    options: largeData.slice(0, 3),
    placeholder: "Please select one of the available options from the list",
  },
  decorators: [withLightTheme],
};

export const LongPlaceholderDark: Story = {
  args: {
    options: largeData.slice(0, 3),
    placeholder: "Please select one of the available options from the list",
  },
  decorators: [withDarkTheme],
};

export const WithCustomRenderLight: Story = {
  args: {
    options: largeData.slice(0, 3),
  },
  render: (args) => (
    <Combobox
      {...args}
      renderOption={(option) => (
        <View style={{ flexDirection: "row", gap: 8 }}>
          <Text>✓</Text>
          <Text>{option.label}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const WithCustomRenderDark: Story = {
  args: {
    options: largeData.slice(0, 3),
  },
  decorators: [withDarkTheme],
};

export const SearchableWithIconsLight: Story = {
  args: {
    options: SearchableWithIconsData,
    searchable: true,
  },
  render: (args) => (
    <Combobox
      {...args}
      renderOption={(option) => (
        <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
          <Text style={{ fontSize: 18 }}>
            {option.value === "home"
              ? "🏠"
              : option.value === "work"
                ? "💼"
                : option.value === "school"
                  ? "🎓"
                  : "📍"}
          </Text>
          <Text>{option.label}</Text>
        </View>
      )}
    />
  ),
  decorators: [withLightTheme],
};

export const SearchableWithIconsDark: Story = {
  args: {
    options: SearchableWithIconsData,
    searchable: true,
  },
  decorators: [withDarkTheme],
};

export const PreSelectedValueLight: Story = {
  args: {
    options: largeData.slice(0, 3),
    value: "1",
  },
  decorators: [withLightTheme],
};

export const PreSelectedValueDark: Story = {
  args: {
    options: largeData.slice(0, 3),
    value: "1",
  },
  decorators: [withDarkTheme],
};

export const AllOptionsDisabledLight: Story = {
  args: {
    options: largeData.slice(0, 3).map((opt) => ({ ...opt, disabled: true })),
  },
  decorators: [withLightTheme],
};

export const AllOptionsDisabledDark: Story = {
  args: {
    options: largeData.slice(0, 3).map((opt) => ({ ...opt, disabled: true })),
  },
  decorators: [withDarkTheme],
};

export const MixedDisabledLight: Story = {
  args: {
    options: MixedDisabledData,
  },
  decorators: [withLightTheme],
};

export const MixedDisabledDark: Story = {
  args: {
    options: MixedDisabledData,
  },
  decorators: [withDarkTheme],
};

export const ShortLabelsLight: Story = {
  args: {
    options: PriorityData,
  },
  decorators: [withLightTheme],
};

export const ShortLabelsDark: Story = {
  args: {
    options: PriorityData,
  },
  decorators: [withDarkTheme],
};

export const NumericLabelsLight: Story = {
  args: {
    options: numericData,
  },
  decorators: [withLightTheme],
};

export const NumericLabelsDark: Story = {
  args: {
    options: numericData,
  },
  decorators: [withDarkTheme],
};

export const WithCallbackLight: Story = {
  args: {
    options: largeData.slice(0, 3),
  },
  decorators: [withLightTheme],
};

export const WithCallbackDark: Story = {
  args: {
    options: largeData.slice(0, 3),
  },
  decorators: [withDarkTheme],
};

export const DifferentSizesLight: Story = {
  args: {
    options: sizeData,
    placeholder: "Select size",
  },
  decorators: [withLightTheme],
};

export const DifferentSizesDark: Story = {
  args: {
    options: sizeData,
    placeholder: "Select size",
  },
  decorators: [withDarkTheme],
};

export const PriorityLight: Story = {
  args: {
    options: PriorityData,
    placeholder: "Set priority",
  },
  decorators: [withLightTheme],
};

export const PriorityDark: Story = {
  args: {
    options: PriorityData,
    placeholder: "Set priority",
  },
  decorators: [withDarkTheme],
};

export const ManyOptionsDisabledLight: Story = {
  args: {
    options: largeData,
    disabled: true,
    placeholder: "Select from many options",
  },
  decorators: [withLightTheme],
};

export const ManyOptionsDisabledDark: Story = {
  args: {
    options: largeData,
    disabled: true,
    placeholder: "Select from many options",
  },
  decorators: [withDarkTheme],
};

export const EmptyOptionsWithCustomPlaceholderLight: Story = {
  args: {
    options: [],
    placeholder: "No options available",
  },
  decorators: [withLightTheme],
};

export const EmptyOptionsWithCustomPlaceholderDark: Story = {
  args: {
    options: [],
    placeholder: "No options available",
  },
  decorators: [withDarkTheme],
};

export const LoadingSearchableLight: Story = {
  args: {
    loading: true,
    searchable: true,
    options: CountriesData,
  },
  decorators: [withLightTheme],
};

export const LoadingSearchableDark: Story = {
  args: {
    loading: true,
    searchable: true,
    options: CountriesData,
  },
  decorators: [withDarkTheme],
};
