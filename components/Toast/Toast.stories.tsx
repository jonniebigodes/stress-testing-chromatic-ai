import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Toast } from "./Toast";

const meta = {
  title: "Toast",
  component: Toast,
  args: {
    message: "This is a toast notification",
    visible: true,
  },
} satisfies Meta<typeof Toast>;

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
  args: {
    variant: "success",
    message: "Changes saved successfully!",
  },
  decorators: [withLightTheme],
};

export const SuccessVariantDark: Story = {
  args: {
    variant: "success",
    message: "Changes saved successfully!",
  },
  decorators: [withDarkTheme],
};

export const WarningVariantLight: Story = {
  args: {
    variant: "warning",
    message: "Your session expires in 5 minutes.",
  },
  decorators: [withLightTheme],
};

export const WarningVariantDark: Story = {
  args: {
    variant: "warning",
    message: "Your session expires in 5 minutes.",
  },
  decorators: [withDarkTheme],
};

export const ErrorVariantLight: Story = {
  args: {
    variant: "error",
    message: "Failed to save changes. Please retry.",
  },
  decorators: [withLightTheme],
};

export const ErrorVariantDark: Story = {
  args: {
    variant: "error",
    message: "Failed to save changes. Please retry.",
  },
  decorators: [withDarkTheme],
};

export const InfoVariantLight: Story = {
  args: {
    variant: "info",
    message: "A new update is available.",
  },
  decorators: [withLightTheme],
};

export const InfoVariantDark: Story = {
  args: {
    variant: "info",
    message: "A new update is available.",
  },
  decorators: [withDarkTheme],
};

export const WithTitleLight: Story = {
  args: {
    title: "Success",
    message: "Your file has been uploaded.",
  },
  decorators: [withLightTheme],
};

export const WithTitleDark: Story = {
  args: {
    title: "Success",
    message: "Your file has been uploaded.",
  },
  decorators: [withDarkTheme],
};

export const SuccessWithTitleLight: Story = {
  args: {
    variant: "success",
    title: "Saved",
    message: "Your profile was updated.",
  },
  decorators: [withLightTheme],
};

export const SuccessWithTitleDark: Story = {
  args: {
    variant: "success",
    title: "Saved",
    message: "Your profile was updated.",
  },
  decorators: [withDarkTheme],
};

export const ErrorWithTitleLight: Story = {
  args: {
    variant: "error",
    title: "Upload Failed",
    message: "The file could not be uploaded. Please try again.",
  },
  decorators: [withLightTheme],
};

export const ErrorWithTitleDark: Story = {
  args: {
    variant: "error",
    title: "Upload Failed",
    message: "The file could not be uploaded. Please try again.",
  },
  decorators: [withDarkTheme],
};

export const WarningWithTitleLight: Story = {
  args: {
    variant: "warning",
    title: "Low Storage",
    message: "You have less than 1 GB remaining.",
  },
  decorators: [withLightTheme],
};

export const WarningWithTitleDark: Story = {
  args: {
    variant: "warning",
    title: "Low Storage",
    message: "You have less than 1 GB remaining.",
  },
  decorators: [withDarkTheme],
};

export const WithIconLight: Story = {
  args: { showIcon: true, message: "Notification with icon" },
  decorators: [withLightTheme],
};

export const WithIconDark: Story = {
  args: {
    showIcon: true,
    message: "Notification with icon",
  },
  decorators: [withDarkTheme],
};

export const WithoutIconLight: Story = {
  args: { showIcon: false, message: "Notification without icon" },
  decorators: [withLightTheme],
};

export const WithoutIconDark: Story = {
  args: {
    showIcon: false,
    message: "Notification without icon",
  },
  decorators: [withDarkTheme],
};

export const SuccessNoIconLight: Story = {
  args: { variant: "success", showIcon: false, message: "Saved (no icon)" },
  decorators: [withLightTheme],
};

export const SuccessNoIconDark: Story = {
  args: {
    variant: "success",
    showIcon: false,
    message: "Saved (no icon)",
  },
  decorators: [withDarkTheme],
};

export const BottomPositionLight: Story = {
  args: { position: "bottom" },
  decorators: [withLightTheme],
};

export const BottomPositionDark: Story = {
  args: {
    position: "bottom",
  },
  decorators: [withDarkTheme],
};

export const TopPositionLight: Story = {
  args: { position: "top" },
  decorators: [withLightTheme],
};

export const TopPositionDark: Story = {
  args: {
    position: "top",
  },
  decorators: [withDarkTheme],
};

export const ShortMessageLight: Story = {
  args: { message: "Done!" },
  decorators: [withLightTheme],
};

export const ShortMessageDark: Story = {
  args: {
    message: "Done!",
  },
  decorators: [withDarkTheme],
};

export const LongMessageLight: Story = {
  args: {
    message:
      "Your request has been submitted successfully and will be processed within 2-3 business days.",
  },
  decorators: [withLightTheme],
};

export const LongMessageDark: Story = {
  args: {
    message:
      "Your request has been submitted successfully and will be processed within 2-3 business days.",
  },
  decorators: [withDarkTheme],
};

export const MultiLineMessageLight: Story = {
  args: {
    message: "Line one of the notification.\nLine two continues here.",
  },
  decorators: [withLightTheme],
};

export const MultiLineMessageDark: Story = {
  args: {
    message: "Line one of the notification.\nLine two continues here.",
  },
  decorators: [withDarkTheme],
};

export const NoDismissLight: Story = {
  args: { duration: 0, message: "Stays until dismissed (duration: 0)" },
  decorators: [withLightTheme],
};

export const NoDismissDark: Story = {
  args: {
    duration: 0,
    message: "Stays until dismissed (duration: 0)",
  },
  decorators: [withDarkTheme],
};

export const VisibleLight: Story = {
  args: { visible: true, message: "Visible toast" },
  decorators: [withLightTheme],
};

export const VisibleDark: Story = {
  args: {
    visible: true,
    message: "Visible toast",
  },
  decorators: [withDarkTheme],
};

export const HiddenLight: Story = {
  args: { visible: false, message: "Hidden toast (not rendered)" },
  decorators: [withLightTheme],
};

export const HiddenDark: Story = {
  args: {
    visible: false,
    message: "Hidden toast (not rendered)",
  },
  decorators: [withDarkTheme],
};

export const SuccessTopWithTitleLight: Story = {
  args: {
    variant: "success",
    position: "top",
    title: "Upload Complete",
    message: "Your file was uploaded successfully.",
    showIcon: true,
  },
  decorators: [withLightTheme],
};

export const SuccessTopWithTitleDark: Story = {
  args: {
    variant: "success",
    position: "top",
    title: "Upload Complete",
    message: "Your file was uploaded successfully.",
    showIcon: true,
  },
  decorators: [withDarkTheme],
};

export const ErrorBottomWithTitleLight: Story = {
  args: {
    variant: "error",
    position: "bottom",
    title: "Connection Lost",
    message: "Check your internet connection and try again.",
    showIcon: true,
  },
  decorators: [withLightTheme],
};

export const ErrorBottomWithTitleDark: Story = {
  args: {
    variant: "error",
    position: "bottom",
    title: "Connection Lost",
    message: "Check your internet connection and try again.",
    showIcon: true,
  },
  decorators: [withDarkTheme],
};

export const InfoNoIconWithTitleLight: Story = {
  args: {
    variant: "info",
    title: "Tip",
    message: "Swipe left to delete an item.",
    showIcon: false,
  },
  decorators: [withLightTheme],
};

export const InfoNoIconWithTitleDark: Story = {
  args: {
    variant: "info",
    title: "Tip",
    message: "Swipe left to delete an item.",
    showIcon: false,
  },
  decorators: [withDarkTheme],
};

export const WarningTopNoIconLight: Story = {
  args: {
    variant: "warning",
    position: "top",
    message: "Battery is critically low.",
    showIcon: false,
  },
  decorators: [withLightTheme],
};

export const WarningTopNoIconDark: Story = {
  args: {
    variant: "warning",
    position: "top",
    message: "Battery is critically low.",
    showIcon: false,
  },
  decorators: [withDarkTheme],
};

export const DefaultTopPositionLight: Story = {
  args: {
    variant: "default",
    position: "top",
  },
  decorators: [withLightTheme],
};

export const DefaultTopPositionDark: Story = {
  args: {
    variant: "default",
    position: "top",
  },
  decorators: [withDarkTheme],
};

export const SuccessBottomNoIconLight: Story = {
  args: {
    variant: "success",
    position: "bottom",
    showIcon: false,
    message: "Saved.",
  },
  decorators: [withLightTheme],
};

export const SuccessBottomNoIconDark: Story = {
  args: {
    variant: "success",
    position: "bottom",
    showIcon: false,
    message: "Saved.",
  },
  decorators: [withDarkTheme],
};

export const InfoWithTitleLight: Story = {
  args: {
    variant: "info",
    title: "Did you know?",
    message: "You can swipe to dismiss.",
  },
  decorators: [withLightTheme],
};

export const InfoWithTitleDark: Story = {
  args: {
    variant: "info",
    title: "Did you know?",
    message: "You can swipe to dismiss.",
  },
  decorators: [withDarkTheme],
};

export const ErrorTopWithTitleLight: Story = {
  args: {
    variant: "error",
    message: "Failed to save changes.",
    title: "Error",
    position: "top",
    visible: true,
  },
  decorators: [withLightTheme],
};

export const ErrorTopWithTitleDark: Story = {
  args: {
    variant: "error",
    message: "Failed to save changes.",
    title: "Error",
    position: "top",
    visible: true,
  },
  decorators: [withDarkTheme],
};
