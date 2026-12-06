import { withDarkTheme, withLightTheme } from '@/.rnstorybook/theme-decorators';
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { Signup } from "./Signup";

const meta = {
  title: "Screens/Signup",
  component: Signup,
} satisfies Meta<typeof Signup>;

export default meta;
type Story = StoryObj<typeof meta>;


// Theme variants
export const DefaultLight: Story = {
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const WithPrefilledNameLight: Story = {
  args: {
    name: "Jane Doe",
  },
  decorators: [withLightTheme],
};

export const WithPrefilledNameDark: Story = {
  args: {
    name: "Jane Doe",
  },
  decorators: [withDarkTheme],
};

export const WithPrefilledAllLight: Story = {
  args: {
    name: "Jane Doe",
    email: "jane@example.com",
  },
  decorators: [withLightTheme],
};

export const WithPrefilledAllDark: Story = {
  args: {
    name: "Jane Doe",
    email: "jane@example.com",
  },
  decorators: [withDarkTheme],
};

export const NameErrorLight: Story = {
  args: {
    nameError: "Full name is required",
  },
  decorators: [withLightTheme],
};

export const NameErrorDark: Story = {
  args: {
    nameError: "Full name is required",
  },
  decorators: [withDarkTheme],
};

export const EmailErrorLight: Story = {
  args: {
    emailError: "Please enter a valid email",
  },
  decorators: [withLightTheme],
};

export const EmailErrorDark: Story = {
  args: {
    emailError: "Please enter a valid email",
  },
  decorators: [withDarkTheme],
};

export const PasswordErrorLight: Story = {
  args: {
    passwordError: "Password must be at least 8 characters",
  },
  decorators: [withLightTheme],
};

export const PasswordErrorDark: Story = {
  args: {
    passwordError: "Password must be at least 8 characters",
  },
  decorators: [withDarkTheme],
};

export const ConfirmPasswordErrorLight: Story = {
  args: {
    confirmPasswordError: "Passwords do not match",
  },
  decorators: [withLightTheme],
};

export const ConfirmPasswordErrorDark: Story = {
  args: {
    confirmPasswordError: "Passwords do not match",
  },
  decorators: [withDarkTheme],
};

export const AllFieldErrorsLight: Story = {
  args: {
    nameError: "Full name is required",
    emailError: "Please enter a valid email",
    passwordError: "Password must be at least 8 characters",
    confirmPasswordError: "Passwords do not match",
  },
  decorators: [withLightTheme],
};

export const AllFieldErrorsDark: Story = {
  args: {
    nameError: "Full name is required",
    emailError: "Please enter a valid email",
    passwordError: "Password must be at least 8 characters",
    confirmPasswordError: "Passwords do not match",
  },
  decorators: [withDarkTheme],
};

export const FormErrorLight: Story = {
  args: {
    formError: "An account with this email already exists.",
  },
  decorators: [withLightTheme],
};

export const FormErrorDark: Story = {
  args: {
    formError: "An account with this email already exists.",
  },
  decorators: [withDarkTheme],
};

export const TermsUncheckedLight: Story = {
  args: {
    termsAccepted: false,
  },
  decorators: [withLightTheme],
};

export const TermsUncheckedDark: Story = {
  args: {
    termsAccepted: false,
  },
  decorators: [withDarkTheme],
};

export const TermsCheckedLight: Story = {
  args: {
    termsAccepted: true,
  },
  decorators: [withLightTheme],
};

export const TermsCheckedDark: Story = {
  args: {
    termsAccepted: true,
  },
  decorators: [withDarkTheme],
};

export const SubmittingLight: Story = {
  args: {
    isSubmitting: true,
  },
  decorators: [withLightTheme],
};

export const SubmittingDark: Story = {
  args: {
    isSubmitting: true,
  },
  decorators: [withDarkTheme],
};

export const SubmittingWithNameLight: Story = {
  args: {
    isSubmitting: true,
    name: "Jane Doe",
  },
  decorators: [withLightTheme],
};

export const SubmittingWithNameDark: Story = {
  args: {
    isSubmitting: true,
    name: "Jane Doe",
  },
  decorators: [withDarkTheme],
};

export const RegistrationSuccessLight: Story = {
  args: {
    isSuccess: true,
  },
  decorators: [withLightTheme],
};

export const RegistrationSuccessDark: Story = {
  args: {
    isSuccess: true,
  },
  decorators: [withDarkTheme],
};

export const SuccessWithLongNameLight: Story = {
  args: {
    isSuccess: true,
    name: "Alexandra Bartholomew-Henderson",
  },
  decorators: [withLightTheme],
};

export const SuccessWithLongNameDark: Story = {
  args: {
    isSuccess: true,
    name: "Alexandra Bartholomew-Henderson",
  },
  decorators: [withDarkTheme],
};

export const VeryLongNameLight: Story = {
  args: {
    name: "Alexandra Bartholomew-Henderson III",
  },
  decorators: [withLightTheme],
};

export const VeryLongNameDark: Story = {
  args: {
    name: "Alexandra Bartholomew-Henderson III",
  },
  decorators: [withDarkTheme],
};

export const VeryLongEmailLight: Story = {
  args: {
    email: "very.long.email.address@subdomain.example.com",
  },
  decorators: [withLightTheme],
};

export const VeryLongEmailDark: Story = {
  args: {
    email: "very.long.email.address@subdomain.example.com",
  },
  decorators: [withDarkTheme],
};

export const ShortPasswordLight: Story = {
  args: {
    passwordError: "Too short",
  },
  decorators: [withLightTheme],
};

export const ShortPasswordDark: Story = {
  args: {
    passwordError: "Too short",
  },
  decorators: [withDarkTheme],
};

export const PasswordMismatchLight: Story = {
  args: {
    confirmPasswordError: "Passwords do not match",
  },
  decorators: [withLightTheme],
};

export const PasswordMismatchDark: Story = {
  args: {
    confirmPasswordError: "Passwords do not match",
  },
  decorators: [withDarkTheme],
};

export const AllFieldsFilledLight: Story = {
  args: {
    name: "Jane Doe",
    email: "jane@example.com",
    termsAccepted: true,
  },
  decorators: [withLightTheme],
};

export const AllFieldsFilledDark: Story = {
  args: {
    name: "Jane Doe",
    email: "jane@example.com",
    termsAccepted: true,
  },
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Signup />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Signup />
    </View>
  ),
  decorators: [withDarkTheme],
};

export const WideScreenLight: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Signup />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Signup />
    </View>
  ),
};

export const NarrowWithErrorsLight: Story = {
  render: (args) => (
    <View style={{ width: 320, flex: 1 }}>
      <Signup {...args} />
    </View>
  ),
  args: {
    nameError: "Required",
    emailError: "Invalid email",
  },
  decorators: [withLightTheme],
};

export const NarrowWithErrorsDark: Story = {
  args: {
    nameError: "Required",
    emailError: "Invalid email",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 320, flex: 1 }}>
      <Signup {...args} />
    </View>
  ),
};

export const LongErrorMessagesLight: Story = {
  args: {
    formError:
      "Registration failed because an account with this email already exists in our system. Please sign in or use a different email address.",
  },
  decorators: [withLightTheme],
};

export const LongErrorMessagesDark: Story = {
  args: {
    formError:
      "Registration failed because an account with this email already exists in our system. Please sign in or use a different email address.",
  },
  decorators: [withDarkTheme],
};

export const ShortNameLight: Story = {
  args: {
    name: "Jo",
  },
  decorators: [withLightTheme],
};

export const ShortNameDark: Story = {
  args: {
    name: "Jo",
  },
  decorators: [withDarkTheme],
};

export const DisabledSubmitLight: Story = {
  args: {
    isSubmitting: true,
    termsAccepted: false,
  },
  decorators: [withLightTheme],
};

export const DisabledSubmitDark: Story = {
  args: {
    isSubmitting: true,
    termsAccepted: false,
  },
  decorators: [withDarkTheme],
};

export const TermsAcceptedLight: Story = {
  args: {
    isSubmitting: false,
    termsAccepted: true,
  },
  decorators: [withLightTheme],
};

export const TermsAcceptedDark: Story = {
  args: {
    isSubmitting: false,
    termsAccepted: true,
  },
  decorators: [withDarkTheme],
};
