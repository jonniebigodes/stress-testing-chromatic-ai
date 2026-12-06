import { withDarkTheme, withLightTheme } from '@/.rnstorybook/theme-decorators';
import type { Meta, StoryObj } from "@storybook/react-native";
import { Alert } from "./Alert";

const meta = {
  title: "Alert",
  component: Alert,
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const InfoVerticalLight: Story = {
  args: {
    title: "Information",
    message: "This is an informational message",
    variant: "info",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const InfoVerticalDark: Story = {
  args: {
    title: "Information",
    message: "This is an informational message",
    variant: "info",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const InfoHorizontalLight: Story = {
  args: {
    title: "Information",
    message: "This is an informational message",
    variant: "info",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const InfoHorizontalDark: Story = {
  args: {
    title: "Information",
    message: "This is an informational message",
    variant: "info",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SuccessVerticalLight: Story = {
  args: {
    title: "Success",
    message: "Operation completed successfully",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SuccessVerticalDark: Story = {
  args: {
    title: "Success",
    message: "Operation completed successfully",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SuccessHorizontalLight: Story = {
  args: {
    title: "Success",
    message: "Operation completed successfully",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SuccessHorizontalDark: Story = {
  args: {
    title: "Success",
    message: "Operation completed successfully",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const WarningVerticalLight: Story = {
  args: {
    title: "Warning",
    message: "Please review this carefully",
    variant: "warning",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const WarningVerticalDark: Story = {
  args: {
    title: "Warning",
    message: "Please review this carefully",
    variant: "warning",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const WarningHorizontalLight: Story = {
  args: {
    title: "Warning",
    message: "Please review this carefully",
    variant: "warning",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const WarningHorizontalDark: Story = {
  args: {
    title: "Warning",
    message: "Please review this carefully",
    variant: "warning",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ErrorVerticalLight: Story = {
  args: {
    title: "Error",
    message: "An error has occurred",
    variant: "error",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const ErrorVerticalDark: Story = {
  args: {
    title: "Error",
    message: "An error has occurred",
    variant: "error",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ErrorHorizontalLight: Story = {
  args: {
    title: "Error",
    message: "An error has occurred",
    variant: "error",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ErrorHorizontalDark: Story = {
  args: {
    title: "Error",
    message: "An error has occurred",
    variant: "error",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const TitleOnlyInfoLight: Story = {
  args: {
    title: "Information Alert",
    variant: "info",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const TitleOnlyInfoDark: Story = {
  args: {
    title: "Information Alert",
    variant: "info",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const TitleOnlyInfoHorizontalLight: Story = {
  args: {
    title: "Information Alert",
    variant: "info",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const TitleOnlyInfoHorizontalDark: Story = {
  args: {
    title: "Information Alert",
    variant: "info",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const MessageOnlySuccessLight: Story = {
  args: {
    message: "Success message without title",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const MessageOnlySuccessDark: Story = {
  args: {
    message: "Success message without title",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const MessageOnlySuccessHorizontalLight: Story = {
  args: {
    message: "Success message without title",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const MessageOnlySuccessHorizontalDark: Story = {
  args: {
    message: "Success message without title",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const LongMessageVerticalLight: Story = {
  args: {
    title: "Long Message",
    message:
      "This is a very long alert message that should wrap to multiple lines to demonstrate how the alert handles longer content.",
    variant: "info",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const LongMessageVerticalDark: Story = {
  args: {
    title: "Long Message",
    message:
      "This is a very long alert message that should wrap to multiple lines to demonstrate how the alert handles longer content.",
    variant: "info",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const LongMessageHorizontalLight: Story = {
  args: {
    title: "Long Message",
    message:
      "This is a very long alert message that should wrap to multiple lines.",
    variant: "info",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const LongMessageHorizontalDark: Story = {
  args: {
    title: "Long Message",
    message:
      "This is a very long alert message that should wrap to multiple lines.",
    variant: "info",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const SuccessShortVerticalLight: Story = {
  args: {
    title: "Done",
    message: "Saved",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SuccessShortVerticalDark: Story = {
  args: {
    title: "Done",
    message: "Saved",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SuccessShortHorizontalLight: Story = {
  args: {
    title: "Done",
    message: "Saved",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const SuccessShortHorizontalDark: Story = {
  args: {
    title: "Done",
    message: "Saved",
    variant: "success",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const WarningLongTitleVerticalLight: Story = {
  args: {
    title: "This is a very long warning title",
    message: "Warning message",
    variant: "warning",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const WarningLongTitleVerticalDark: Story = {
  args: {
    title: "This is a very long warning title",
    message: "Warning message",
    variant: "warning",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const WarningLongTitleHorizontalLight: Story = {
  args: {
    title: "This is a very long warning title",
    message: "Warning message",
    variant: "warning",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const WarningLongTitleHorizontalDark: Story = {
  args: {
    title: "This is a very long warning title",
    message: "Warning message",
    variant: "warning",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ErrorCriticalVerticalLight: Story = {
  args: {
    title: "Critical Error",
    message: "System failure detected",
    variant: "error",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const ErrorCriticalVerticalDark: Story = {
  args: {
    title: "Critical Error",
    message: "System failure detected",
    variant: "error",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const ErrorCriticalHorizontalLight: Story = {
  args: {
    title: "Critical Error",
    message: "System failure detected",
    variant: "error",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const ErrorCriticalHorizontalDark: Story = {
  args: {
    title: "Critical Error",
    message: "System failure detected",
    variant: "error",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const InfoNoTitleLight: Story = {
  args: {
    message: "Just an info message",
    variant: "info",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const InfoNoTitleDark: Story = {
  args: {
    message: "Just an info message",
    variant: "info",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const WarningNoTitleLight: Story = {
  args: {
    message: "Just a warning message",
    variant: "warning",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const WarningNoTitleDark: Story = {
  args: {
    message: "Just a warning message",
    variant: "warning",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const MinimalErrorLight: Story = {
  args: {
    title: "Error",
    variant: "error",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const MinimalErrorDark: Story = {
  args: {
    title: "Error",
    variant: "error",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const SuccessWithLongContentLight: Story = {
  args: {
    title: "Success",
    message:
      "Your operation has been completed successfully and all changes have been saved to the database.",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withLightTheme],
};

export const SuccessWithLongContentDark: Story = {
  args: {
    title: "Success",
    message:
      "Your operation has been completed successfully and all changes have been saved to the database.",
    variant: "success",
    orientation: "vertical",
  },
  decorators: [withDarkTheme],
};

export const WarningMinimalLight: Story = {
  args: {
    message: "Proceed with caution",
    variant: "warning",
    orientation: "horizontal",
  },
  decorators: [withLightTheme],
};

export const WarningMinimalDark: Story = {
  args: {
    message: "Proceed with caution",
    variant: "warning",
    orientation: "horizontal",
  },
  decorators: [withDarkTheme],
};

export const ErrorNoTitleLight: Story = {
  args: {
    variant: "error",
    orientation: "horizontal",
    message: "Something went wrong.",
  },
  decorators: [withLightTheme],
};

export const ErrorNoTitleDark: Story = {
  args: {
    variant: "error",
    orientation: "horizontal",
    message: "Something went wrong.",
  },
  decorators: [withDarkTheme],
};
