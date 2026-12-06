import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { fn } from "storybook/test";
import { Calendar } from "./Calendar";

const sampleDate = new Date(2026, 3, 21);

const meta = {
  title: "Calendar",
  component: Calendar,
  args: {
    onChange: fn(),
  },
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const WithValueLight: Story = {
  args: {
    value: sampleDate,
  },
  decorators: [withLightTheme],
};

export const WithValueDark: Story = {
  args: {
    value: sampleDate,
  },
  decorators: [withDarkTheme],
};

export const TodayLight: Story = {
  args: {
    value: sampleDate,
  },
  decorators: [withLightTheme],
};

export const TodayDark: Story = {
  args: {
    value: sampleDate,
  },
  decorators: [withDarkTheme],
};

export const FirstOfMonthLight: Story = {
  args: {
    value: new Date(2024, 5, 1),
  },
  decorators: [withLightTheme],
};

export const FirstOfMonthDark: Story = {
  args: {
    value: new Date(2024, 5, 1),
  },
  decorators: [withDarkTheme],
};

export const LastOfMonthLight: Story = {
  args: {
    value: new Date(2024, 5, 30),
  },
  decorators: [withLightTheme],
};

export const LastOfMonthDark: Story = {
  args: {
    value: new Date(2024, 5, 30),
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: {
    value: sampleDate,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    value: sampleDate,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const WithMinDateLight: Story = {
  args: {
    value: new Date(2024, 5, 15),
    minDate: new Date(2024, 5, 10),
  },
  decorators: [withLightTheme],
};

export const WithMinDateDark: Story = {
  args: {
    value: new Date(2024, 5, 15),
    minDate: new Date(2024, 5, 10),
  },
  decorators: [withDarkTheme],
};

export const WithMaxDateLight: Story = {
  args: {
    value: new Date(2024, 5, 15),
    maxDate: new Date(2024, 5, 20),
  },
  decorators: [withLightTheme],
};

export const WithMaxDateDark: Story = {
  args: {
    value: new Date(2024, 5, 15),
    maxDate: new Date(2024, 5, 20),
  },
  decorators: [withDarkTheme],
};

export const WithMinAndMaxDateLight: Story = {
  args: {
    value: new Date(2024, 5, 15),
    minDate: new Date(2024, 5, 10),
    maxDate: new Date(2024, 5, 20),
  },
  decorators: [withLightTheme],
};

export const WithMinAndMaxDateDark: Story = {
  args: {
    value: new Date(2024, 5, 15),
    minDate: new Date(2024, 5, 10),
    maxDate: new Date(2024, 5, 20),
  },
  decorators: [withDarkTheme],
};

export const JanuaryLight: Story = {
  args: {
    value: new Date(2024, 0, 15),
  },
  decorators: [withLightTheme],
};

export const JanuaryDark: Story = {
  args: {
    value: new Date(2024, 0, 15),
  },
  decorators: [withDarkTheme],
};

export const FebruaryLight: Story = {
  args: {
    value: new Date(2024, 1, 15),
  },
  decorators: [withLightTheme],
};

export const FebruaryDark: Story = {
  args: {
    value: new Date(2024, 1, 15),
  },
  decorators: [withDarkTheme],
};

export const MarchLight: Story = {
  args: {
    value: new Date(2024, 2, 15),
  },
  decorators: [withLightTheme],
};

export const MarchDark: Story = {
  args: {
    value: new Date(2024, 2, 15),
  },
  decorators: [withDarkTheme],
};

export const DecemberLight: Story = {
  args: {
    value: new Date(2024, 11, 25),
  },
  decorators: [withLightTheme],
};

export const DecemberDark: Story = {
  args: {
    value: new Date(2024, 11, 25),
  },
  decorators: [withDarkTheme],
};

export const LeapYearLight: Story = {
  args: {
    value: new Date(2024, 1, 29),
  },
  decorators: [withLightTheme],
};

export const LeapYearDark: Story = {
  args: {
    value: new Date(2024, 1, 29),
  },
  decorators: [withDarkTheme],
};

export const NonLeapYearLight: Story = {
  args: {
    value: new Date(2023, 1, 28),
  },
  decorators: [withLightTheme],
};

export const NonLeapYearDark: Story = {
  args: {
    value: new Date(2023, 1, 28),
  },
  decorators: [withDarkTheme],
};

export const BeginningOfYearLight: Story = {
  args: {
    value: new Date(2024, 0, 1),
  },
  decorators: [withLightTheme],
};

export const BeginningOfYearDark: Story = {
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

export const MidYearLight: Story = {
  args: {
    value: new Date(2024, 5, 15),
  },
  decorators: [withLightTheme],
};

export const MidYearDark: Story = {
  args: {
    value: new Date(2024, 5, 15),
  },
  decorators: [withDarkTheme],
};

export const WeekendLight: Story = {
  args: {
    value: new Date(2024, 5, 8), // Saturday
  },
  decorators: [withLightTheme],
};

export const WeekendDark: Story = {
  args: {
    value: new Date(2024, 5, 8), // Saturday
  },
  decorators: [withDarkTheme],
};

export const WeekdayLight: Story = {
  args: {
    value: new Date(2024, 5, 7), // Friday
  },
  decorators: [withLightTheme],
};

export const WeekdayDark: Story = {
  args: {
    value: new Date(2024, 5, 7), // Friday
  },
  decorators: [withDarkTheme],
};

export const WithCallbackLight: Story = {
  args: {
    value: sampleDate,
  },
  decorators: [withLightTheme],
};

export const WithCallbackDark: Story = {
  args: {
    value: sampleDate,
  },
  decorators: [withDarkTheme],
};

export const PastDateLight: Story = {
  args: {
    value: new Date(2020, 0, 1),
  },
  decorators: [withLightTheme],
};

export const PastDateDark: Story = {
  args: {
    value: new Date(2020, 0, 1),
  },
  decorators: [withDarkTheme],
};

export const FutureDateLight: Story = {
  args: {
    value: new Date(2025, 0, 1),
  },
  decorators: [withLightTheme],
};

export const FutureDateDark: Story = {
  args: {
    value: new Date(2025, 0, 1),
  },
  decorators: [withDarkTheme],
};

export const LongAgoLight: Story = {
  args: {
    value: new Date(2000, 0, 1),
  },
  decorators: [withLightTheme],
};

export const LongAgoDark: Story = {
  args: {
    value: new Date(2000, 0, 1),
  },
  decorators: [withDarkTheme],
};

export const FarFutureLight: Story = {
  args: {
    value: new Date(2030, 11, 31),
  },
  decorators: [withLightTheme],
};

export const FarFutureDark: Story = {
  args: {
    value: new Date(2030, 11, 31),
  },
  decorators: [withDarkTheme],
};

export const RestrictedToPastLight: Story = {
  args: {
    value: sampleDate,
    maxDate: sampleDate,
  },
  decorators: [withLightTheme],
};

export const RestrictedToPastDark: Story = {
  args: {
    value: sampleDate,
    maxDate: sampleDate,
  },
  decorators: [withDarkTheme],
};

export const RestrictedToFutureLight: Story = {
  args: {
    value: sampleDate,
    minDate: sampleDate,
  },
  decorators: [withLightTheme],
};

export const RestrictedToFutureDark: Story = {
  args: {
    value: sampleDate,
    minDate: sampleDate,
  },
  decorators: [withDarkTheme],
};

export const DisabledWithValueLight: Story = {
  args: {
    value: sampleDate,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledWithValueDark: Story = {
  args: {
    value: sampleDate,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledWithMinAndMaxDateLight: Story = {
  args: {
    disabled: true,
    minDate: new Date(2026, 3, 1),
    maxDate: new Date(2026, 3, 30),
  },
  decorators: [withLightTheme],
};

export const DisabledWithMinAndMaxDateDark: Story = {
  args: {
    disabled: true,
    minDate: new Date(2026, 3, 1),
    maxDate: new Date(2026, 3, 30),
  },
  decorators: [withDarkTheme],
};

export const DisabledNoValueLight: Story = {
  args: {
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledNoValueDark: Story = {
  args: {
    disabled: true,
  },
  decorators: [withDarkTheme],
};
