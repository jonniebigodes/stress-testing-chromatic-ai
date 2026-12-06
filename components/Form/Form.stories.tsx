import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Text, TextInput, View } from "react-native";
import { fn } from "storybook/test";
import { Form } from "./Form";
import { Label } from "./Label/Label";
import {
  formStoryDemoInputStyle,
  formStoryDemoMultilineInputStyle,
} from "./SampleFormData";

const meta = {
  title: "Form/Form",
  component: Form,
  args: {
    onSubmit: fn(),
    onCancel: fn(),
    title: "Form Title",
  },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultLight: Story = {
  render: () => (
    <Form>
      <Text>Form content goes here</Text>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const DefaultDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <Form>
      <Text>Form content goes here</Text>
    </Form>
  ),
};

export const WithTitleLight: Story = {
  args: {
    title: "Contact Form",
  },
  render: (args) => (
    <Form {...args}>
      <Text>Form fields...</Text>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const WithTitleDark: Story = {
  args: {
    title: "Contact Form",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Text>Form fields...</Text>
    </Form>
  ),
};

export const WithTitleAndDescriptionLight: Story = {
  args: {
    title: "Sign Up",
    description: "Create your account to get started",
  },
  render: (args) => (
    <Form {...args}>
      <Text>Form fields...</Text>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const WithTitleAndDescriptionDark: Story = {
  args: {
    title: "Sign Up",
    description: "Create your account to get started",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Text>Form fields...</Text>
    </Form>
  ),
};

export const WithFieldsLight: Story = {
  args: {
    title: "Login",
  },
  render: (args) => (
    <Form {...args}>
      <Label text="Email" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Enter your email"
        />
      </Label>
      <Label text="Password" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Enter password"
          secureTextEntry
        />
      </Label>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const WithFieldsDark: Story = {
  args: {
    title: "Login",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Label text="Email" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Enter your email"
        />
      </Label>
      <Label text="Password" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Enter password"
          secureTextEntry
        />
      </Label>
    </Form>
  ),
};

export const WithCancelLight: Story = {
  args: {
    title: "Edit Profile",
    showCancel: true,
  },
  render: (args) => (
    <Form {...args}>
      <Label text="Name" required>
        <TextInput style={formStoryDemoInputStyle} placeholder="Your name" />
      </Label>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const WithCancelDark: Story = {
  args: {
    title: "Edit Profile",
    showCancel: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Label text="Name" required>
        <TextInput style={formStoryDemoInputStyle} placeholder="Your name" />
      </Label>
    </Form>
  ),
};

export const SubmittingLight: Story = {
  args: {
    title: "Save Changes",
    isSubmitting: true,
    showCancel: true,
  },
  render: (args) => (
    <Form {...args}>
      <Text>Form content...</Text>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const SubmittingDark: Story = {
  args: {
    title: "Save Changes",
    isSubmitting: true,
    showCancel: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Text>Form content...</Text>
    </Form>
  ),
};

export const CustomSubmitTextLight: Story = {
  args: {
    title: "Checkout",
    submitText: "Complete Purchase",
  },
  render: (args) => (
    <Form {...args}>
      <Text>Payment details...</Text>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const CustomSubmitTextDark: Story = {
  args: {
    title: "Checkout",
    submitText: "Complete Purchase",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Text>Payment details...</Text>
    </Form>
  ),
};

export const CustomCancelTextLight: Story = {
  args: {
    title: "Confirm Action",
    showCancel: true,
    cancelText: "Go Back",
    submitText: "Confirm",
  },
  render: (args) => (
    <Form {...args}>
      <Text>Are you sure?</Text>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const CustomCancelTextDark: Story = {
  args: {
    title: "Confirm Action",
    showCancel: true,
    cancelText: "Go Back",
    submitText: "Confirm",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Text>Are you sure?</Text>
    </Form>
  ),
};

export const NoButtonsLight: Story = {
  args: {
    title: "Read Only",
    description: "This form has no action buttons",
    showButtons: false,
  },
  render: (args) => (
    <Form {...args}>
      <Text>Form content...</Text>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const NoButtonsDark: Story = {
  args: {
    title: "Read Only",
    description: "This form has no action buttons",
    showButtons: false,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Text>Form content...</Text>
    </Form>
  ),
};

export const WithFooterLight: Story = {
  args: {
    title: "Sign Up",
  },
  render: (args) => (
    <Form
      {...args}
      footer={
        <Text style={{ fontSize: 12, color: "#8E8E93", textAlign: "center" }}>
          By signing up, you agree to our Terms of Service
        </Text>
      }
    >
      <Text>Form fields...</Text>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const WithFooterDark: Story = {
  args: {
    title: "Sign Up",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form
      {...args}
      footer={
        <Text style={{ fontSize: 12, color: "#8E8E93", textAlign: "center" }}>
          By signing up, you agree to our Terms of Service
        </Text>
      }
    >
      <Text>Form fields...</Text>
    </Form>
  ),
};

export const NoTitleLight: Story = {
  render: () => (
    <Form>
      <Label text="Email">
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="email@example.com"
        />
      </Label>
      <Label text="Message">
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Your message"
          multiline
        />
      </Label>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const NoTitleDark: Story = {
  decorators: [withDarkTheme],
  render: () => (
    <Form>
      <Label text="Email">
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="email@example.com"
        />
      </Label>
      <Label text="Message">
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Your message"
          multiline
        />
      </Label>
    </Form>
  ),
};

export const LongDescriptionLight: Story = {
  args: {
    title: "Registration",
    description:
      "Please fill in all required fields marked with an asterisk (*). Your information will be kept confidential and used only for account purposes.",
  },
  render: (args) => (
    <Form {...args}>
      <Text>Form fields...</Text>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const LongDescriptionDark: Story = {
  args: {
    title: "Registration",
    description:
      "Please fill in all required fields marked with an asterisk (*). Your information will be kept confidential and used only for account purposes.",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Text>Form fields...</Text>
    </Form>
  ),
};

export const ShortDescriptionLight: Story = {
  args: {
    title: "Quick Form",
    description: "Just a few details",
  },
  render: (args) => (
    <Form {...args}>
      <Text>Form fields...</Text>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const ShortDescriptionDark: Story = {
  args: {
    title: "Quick Form",
    description: "Just a few details",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Text>Form fields...</Text>
    </Form>
  ),
};

export const MultipleFieldsLight: Story = {
  args: {
    title: "Contact Information",
    description: "Please provide your contact details",
    showCancel: true,
  },
  render: (args) => (
    <Form {...args}>
      <Label text="First Name" required>
        <TextInput style={formStoryDemoInputStyle} placeholder="John" />
      </Label>
      <Label text="Last Name" required>
        <TextInput style={formStoryDemoInputStyle} placeholder="Doe" />
      </Label>
      <Label text="Email" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="john@example.com"
        />
      </Label>
      <Label text="Phone">
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="(555) 123-4567"
        />
      </Label>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const MultipleFieldsDark: Story = {
  args: {
    title: "Contact Information",
    description: "Please provide your contact details",
    showCancel: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Label text="First Name" required>
        <TextInput style={formStoryDemoInputStyle} placeholder="John" />
      </Label>
      <Label text="Last Name" required>
        <TextInput style={formStoryDemoInputStyle} placeholder="Doe" />
      </Label>
      <Label text="Email" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="john@example.com"
        />
      </Label>
      <Label text="Phone">
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="(555) 123-4567"
        />
      </Label>
    </Form>
  ),
};

export const LoginFormLight: Story = {
  args: {
    title: "Login to Your Account",
    description: "Enter your credentials to continue",
    submitText: "Sign In",
  },
  render: (args) => (
    <Form {...args}>
      <Label text="Username or Email" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Enter username or email"
        />
      </Label>
      <Label text="Password" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Enter password"
          secureTextEntry
        />
      </Label>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const LoginFormDark: Story = {
  args: {
    title: "Login to Your Account",
    description: "Enter your credentials to continue",
    submitText: "Sign In",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Label text="Username or Email" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Enter username or email"
        />
      </Label>
      <Label text="Password" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Enter password"
          secureTextEntry
        />
      </Label>
    </Form>
  ),
};

export const SignUpFormLight: Story = {
  args: {
    title: "Create Account",
    description: "Sign up to get started",
    submitText: "Create Account",
    showCancel: true,
  },
  render: (args) => (
    <Form {...args}>
      <Label text="Full Name" required>
        <TextInput style={formStoryDemoInputStyle} placeholder="John Doe" />
      </Label>
      <Label text="Email" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="john@example.com"
        />
      </Label>
      <Label text="Password" required helperText="At least 8 characters">
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Choose a password"
          secureTextEntry
        />
      </Label>
      <Label text="Confirm Password" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Confirm password"
          secureTextEntry
        />
      </Label>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const SignUpFormDark: Story = {
  args: {
    title: "Create Account",
    description: "Sign up to get started",
    submitText: "Create Account",
    showCancel: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Label text="Full Name" required>
        <TextInput style={formStoryDemoInputStyle} placeholder="John Doe" />
      </Label>
      <Label text="Email" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="john@example.com"
        />
      </Label>
      <Label text="Password" required helperText="At least 8 characters">
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Choose a password"
          secureTextEntry
        />
      </Label>
      <Label text="Confirm Password" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Confirm password"
          secureTextEntry
        />
      </Label>
    </Form>
  ),
};

export const FeedbackFormLight: Story = {
  args: {
    title: "Send Feedback",
    description: "We'd love to hear from you",
    submitText: "Send Feedback",
  },
  render: (args) => (
    <Form {...args}>
      <Label text="Name">
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Your name (optional)"
        />
      </Label>
      <Label text="Email" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="your@email.com"
        />
      </Label>
      <Label text="Message" required>
        <TextInput
          style={formStoryDemoMultilineInputStyle}
          placeholder="Your feedback..."
          multiline
          textAlignVertical="top"
        />
      </Label>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const FeedbackFormDark: Story = {
  args: {
    title: "Send Feedback",
    description: "We'd love to hear from you",
    submitText: "Send Feedback",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Label text="Name">
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Your name (optional)"
        />
      </Label>
      <Label text="Email" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="your@email.com"
        />
      </Label>
      <Label text="Message" required>
        <TextInput
          style={formStoryDemoMultilineInputStyle}
          placeholder="Your feedback..."
          multiline
          textAlignVertical="top"
        />
      </Label>
    </Form>
  ),
};

export const SettingsFormLight: Story = {
  args: {
    title: "Settings",
    description: "Manage your preferences",
    submitText: "Save Changes",
    showCancel: true,
    cancelText: "Discard",
  },
  render: (args) => (
    <Form {...args}>
      <Label text="Display Name">
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Your display name"
        />
      </Label>
      <Label text="Email Notifications">
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="notification@email.com"
        />
      </Label>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const SettingsFormDark: Story = {
  args: {
    title: "Settings",
    description: "Manage your preferences",
    submitText: "Save Changes",
    showCancel: true,
    cancelText: "Discard",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Label text="Display Name">
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="Your display name"
        />
      </Label>
      <Label text="Email Notifications">
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="notification@email.com"
        />
      </Label>
    </Form>
  ),
};

export const PaymentFormLight: Story = {
  args: {
    title: "Payment Details",
    description: "Complete your purchase",
    submitText: "Pay Now",
    showCancel: true,
  },
  render: (args) => (
    <Form
      {...args}
      footer={
        <Text style={{ fontSize: 11, color: "#8E8E93", textAlign: "center" }}>
          🔒 Your payment information is secure and encrypted
        </Text>
      }
    >
      <Label text="Card Number" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="1234 5678 9012 3456"
        />
      </Label>
      <View style={{ flexDirection: "row", gap: 12 }}>
        <View style={{ flex: 1 }}>
          <Label text="Expiry" required>
            <TextInput style={formStoryDemoInputStyle} placeholder="MM/YY" />
          </Label>
        </View>
        <View style={{ flex: 1 }}>
          <Label text="CVV" required>
            <TextInput
              style={formStoryDemoInputStyle}
              placeholder="123"
              secureTextEntry
            />
          </Label>
        </View>
      </View>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const PaymentFormDark: Story = {
  args: {
    title: "Payment Details",
    description: "Complete your purchase",
    submitText: "Pay Now",
    showCancel: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form
      {...args}
      footer={
        <Text style={{ fontSize: 11, color: "#8E8E93", textAlign: "center" }}>
          🔒 Your payment information is secure and encrypted
        </Text>
      }
    >
      <Label text="Card Number" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="1234 5678 9012 3456"
        />
      </Label>
      <View style={{ flexDirection: "row", gap: 12 }}>
        <View style={{ flex: 1 }}>
          <Label text="Expiry" required>
            <TextInput style={formStoryDemoInputStyle} placeholder="MM/YY" />
          </Label>
        </View>
        <View style={{ flex: 1 }}>
          <Label text="CVV" required>
            <TextInput
              style={formStoryDemoInputStyle}
              placeholder="123"
              secureTextEntry
            />
          </Label>
        </View>
      </View>
    </Form>
  ),
};

export const SearchFormLight: Story = {
  args: {
    title: "Advanced Search",
    submitText: "Search",
    showButtons: true,
  },
  render: (args) => (
    <Form {...args}>
      <Label text="Keywords">
        <TextInput style={formStoryDemoInputStyle} placeholder="Search..." />
      </Label>
      <Label text="Category">
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="All categories"
        />
      </Label>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const SearchFormDark: Story = {
  args: {
    title: "Advanced Search",
    submitText: "Search",
    showButtons: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Label text="Keywords">
        <TextInput style={formStoryDemoInputStyle} placeholder="Search..." />
      </Label>
      <Label text="Category">
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="All categories"
        />
      </Label>
    </Form>
  ),
};

export const SubscribeFormLight: Story = {
  args: {
    title: "Newsletter",
    description: "Stay updated with our latest news",
    submitText: "Subscribe",
  },
  render: (args) => (
    <Form
      {...args}
      footer={
        <Text style={{ fontSize: 11, color: "#8E8E93" }}>
          We&apos;ll never share your email with anyone else.
        </Text>
      }
    >
      <Label text="Email Address" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="your@email.com"
        />
      </Label>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const SubscribeFormDark: Story = {
  args: {
    title: "Newsletter",
    description: "Stay updated with our latest news",
    submitText: "Subscribe",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form
      {...args}
      footer={
        <Text style={{ fontSize: 11, color: "#8E8E93" }}>
          We&apos;ll never share your email with anyone else.
        </Text>
      }
    >
      <Label text="Email Address" required>
        <TextInput
          style={formStoryDemoInputStyle}
          placeholder="your@email.com"
        />
      </Label>
    </Form>
  ),
};

export const WithFooterAndCancelLight: Story = {
  args: {
    title: "Account Settings",
    showCancel: true,
  },
  render: (args) => (
    <Form
      {...args}
      footer={
        <Text style={{ fontSize: 11, color: "#8E8E93", textAlign: "center" }}>
          Changes take effect immediately
        </Text>
      }
    >
      <Text>Form fields...</Text>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const WithFooterAndCancelDark: Story = {
  args: {
    title: "Account Settings",
    showCancel: true,
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form
      {...args}
      footer={
        <Text style={{ fontSize: 11, color: "#8E8E93", textAlign: "center" }}>
          Changes take effect immediately
        </Text>
      }
    >
      <Text>Form fields...</Text>
    </Form>
  ),
};

export const SubmittingCustomSubmitTextLight: Story = {
  args: {
    title: "Upload File",
    isSubmitting: true,
    submitText: "Uploading...",
  },
  render: (args) => (
    <Form {...args}>
      <Text>File upload in progress</Text>
    </Form>
  ),
  decorators: [withLightTheme],
};

export const SubmittingCustomSubmitTextDark: Story = {
  args: {
    title: "Upload File",
    isSubmitting: true,
    submitText: "Uploading...",
  },
  decorators: [withDarkTheme],
  render: (args) => (
    <Form {...args}>
      <Text>File upload in progress</Text>
    </Form>
  ),
};
