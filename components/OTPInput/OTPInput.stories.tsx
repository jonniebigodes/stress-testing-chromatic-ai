import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Text, View } from "react-native";
import { OTPInput } from "./OTPInput";

const meta = {
  title: "OTPInput",
  component: OTPInput,
} satisfies Meta<typeof OTPInput>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  args: {
    length: 6,
  },
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  args: {
    length: 6,
  },
  decorators: [withDarkTheme],
};

export const PartiallyFilledLight: Story = {
  args: {
    length: 6,
    value: "123",
  },
  decorators: [withLightTheme],
};

export const PartiallyFilledDark: Story = {
  args: {
    length: 6,
    value: "123",
  },
  decorators: [withDarkTheme],
};

export const FilledLight: Story = {
  args: {
    length: 6,
    value: "123456",
  },
  decorators: [withLightTheme],
};

export const FilledDark: Story = {
  args: {
    length: 6,
    value: "123456",
  },
  decorators: [withDarkTheme],
};

export const FourDigitLight: Story = {
  args: {
    length: 4,
    value: "8472",
  },
  decorators: [withLightTheme],
};

export const FourDigitDark: Story = {
  args: {
    length: 4,
    value: "8472",
  },
  decorators: [withDarkTheme],
};

export const FourDigitEmptyLight: Story = {
  args: {
    length: 4,
  },
  decorators: [withLightTheme],
};

export const FourDigitEmptyDark: Story = {
  args: {
    length: 4,
  },
  decorators: [withDarkTheme],
};

export const EightDigitLight: Story = {
  args: {
    length: 8,
    value: "12345678",
  },
  decorators: [withLightTheme],
};

export const EightDigitDark: Story = {
  args: {
    length: 8,
    value: "12345678",
  },
  decorators: [withDarkTheme],
};

export const BoxVariantLight: Story = {
  args: {
    length: 6,
    value: "123456",
    variant: "box",
  },
  decorators: [withLightTheme],
};

export const BoxVariantDark: Story = {
  args: {
    length: 6,
    value: "123456",
    variant: "box",
  },
  decorators: [withDarkTheme],
};

export const UnderlineVariantLight: Story = {
  args: {
    length: 6,
    value: "123456",
    variant: "underline",
  },
  decorators: [withLightTheme],
};

export const UnderlineVariantDark: Story = {
  args: {
    length: 6,
    value: "123456",
    variant: "underline",
  },
  decorators: [withDarkTheme],
};

export const CircleVariantLight: Story = {
  args: {
    length: 6,
    value: "123456",
    variant: "circle",
  },
  decorators: [withLightTheme],
};

export const CircleVariantDark: Story = {
  args: {
    length: 6,
    value: "123456",
    variant: "circle",
  },
  decorators: [withDarkTheme],
};

export const UnderlineEmptyLight: Story = {
  args: {
    length: 6,
    variant: "underline",
  },
  decorators: [withLightTheme],
};

export const UnderlineEmptyDark: Story = {
  args: {
    length: 6,
    variant: "underline",
  },
  decorators: [withDarkTheme],
};

export const CircleEmptyLight: Story = {
  args: {
    length: 6,
    variant: "circle",
  },
  decorators: [withLightTheme],
};

export const CircleEmptyDark: Story = {
  args: {
    length: 6,
    variant: "circle",
  },
  decorators: [withDarkTheme],
};

export const UnderlinePartialLight: Story = {
  args: {
    length: 6,
    value: "142",
    variant: "underline",
  },
  decorators: [withLightTheme],
};

export const UnderlinePartialDark: Story = {
  args: {
    length: 6,
    value: "142",
    variant: "underline",
  },
  decorators: [withDarkTheme],
};

export const CirclePartialLight: Story = {
  args: {
    length: 6,
    value: "142",
    variant: "circle",
  },
  decorators: [withLightTheme],
};

export const CirclePartialDark: Story = {
  args: {
    length: 6,
    value: "142",
    variant: "circle",
  },
  decorators: [withDarkTheme],
};

export const SmallSizeLight: Story = {
  args: {
    length: 6,
    value: "123456",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallSizeDark: Story = {
  args: {
    length: 6,
    value: "123456",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const MediumSizeLight: Story = {
  args: {
    length: 6,
    value: "123456",
    size: "medium",
  },
  decorators: [withLightTheme],
};

export const MediumSizeDark: Story = {
  args: {
    length: 6,
    value: "123456",
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const LargeSizeLight: Story = {
  args: {
    length: 6,
    value: "123456",
    size: "large",
  },
  decorators: [withLightTheme],
};

export const LargeSizeDark: Story = {
  args: {
    length: 6,
    value: "123456",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const SmallEmptyLight: Story = {
  args: {
    length: 6,
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallEmptyDark: Story = {
  args: {
    length: 6,
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const LargeEmptyLight: Story = {
  args: {
    length: 6,
    size: "large",
  },
  decorators: [withLightTheme],
};

export const LargeEmptyDark: Story = {
  args: {
    length: 6,
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const SmallUnderlineLight: Story = {
  args: {
    length: 6,
    value: "123456",
    size: "small",
    variant: "underline",
  },
  decorators: [withLightTheme],
};

export const SmallUnderlineDark: Story = {
  args: {
    length: 6,
    value: "123456",
    size: "small",
    variant: "underline",
  },
  decorators: [withDarkTheme],
};

export const LargeCircleLight: Story = {
  args: {
    length: 4,
    value: "8472",
    size: "large",
    variant: "circle",
  },
  decorators: [withLightTheme],
};

export const LargeCircleDark: Story = {
  args: {
    length: 4,
    value: "8472",
    size: "large",
    variant: "circle",
  },
  decorators: [withDarkTheme],
};

export const ErrorEmptyLight: Story = {
  args: {
    length: 6,
    error: true,
  },
  decorators: [withLightTheme],
};

export const ErrorEmptyDark: Story = {
  args: {
    length: 6,
    error: true,
  },
  decorators: [withDarkTheme],
};

export const ErrorFilledLight: Story = {
  args: {
    length: 6,
    value: "999999",
    error: true,
  },
  decorators: [withLightTheme],
};

export const ErrorFilledDark: Story = {
  args: {
    length: 6,
    value: "999999",
    error: true,
  },
  decorators: [withDarkTheme],
};

export const ErrorPartialLight: Story = {
  args: {
    length: 6,
    value: "123",
    error: true,
  },
  decorators: [withLightTheme],
};

export const ErrorPartialDark: Story = {
  args: {
    length: 6,
    value: "123",
    error: true,
  },
  decorators: [withDarkTheme],
};

export const ErrorUnderlineLight: Story = {
  args: {
    length: 6,
    value: "123456",
    error: true,
    variant: "underline",
  },
  decorators: [withLightTheme],
};

export const ErrorUnderlineDark: Story = {
  args: {
    length: 6,
    value: "123456",
    error: true,
    variant: "underline",
  },
  decorators: [withDarkTheme],
};

export const ErrorCircleLight: Story = {
  args: {
    length: 6,
    value: "123456",
    error: true,
    variant: "circle",
  },
  decorators: [withLightTheme],
};

export const ErrorCircleDark: Story = {
  args: {
    length: 6,
    value: "123456",
    error: true,
    variant: "circle",
  },
  decorators: [withDarkTheme],
};

export const SuccessBoxLight: Story = {
  args: {
    length: 6,
    value: "123456",
    success: true,
  },
  decorators: [withLightTheme],
};

export const SuccessBoxDark: Story = {
  args: {
    length: 6,
    value: "123456",
    success: true,
  },
  decorators: [withDarkTheme],
};

export const SuccessUnderlineLight: Story = {
  args: {
    length: 6,
    value: "123456",
    success: true,
    variant: "underline",
  },
  decorators: [withLightTheme],
};

export const SuccessUnderlineDark: Story = {
  args: {
    length: 6,
    value: "123456",
    success: true,
    variant: "underline",
  },
  decorators: [withDarkTheme],
};

export const SuccessCircleLight: Story = {
  args: {
    length: 6,
    value: "123456",
    success: true,
    variant: "circle",
  },
  decorators: [withLightTheme],
};

export const SuccessCircleDark: Story = {
  args: {
    length: 6,
    value: "123456",
    success: true,
    variant: "circle",
  },
  decorators: [withDarkTheme],
};

export const SuccessLargeLight: Story = {
  args: {
    length: 6,
    value: "123456",
    success: true,
    size: "large",
  },
  decorators: [withLightTheme],
};

export const SuccessLargeDark: Story = {
  args: {
    length: 6,
    value: "123456",
    success: true,
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const LoadingPartialLight: Story = {
  args: {
    length: 6,
    value: "123",
    loading: true,
  },
  decorators: [withLightTheme],
};

export const LoadingPartialDark: Story = {
  args: {
    length: 6,
    value: "123",
    loading: true,
  },
  decorators: [withDarkTheme],
};

export const LoadingEmptyLight: Story = {
  args: {
    length: 6,
    loading: true,
  },
  decorators: [withLightTheme],
};

export const LoadingEmptyDark: Story = {
  args: {
    length: 6,
    loading: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledEmptyLight: Story = {
  args: {
    length: 6,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledEmptyDark: Story = {
  args: {
    length: 6,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledFilledLight: Story = {
  args: {
    length: 6,
    value: "123456",
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledFilledDark: Story = {
  args: {
    length: 6,
    value: "123456",
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const DisabledUnderlineLight: Story = {
  args: {
    length: 6,
    value: "123456",
    disabled: true,
    variant: "underline",
  },
  decorators: [withLightTheme],
};

export const DisabledUnderlineDark: Story = {
  args: {
    length: 6,
    value: "123456",
    disabled: true,
    variant: "underline",
  },
  decorators: [withDarkTheme],
};

export const MaskedFilledLight: Story = {
  args: {
    length: 6,
    value: "123456",
    masked: true,
  },
  decorators: [withLightTheme],
};

export const MaskedFilledDark: Story = {
  args: {
    length: 6,
    value: "123456",
    masked: true,
  },
  decorators: [withDarkTheme],
};

export const MaskedPartialLight: Story = {
  args: {
    length: 6,
    value: "123",
    masked: true,
  },
  decorators: [withLightTheme],
};

export const MaskedPartialDark: Story = {
  args: {
    length: 6,
    value: "123",
    masked: true,
  },
  decorators: [withDarkTheme],
};

export const MaskedErrorLight: Story = {
  args: {
    length: 6,
    value: "123456",
    masked: true,
    error: true,
  },
  decorators: [withLightTheme],
};

export const MaskedErrorDark: Story = {
  args: {
    length: 6,
    value: "123456",
    masked: true,
    error: true,
  },
  decorators: [withDarkTheme],
};

export const MaskedSuccessLight: Story = {
  args: {
    length: 6,
    value: "123456",
    masked: true,
    success: true,
  },
  decorators: [withLightTheme],
};

export const MaskedSuccessDark: Story = {
  args: {
    length: 6,
    value: "123456",
    masked: true,
    success: true,
  },
  decorators: [withDarkTheme],
};

export const MaskedDisabledLight: Story = {
  args: {
    length: 6,
    value: "123456",
    masked: true,
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const MaskedDisabledDark: Story = {
  args: {
    length: 6,
    value: "123456",
    masked: true,
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const MaskedCircleLight: Story = {
  args: {
    length: 6,
    value: "123456",
    masked: true,
    variant: "circle",
  },
  decorators: [withLightTheme],
};

export const MaskedCircleDark: Story = {
  args: {
    length: 6,
    value: "123456",
    masked: true,
    variant: "circle",
  },
  decorators: [withDarkTheme],
};

export const MaskedUnderlineLargeLight: Story = {
  args: {
    length: 6,
    value: "123456",
    masked: true,
    variant: "underline",
    size: "large",
  },
  decorators: [withLightTheme],
};

export const MaskedUnderlineLargeDark: Story = {
  args: {
    length: 6,
    value: "123456",
    masked: true,
    variant: "underline",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const AlphanumericEmptyLight: Story = {
  args: {
    length: 6,
    inputType: "alphanumeric",
  },
  decorators: [withLightTheme],
};

export const AlphanumericEmptyDark: Story = {
  args: {
    length: 6,
    inputType: "alphanumeric",
  },
  decorators: [withDarkTheme],
};

export const AlphanumericFilledLight: Story = {
  args: {
    length: 6,
    value: "ABC123",
    inputType: "alphanumeric",
  },
  decorators: [withLightTheme],
};

export const AlphanumericFilledDark: Story = {
  args: {
    length: 6,
    value: "ABC123",
    inputType: "alphanumeric",
  },
  decorators: [withDarkTheme],
};

export const AlphanumericPartialLight: Story = {
  args: {
    length: 6,
    value: "ABC",
    inputType: "alphanumeric",
  },
  decorators: [withLightTheme],
};

export const AlphanumericPartialDark: Story = {
  args: {
    length: 6,
    value: "ABC",
    inputType: "alphanumeric",
  },
  decorators: [withDarkTheme],
};

export const AlphanumericErrorLight: Story = {
  args: {
    length: 6,
    value: "XYZ789",
    inputType: "alphanumeric",
    error: true,
  },
  decorators: [withLightTheme],
};

export const AlphanumericErrorDark: Story = {
  args: {
    length: 6,
    value: "XYZ789",
    inputType: "alphanumeric",
    error: true,
  },
  decorators: [withDarkTheme],
};

export const AlphanumericMaskedLight: Story = {
  args: {
    length: 6,
    value: "ABC123",
    inputType: "alphanumeric",
    masked: true,
  },
  decorators: [withLightTheme],
};

export const AlphanumericMaskedDark: Story = {
  args: {
    length: 6,
    value: "ABC123",
    inputType: "alphanumeric",
    masked: true,
  },
  decorators: [withDarkTheme],
};

export const AlphanumericFourCharLight: Story = {
  args: {
    length: 4,
    value: "A1B2",
    inputType: "alphanumeric",
  },
  decorators: [withLightTheme],
};

export const AlphanumericFourCharDark: Story = {
  args: {
    length: 4,
    value: "A1B2",
    inputType: "alphanumeric",
  },
  decorators: [withDarkTheme],
};

export const GroupedDefaultSeparatorLight: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
  },
  decorators: [withLightTheme],
};

export const GroupedDefaultSeparatorDark: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
  },
  decorators: [withDarkTheme],
};

export const GroupedEmptyLight: Story = {
  args: {
    length: 6,
    groupSize: 3,
  },
  decorators: [withLightTheme],
};

export const GroupedEmptyDark: Story = {
  args: {
    length: 6,
    groupSize: 3,
  },
  decorators: [withDarkTheme],
};

export const GroupedPartialLight: Story = {
  args: {
    length: 6,
    value: "123",
    groupSize: 3,
  },
  decorators: [withLightTheme],
};

export const GroupedPartialDark: Story = {
  args: {
    length: 6,
    value: "123",
    groupSize: 3,
  },
  decorators: [withDarkTheme],
};

export const GroupedDashSeparatorLight: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    separator: "-",
  },
  decorators: [withLightTheme],
};

export const GroupedDashSeparatorDark: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    separator: "-",
  },
  decorators: [withDarkTheme],
};

export const GroupedDotSeparatorLight: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    separator: "·",
  },
  decorators: [withLightTheme],
};

export const GroupedDotSeparatorDark: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    separator: "·",
  },
  decorators: [withDarkTheme],
};

export const GroupedSlashSeparatorLight: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    separator: "/",
  },
  decorators: [withLightTheme],
};

export const GroupedSlashSeparatorDark: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    separator: "/",
  },
  decorators: [withDarkTheme],
};

export const GroupedPairsOf2Light: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 2,
  },
  decorators: [withLightTheme],
};

export const GroupedPairsOf2Dark: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 2,
  },
  decorators: [withDarkTheme],
};

export const GroupedAlphanumericLight: Story = {
  args: {
    length: 6,
    value: "ABC123",
    groupSize: 3,
    inputType: "alphanumeric",
  },
  decorators: [withLightTheme],
};

export const GroupedAlphanumericDark: Story = {
  args: {
    length: 6,
    value: "ABC123",
    groupSize: 3,
    inputType: "alphanumeric",
  },
  decorators: [withDarkTheme],
};

export const GroupedUnderlineLight: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    variant: "underline",
  },
  decorators: [withLightTheme],
};

export const GroupedUnderlineDark: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    variant: "underline",
  },
  decorators: [withDarkTheme],
};

export const GroupedCircleLight: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    variant: "circle",
  },
  decorators: [withLightTheme],
};

export const GroupedCircleDark: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    variant: "circle",
  },
  decorators: [withDarkTheme],
};

export const GroupedLargeLight: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    size: "large",
  },
  decorators: [withLightTheme],
};

export const GroupedLargeDark: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const GroupedErrorLight: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    error: true,
  },
  decorators: [withLightTheme],
};

export const GroupedErrorDark: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    error: true,
  },
  decorators: [withDarkTheme],
};

export const GroupedSuccessLight: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    success: true,
  },
  decorators: [withLightTheme],
};

export const GroupedSuccessDark: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    success: true,
  },
  decorators: [withDarkTheme],
};

export const SMSVerificationLight: Story = {
  args: {
    length: 6,
    value: "247",
  },
  render: (args) => (
    <View style={{ alignItems: "center", gap: 16 }}>
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#000000" }}>
        Enter SMS code
      </Text>
      <Text style={{ fontSize: 13, color: "#8E8E93", textAlign: "center" }}>
        A 6-digit code was sent to +1 (555) 000-1234
      </Text>
      <OTPInput {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const SMSVerificationDark: Story = {
  args: {
    length: 6,
    value: "247",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ alignItems: "center", gap: 16 }}>
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#000000" }}>
        Enter SMS code
      </Text>
      <Text style={{ fontSize: 13, color: "#8E8E93", textAlign: "center" }}>
        A 6-digit code was sent to +1 (555) 000-1234
      </Text>
      <OTPInput {...args} />
    </View>
  ),
};

export const EmailVerificationLight: Story = {
  args: {
    length: 4,
    variant: "underline",
    size: "large",
  },
  render: (args) => (
    <View style={{ alignItems: "center", gap: 16 }}>
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#000000" }}>
        Verify your email
      </Text>
      <Text style={{ fontSize: 13, color: "#8E8E93", textAlign: "center" }}>
        Enter the 4-digit code from user@example.com
      </Text>
      <OTPInput {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const EmailVerificationDark: Story = {
  args: {
    length: 4,
    variant: "underline",
    size: "large",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ alignItems: "center", gap: 16 }}>
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#000000" }}>
        Verify your email
      </Text>
      <Text style={{ fontSize: 13, color: "#8E8E93", textAlign: "center" }}>
        Enter the 4-digit code from user@example.com
      </Text>
      <OTPInput {...args} />
    </View>
  ),
};

export const TwoFactorAuthLight: Story = {
  args: {
    length: 6,
    value: "123456",
    variant: "circle",
    size: "medium",
  },
  render: (args) => (
    <View style={{ alignItems: "center", gap: 16 }}>
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#000000" }}>
        Two-factor authentication
      </Text>
      <Text style={{ fontSize: 13, color: "#8E8E93" }}>
        Open your authenticator app for the code
      </Text>
      <OTPInput {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const TwoFactorAuthDark: Story = {
  args: {
    length: 6,
    value: "123456",
    variant: "circle",
    size: "medium",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ alignItems: "center", gap: 16 }}>
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#000000" }}>
        Two-factor authentication
      </Text>
      <Text style={{ fontSize: 13, color: "#8E8E93" }}>
        Open your authenticator app for the code
      </Text>
      <OTPInput {...args} />
    </View>
  ),
};

export const InvalidCodeErrorLight: Story = {
  args: {
    length: 6,
    value: "000000",
    error: true,
  },
  render: (args) => (
    <View style={{ alignItems: "center", gap: 12 }}>
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#000000" }}>
        Enter verification code
      </Text>
      <OTPInput {...args} />
      <Text style={{ fontSize: 13, color: "#FF3B30" }}>
        Invalid code. Please try again.
      </Text>
    </View>
  ),
  decorators: [withLightTheme],
};

export const InvalidCodeErrorDark: Story = {
  args: {
    length: 6,
    value: "000000",
    error: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ alignItems: "center", gap: 12 }}>
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#000000" }}>
        Enter verification code
      </Text>
      <OTPInput {...args} />
      <Text style={{ fontSize: 13, color: "#FF3B30" }}>
        Invalid code. Please try again.
      </Text>
    </View>
  ),
};

export const VerifiedSuccessLight: Story = {
  args: {
    length: 6,
    value: "847291",
    success: true,
  },
  render: (args) => (
    <View style={{ alignItems: "center", gap: 12 }}>
      <OTPInput {...args} />
      <Text style={{ fontSize: 13, color: "#34C759", fontWeight: "500" }}>
        Code verified successfully!
      </Text>
    </View>
  ),
  decorators: [withLightTheme],
};

export const VerifiedSuccessDark: Story = {
  args: {
    length: 6,
    value: "847291",
    success: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ alignItems: "center", gap: 12 }}>
      <OTPInput {...args} />
      <Text style={{ fontSize: 13, color: "#34C759", fontWeight: "500" }}>
        Code verified successfully!
      </Text>
    </View>
  ),
};

export const VerifyingLoadingLight: Story = {
  args: {
    length: 6,
    value: "8472",
    loading: true,
  },
  render: (args) => (
    <View style={{ alignItems: "center", gap: 12 }}>
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#000000" }}>
        Verifying...
      </Text>
      <OTPInput {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const VerifyingLoadingDark: Story = {
  args: {
    length: 6,
    value: "8472",
    loading: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ alignItems: "center", gap: 12 }}>
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#000000" }}>
        Verifying...
      </Text>
      <OTPInput {...args} />
    </View>
  ),
};

export const GroupedSMSCodeLight: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    separator: "-",
    size: "large",
  },
  render: (args) => (
    <View style={{ alignItems: "center", gap: 16 }}>
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#000000" }}>
        Enter your code
      </Text>
      <OTPInput {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const GroupedSMSCodeDark: Story = {
  args: {
    length: 6,
    value: "123456",
    groupSize: 3,
    separator: "-",
    size: "large",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ alignItems: "center", gap: 16 }}>
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#000000" }}>
        Enter your code
      </Text>
      <OTPInput {...args} />
    </View>
  ),
};

export const AlphanumericRedemptionCodeLight: Story = {
  args: {
    length: 6,
    value: "ABC123",
    inputType: "alphanumeric",
    groupSize: 3,
    separator: "-",
    variant: "box",
    size: "medium",
  },
  render: (args) => (
    <View style={{ alignItems: "center", gap: 16 }}>
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#000000" }}>
        Enter redemption code
      </Text>
      <OTPInput {...args} />
    </View>
  ),
  decorators: [withLightTheme],
};

export const AlphanumericRedemptionCodeDark: Story = {
  args: {
    length: 6,
    value: "ABC123",
    inputType: "alphanumeric",
    groupSize: 3,
    separator: "-",
    variant: "box",
    size: "medium",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ alignItems: "center", gap: 16 }}>
      <Text style={{ fontSize: 16, fontWeight: "600", color: "#000000" }}>
        Enter redemption code
      </Text>
      <OTPInput {...args} />
    </View>
  ),
};

export const NarrowContainerLight: Story = {
  args: {
    length: 6,
    value: "123456",
    size: "small",
  },
  decorators: [withLightTheme],
  render: (args) => (
    <View style={{ width: 280, alignItems: "center" }}>
      <OTPInput {...args} />
    </View>
  ),
};

export const NarrowContainerDark: Story = {
  args: {
    length: 6,
    value: "123456",
    size: "small",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 280, alignItems: "center" }}>
      <OTPInput {...args} />
    </View>
  ),
};

export const WideContainerLight: Story = {
  args: {
    length: 6,
    value: "123456",
    size: "large",
  },
  decorators: [withLightTheme],
  render: (args) => (
    <View style={{ width: 480, alignItems: "center" }}>
      <OTPInput {...args} />
    </View>
  ),
};

export const WideContainerDark: Story = {
  args: {
    length: 6,
    value: "123456",
    size: "large",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 480, alignItems: "center" }}>
      <OTPInput {...args} />
    </View>
  ),
};

export const AllSizesComparisonLight: Story = {
  args: {
    length: 4,
    value: "1234",
  },
  decorators: [withLightTheme],
  render: (args) => (
    <View style={{ gap: 24, alignItems: "center" }}>
      <OTPInput {...args} size="small" />
      <OTPInput {...args} size="medium" />
      <OTPInput {...args} size="large" />
    </View>
  ),
};

export const AllSizesComparisonDark: Story = {
  args: {
    length: 4,
    value: "1234",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ gap: 24, alignItems: "center" }}>
      <OTPInput {...args} size="small" />
      <OTPInput {...args} size="medium" />
      <OTPInput {...args} size="large" />
    </View>
  ),
};

export const AllVariantsComparisonLight: Story = {
  args: {
    length: 4,
    value: "1234",
  },
  decorators: [withLightTheme],
  render: (args) => (
    <View style={{ gap: 24, alignItems: "center" }}>
      <OTPInput {...args} variant="box" />
      <OTPInput {...args} variant="underline" />
      <OTPInput {...args} variant="circle" />
    </View>
  ),
};

export const AllVariantsComparisonDark: Story = {
  args: {
    length: 4,
    value: "1234",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ gap: 24, alignItems: "center" }}>
      <OTPInput {...args} variant="box" />
      <OTPInput {...args} variant="underline" />
      <OTPInput {...args} variant="circle" />
    </View>
  ),
};

export const AllStatesComparisonLight: Story = {
  args: {
    length: 4,
  },
  decorators: [withLightTheme],
  render: (args) => (
    <View style={{ gap: 20, alignItems: "center" }}>
      <OTPInput {...args} value="1234" />
      <OTPInput {...args} value="1234" error />
      <OTPInput {...args} value="1234" success />
      <OTPInput {...args} value="12" loading />
      <OTPInput {...args} value="1234" disabled />
    </View>
  ),
};

export const AllStatesComparisonDark: Story = {
  args: {
    length: 4,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ gap: 20, alignItems: "center" }}>
      <OTPInput {...args} value="1234" />
      <OTPInput {...args} value="1234" error />
      <OTPInput {...args} value="1234" success />
      <OTPInput {...args} value="12" loading />
      <OTPInput {...args} value="1234" disabled />
    </View>
  ),
};
