import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { fn } from "storybook/test";
import { Snackbar } from "./Snackbar";

const meta = {
  title: "Snackbar",
  component: Snackbar,
  args: {
    message: "This is a snackbar message",
    visible: true,
    onAction: fn(),
  },
} satisfies Meta<typeof Snackbar>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const DefaultVariantLight: Story = {
  args: { variant: "default" },
  decorators: [withLightTheme],
};

export const DefaultVariantDark: Story = {
  args: {
    variant: "default",
  },
  decorators: [withDarkTheme],
};

export const SuccessVariantLight: Story = {
  args: { variant: "success", message: "Profile updated successfully." },
  decorators: [withLightTheme],
};

export const SuccessVariantDark: Story = {
  args: {
    variant: "success",
    message: "Profile updated successfully.",
  },
  decorators: [withDarkTheme],
};

export const ErrorVariantLight: Story = {
  args: { variant: "error", message: "Could not send message. Try again." },
  decorators: [withLightTheme],
};

export const ErrorVariantDark: Story = {
  args: {
    variant: "error",
    message: "Could not send message. Try again.",
  },
  decorators: [withDarkTheme],
};

export const WarningVariantLight: Story = {
  args: { variant: "warning", message: "Unsaved changes will be lost." },
  decorators: [withLightTheme],
};

export const WarningVariantDark: Story = {
  args: {
    variant: "warning",
    message: "Unsaved changes will be lost.",
  },
  decorators: [withDarkTheme],
};

export const WithActionLight: Story = {
  args: { actionLabel: "UNDO" },
  decorators: [withLightTheme],
};

export const WithActionDark: Story = {
  args: {
    actionLabel: "UNDO",
  },
  decorators: [withDarkTheme],
};

export const WithRetryActionLight: Story = {
  args: {
    message: "Message failed to send.",
    variant: "error",
    actionLabel: "RETRY",
  },
  decorators: [withLightTheme],
};

export const WithRetryActionDark: Story = {
  args: {
    message: "Message failed to send.",
    variant: "error",
    actionLabel: "RETRY",
  },
  decorators: [withDarkTheme],
};

export const WithDismissActionLight: Story = {
  args: { actionLabel: "DISMISS" },
  decorators: [withLightTheme],
};

export const WithDismissActionDark: Story = {
  args: {
    actionLabel: "DISMISS",
  },
  decorators: [withDarkTheme],
};

export const WithViewActionLight: Story = {
  args: {
    message: "New message from Alice.",
    actionLabel: "VIEW",
  },
  decorators: [withLightTheme],
};

export const WithViewActionDark: Story = {
  args: {
    message: "New message from Alice.",
    actionLabel: "VIEW",
  },
  decorators: [withDarkTheme],
};

export const NoActionLight: Story = {
  args: { message: "Changes saved." },
  decorators: [withLightTheme],
};

export const NoActionDark: Story = {
  args: {
    message: "Changes saved.",
  },
  decorators: [withDarkTheme],
};

export const SuccessNoActionLight: Story = {
  args: { variant: "success", message: "Payment processed." },
  decorators: [withLightTheme],
};

export const SuccessNoActionDark: Story = {
  args: {
    variant: "success",
    message: "Payment processed.",
  },
  decorators: [withDarkTheme],
};

export const VisibleLight: Story = {
  args: { visible: true },
  decorators: [withLightTheme],
};

export const VisibleDark: Story = {
  args: {
    visible: true,
  },
  decorators: [withDarkTheme],
};

export const HiddenLight: Story = {
  args: { visible: false, message: "Hidden snackbar (not rendered)" },
  decorators: [withLightTheme],
};

export const HiddenDark: Story = {
  args: {
    visible: false,
    message: "Hidden snackbar (not rendered)",
  },
  decorators: [withDarkTheme],
};

export const ShortMessageLight: Story = {
  args: { message: "Done." },
  decorators: [withLightTheme],
};

export const ShortMessageDark: Story = {
  args: {
    message: "Done.",
  },
  decorators: [withDarkTheme],
};

export const LongMessageLight: Story = {
  args: {
    message:
      "Your item has been removed from the cart. This action cannot be undone.",
  },
  decorators: [withLightTheme],
};

export const LongMessageDark: Story = {
  args: {
    message:
      "Your item has been removed from the cart. This action cannot be undone.",
  },
  decorators: [withDarkTheme],
};

export const LongMessageWithActionLight: Story = {
  args: {
    message: "File deleted. This action cannot be undone.",
    actionLabel: "UNDO",
  },
  decorators: [withLightTheme],
};

export const LongMessageWithActionDark: Story = {
  args: {
    message: "File deleted. This action cannot be undone.",
    actionLabel: "UNDO",
  },
  decorators: [withDarkTheme],
};

export const ActionLabelUndoLight: Story = {
  args: { actionLabel: "UNDO" },
  decorators: [withLightTheme],
};

export const ActionLabelUndoDark: Story = {
  args: {
    actionLabel: "UNDO",
  },
  decorators: [withDarkTheme],
};

export const ActionLabelOkLight: Story = {
  args: { actionLabel: "OK" },
  decorators: [withLightTheme],
};

export const ActionLabelOkDark: Story = {
  args: {
    actionLabel: "OK",
  },
  decorators: [withDarkTheme],
};

export const ActionLabelLearnMoreLight: Story = {
  args: { actionLabel: "LEARN MORE" },
  decorators: [withLightTheme],
};

export const ActionLabelLearnMoreDark: Story = {
  args: {
    actionLabel: "LEARN MORE",
  },
  decorators: [withDarkTheme],
};

export const SuccessWithUndoLight: Story = {
  args: {
    variant: "success",
    message: "Item archived.",
    actionLabel: "UNDO",
  },
  decorators: [withLightTheme],
};

export const SuccessWithUndoDark: Story = {
  args: {
    variant: "success",
    message: "Item archived.",
    actionLabel: "UNDO",
  },
  decorators: [withDarkTheme],
};

export const ErrorWithRetryLight: Story = {
  args: {
    variant: "error",
    message: "Upload failed.",
    actionLabel: "RETRY",
  },
  decorators: [withLightTheme],
};

export const ErrorWithRetryDark: Story = {
  args: {
    variant: "error",
    message: "Upload failed.",
    actionLabel: "RETRY",
  },
  decorators: [withDarkTheme],
};

export const WarningWithDismissLight: Story = {
  args: {
    variant: "warning",
    message: "Your session will expire in 1 minute.",
    actionLabel: "STAY",
  },
  decorators: [withLightTheme],
};

export const WarningWithDismissDark: Story = {
  args: {
    variant: "warning",
    message: "Your session will expire in 1 minute.",
    actionLabel: "STAY",
  },
  decorators: [withDarkTheme],
};

export const DefaultLongWithOkLight: Story = {
  args: {
    message:
      "We updated our privacy policy. Review the changes to continue using the app.",
    actionLabel: "OK",
  },
  decorators: [withLightTheme],
};

export const DefaultLongWithOkDark: Story = {
  args: {
    message:
      "We updated our privacy policy. Review the changes to continue using the app.",
    actionLabel: "OK",
  },
  decorators: [withDarkTheme],
};

export const SuccessShortNoActionLight: Story = {
  args: { variant: "success", message: "Done." },
  decorators: [withLightTheme],
};

export const SuccessShortNoActionDark: Story = {
  args: {
    variant: "success",
    message: "Done.",
  },
  decorators: [withDarkTheme],
};

export const WarningNoActionLight: Story = {
  args: { variant: "warning", message: "Low battery." },
  decorators: [withLightTheme],
};

export const WarningNoActionDark: Story = {
  args: {
    variant: "warning",
    message: "Low battery.",
  },
  decorators: [withDarkTheme],
};

export const ErrorShortWithRetryLight: Story = {
  args: { variant: "error", message: "Failed.", actionLabel: "RETRY" },
  decorators: [withLightTheme],
};

export const ErrorShortWithRetryDark: Story = {
  args: {
    variant: "error",
    message: "Failed.",
    actionLabel: "RETRY",
  },
  decorators: [withDarkTheme],
};

export const SuccessLongMessageLight: Story = {
  args: {
    variant: "success",
    message:
      "Your changes have been saved successfully. You can continue editing.",
  },
  decorators: [withLightTheme],
};

export const SuccessLongMessageDark: Story = {
  args: {
    variant: "success",
    message:
      "Your changes have been saved successfully. You can continue editing.",
  },
  decorators: [withDarkTheme],
};

export const WarningLongWithDismissLight: Story = {
  args: {
    variant: "warning",
    message: "Your session is about to expire. Save your work now.",
    actionLabel: "SAVE",
  },
  decorators: [withLightTheme],
};

export const WarningLongWithDismissDark: Story = {
  args: {
    variant: "warning",
    message: "Your session is about to expire. Save your work now.",
    actionLabel: "SAVE",
  },
  decorators: [withDarkTheme],
};
