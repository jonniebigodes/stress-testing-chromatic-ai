import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { fn } from "storybook/test";
import { Login } from "./Login";

const meta = {
  title: "Screens/Login",
  component: Login,
  args: {
    onSubmit: fn(),
    onNavigateToSignup: fn(),
    onForgotPassword: fn(),
  },
} satisfies Meta<typeof Login>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const WithPrefilledEmailLight: Story = {
  args: {
    email: "jane@example.com",
  },
  decorators: [withLightTheme],
};

export const WithPrefilledEmailDark: Story = {
  args: {
    email: "jane@example.com",
  },
  decorators: [withDarkTheme],
};

export const EmptyFormLight: Story = {
  decorators: [withLightTheme],
};

export const EmptyFormDark: Story = {
  decorators: [withDarkTheme],
};

export const EmailErrorLight: Story = {
  args: {
    emailError: "Please enter a valid email address",
  },
  decorators: [withLightTheme],
};

export const EmailErrorDark: Story = {
  args: {
    emailError: "Please enter a valid email address",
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

export const BothFieldErrorsLight: Story = {
  args: {
    emailError: "Please enter a valid email address",
    passwordError: "Password must be at least 8 characters",
  },
  decorators: [withLightTheme],
};

export const BothFieldErrorsDark: Story = {
  args: {
    emailError: "Please enter a valid email address",
    passwordError: "Password must be at least 8 characters",
  },
  decorators: [withDarkTheme],
};

export const FormErrorLight: Story = {
  args: {
    formError: "Invalid email or password. Please try again.",
  },
  decorators: [withLightTheme],
};

export const FormErrorDark: Story = {
  args: {
    formError: "Invalid email or password. Please try again.",
  },
  decorators: [withDarkTheme],
};

export const AllErrorsLight: Story = {
  args: {
    emailError: "Please enter a valid email address",
    passwordError: "Password must be at least 8 characters",
    formError: "Invalid email or password. Please try again.",
  },
  decorators: [withLightTheme],
};

export const AllErrorsDark: Story = {
  args: {
    emailError: "Please enter a valid email address",
    passwordError: "Password must be at least 8 characters",
    formError: "Invalid email or password. Please try again.",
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

export const SubmittingWithEmailLight: Story = {
  args: {
    isSubmitting: true,
    email: "jane@example.com",
  },
  decorators: [withLightTheme],
};

export const SubmittingWithEmailDark: Story = {
  args: {
    isSubmitting: true,
    email: "jane@example.com",
  },
  decorators: [withDarkTheme],
};

export const LoginSuccessLight: Story = {
  args: {
    isSuccess: true,
    email: "jane@example.com",
  },
  decorators: [withLightTheme],
};

export const LoginSuccessDark: Story = {
  args: {
    isSuccess: true,
    email: "jane@example.com",
  },
  decorators: [withDarkTheme],
};

export const LoginFailedWrongPasswordLight: Story = {
  args: {
    formError: "Incorrect password. Please try again.",
  },
  decorators: [withLightTheme],
};

export const LoginFailedWrongPasswordDark: Story = {
  args: {
    formError: "Incorrect password. Please try again.",
  },
  decorators: [withDarkTheme],
};

export const LoginFailedNoAccountLight: Story = {
  args: {
    formError: "No account found with this email address.",
  },
  decorators: [withLightTheme],
};

export const LoginFailedNoAccountDark: Story = {
  args: {
    formError: "No account found with this email address.",
  },
  decorators: [withDarkTheme],
};

export const LongEmailAddressLight: Story = {
  args: {
    email: "very.long.email.address.that.goes.on@subdomain.example.com",
  },
  decorators: [withLightTheme],
};

export const LongEmailAddressDark: Story = {
  args: {
    email: "very.long.email.address.that.goes.on@subdomain.example.com",
  },
  decorators: [withDarkTheme],
};

export const ShortEmailAddressLight: Story = {
  args: {
    email: "j@x.co",
  },
  decorators: [withLightTheme],
};

export const ShortEmailAddressDark: Story = {
  args: {
    email: "j@x.co",
  },
  decorators: [withDarkTheme],
};

export const EmailWithSubdomainLight: Story = {
  args: {
    email: "user@mail.company.org",
  },
  decorators: [withLightTheme],
};

export const EmailWithSubdomainDark: Story = {
  args: {
    email: "user@mail.company.org",
  },
  decorators: [withDarkTheme],
};

export const EmailWithSpecialCharsLight: Story = {
  args: {
    email: "user+tag@example.co.uk",
  },
  decorators: [withLightTheme],
};

export const EmailWithSpecialCharsDark: Story = {
  args: {
    email: "user+tag@example.co.uk",
  },
  decorators: [withDarkTheme],
};

export const WithAllCallbacksLight: Story = {
  decorators: [withLightTheme],
};

export const WithAllCallbacksDark: Story = {
  decorators: [withDarkTheme],
};

export const WithNoCallbacksLight: Story = {
  decorators: [withLightTheme],
};

export const WithNoCallbacksDark: Story = {
  decorators: [withDarkTheme],
};

export const NarrowScreenLight: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Login />
    </View>
  ),
  decorators: [withLightTheme],
};

export const NarrowScreenDark: Story = {
  render: () => (
    <View style={{ width: 320, flex: 1 }}>
      <Login />
    </View>
  ),
  decorators: [withDarkTheme],
};

export const WideScreenLight: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Login />
    </View>
  ),
  decorators: [withLightTheme],
};

export const WideScreenDark: Story = {
  render: () => (
    <View style={{ width: 600, flex: 1 }}>
      <Login />
    </View>
  ),
  decorators: [withDarkTheme],
};

export const NarrowWithErrorLight: Story = {
  render: (args) => (
    <View style={{ width: 320, flex: 1 }}>
      <Login {...args} />
    </View>
  ),
  args: {
    formError: "Invalid email or password.",
  },
  decorators: [withLightTheme],
};

export const NarrowWithErrorDark: Story = {
  args: {
    formError: "Invalid email or password.",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 320, flex: 1 }}>
      <Login {...args} />
    </View>
  ),
};

export const WideWithErrorLight: Story = {
  render: (args) => (
    <View style={{ width: 600, flex: 1 }}>
      <Login {...args} />
    </View>
  ),
  args: {
    formError: "Invalid email or password.",
  },
  decorators: [withLightTheme],
};

export const WideWithErrorDark: Story = {
  args: {
    formError: "Invalid email or password.",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <View style={{ width: 600, flex: 1 }}>
      <Login {...args} />
    </View>
  ),
};

export const ShortErrorMessageLight: Story = {
  args: {
    formError: "Login failed.",
  },
  decorators: [withLightTheme],
};

export const ShortErrorMessageDark: Story = {
  args: {
    formError: "Login failed.",
  },
  decorators: [withDarkTheme],
};

export const LongErrorMessageLight: Story = {
  args: {
    formError:
      "We were unable to sign you in because the credentials you provided do not match any account in our system. Please double-check your email and password.",
  },
  decorators: [withLightTheme],
};

export const LongErrorMessageDark: Story = {
  args: {
    formError:
      "We were unable to sign you in because the credentials you provided do not match any account in our system. Please double-check your email and password.",
  },
  decorators: [withDarkTheme],
};

export const MultilineErrorLight: Story = {
  args: {
    formError: "Login failed.\nPlease check your credentials and try again.",
  },
  decorators: [withLightTheme],
};

export const MultilineErrorDark: Story = {
  args: {
    formError: "Login failed.\nPlease check your credentials and try again.",
  },
  decorators: [withDarkTheme],
};

export const ErrorWithEmojiLight: Story = {
  args: {
    formError: "❌ Something went wrong. Please try again.",
  },
  decorators: [withLightTheme],
};

export const ErrorWithEmojiDark: Story = {
  args: {
    formError: "❌ Something went wrong. Please try again.",
  },
  decorators: [withDarkTheme],
};

export const SuccessWithEmailLight: Story = {
  args: {
    isSuccess: true,
    email: "jane@example.com",
  },
  decorators: [withLightTheme],
};

export const SuccessWithEmailDark: Story = {
  args: {
    isSuccess: true,
    email: "jane@example.com",
  },
  decorators: [withDarkTheme],
};
