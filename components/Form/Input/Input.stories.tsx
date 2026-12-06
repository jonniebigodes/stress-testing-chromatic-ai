import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import { Meta, StoryObj } from "@storybook/react-native";
import { Input } from "./Input";

const meta = {
  component: Input,
  title: "Form/Input",
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

// Theme variants
export const BasicLight: Story = {
  args: {
    label: "First Name",
    placeholder: "John",
  },
  decorators: [withLightTheme],
};

export const BasicDark: Story = {
  args: {
    label: "First Name",
    placeholder: "John",
  },
  decorators: [withDarkTheme],
};

export const ErrorLight: Story = {
  args: {
    label: "Email",
    error: "Email is required",
    disabled: false,
    placeholder: "example@example.com",
  },
  decorators: [withLightTheme],
};

export const ErrorDark: Story = {
  args: {
    label: "Email",
    error: "Email is required",
    disabled: false,
    placeholder: "example@example.com",
  },
  decorators: [withDarkTheme],
};

export const DisabledLight: Story = {
  args: {
    label: "Disabled",
    error: "",
    disabled: true,
    placeholder: "Disabled",
  },
  decorators: [withLightTheme],
};

export const DisabledDark: Story = {
  args: {
    label: "Disabled",
    error: "",
    disabled: true,
    placeholder: "Disabled",
  },
  decorators: [withDarkTheme],
};

export const FilledWithDisabledStateLight: Story = {
  args: {
    label: "Filled with Disabled",
    error: "",
    disabled: true,
    placeholder: "Filled with Disabled",
  },
  decorators: [withLightTheme],
};

export const FilledWithDisabledStateDark: Story = {
  args: {
    label: "Filled with Disabled",
    error: "",
    disabled: true,
    placeholder: "Filled with Disabled",
  },
  decorators: [withDarkTheme],
};

export const NoLabelLight: Story = {
  args: {
    placeholder: "Enter text...",
  },
  decorators: [withLightTheme],
};

export const NoLabelDark: Story = {
  args: {
    placeholder: "Enter text...",
  },
  decorators: [withDarkTheme],
};

export const LongLabelLight: Story = {
  args: {
    label: "This is a very long label that describes the input field in detail",
    placeholder: "Enter value",
  },
  decorators: [withLightTheme],
};

export const LongLabelDark: Story = {
  args: {
    label: "This is a very long label that describes the input field in detail",
    placeholder: "Enter value",
  },
  decorators: [withDarkTheme],
};

export const LongErrorLight: Story = {
  args: {
    label: "Email Address",
    error:
      "This email address is invalid. Please enter a valid email address in the format: example@domain.com",
    placeholder: "email@example.com",
  },
  decorators: [withLightTheme],
};

export const LongErrorDark: Story = {
  args: {
    label: "Email Address",
    error:
      "This email address is invalid. Please enter a valid email address in the format: example@domain.com",
    placeholder: "email@example.com",
  },
  decorators: [withDarkTheme],
};

export const ShortLabelLight: Story = {
  args: {
    label: "ID",
    placeholder: "123",
  },
  decorators: [withLightTheme],
};

export const ShortLabelDark: Story = {
  args: {
    label: "ID",
    placeholder: "123",
  },
  decorators: [withDarkTheme],
};

export const EmailTypeLight: Story = {
  args: {
    label: "Email",
    placeholder: "user@example.com",
    keyboardType: "email-address",
  },
  decorators: [withLightTheme],
};

export const EmailTypeDark: Story = {
  args: {
    label: "Email",
    placeholder: "user@example.com",
    keyboardType: "email-address",
  },
  decorators: [withDarkTheme],
};

export const PasswordTypeLight: Story = {
  args: {
    label: "Password",
    placeholder: "Enter password",
    secureTextEntry: true,
  },
  decorators: [withLightTheme],
};

export const PasswordTypeDark: Story = {
  args: {
    label: "Password",
    placeholder: "Enter password",
    secureTextEntry: true,
  },
  decorators: [withDarkTheme],
};

export const NumericTypeLight: Story = {
  args: {
    label: "Phone Number",
    placeholder: "+1 (555) 123-4567",
    keyboardType: "phone-pad",
  },
  decorators: [withLightTheme],
};

export const NumericTypeDark: Story = {
  args: {
    label: "Phone Number",
    placeholder: "+1 (555) 123-4567",
    keyboardType: "phone-pad",
  },
  decorators: [withDarkTheme],
};

export const MultilineErrorLight: Story = {
  args: {
    label: "Username",
    error: "Username is already taken\nPlease try a different username",
    placeholder: "username",
  },
  decorators: [withLightTheme],
};

export const MultilineErrorDark: Story = {
  args: {
    label: "Username",
    error: "Username is already taken\nPlease try a different username",
    placeholder: "username",
  },
  decorators: [withDarkTheme],
};

export const ErrorWithoutLabelLight: Story = {
  args: {
    error: "This field is required",
    placeholder: "Required field",
  },
  decorators: [withLightTheme],
};

export const ErrorWithoutLabelDark: Story = {
  args: {
    error: "This field is required",
    placeholder: "Required field",
  },
  decorators: [withDarkTheme],
};

export const DisabledWithErrorLight: Story = {
  args: {
    label: "Username",
    error: "This field has an error",
    disabled: true,
    placeholder: "Disabled with error",
  },
  decorators: [withLightTheme],
};

export const DisabledWithErrorDark: Story = {
  args: {
    label: "Username",
    error: "This field has an error",
    disabled: true,
    placeholder: "Disabled with error",
  },
  decorators: [withDarkTheme],
};

export const LongPlaceholderLight: Story = {
  args: {
    label: "Description",
    placeholder:
      "Enter a detailed description of your request here with as much information as possible",
  },
  decorators: [withLightTheme],
};

export const LongPlaceholderDark: Story = {
  args: {
    label: "Description",
    placeholder:
      "Enter a detailed description of your request here with as much information as possible",
  },
  decorators: [withDarkTheme],
};

export const NumberInputLight: Story = {
  args: {
    label: "Amount",
    placeholder: "0.00",
    keyboardType: "decimal-pad",
  },
  decorators: [withLightTheme],
};

export const NumberInputDark: Story = {
  args: {
    label: "Amount",
    placeholder: "0.00",
    keyboardType: "decimal-pad",
  },
  decorators: [withDarkTheme],
};

export const URLInputLight: Story = {
  args: {
    label: "Website",
    placeholder: "https://example.com",
    keyboardType: "url",
  },
  decorators: [withLightTheme],
};

export const URLInputDark: Story = {
  args: {
    label: "Website",
    placeholder: "https://example.com",
    keyboardType: "url",
  },
  decorators: [withDarkTheme],
};

export const SearchInputLight: Story = {
  args: {
    label: "Search",
    placeholder: "Search...",
  },
  decorators: [withLightTheme],
};

export const SearchInputDark: Story = {
  args: {
    label: "Search",
    placeholder: "Search...",
  },
  decorators: [withDarkTheme],
};

export const RequiredFieldLight: Story = {
  args: {
    label: "Required Field *",
    placeholder: "This field is required",
  },
  decorators: [withLightTheme],
};

export const RequiredFieldDark: Story = {
  args: {
    label: "Required Field *",
    placeholder: "This field is required",
  },
  decorators: [withDarkTheme],
};

export const OptionalFieldLight: Story = {
  args: {
    label: "Optional Field (optional)",
    placeholder: "Not required",
  },
  decorators: [withLightTheme],
};

export const OptionalFieldDark: Story = {
  args: {
    label: "Optional Field (optional)",
    placeholder: "Not required",
  },
  decorators: [withDarkTheme],
};

export const WithDefaultValueLight: Story = {
  args: {
    label: "Name",
    defaultValue: "John Doe",
  },
  decorators: [withLightTheme],
};

export const WithDefaultValueDark: Story = {
  args: {
    label: "Name",
    defaultValue: "John Doe",
  },
  decorators: [withDarkTheme],
};

export const MaxLengthHintLight: Story = {
  args: {
    label: "Bio (max 100 characters)",
    placeholder: "Tell us about yourself",
    maxLength: 100,
  },
  decorators: [withLightTheme],
};

export const MaxLengthHintDark: Story = {
  args: {
    label: "Bio (max 100 characters)",
    placeholder: "Tell us about yourself",
    maxLength: 100,
  },
  decorators: [withDarkTheme],
};

export const DisabledWithValueLight: Story = {
  args: {
    label: "Read Only",
    defaultValue: "Cannot edit this",
    disabled: true,
  },
  decorators: [withLightTheme],
};

export const DisabledWithValueDark: Story = {
  args: {
    label: "Read Only",
    defaultValue: "Cannot edit this",
    disabled: true,
  },
  decorators: [withDarkTheme],
};

export const ShortErrorLight: Story = {
  args: {
    label: "Code",
    error: "Invalid",
    placeholder: "ABC123",
  },
  decorators: [withLightTheme],
};

export const ShortErrorDark: Story = {
  args: {
    label: "Code",
    error: "Invalid",
    placeholder: "ABC123",
  },
  decorators: [withDarkTheme],
};

export const AllCapsLabelLight: Story = {
  args: {
    label: "FULL NAME",
    placeholder: "Enter full name",
  },
  decorators: [withLightTheme],
};

export const AllCapsLabelDark: Story = {
  args: {
    label: "FULL NAME",
    placeholder: "Enter full name",
  },
  decorators: [withDarkTheme],
};

export const LabelWithEmojiLight: Story = {
  args: {
    label: "📧 Email Address",
    placeholder: "your-email@example.com",
  },
  decorators: [withLightTheme],
};

export const LabelWithEmojiDark: Story = {
  args: {
    label: "📧 Email Address",
    placeholder: "your-email@example.com",
  },
  decorators: [withDarkTheme],
};

export const ErrorWithEmojiLight: Story = {
  args: {
    label: "Username",
    error: "❌ This username is not available",
    placeholder: "username",
  },
  decorators: [withLightTheme],
};

export const ErrorWithEmojiDark: Story = {
  args: {
    label: "Username",
    error: "❌ This username is not available",
    placeholder: "username",
  },
  decorators: [withDarkTheme],
};

export const PhoneTypeLight: Story = {
  args: {
    label: "Phone Number",
    placeholder: "Enter phone",
    keyboardType: "phone-pad",
  },
  decorators: [withLightTheme],
};

export const PhoneTypeDark: Story = {
  args: {
    label: "Phone Number",
    placeholder: "Enter phone",
    keyboardType: "phone-pad",
  },
  decorators: [withDarkTheme],
};
