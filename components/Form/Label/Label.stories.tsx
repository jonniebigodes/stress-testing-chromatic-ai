import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { TextInput, View } from "react-native";
import { Label } from "./Label";

const meta = {
  title: "Form/Label",
  component: Label,
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  args: {
    text: "Label",
  },
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  args: {
    text: "Label",
  },
  decorators: [withDarkTheme],
};

export const RequiredLight: Story = {
  args: {
    text: "Email",
    required: true,
  },
  decorators: [withLightTheme],
};

export const RequiredDark: Story = {
  args: {
    text: "Email",
    required: true,
  },
  decorators: [withDarkTheme],
};

export const WithHelperTextLight: Story = {
  args: {
    text: "Username",
    helperText: "Choose a unique username",
  },
  decorators: [withLightTheme],
};

export const WithHelperTextDark: Story = {
  args: {
    text: "Username",
    helperText: "Choose a unique username",
  },
  decorators: [withDarkTheme],
};

export const RequiredWithHelperLight: Story = {
  args: {
    text: "Password",
    required: true,
    helperText: "Must be at least 8 characters",
  },
  decorators: [withLightTheme],
};

export const RequiredWithHelperDark: Story = {
  args: {
    text: "Password",
    required: true,
    helperText: "Must be at least 8 characters",
  },
  decorators: [withDarkTheme],
};

export const ErrorLight: Story = {
  args: {
    text: "Email",
    error: true,
  },
  decorators: [withLightTheme],
};

export const ErrorDark: Story = {
  args: {
    text: "Email",
    error: true,
  },
  decorators: [withDarkTheme],
};

export const ErrorWithHelperLight: Story = {
  args: {
    text: "Email",
    error: true,
    helperText: "Please enter a valid email address",
  },
  decorators: [withLightTheme],
};

export const ErrorWithHelperDark: Story = {
  args: {
    text: "Email",
    error: true,
    helperText: "Please enter a valid email address",
  },
  decorators: [withDarkTheme],
};

export const SmallLight: Story = {
  args: {
    text: "Small Label",
    size: "small",
  },
  decorators: [withLightTheme],
};

export const SmallDark: Story = {
  args: {
    text: "Small Label",
    size: "small",
  },
  decorators: [withDarkTheme],
};

export const MediumLight: Story = {
  args: {
    text: "Medium Label",
    size: "medium",
  },
  decorators: [withLightTheme],
};

export const MediumDark: Story = {
  args: {
    text: "Medium Label",
    size: "medium",
  },
  decorators: [withDarkTheme],
};

export const LargeLight: Story = {
  args: {
    text: "Large Label",
    size: "large",
  },
  decorators: [withLightTheme],
};

export const LargeDark: Story = {
  args: {
    text: "Large Label",
    size: "large",
  },
  decorators: [withDarkTheme],
};

export const SmallRequiredLight: Story = {
  args: {
    text: "Email",
    size: "small",
    required: true,
  },
  decorators: [withLightTheme],
};

export const SmallRequiredDark: Story = {
  args: {
    text: "Email",
    size: "small",
    required: true,
  },
  decorators: [withDarkTheme],
};

export const LargeRequiredLight: Story = {
  args: {
    text: "Email",
    size: "large",
    required: true,
  },
  decorators: [withLightTheme],
};

export const LargeRequiredDark: Story = {
  args: {
    text: "Email",
    size: "large",
    required: true,
  },
  decorators: [withDarkTheme],
};

export const LongTextLight: Story = {
  args: {
    text: "This is a very long label text that might wrap to multiple lines",
  },
  decorators: [withLightTheme],
};

export const LongTextDark: Story = {
  args: {
    text: "This is a very long label text that might wrap to multiple lines",
  },
  decorators: [withDarkTheme],
};

export const ShortTextLight: Story = {
  args: {
    text: "A",
  },
  decorators: [withLightTheme],
};

export const ShortTextDark: Story = {
  args: {
    text: "A",
  },
  decorators: [withDarkTheme],
};

export const WithInputLight: Story = {
  args: {
    text: "Email Address",
    required: true,
  },
  render: (args) => (
    <Label {...args}>
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: "#D1D1D6",
          borderRadius: 8,
          paddingVertical: 12,
          paddingHorizontal: 16,
          fontSize: 14,
        }}
        placeholder="Enter your email"
      />
    </Label>
  ),
  decorators: [withLightTheme],
};

export const WithInputDark: Story = {
  args: {
    text: "Email Address",
    required: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Label {...args}>
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: "#D1D1D6",
          borderRadius: 8,
          paddingVertical: 12,
          paddingHorizontal: 16,
          fontSize: 14,
        }}
        placeholder="Enter your email"
      />
    </Label>
  ),
};

export const WithInputAndHelperLight: Story = {
  args: {
    text: "Password",
    required: true,
    helperText: "At least 8 characters with 1 number",
  },
  render: (args) => (
    <Label {...args}>
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: "#D1D1D6",
          borderRadius: 8,
          paddingVertical: 12,
          paddingHorizontal: 16,
          fontSize: 14,
        }}
        placeholder="Enter password"
        secureTextEntry
      />
    </Label>
  ),
  decorators: [withLightTheme],
};

export const WithInputAndHelperDark: Story = {
  args: {
    text: "Password",
    required: true,
    helperText: "At least 8 characters with 1 number",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Label {...args}>
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: "#D1D1D6",
          borderRadius: 8,
          paddingVertical: 12,
          paddingHorizontal: 16,
          fontSize: 14,
        }}
        placeholder="Enter password"
        secureTextEntry
      />
    </Label>
  ),
};

export const WithInputErrorLight: Story = {
  args: {
    text: "Email",
    required: true,
    error: true,
    helperText: "This field is required",
  },
  render: (args) => (
    <Label {...args}>
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: "#FF3B30",
          borderRadius: 8,
          paddingVertical: 12,
          paddingHorizontal: 16,
          fontSize: 14,
        }}
        placeholder="Enter your email"
      />
    </Label>
  ),
  decorators: [withLightTheme],
};

export const WithInputErrorDark: Story = {
  args: {
    text: "Email",
    required: true,
    error: true,
    helperText: "This field is required",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Label {...args}>
      <TextInput
        style={{
          borderWidth: 1,
          borderColor: "#FF3B30",
          borderRadius: 8,
          paddingVertical: 12,
          paddingHorizontal: 16,
          fontSize: 14,
        }}
        placeholder="Enter your email"
      />
    </Label>
  ),
};

export const MultipleLabelsLight: Story = {
  args: { text: "" },
  render: () => (
    <View style={{ gap: 16 }}>
      <Label text="First Name" required />
      <Label text="Last Name" required />
      <Label text="Email" required helperText="We'll never share your email" />
      <Label text="Phone" helperText="Optional" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const MultipleLabelsDark: Story = {
  args: {
    text: "",
  },
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 16 }}>
      <Label text="First Name" required />
      <Label text="Last Name" required />
      <Label text="Email" required helperText="We'll never share your email" />
      <Label text="Phone" helperText="Optional" />
    </View>
  ),
};

export const SmallMultipleLight: Story = {
  args: { text: "" },
  render: () => (
    <View style={{ gap: 12 }}>
      <Label text="Field 1" size="small" required />
      <Label text="Field 2" size="small" required />
      <Label text="Field 3" size="small" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const SmallMultipleDark: Story = {
  args: {
    text: "",
  },
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 12 }}>
      <Label text="Field 1" size="small" required />
      <Label text="Field 2" size="small" required />
      <Label text="Field 3" size="small" />
    </View>
  ),
};

export const LargeMultipleLight: Story = {
  args: { text: "" },
  render: () => (
    <View style={{ gap: 16 }}>
      <Label text="Main Title" size="large" required />
      <Label text="Subtitle" size="large" />
      <Label text="Description" size="large" helperText="Optional field" />
    </View>
  ),
  decorators: [withLightTheme],
};

export const LargeMultipleDark: Story = {
  args: {
    text: "",
  },
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 16 }}>
      <Label text="Main Title" size="large" required />
      <Label text="Subtitle" size="large" />
      <Label text="Description" size="large" helperText="Optional field" />
    </View>
  ),
};

export const FormLayoutLight: Story = {
  args: { text: "" },
  render: () => (
    <View style={{ gap: 16 }}>
      <Label
        text="Full Name"
        required
        helperText="Enter your first and last name"
      >
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: "#D1D1D6",
            borderRadius: 8,
            paddingVertical: 12,
            paddingHorizontal: 16,
            fontSize: 14,
          }}
          placeholder="John Doe"
        />
      </Label>
      <Label text="Email" required helperText="We'll send a confirmation">
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: "#D1D1D6",
            borderRadius: 8,
            paddingVertical: 12,
            paddingHorizontal: 16,
            fontSize: 14,
          }}
          placeholder="john@example.com"
        />
      </Label>
      <Label text="Password" required helperText="Minimum 8 characters">
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: "#D1D1D6",
            borderRadius: 8,
            paddingVertical: 12,
            paddingHorizontal: 16,
            fontSize: 14,
          }}
          placeholder="••••••••"
          secureTextEntry
        />
      </Label>
    </View>
  ),
  decorators: [withLightTheme],
};

export const FormLayoutDark: Story = {
  args: {
    text: "",
  },
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 16 }}>
      <Label
        text="Full Name"
        required
        helperText="Enter your first and last name"
      >
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: "#D1D1D6",
            borderRadius: 8,
            paddingVertical: 12,
            paddingHorizontal: 16,
            fontSize: 14,
          }}
          placeholder="John Doe"
        />
      </Label>
      <Label text="Email" required helperText="We'll send a confirmation">
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: "#D1D1D6",
            borderRadius: 8,
            paddingVertical: 12,
            paddingHorizontal: 16,
            fontSize: 14,
          }}
          placeholder="john@example.com"
        />
      </Label>
      <Label text="Password" required helperText="Minimum 8 characters">
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: "#D1D1D6",
            borderRadius: 8,
            paddingVertical: 12,
            paddingHorizontal: 16,
            fontSize: 14,
          }}
          placeholder="••••••••"
          secureTextEntry
        />
      </Label>
    </View>
  ),
};

export const AllStatesLight: Story = {
  args: { text: "" },
  render: () => (
    <View style={{ gap: 16 }}>
      <Label text="Normal" />
      <Label text="Required" required />
      <Label text="With Helper" helperText="Helper text" />
      <Label text="Error" error />
      <Label text="Error with Helper" error helperText="Error message" />
      <Label
        text="Required Error"
        required
        error
        helperText="This is required"
      />
    </View>
  ),
  decorators: [withLightTheme],
};

export const AllStatesDark: Story = {
  args: {
    text: "",
  },
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ gap: 16 }}>
      <Label text="Normal" />
      <Label text="Required" required />
      <Label text="With Helper" helperText="Helper text" />
      <Label text="Error" error />
      <Label text="Error with Helper" error helperText="Error message" />
      <Label
        text="Required Error"
        required
        error
        helperText="This is required"
      />
    </View>
  ),
};

export const SpecialCharactersLight: Story = {
  args: {
    text: "Email (required)",
    helperText: "Format: name@domain.com",
  },
  decorators: [withLightTheme],
};

export const SpecialCharactersDark: Story = {
  args: {
    text: "Email (required)",
    helperText: "Format: name@domain.com",
  },
  decorators: [withDarkTheme],
};

export const UnicodeLight: Story = {
  args: {
    text: "名前",
    required: true,
    helperText: "お名前を入力してください",
  },
  decorators: [withLightTheme],
};

export const UnicodeDark: Story = {
  args: {
    text: "名前",
    required: true,
    helperText: "お名前を入力してください",
  },
  decorators: [withDarkTheme],
};

export const EmojiLight: Story = {
  args: {
    text: "Favorite 😀",
    helperText: "Pick your favorite emoji",
  },
  decorators: [withLightTheme],
};

export const EmojiDark: Story = {
  args: {
    text: "Favorite 😀",
    helperText: "Pick your favorite emoji",
  },
  decorators: [withDarkTheme],
};

export const NumericLabelLight: Story = {
  args: {
    text: "2024",
    helperText: "Enter year",
  },
  decorators: [withLightTheme],
};

export const NumericLabelDark: Story = {
  args: {
    text: "2024",
    helperText: "Enter year",
  },
  decorators: [withDarkTheme],
};

export const SmallErrorLight: Story = {
  args: {
    text: "Email",
    size: "small",
    error: true,
    helperText: "Invalid email",
  },
  decorators: [withLightTheme],
};

export const SmallErrorDark: Story = {
  args: {
    text: "Email",
    size: "small",
    error: true,
    helperText: "Invalid email",
  },
  decorators: [withDarkTheme],
};
