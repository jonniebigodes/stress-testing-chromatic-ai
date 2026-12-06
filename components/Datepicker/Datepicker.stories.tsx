import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { fn } from "storybook/test";
import { Datepicker } from "./Datepicker";

const sampleDate = new Date(2026, 3, 21);

const meta = {
  title: "Datepicker",
  component: Datepicker,
  args: {
    onChange: fn(),
  },
} satisfies Meta<typeof Datepicker>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  args: {},
  decorators: [withDarkTheme],
};

export const WithValueLight: Story = {
  args: {
    value: new Date(2024, 0, 15),
  },
  decorators: [withLightTheme],
};

export const WithValueDark: Story = {
  args: {
    value: new Date(2024, 0, 15),
  },
  decorators: [withDarkTheme],
};

export const WithPlaceholderLight: Story = {
  args: {
    placeholder: "Choose a date",
  },
  decorators: [withLightTheme],
};

export const WithPlaceholderDark: Story = {
  args: {
    placeholder: "Choose a date",
  },
  decorators: [withDarkTheme],
};

export const LongPlaceholderLight: Story = {
  args: {
    placeholder: "Please select a date from the calendar",
  },
  decorators: [withLightTheme],
};

export const LongPlaceholderDark: Story = {
  args: {
    placeholder: "Please select a date from the calendar",
  },
  decorators: [withDarkTheme],
};

export const ShortFormatLight: Story = {
  args: {
    value: new Date(2024, 5, 15),
    format: "short",
  },
  decorators: [withLightTheme],
};

export const ShortFormatDark: Story = {
  args: {
    value: new Date(2024, 5, 15),
    format: "short",
  },
  decorators: [withDarkTheme],
};

export const LongFormatLight: Story = {
  args: {
    value: new Date(2024, 5, 15),
    format: "long",
  },
  decorators: [withLightTheme],
};

export const LongFormatDark: Story = {
  args: {
    value: new Date(2024, 5, 15),
    format: "long",
  },
  decorators: [withDarkTheme],
};

export const NumericFormatLight: Story = {
  args: {
    value: new Date(2024, 5, 15),
    format: "numeric",
  },
  decorators: [withLightTheme],
};

export const NumericFormatDark: Story = {
  args: {
    value: new Date(2024, 5, 15),
    format: "numeric",
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: {
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledWithValueLight: Story = {
  args: {
    value: new Date(2024, 5, 15),
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledWithValueDark: Story = {
  args: {
    value: new Date(2024, 5, 15),
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const ErrorLight: Story = {
  args: {
    error: true,
  },
  decorators: [withLightTheme],
};

export const ErrorDark: Story = {
  args: {
    error: true,
  },
  decorators: [withDarkTheme],
};

export const ErrorWithValueLight: Story = {
  args: {
    value: new Date(2024, 5, 15),
    error: true,
  },
  decorators: [withLightTheme],
};

export const ErrorWithValueDark: Story = {
  args: {
    value: new Date(2024, 5, 15),
    error: true,
  },
  decorators: [withDarkTheme],
};

export const WithMinDateLight: Story = {
  args: {
    value: new Date(2024, 5, 15),
    minDate: new Date(2024, 5, 1),
  },
  decorators: [withLightTheme],
};

export const WithMinDateDark: Story = {
  args: {
    value: new Date(2024, 5, 15),
    minDate: new Date(2024, 5, 1),
  },
  decorators: [withDarkTheme],
};

export const WithMaxDateLight: Story = {
  args: {
    value: new Date(2024, 5, 15),
    maxDate: new Date(2024, 5, 30),
  },
  decorators: [withLightTheme],
};

export const WithMaxDateDark: Story = {
  args: {
    value: new Date(2024, 5, 15),
    maxDate: new Date(2024, 5, 30),
  },
  decorators: [withDarkTheme],
};

export const WithMinAndMaxLight: Story = {
  args: {
    value: new Date(2024, 5, 15),
    minDate: new Date(2024, 5, 10),
    maxDate: new Date(2024, 5, 20),
  },
  decorators: [withLightTheme],
};

export const WithMinAndMaxDark: Story = {
  args: {
    value: new Date(2024, 5, 15),
    minDate: new Date(2024, 5, 10),
    maxDate: new Date(2024, 5, 20),
  },
  decorators: [withDarkTheme],
};

export const OnlyFutureDatesLight: Story = {
  args: {
    placeholder: "Select future date",
    minDate: sampleDate,
  },
  decorators: [withLightTheme],
};

export const OnlyFutureDatesDark: Story = {
  args: {
    placeholder: "Select future date",
    minDate: sampleDate,
  },
  decorators: [withDarkTheme],
};

export const OnlyPastDatesLight: Story = {
  args: {
    placeholder: "Select past date",
    maxDate: sampleDate,
  },
  decorators: [withLightTheme],
};

export const OnlyPastDatesDark: Story = {
  args: {
    placeholder: "Select past date",
    maxDate: sampleDate,
  },
  decorators: [withDarkTheme],
};

export const BirthdayLight: Story = {
  args: {
    placeholder: "Enter your birthday",
    maxDate: sampleDate,
    format: "long",
  },
  decorators: [withLightTheme],
};

export const BirthdayDark: Story = {
  args: {
    placeholder: "Enter your birthday",
    maxDate: sampleDate,
    format: "long",
  },
  decorators: [withDarkTheme],
};

export const AppointmentDateLight: Story = {
  args: {
    placeholder: "Select appointment date",
    minDate: sampleDate,
    format: "long",
  },
  decorators: [withLightTheme],
};

export const AppointmentDateDark: Story = {
  args: {
    placeholder: "Select appointment date",
    minDate: sampleDate,
    format: "long",
  },
  decorators: [withDarkTheme],
};

export const WithCallbackLight: Story = {
  args: {
    placeholder: "Pick a date",
  },
  decorators: [withLightTheme],
};

export const WithCallbackDark: Story = {
  args: {
    placeholder: "Pick a date",
  },
  decorators: [withDarkTheme],
};

export const TodayLight: Story = {
  args: {
    value: sampleDate,
    format: "long",
  },
  decorators: [withLightTheme],
};

export const TodayDark: Story = {
  args: {
    value: sampleDate,
    format: "long",
  },
  decorators: [withDarkTheme],
};

export const PastDateLight: Story = {
  args: {
    value: new Date(2020, 0, 1),
    format: "long",
  },
  decorators: [withLightTheme],
};

export const PastDateDark: Story = {
  args: {
    value: new Date(2020, 0, 1),
    format: "long",
  },
  decorators: [withDarkTheme],
};

export const FutureDateLight: Story = {
  args: {
    value: new Date(2030, 11, 31),
    format: "long",
  },
  decorators: [withLightTheme],
};

export const FutureDateDark: Story = {
  args: {
    value: new Date(2030, 11, 31),
    format: "long",
  },
  decorators: [withDarkTheme],
};

export const StartOfYearLight: Story = {
  args: {
    value: new Date(2024, 0, 1),
  },
  decorators: [withLightTheme],
};

export const StartOfYearDark: Story = {
  args: {
    value: new Date(2024, 0, 1),
  },
  decorators: [withDarkTheme],
};

export const EndOfYearLight: Story = {
  args: {
    value: new Date(2024, 11, 31),
  },
  decorators: [withLightTheme],
};

export const EndOfYearDark: Story = {
  args: {
    value: new Date(2024, 11, 31),
  },
  decorators: [withDarkTheme],
};

export const MultipleLight: Story = {
  render: () => (
    <View style={{ gap: 16 }}>
      <Datepicker placeholder="Start date" />
      <Datepicker placeholder="End date" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const MultipleDark: Story = {
  args: {},
  decorators: [withDarkTheme],
};

export const FormExampleLight: Story = {
  render: () => (
    <View style={{ gap: 16 }}>
      <Datepicker placeholder="Date of birth" maxDate={sampleDate} />
      <Datepicker placeholder="Start date" minDate={sampleDate} />
      <Datepicker placeholder="End date" minDate={sampleDate} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const FormExampleDark: Story = {
  args: {},
  decorators: [withDarkTheme],
};

export const ErrorDisabledLight: Story = {
  args: {
    error: true,
    disabled: true,
    placeholder: "Select date",
  },
  decorators: [withLightTheme],
};

export const ErrorDisabledDark: Story = {
  args: {
    error: true,
    disabled: true,
    placeholder: "Select date",
  },
  decorators: [withDarkTheme],
};

export const LongFormatWithValueLight: Story = {
  args: {
    format: "long",
    value: sampleDate,
  },
  decorators: [withLightTheme],
};

export const LongFormatWithValueDark: Story = {
  args: {
    format: "long",
    value: sampleDate,
  },
  decorators: [withDarkTheme],
};

export const ShortFormatDisabledLight: Story = {
  args: {
    value: new Date(2024, 5, 15),
    format: "short",
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const ShortFormatDisabledDark: Story = {
  args: {
    value: new Date(2024, 5, 15),
    format: "short",
    disabled: true,
  },
  decorators: [withDarkTheme],
};
