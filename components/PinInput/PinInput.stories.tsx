import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { fn } from "storybook/test";
import { PinInput } from "./PinInput";

const meta = {
  title: "PinInput",
  component: PinInput,
  args: {
    onChange: fn(),
  },
} satisfies Meta<typeof PinInput>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const FourDigitsLight: Story = {
  args: {
    length: 4,
  },
  decorators: [withLightTheme],
};

export const FourDigitsDark: Story = {
  args: {
    length: 4,
  },
  decorators: [withDarkTheme],
};

export const SixDigitsLight: Story = {
  args: {
    length: 6,
  },
  decorators: [withLightTheme],
};

export const SixDigitsDark: Story = {
  args: {
    length: 6,
  },
  decorators: [withDarkTheme],
};

export const EightDigitsLight: Story = {
  args: {
    length: 8,
  },
  decorators: [withLightTheme],
};

export const EightDigitsDark: Story = {
  args: {
    length: 8,
  },
  decorators: [withDarkTheme],
};

export const WithValueLight: Story = {
  args: {
    value: "1234",
  },
  decorators: [withLightTheme],
};

export const WithValueDark: Story = {
  args: {
    value: "1234",
  },
  decorators: [withDarkTheme],
};

export const PartialValueLight: Story = {
  args: {
    value: "12",
    length: 4,
  },
  decorators: [withLightTheme],
};

export const PartialValueDark: Story = {
  args: {
    value: "12",
    length: 4,
  },
  decorators: [withDarkTheme],
};

export const MaskedLight: Story = {
  args: {
    value: "1234",
    masked: true,
  },
  decorators: [withLightTheme],
};

export const MaskedDark: Story = {
  args: {
    value: "1234",
    masked: true,
  },
  decorators: [withDarkTheme],
};

export const MaskedPartialLight: Story = {
  args: {
    value: "12",
    masked: true,
    length: 4,
  },
  decorators: [withLightTheme],
};

export const MaskedPartialDark: Story = {
  args: {
    value: "12",
    masked: true,
    length: 4,
  },
  decorators: [withDarkTheme],
};

export const MaskedSixLight: Story = {
  args: {
    value: "123456",
    masked: true,
    length: 6,
  },
  decorators: [withLightTheme],
};

export const MaskedSixDark: Story = {
  args: {
    value: "123456",
    masked: true,
    length: 6,
  },
  decorators: [withDarkTheme],
};

export const ErrorLight: Story = {
  args: {
    value: "1234",
    error: true,
  },
  decorators: [withLightTheme],
};

export const ErrorDark: Story = {
  args: {
    value: "1234",
    error: true,
  },
  decorators: [withDarkTheme],
};

export const ErrorMaskedLight: Story = {
  args: {
    value: "1234",
    error: true,
    masked: true,
  },
  decorators: [withLightTheme],
};

export const ErrorMaskedDark: Story = {
  args: {
    value: "1234",
    error: true,
    masked: true,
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
    value: "1234",
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledWithValueDark: Story = {
  args: {
    value: "1234",
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledMaskedLight: Story = {
  args: {
    value: "1234",
    disabled: true,
    masked: true,
  },
  decorators: [withLightTheme],
};

export const DisabledMaskedDark: Story = {
  args: {
    value: "1234",
    disabled: true,
    masked: true,
  },
  decorators: [withDarkTheme],
};

export const SmallLight: Story = {
  args: {
    size: "small",
    value: "123",
    length: 4,
  },
  decorators: [withLightTheme],
};

export const SmallDark: Story = {
  args: {
    size: "small",
    value: "123",
    length: 4,
  },
  decorators: [withDarkTheme],
};

export const MediumLight: Story = {
  args: {
    size: "medium",
    value: "123",
    length: 4,
  },
  decorators: [withLightTheme],
};

export const MediumDark: Story = {
  args: {
    size: "medium",
    value: "123",
    length: 4,
  },
  decorators: [withDarkTheme],
};

export const LargeLight: Story = {
  args: {
    size: "large",
    value: "123",
    length: 4,
  },
  decorators: [withLightTheme],
};

export const LargeDark: Story = {
  args: {
    size: "large",
    value: "123",
    length: 4,
  },
  decorators: [withDarkTheme],
};

export const SmallMaskedLight: Story = {
  args: {
    size: "small",
    value: "1234",
    masked: true,
  },
  decorators: [withLightTheme],
};

export const SmallMaskedDark: Story = {
  args: {
    size: "small",
    value: "1234",
    masked: true,
  },
  decorators: [withDarkTheme],
};

export const LargeMaskedLight: Story = {
  args: {
    size: "large",
    value: "1234",
    masked: true,
  },
  decorators: [withLightTheme],
};

export const LargeMaskedDark: Story = {
  args: {
    size: "large",
    value: "1234",
    masked: true,
  },
  decorators: [withDarkTheme],
};

export const EmptyLight: Story = {
  args: {
    value: "",
    length: 4,
  },
  decorators: [withLightTheme],
};

export const EmptyDark: Story = {
  args: {
    value: "",
    length: 4,
  },
  decorators: [withDarkTheme],
};

export const OneDigitLight: Story = {
  args: {
    value: "5",
    length: 4,
  },
  decorators: [withLightTheme],
};

export const OneDigitDark: Story = {
  args: {
    value: "5",
    length: 4,
  },
  decorators: [withDarkTheme],
};

export const ThreeDigitsLight: Story = {
  args: {
    value: "789",
    length: 4,
  },
  decorators: [withLightTheme],
};

export const ThreeDigitsDark: Story = {
  args: {
    value: "789",
    length: 4,
  },
  decorators: [withDarkTheme],
};

export const CompleteLight: Story = {
  args: {
    value: "9876",
    length: 4,
  },
  decorators: [withLightTheme],
};

export const CompleteDark: Story = {
  args: {
    value: "9876",
    length: 4,
  },
  decorators: [withDarkTheme],
};

export const WithCallbackLight: Story = {
  args: {
    length: 4,
  },
  decorators: [withLightTheme],
};

export const WithCallbackDark: Story = {
  args: {
    length: 4,
  },
  decorators: [withDarkTheme],
};

export const SixDigitOTPLight: Story = {
  args: {
    length: 6,
    value: "123456",
  },
  decorators: [withLightTheme],
};

export const SixDigitOTPDark: Story = {
  args: {
    length: 6,
    value: "123456",
  },
  decorators: [withDarkTheme],
};

export const SixDigitEmptyLight: Story = {
  args: {
    length: 6,
  },
  decorators: [withLightTheme],
};

export const SixDigitEmptyDark: Story = {
  args: {
    length: 6,
  },
  decorators: [withDarkTheme],
};

export const LargeErrorLight: Story = {
  args: {
    size: "large",
    error: true,
    value: "1234",
  },
  decorators: [withLightTheme],
};

export const LargeErrorDark: Story = {
  args: {
    size: "large",
    error: true,
    value: "1234",
  },
  decorators: [withDarkTheme],
};

export const SixDigitErrorLight: Story = {
  args: {
    length: 6,
    error: true,
    value: "123456",
  },
  decorators: [withLightTheme],
};

export const SixDigitErrorDark: Story = {
  args: {
    length: 6,
    error: true,
    value: "123456",
  },
  decorators: [withDarkTheme],
};
