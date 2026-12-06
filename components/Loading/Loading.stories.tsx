import { withDarkTheme, withLightTheme } from "@/.rnstorybook/theme-decorators";
import type { Meta, StoryObj } from "@storybook/react-native";
import { Loading } from "./Loading";

const meta = {
  title: "Loading",
  component: Loading,
  args: {
    variant: "spinner",
  },
} satisfies Meta<typeof Loading>;

export default meta;
type Story = StoryObj<typeof meta>;

// Theme variants
export const SpinnerDefaultLight: Story = {
  decorators: [withLightTheme],
};

export const SpinnerDefaultDark: Story = {
  decorators: [withDarkTheme],
};

export const SpinnerWithMessageLight: Story = {
  args: {
    message: "Loading...",
  },
  decorators: [withLightTheme],
};

export const SpinnerWithMessageDark: Story = {
  args: {
    message: "Loading...",
  },
  decorators: [withDarkTheme],
};

export const SpinnerFullscreenLight: Story = {
  args: {
    fullscreen: true,
  },
  decorators: [withLightTheme],
};

export const SpinnerFullscreenDark: Story = {
  args: {
    fullscreen: true,
  },
  decorators: [withDarkTheme],
};

export const SpinnerFullscreenWithMessageLight: Story = {
  args: {
    fullscreen: true,
    message: "Please wait...",
  },
  decorators: [withLightTheme],
};

export const SpinnerFullscreenWithMessageDark: Story = {
  args: {
    fullscreen: true,
    message: "Please wait...",
  },
  decorators: [withDarkTheme],
};

export const SpinnerWithOverlayLight: Story = {
  args: {
    fullscreen: true,
    overlay: true,
  },
  decorators: [withLightTheme],
};

export const SpinnerWithOverlayDark: Story = {
  args: {
    fullscreen: true,
    overlay: true,
  },
  decorators: [withDarkTheme],
};

export const SpinnerOverlayWithMessageLight: Story = {
  args: {
    fullscreen: true,
    overlay: true,
    message: "Loading your data...",
  },
  decorators: [withLightTheme],
};

export const SpinnerOverlayWithMessageDark: Story = {
  args: {
    fullscreen: true,
    overlay: true,
    message: "Loading your data...",
  },
  decorators: [withDarkTheme],
};

export const SkeletonDefaultLight: Story = {
  args: {
    variant: "skeleton",
  },
  decorators: [withLightTheme],
};

export const SkeletonDefaultDark: Story = {
  args: {
    variant: "skeleton",
  },
  decorators: [withDarkTheme],
};

export const SkeletonWithMessageLight: Story = {
  args: {
    variant: "skeleton",
    message: "Loading content...",
  },
  decorators: [withLightTheme],
};

export const SkeletonWithMessageDark: Story = {
  args: {
    variant: "skeleton",
    message: "Loading content...",
  },
  decorators: [withDarkTheme],
};

export const SkeletonFullscreenLight: Story = {
  args: {
    variant: "skeleton",
    fullscreen: true,
  },
  decorators: [withLightTheme],
};

export const SkeletonFullscreenDark: Story = {
  args: {
    variant: "skeleton",
    fullscreen: true,
  },
  decorators: [withDarkTheme],
};

export const DotsDefaultLight: Story = {
  args: {
    variant: "dots",
  },
  decorators: [withLightTheme],
};

export const DotsDefaultDark: Story = {
  args: {
    variant: "dots",
  },
  decorators: [withDarkTheme],
};

export const DotsWithMessageLight: Story = {
  args: {
    variant: "dots",
    message: "Loading...",
  },
  decorators: [withLightTheme],
};

export const DotsWithMessageDark: Story = {
  args: {
    variant: "dots",
    message: "Loading...",
  },
  decorators: [withDarkTheme],
};

export const DotsFullscreenLight: Story = {
  args: {
    variant: "dots",
    fullscreen: true,
  },
  decorators: [withLightTheme],
};

export const DotsFullscreenDark: Story = {
  args: {
    variant: "dots",
    fullscreen: true,
  },
  decorators: [withDarkTheme],
};

export const DotsFullscreenWithMessageLight: Story = {
  args: {
    variant: "dots",
    fullscreen: true,
    message: "Processing...",
  },
  decorators: [withLightTheme],
};

export const DotsFullscreenWithMessageDark: Story = {
  args: {
    variant: "dots",
    fullscreen: true,
    message: "Processing...",
  },
  decorators: [withDarkTheme],
};

export const DotsWithOverlayLight: Story = {
  args: {
    variant: "dots",
    fullscreen: true,
    overlay: true,
  },
  decorators: [withLightTheme],
};

export const DotsWithOverlayDark: Story = {
  args: {
    variant: "dots",
    fullscreen: true,
    overlay: true,
  },
  decorators: [withDarkTheme],
};

export const LongMessageLight: Story = {
  args: {
    message:
      "This operation may take a few moments. Please do not close the app.",
  },
  decorators: [withLightTheme],
};

export const LongMessageDark: Story = {
  args: {
    message:
      "This operation may take a few moments. Please do not close the app.",
  },
  decorators: [withDarkTheme],
};

export const ShortMessageLight: Story = {
  args: {
    message: "Wait...",
  },
  decorators: [withLightTheme],
};

export const ShortMessageDark: Story = {
  args: {
    message: "Wait...",
  },
  decorators: [withDarkTheme],
};

export const OverlayLightOpacityLight: Story = {
  args: {
    fullscreen: true,
    overlay: true,
    message: "Saving changes...",
  },
  decorators: [withLightTheme],
};

export const OverlayLightOpacityDark: Story = {
  args: {
    fullscreen: true,
    overlay: true,
    message: "Saving changes...",
  },
  decorators: [withDarkTheme],
};

export const InlineSpinnerLight: Story = {
  args: {
    fullscreen: false,
    message: "Loading more items...",
  },
  decorators: [withLightTheme],
};

export const InlineSpinnerDark: Story = {
  args: {
    fullscreen: false,
    message: "Loading more items...",
  },
  decorators: [withDarkTheme],
};

export const InlineDotsLight: Story = {
  args: {
    variant: "dots",
    fullscreen: false,
  },
  decorators: [withLightTheme],
};

export const InlineDotsDark: Story = {
  args: {
    variant: "dots",
    fullscreen: false,
  },
  decorators: [withDarkTheme],
};

export const InlineSkeletonLight: Story = {
  args: {
    variant: "skeleton",
    fullscreen: false,
  },
  decorators: [withLightTheme],
};

export const InlineSkeletonDark: Story = {
  args: {
    variant: "skeleton",
    fullscreen: false,
  },
  decorators: [withDarkTheme],
};

export const SpinnerProcessingLight: Story = {
  args: {
    fullscreen: true,
    overlay: true,
    message: "Processing your request...",
  },
  decorators: [withLightTheme],
};

export const SpinnerProcessingDark: Story = {
  args: {
    fullscreen: true,
    overlay: true,
    message: "Processing your request...",
  },
  decorators: [withDarkTheme],
};

export const SpinnerUploadingLight: Story = {
  args: {
    fullscreen: true,
    overlay: true,
    message: "Uploading file...",
  },
  decorators: [withLightTheme],
};

export const SpinnerUploadingDark: Story = {
  args: {
    fullscreen: true,
    overlay: true,
    message: "Uploading file...",
  },
  decorators: [withDarkTheme],
};

export const SpinnerDownloadingLight: Story = {
  args: {
    fullscreen: true,
    overlay: true,
    message: "Downloading...",
  },
  decorators: [withLightTheme],
};

export const SpinnerDownloadingDark: Story = {
  args: {
    fullscreen: true,
    overlay: true,
    message: "Downloading...",
  },
  decorators: [withDarkTheme],
};

export const SpinnerSavingLight: Story = {
  args: {
    message: "Saving...",
  },
  decorators: [withLightTheme],
};

export const SpinnerSavingDark: Story = {
  args: {
    message: "Saving...",
  },
  decorators: [withDarkTheme],
};

export const SpinnerConnectingLight: Story = {
  args: {
    fullscreen: true,
    overlay: true,
    message: "Connecting to server...",
  },
  decorators: [withLightTheme],
};

export const SpinnerConnectingDark: Story = {
  args: {
    fullscreen: true,
    overlay: true,
    message: "Connecting to server...",
  },
  decorators: [withDarkTheme],
};

export const DotsProcessingLight: Story = {
  args: {
    variant: "dots",
    fullscreen: true,
    overlay: true,
    message: "Processing...",
  },
  decorators: [withLightTheme],
};

export const DotsProcessingDark: Story = {
  args: {
    variant: "dots",
    fullscreen: true,
    overlay: true,
    message: "Processing...",
  },
  decorators: [withDarkTheme],
};

export const NoMessageLight: Story = {
  args: {
    fullscreen: true,
    overlay: true,
  },
  decorators: [withLightTheme],
};

export const NoMessageDark: Story = {
  args: {
    fullscreen: true,
    overlay: true,
  },
  decorators: [withDarkTheme],
};

export const SkeletonOverlayInlineLight: Story = {
  args: {
    variant: "skeleton",
    overlay: true,
    fullscreen: false,
  },
  decorators: [withLightTheme],
};

export const SkeletonOverlayInlineDark: Story = {
  args: {
    variant: "skeleton",
    overlay: true,
    fullscreen: false,
  },
  decorators: [withDarkTheme],
};

export const DotsInlineMessageLight: Story = {
  args: {
    variant: "dots",
    fullscreen: false,
    message: "Loading...",
  },
  decorators: [withLightTheme],
};

export const DotsInlineMessageDark: Story = {
  args: {
    variant: "dots",
    fullscreen: false,
    message: "Loading...",
  },
  decorators: [withDarkTheme],
};

export const DotsInlineNoMessageLight: Story = {
  args: {
    variant: "dots",
    fullscreen: false,
  },
  decorators: [withLightTheme],
};

export const DotsInlineNoMessageDark: Story = {
  args: {
    variant: "dots",
    fullscreen: false,
  },
  decorators: [withDarkTheme],
};
