import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Text, View } from "react-native";
import { ValidationMessage } from "./ValidationMessage";

const meta = {
  title: "Form/ValidationMessage",
  component: ValidationMessage,
} satisfies Meta<typeof ValidationMessage>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const ErrorLight: Story = {
  args: {
    message: "This field is required",
    type: "error",
  },
  decorators: [withLightTheme],
};

export const ErrorDark: Story = {
  args: {
    message: "This field is required",
    type: "error",
  },
  decorators: [withDarkTheme],
};

export const WarningLight: Story = {
  args: {
    message: "This value might be incorrect",
    type: "warning",
  },
  decorators: [withLightTheme],
};

export const WarningDark: Story = {
  args: {
    message: "This value might be incorrect",
    type: "warning",
  },
  decorators: [withDarkTheme],
};

export const SuccessLight: Story = {
  args: {
    message: "Looks good!",
    type: "success",
  },
  decorators: [withLightTheme],
};

export const SuccessDark: Story = {
  args: {
    message: "Looks good!",
    type: "success",
  },
  decorators: [withDarkTheme],
};

export const InfoLight: Story = {
  args: {
    message: "Please use at least 8 characters",
    type: "info",
  },
  decorators: [withLightTheme],
};

export const InfoDark: Story = {
  args: {
    message: "Please use at least 8 characters",
    type: "info",
  },
  decorators: [withDarkTheme],
};

export const SmallErrorLight: Story = {
  args: {
    message: "Required",
    type: "error",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallErrorDark: Story = {
  args: {
    message: "Required",
    type: "error",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const SmallWarningLight: Story = {
  args: {
    message: "Check this value",
    type: "warning",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallWarningDark: Story = {
  args: {
    message: "Check this value",
    type: "warning",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const SmallSuccessLight: Story = {
  args: {
    message: "Valid",
    type: "success",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallSuccessDark: Story = {
  args: {
    message: "Valid",
    type: "success",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const SmallInfoLight: Story = {
  args: {
    message: "Hint text",
    type: "info",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallInfoDark: Story = {
  args: {
    message: "Hint text",
    type: "info",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const MediumErrorLight: Story = {
  args: {
    message: "This field is required",
    type: "error",
    size: "medium",
  },
  decorators: [withLightTheme],
};

export const MediumErrorDark: Story = {
  args: {
    message: "This field is required",
    type: "error",
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const MediumSuccessLight: Story = {
  args: {
    message: "Email address is valid",
    type: "success",
    size: "medium",
  },
  decorators: [withLightTheme],
};

export const MediumSuccessDark: Story = {
  args: {
    message: "Email address is valid",
    type: "success",
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const LongMessageLight: Story = {
  args: {
    message:
      "This is a very long validation message that demonstrates how the component handles multiline text and wrapping behavior",
    type: "error",
  },
  decorators: [withLightTheme],
};

export const LongMessageDark: Story = {
  args: {
    message:
      "This is a very long validation message that demonstrates how the component handles multiline text and wrapping behavior",
    type: "error",
  },
  decorators: [withDarkTheme],
};

export const ShortMessageLight: Story = {
  args: {
    message: "Error",
    type: "error",
  },
  decorators: [withLightTheme],
};

export const ShortMessageDark: Story = {
  args: {
    message: "Error",
    type: "error",
  },
  decorators: [withDarkTheme],
};

export const WithCustomIconLight: Story = {
  args: {
    message: "Custom icon message",
    type: "error",
  },
  render: (args) => <ValidationMessage {...args} icon={<Text>🚫</Text>} />,
  decorators: [withLightTheme],
};

export const WithCustomIconDark: Story = {
  args: {
    message: "Custom icon message",
    type: "error",
  },
  decorators: [withDarkTheme],
  render: (args) => <ValidationMessage {...args} icon={<Text>🚫</Text>} />,
};

export const NoIconLight: Story = {
  args: {
    message: "Message without icon",
    type: "error",
    icon: null,
  },
  decorators: [withLightTheme],
};

export const NoIconDark: Story = {
  args: {
    message: "Message without icon",
    type: "error",
    icon: null,
  },
  decorators: [withDarkTheme],
};

export const EmailErrorLight: Story = {
  args: {
    message: "Please enter a valid email address",
    type: "error",
  },
  decorators: [withLightTheme],
};

export const EmailErrorDark: Story = {
  args: {
    message: "Please enter a valid email address",
    type: "error",
  },
  decorators: [withDarkTheme],
};

export const PasswordErrorLight: Story = {
  args: {
    message: "Password must be at least 8 characters long",
    type: "error",
  },
  decorators: [withLightTheme],
};

export const PasswordErrorDark: Story = {
  args: {
    message: "Password must be at least 8 characters long",
    type: "error",
  },
  decorators: [withDarkTheme],
};

export const PasswordSuccessLight: Story = {
  args: {
    message: "Strong password!",
    type: "success",
  },
  decorators: [withLightTheme],
};

export const PasswordSuccessDark: Story = {
  args: {
    message: "Strong password!",
    type: "success",
  },
  decorators: [withDarkTheme],
};

export const PasswordWarningLight: Story = {
  args: {
    message: "Password could be stronger",
    type: "warning",
  },
  decorators: [withLightTheme],
};

export const PasswordWarningDark: Story = {
  args: {
    message: "Password could be stronger",
    type: "warning",
  },
  decorators: [withDarkTheme],
};

export const PasswordInfoLight: Story = {
  args: {
    message: "Include numbers and special characters for better security",
    type: "info",
  },
  decorators: [withLightTheme],
};

export const PasswordInfoDark: Story = {
  args: {
    message: "Include numbers and special characters for better security",
    type: "info",
  },
  decorators: [withDarkTheme],
};

export const MultipleLight: Story = {
  args: { message: "" },
  render: () => (
    <View style={{ gap: 8 }}>
      <ValidationMessage message="This field is required" type="error" />
      <ValidationMessage message="Email format is invalid" type="error" />
      <ValidationMessage message="Password is too short" type="error" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const MultipleDark: Story = {
  args: {
    message: "",
  },
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 8 }}>
      <ValidationMessage message="This field is required" type="error" />
      <ValidationMessage message="Email format is invalid" type="error" />
      <ValidationMessage message="Password is too short" type="error" />
    </View>
  ),
};

export const AllTypesLight: Story = {
  args: { message: "" },
  render: () => (
    <View style={{ gap: 12 }}>
      <ValidationMessage message="Error message" type="error" />
      <ValidationMessage message="Warning message" type="warning" />
      <ValidationMessage message="Success message" type="success" />
      <ValidationMessage message="Info message" type="info" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const AllTypesDark: Story = {
  args: {
    message: "",
  },
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 12 }}>
      <ValidationMessage message="Error message" type="error" />
      <ValidationMessage message="Warning message" type="warning" />
      <ValidationMessage message="Success message" type="success" />
      <ValidationMessage message="Info message" type="info" />
    </View>
  ),
};

export const AllSizesLight: Story = {
  args: { message: "" },
  render: () => (
    <View style={{ gap: 12 }}>
      <ValidationMessage
        message="Small error message"
        type="error"
        size="small"
      />
      <ValidationMessage
        message="Medium error message"
        type="error"
        size="medium"
      />
    </View>
  ),
  decorators: [withLightTheme],
};

export const AllSizesDark: Story = {
  args: {
    message: "",
  },
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 12 }}>
      <ValidationMessage
        message="Small error message"
        type="error"
        size="small"
      />
      <ValidationMessage
        message="Medium error message"
        type="error"
        size="medium"
      />
    </View>
  ),
};

export const FormFieldExampleLight: Story = {
  args: { message: "" },
  render: () => (
    <View style={{ gap: 4 }}>
      <Text style={{ fontSize: 14, fontWeight: "500" }}>Email *</Text>
      <View
        style={{
          borderWidth: 1,
          borderColor: "#FF3B30",
          borderRadius: 8,
          paddingVertical: 12,
          paddingHorizontal: 16,
        }}
      >
        <Text style={{ fontSize: 14, color: "#8E8E93" }}>invalid@email</Text>
      </View>
      <ValidationMessage
        message="Please enter a valid email address"
        type="error"
      />
    </View>
  ),
  decorators: [withLightTheme],
};

export const FormFieldExampleDark: Story = {
  args: {
    message: "",
  },
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 4 }}>
      <Text style={{ fontSize: 14, fontWeight: "500" }}>Email *</Text>
      <View
        style={{
          borderWidth: 1,
          borderColor: "#FF3B30",
          borderRadius: 8,
          paddingVertical: 12,
          paddingHorizontal: 16,
        }}
      >
        <Text style={{ fontSize: 14, color: "#8E8E93" }}>invalid@email</Text>
      </View>
      <ValidationMessage
        message="Please enter a valid email address"
        type="error"
      />
    </View>
  ),
};

export const SuccessFieldExampleLight: Story = {
  args: { message: "" },
  render: () => (
    <View style={{ gap: 4 }}>
      <Text style={{ fontSize: 14, fontWeight: "500" }}>Email *</Text>
      <View
        style={{
          borderWidth: 1,
          borderColor: "#34C759",
          borderRadius: 8,
          paddingVertical: 12,
          paddingHorizontal: 16,
        }}
      >
        <Text style={{ fontSize: 14 }}>user@example.com</Text>
      </View>
      <ValidationMessage message="Email is valid" type="success" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const SuccessFieldExampleDark: Story = {
  args: {
    message: "",
  },
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 4 }}>
      <Text style={{ fontSize: 14, fontWeight: "500" }}>Email *</Text>
      <View
        style={{
          borderWidth: 1,
          borderColor: "#34C759",
          borderRadius: 8,
          paddingVertical: 12,
          paddingHorizontal: 16,
        }}
      >
        <Text style={{ fontSize: 14 }}>user@example.com</Text>
      </View>
      <ValidationMessage message="Email is valid" type="success" />
    </View>
  ),
};

export const NumericOnlyLight: Story = {
  args: {
    message: "Only numbers are allowed",
    type: "error",
  },
  decorators: [withLightTheme],
};

export const NumericOnlyDark: Story = {
  args: {
    message: "Only numbers are allowed",
    type: "error",
  },
  decorators: [withDarkTheme],
};

export const MinLengthLight: Story = {
  args: {
    message: "Must be at least 3 characters",
    type: "error",
  },
  decorators: [withLightTheme],
};

export const MinLengthDark: Story = {
  args: {
    message: "Must be at least 3 characters",
    type: "error",
  },
  decorators: [withDarkTheme],
};

export const MaxLengthLight: Story = {
  args: {
    message: "Maximum 50 characters exceeded",
    type: "error",
  },
  decorators: [withLightTheme],
};

export const MaxLengthDark: Story = {
  args: {
    message: "Maximum 50 characters exceeded",
    type: "error",
  },
  decorators: [withDarkTheme],
};

export const MediumWarningLight: Story = {
  args: {
    message: "Warning: double-check before saving",
    type: "warning",
    size: "medium",
  },
  decorators: [withLightTheme],
};

export const MediumWarningDark: Story = {
  args: {
    message: "Warning: double-check before saving",
    type: "warning",
    size: "medium",
  },
  decorators: [withDarkTheme],
};
